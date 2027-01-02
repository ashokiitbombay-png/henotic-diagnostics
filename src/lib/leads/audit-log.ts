import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getClientIP } from '@/lib/rate-limit';
import { ensureOpsSchema, getPostgresPool } from '@/lib/db/postgres';
import { getLeadDataPaths } from './lead-service';
import type { LeadStaffRole } from './lead-validation';

export type StaffAuditAction =
  | 'view_prescription'
  | 'export_leads_csv'
  | 'view_patient_lead'
  | 'verify_payment_utr'
  | 'revoke_all_sessions'
  | 'run_pseo_quality_gate'
  | 'upload_patient_report'
  | 'ingest_lims_report'
  | 'dispatch_sre_slo_alert';

export interface StaffAuditLogEntry {
  id: string;
  actorId: string;
  actorRole: LeadStaffRole;
  action: StaffAuditAction;
  targetCollection: string;
  targetId: string;
  ipHash: string;
  createdAt: string;
}

function getAuditSalt(): string {
  return (
    process.env.AUDIT_IP_SALT ||
    process.env.PAYLOAD_SECRET ||
    'henotic-dpdp-audit-salt'
  );
}

/** Hashes client IP with SHA-256 + salt so audit logs never store raw IPs. */
export function hashClientIp(ip: string): string {
  const normalized = (ip || 'unknown').trim().toLowerCase();
  return crypto
    .createHash('sha256')
    .update(`${getAuditSalt()}:${normalized}`)
    .digest('hex');
}

/** Derives a pseudonymous staff actor identifier from the request's auth credential. */
export function deriveStaffActorId(request: Request | undefined, role: LeadStaffRole): string {
  if (!request) return `staff:${role}:system`;
  const rawCredential =
    request.headers.get('x-admin-token') ||
    request.headers.get('authorization') ||
    request.headers.get('cookie') ||
    'anonymous';
  const digest = crypto
    .createHash('sha256')
    .update(`${getAuditSalt()}:${role}:${rawCredential}`)
    .digest('hex')
    .slice(0, 12);
  return `staff:${role}:${digest}`;
}

export function getStaffAuditLogFilePath(): string {
  return path.join(getLeadDataPaths().dataDir, 'staff-audit-logs.jsonl');
}

async function syncAuditLogToPayloadCms(entry: StaffAuditLogEntry): Promise<void> {
  const baseUrl = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '');
  const apiKey = process.env.PAYLOAD_API_KEY;
  if (!baseUrl || !apiKey) return;

  await fetch(`${baseUrl}/api/staff-audit-logs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `users API-Key ${apiKey}`,
    },
    body: JSON.stringify(entry),
    signal: AbortSignal.timeout(4000),
  });
}

export async function insertStaffAuditLogToPostgres(entry: StaffAuditLogEntry): Promise<boolean> {
  const pool = getPostgresPool();
  if (!pool) return false;
  try {
    await ensureOpsSchema(pool);
    await pool.query(
      `INSERT INTO ops_staff_audit_logs (
        id, actor_id, actor_role, action, target_collection, target_id, ip_hash, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      ON CONFLICT (id) DO NOTHING`,
      [
        entry.id,
        entry.actorId,
        entry.actorRole,
        entry.action,
        entry.targetCollection,
        entry.targetId,
        entry.ipHash,
        entry.createdAt,
      ],
    );
    return true;
  } catch (err) {
    console.warn(
      '[StaffAuditLog] PostgreSQL audit insert deferred:',
      err instanceof Error ? err.message : String(err),
    );
    return false;
  }
}

function buildStaffAuditEntry(input: {
  request?: Request;
  ip?: string;
  actorId?: string;
  actorRole: LeadStaffRole;
  action: StaffAuditAction;
  targetCollection: string;
  targetId: string;
}): StaffAuditLogEntry {
  const rawIp = input.ip || (input.request ? getClientIP(input.request) : 'unknown');
  return {
    id: `audit_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
    actorId: input.actorId || deriveStaffActorId(input.request, input.actorRole),
    actorRole: input.actorRole,
    action: input.action,
    targetCollection: input.targetCollection,
    targetId: input.targetId.slice(0, 240),
    ipHash: hashClientIp(rawIp),
    createdAt: new Date().toISOString(),
  };
}

