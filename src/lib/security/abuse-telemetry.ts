import crypto from 'crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getRedis, isLocalRedisAdapter } from '@/lib/cache/redis';
import { ensureOpsSchema, getPostgresPool, isPostgresConfigured } from '@/lib/db/postgres';

export type SecurityEventType =
  | 'rate_limit_exceeded'
  | 'auth_failure'
  | 'totp_failure'
  | 'csrf_rejected'
  | 'csp_violation'
  | 'query_token_blocked'
  | 'session_revoked'
  | 'honeypot_triggered'
  | 'ip_locked_out';

export type SecurityEventSeverity = 'info' | 'warn' | 'high';

export interface SecurityEventRecord {
  id: string;
  eventType: SecurityEventType;
  severity: SecurityEventSeverity;
  ipHash?: string;
  route?: string;
  actorRole?: string;
  detail?: Record<string, unknown>;
  createdAt: string;
}

export interface RecordSecurityEventInput {
  eventType: SecurityEventType;
  severity?: SecurityEventSeverity;
  ip?: string;
  route?: string;
  actorRole?: string;
  detail?: Record<string, unknown>;
}

const REDIS_SECURITY_EVENTS_KEY = 'henotic:security:events';
const MAX_EVENTS_BUFFER = 200;
const SECURITY_EVENTS_TTL_SECONDS = 24 * 60 * 60;
const DEFAULT_MAX_FAILURES = 5;
const DEFAULT_FAILURE_WINDOW_MS = 15 * 60_000;
const DEFAULT_LOCKOUT_MS = 15 * 60_000;

const _memoryEvents: SecurityEventRecord[] = [];
const _failureWindows = new Map<string, { count: number; resetAtMs: number }>();
const _lockouts = new Map<string, number>();

function getIpSalt(): string {
  return (
    process.env.PAYLOAD_SECRET ||
    process.env.ADMIN_EXPORT_TOKEN ||
    'henotic-ip-salt'
  );
}

/**
 * Computes a privacy-preserving HMAC-SHA256 IP fingerprint (16 hex chars).
 * Raw client IPs are never persisted in `ops_security_events` or JSONL logs.
 */
export function hashClientIp(ip: string): string {
  const clean = (ip || 'unknown').trim() || 'unknown';
  return crypto
    .createHmac('sha256', getIpSalt())
    .update(clean)
    .digest('hex')
    .slice(0, 16);
}

function getSecurityEventsFilePath(): string {
  const baseDir = (process.env.LEAD_DATA_DIR || '').trim() || path.join(process.cwd(), 'data');
  return path.join(baseDir, 'security-events.jsonl');
}

function sanitizeDetail(detail?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!detail || typeof detail !== 'object') return undefined;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(detail).slice(0, 16)) {
    const safeKey = String(key).slice(0, 64);
    if (typeof value === 'string') {
      out[safeKey] = value.slice(0, 300);
    } else if (typeof value === 'number' || typeof value === 'boolean' || value === null) {
      out[safeKey] = value;
    } else if (Array.isArray(value)) {
      out[safeKey] = value.slice(0, 10).map((item) => String(item).slice(0, 100));
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function appendToMemoryBuffer(record: SecurityEventRecord): void {
  _memoryEvents.unshift(record);
  if (_memoryEvents.length > MAX_EVENTS_BUFFER) {
    _memoryEvents.length = MAX_EVENTS_BUFFER;
  }
}

function appendToJsonl(record: SecurityEventRecord): void {
  try {
    const filePath = getSecurityEventsFilePath();
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.appendFileSync(filePath, `${JSON.stringify(record)}\n`, 'utf8');
  } catch {
    // Non-fatal fallback
  }
}

function defaultSeverityForType(eventType: SecurityEventType): SecurityEventSeverity {
  switch (eventType) {
    case 'ip_locked_out':
    case 'csrf_rejected':
    case 'totp_failure':
    case 'query_token_blocked':
      return 'high';
    case 'csp_violation':
    case 'session_revoked':
      return 'info';
    default:
      return 'warn';
  }
}

/**
 * Records a structured security telemetry event safely (never throws) across:
 *   1. In-memory ring buffer (fast local visibility & tests)
 *   2. PostgreSQL `ops_security_events` when `DATABASE_URL` is configured
 *   3. Redis list `henotic:security:events` when Redis is configured
 *   4. JSONL `${LEAD_DATA_DIR}/security-events.jsonl` fallback when PostgreSQL is unconfigured
 */
export async function recordSecurityEvent(
  input: RecordSecurityEventInput,
): Promise<SecurityEventRecord> {
  const record: SecurityEventRecord = {
    id: `sec_${crypto.randomUUID()}`,
    eventType: input.eventType,
    severity: input.severity ?? defaultSeverityForType(input.eventType),
    ipHash: input.ip ? hashClientIp(input.ip) : undefined,
    route: input.route ? String(input.route).slice(0, 180) : undefined,
    actorRole: input.actorRole ? String(input.actorRole).slice(0, 48) : undefined,
    detail: sanitizeDetail(input.detail),
    createdAt: new Date().toISOString(),
  };

  appendToMemoryBuffer(record);

  const redis = getRedis();
  if (redis) {
    try {
      await redis.lpush(REDIS_SECURITY_EVENTS_KEY, JSON.stringify(record));
      await redis.ltrim(REDIS_SECURITY_EVENTS_KEY, 0, MAX_EVENTS_BUFFER - 1);
      await redis.expire(REDIS_SECURITY_EVENTS_KEY, SECURITY_EVENTS_TTL_SECONDS);
    } catch {
      // Non-fatal telemetry error
    }
  }

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        await pool.query(
          `INSERT INTO ops_security_events (id, event_type, severity, ip_hash, route, actor_role, detail, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
           ON CONFLICT (id) DO NOTHING`,
          [
            record.id,
            record.eventType,
            record.severity,
            record.ipHash ?? null,
            record.route ?? null,
            record.actorRole ?? null,
            record.detail ? JSON.stringify(record.detail) : null,
            record.createdAt,
          ],
        );
      }
    } catch {
      appendToJsonl(record);
    }
  } else {
    appendToJsonl(record);
  }

  return record;
}

