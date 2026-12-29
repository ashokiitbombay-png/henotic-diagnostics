import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getClientIP } from '@/lib/rate-limit';
import { getLeadDataPaths } from './lead-service';
import type { LeadStaffRole } from './lead-validation';

export type StaffAuditAction =
  | 'view_prescription'
  | 'export_leads_csv'
  | 'view_patient_lead'
  | 'verify_payment_utr';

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

/**
 * Appends an immutable DPDP Act compliance audit record for clinical PII access.
 * Writes synchronously to `${LEAD_DATA_DIR}/staff-audit-logs.jsonl` and optionally
 * mirrors asynchronously to Payload CMS `staff-audit-logs`.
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
  const rawIp = input.ip || (input.request ? getClientIP(input.request) : 'unknown');
  const entry: StaffAuditLogEntry = {
    id: `audit_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
    actorId: input.actorId || deriveStaffActorId(input.request, input.actorRole),
    actorRole: input.actorRole,
    action: input.action,
    targetCollection: input.targetCollection,
    targetId: input.targetId.slice(0, 240),
    ipHash: hashClientIp(rawIp),
    createdAt: new Date().toISOString(),
  };

  try {
    const filePath = getStaffAuditLogFilePath();
    fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(filePath), { recursive: true });
    fs.appendFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(entry) + '\n', 'utf8');
  } catch (err) {
    console.error('[StaffAuditLog] Failed to append audit entry:', err);
  }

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