function appendStaffAuditLogJsonl(entry: StaffAuditLogEntry): void {
  try {
    const filePath = getStaffAuditLogFilePath();
    fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(filePath), { recursive: true });
    fs.appendFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(entry) + '\n', 'utf8');
  } catch (err) {
    console.error('[StaffAuditLog] Failed to append audit entry:', err);
  }
}

/**
 * Appends an immutable DPDP Act compliance audit record for clinical PII access.
 * Writes synchronously to `${LEAD_DATA_DIR}/staff-audit-logs.jsonl` and mirrors
 * asynchronously to PostgreSQL `ops_staff_audit_logs` and Payload CMS.
 */
export function recordStaffAuditLog(input: {
  request?: Request;
  ip?: string;
  actorId?: string;
  actorRole: LeadStaffRole;
  action: StaffAuditAction;
  targetCollection: string;
  targetId: string;
}): StaffAuditLogEntry {
  const entry = buildStaffAuditEntry(input);
  appendStaffAuditLogJsonl(entry);

  void insertStaffAuditLogToPostgres(entry);

  syncAuditLogToPayloadCms(entry).catch((err) => {
    console.warn(
      '[StaffAuditLog] Payload CMS audit sync deferred:',
      err instanceof Error ? err.message : String(err),
    );
  });

  return entry;
}

/** Async variant that awaits PostgreSQL persistence while preserving local JSONL failsafe. */
export async function recordStaffAuditLogAsync(input: {
  request?: Request;
  ip?: string;
  actorId?: string;
  actorRole: LeadStaffRole;
  action: StaffAuditAction;
  targetCollection: string;
  targetId: string;
}): Promise<StaffAuditLogEntry> {
  const entry = buildStaffAuditEntry(input);
  appendStaffAuditLogJsonl(entry);
  await insertStaffAuditLogToPostgres(entry);

  syncAuditLogToPayloadCms(entry).catch((err) => {
    console.warn(
      '[StaffAuditLog] Payload CMS audit sync deferred:',
      err instanceof Error ? err.message : String(err),
    );
  });

  return entry;
}

/** Reads recent append-only audit entries newest-first (for admin review & tests). */
export function readStaffAuditLogs(limit = 200): StaffAuditLogEntry[] {
  try {
    const filePath = getStaffAuditLogFilePath();
    if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) return [];
    const lines = fs
      .readFileSync(/*turbopackIgnore: true*/ filePath, 'utf8')
      .split(/\r?\n/)
      .filter(Boolean);
    return lines
      .slice(-Math.max(1, limit))
      .reverse()
      .map((line) => JSON.parse(line) as StaffAuditLogEntry);
  } catch {
    return [];
  }
}

/** PostgreSQL-first audit log reader with JSONL fallback. */
export async function readStaffAuditLogsAsync(limit = 200): Promise<StaffAuditLogEntry[]> {
  const safeLimit = Math.max(1, Math.floor(limit));
  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      const res = await pool.query<{
        id: string;
        actor_id: string;
        actor_role: LeadStaffRole;
        action: StaffAuditAction;
        target_collection: string;
        target_id: string;
        ip_hash: string;
        created_at: string | Date;
      }>(
        `SELECT id, actor_id, actor_role, action, target_collection, target_id, ip_hash, created_at
         FROM ops_staff_audit_logs
         ORDER BY created_at DESC
         LIMIT $1`,
        [safeLimit],
      );
      return res.rows.map((row) => ({
        id: row.id,
        actorId: row.actor_id,
        actorRole: row.actor_role,
        action: row.action,
        targetCollection: row.target_collection,
        targetId: row.target_id,
        ipHash: row.ip_hash,
        createdAt:
          row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
      }));
    } catch (err) {
      console.warn(
        '[StaffAuditLog] PostgreSQL audit read failed; falling back to JSONL:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  return readStaffAuditLogs(safeLimit);
}