/**
 * Checks whether a hashed client IP is currently locked out for a given scope.
 */
export async function isIpLockedOut(
  ip: string,
  scope: string,
): Promise<{ locked: boolean; retryAfterSeconds: number }> {
  const ipHash = hashClientIp(ip);
  const lockKey = `rl:seclock:${scope}:${ipHash}`;
  const now = Date.now();

  const memUntil = _lockouts.get(lockKey);
  if (memUntil && memUntil > now) {
    return {
      locked: true,
      retryAfterSeconds: Math.max(1, Math.ceil((memUntil - now) / 1000)),
    };
  }
  if (memUntil && memUntil <= now) {
    _lockouts.delete(lockKey);
  }

  const redis = getRedis();
  if (redis) {
    try {
      const raw = await redis.get<number | string>(lockKey);
      if (raw !== null && raw !== undefined) {
        const untilMs = Number(raw);
        if (Number.isFinite(untilMs) && untilMs > now) {
          _lockouts.set(lockKey, untilMs);
          return {
            locked: true,
            retryAfterSeconds: Math.max(1, Math.ceil((untilMs - now) / 1000)),
          };
        }
      }
    } catch {
      // Fall through to in-memory state
    }
  }

  return { locked: false, retryAfterSeconds: 0 };
}

/**
 * Increments authentication failure counters for `(scope, ipHash)` and triggers
 * a temporary progressive lockout when `maxFailures` is reached within `windowMs`.
 */
export async function recordAuthFailureAndCheckLockout(
  ip: string,
  scope: string,
  opts?: { maxFailures?: number; windowMs?: number; lockoutMs?: number },
): Promise<{ locked: boolean; retryAfterSeconds: number; failures: number }> {
  const maxFailures = Math.max(1, opts?.maxFailures ?? DEFAULT_MAX_FAILURES);
  const windowMs = Math.max(1000, opts?.windowMs ?? DEFAULT_FAILURE_WINDOW_MS);
  const lockoutMs = Math.max(1000, opts?.lockoutMs ?? DEFAULT_LOCKOUT_MS);
  const ipHash = hashClientIp(ip);
  const failKey = `rl:secfail:${scope}:${ipHash}`;
  const lockKey = `rl:seclock:${scope}:${ipHash}`;
  const now = Date.now();

  let failures = 0;
  let usedRedis = false;
  const redis = getRedis();

  if (redis) {
    try {
      const next = await redis.incr(failKey);
      failures = Number(next);
      if (failures === 1) {
        if (isLocalRedisAdapter(redis)) {
          await redis.pexpire(failKey, windowMs);
        } else {
          await redis.expire(failKey, Math.max(1, Math.ceil(windowMs / 1000)));
        }
      }
      usedRedis = true;
    } catch {
      usedRedis = false;
    }
  }

  if (!usedRedis) {
    const existing = _failureWindows.get(failKey);
    if (!existing || existing.resetAtMs <= now) {
      failures = 1;
      _failureWindows.set(failKey, { count: 1, resetAtMs: now + windowMs });
    } else {
      existing.count += 1;
      failures = existing.count;
    }
  }

  if (failures >= maxFailures) {
    const untilMs = now + lockoutMs;
    _lockouts.set(lockKey, untilMs);
    if (redis) {
      try {
        await redis.set(lockKey, String(untilMs), {
          ex: Math.max(1, Math.ceil(lockoutMs / 1000)),
        });
      } catch {
        // Memory lockout still active
      }
    }
    await recordSecurityEvent({
      eventType: 'ip_locked_out',
      severity: 'high',
      ip,
      detail: { scope, failures, lockoutSeconds: Math.ceil(lockoutMs / 1000) },
    });
    return {
      locked: true,
      retryAfterSeconds: Math.max(1, Math.ceil(lockoutMs / 1000)),
      failures,
    };
  }

  return { locked: false, retryAfterSeconds: 0, failures };
}

/**
 * Clears accumulated authentication failure counters after a successful sign-in/OTP verification.
 */
export async function clearAuthFailures(ip: string, scope: string): Promise<void> {
  const ipHash = hashClientIp(ip);
  const failKey = `rl:secfail:${scope}:${ipHash}`;
  const lockKey = `rl:seclock:${scope}:${ipHash}`;
  _failureWindows.delete(failKey);
  _lockouts.delete(lockKey);

  const redis = getRedis();
  if (redis) {
    try {
      await redis.del(failKey, lockKey);
    } catch {
      // Non-fatal
    }
  }
}

function summarizeEvents(events: SecurityEventRecord[]): Record<string, number> {
  const summary: Record<string, number> = {};
  for (const evt of events) {
    summary[evt.eventType] = (summary[evt.eventType] || 0) + 1;
  }
  return summary;
}

/**
 * Reads recent security telemetry events from PostgreSQL -> Redis -> JSONL/memory.
 */
export async function listRecentSecurityEventsAsync(limit = 100): Promise<{
  events: SecurityEventRecord[];
  summary: Record<string, number>;
  total: number;
}> {
  const safeLimit = Math.max(1, Math.min(200, Math.floor(limit)));

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        const res = await pool.query<{
          id: string;
          event_type: SecurityEventType;
          severity: SecurityEventSeverity;
          ip_hash: string | null;
          route: string | null;
          actor_role: string | null;
          detail: Record<string, unknown> | null;
          created_at: string | Date;
        }>(
          `SELECT id, event_type, severity, ip_hash, route, actor_role, detail, created_at
           FROM ops_security_events
           ORDER BY created_at DESC
           LIMIT $1`,
          [safeLimit],
        );
        const events: SecurityEventRecord[] = res.rows.map((row) => ({
          id: row.id,
          eventType: row.event_type,
          severity: row.severity,
          ipHash: row.ip_hash ?? undefined,
          route: row.route ?? undefined,
          actorRole: row.actor_role ?? undefined,
          detail: row.detail ?? undefined,
          createdAt:
            row.created_at instanceof Date
              ? row.created_at.toISOString()
              : String(row.created_at),
        }));
        return { events, summary: summarizeEvents(events), total: events.length };
      }
    } catch {
      // Fall through to Redis / JSONL / memory
    }
  }

  const redis = getRedis();
  if (redis) {
    try {
      const rows = await redis.lrange<SecurityEventRecord | string>(
        REDIS_SECURITY_EVENTS_KEY,
        0,
        safeLimit - 1,
      );
      if (rows.length > 0) {
        const events: SecurityEventRecord[] = [];
        for (const row of rows) {
          if (typeof row === 'string') {
            try {
              events.push(JSON.parse(row) as SecurityEventRecord);
            } catch {
              // skip malformed
            }
          } else if (row && typeof row === 'object') {
            events.push(row);
          }
        }
        if (events.length > 0) {
          return { events, summary: summarizeEvents(events), total: events.length };
        }
      }
    } catch {
      // Fall through to JSONL / memory
    }
  }

  try {
    const filePath = getSecurityEventsFilePath();
    if (fs.existsSync(filePath)) {
      const lines = fs
        .readFileSync(filePath, 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const parsed: SecurityEventRecord[] = [];
      for (let i = lines.length - 1; i >= 0 && parsed.length < safeLimit; i -= 1) {
        try {
          parsed.push(JSON.parse(lines[i]) as SecurityEventRecord);
        } catch {
          // skip corrupt line
        }
      }
      if (parsed.length > 0) {
        return { events: parsed, summary: summarizeEvents(parsed), total: parsed.length };
      }
    }
  } catch {
    // Fall through to memory ring buffer
  }

  const events = _memoryEvents.slice(0, safeLimit);
  return { events, summary: summarizeEvents(events), total: events.length };
}

/** Resets in-memory telemetry buffers and lockout maps (for unit tests). */
export function resetSecurityTelemetryForTests(): void {
  _memoryEvents.length = 0;
  _failureWindows.clear();
  _lockouts.clear();
}
