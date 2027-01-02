import { getRedis } from '@/lib/cache/redis';
import { ensureOpsSchema, getPostgresPool, isPostgresConfigured } from '@/lib/db/postgres';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import type { LeadStaffRole } from '@/lib/leads/lead-validation';

const REDIS_JTI_PREFIX = 'henotic:revoked:jti:';
const REDIS_ROLE_BEFORE_PREFIX = 'henotic:revoked:role_before:';
const DEFAULT_TTL_SECONDS = 8 * 60 * 60;

const _revokedJtis = new Map<string, number>();
const _roleRevokedBefore = new Map<LeadStaffRole, number>();

function pruneExpiredRevocations(now = Date.now()): void {
  for (const [jti, expiresAtMs] of _revokedJtis) {
    if (expiresAtMs <= now) {
      _revokedJtis.delete(jti);
    }
  }
}

/**
 * Fast synchronous check against the in-process revocation cache.
 */
export function isSessionRevokedSync(
  jti?: string,
  role?: LeadStaffRole,
  issuedAtMs?: number,
): boolean {
  const now = Date.now();
  pruneExpiredRevocations(now);

  if (jti) {
    const exp = _revokedJtis.get(jti);
    if (exp && exp > now) return true;
  }

  if (role && typeof issuedAtMs === 'number') {
    const cutoff = _roleRevokedBefore.get(role);
    if (cutoff && issuedAtMs <= cutoff) return true;
  }

  return false;
}

/**
 * Revokes a single signed session cookie `jti` across memory, Redis, and PostgreSQL.
 */
export async function revokeSessionAsync(params: {
  jti: string;
  role: LeadStaffRole;
  expiresAtMs: number;
  reason?: string;
}): Promise<void> {
  const cleanJti = (params.jti || '').trim();
  if (!cleanJti) return;

  const now = Date.now();
  const expiresAtMs = Math.max(now + 60_000, params.expiresAtMs || now + DEFAULT_TTL_SECONDS * 1000);
  const ttlSeconds = Math.max(60, Math.ceil((expiresAtMs - now) / 1000));
  const reason = (params.reason || 'logout').slice(0, 120);

  _revokedJtis.set(cleanJti, expiresAtMs);

  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(`${REDIS_JTI_PREFIX}${cleanJti}`, '1', { ex: ttlSeconds });
    } catch {
      // Non-fatal; PG & memory remain updated
    }
  }

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        await pool.query(
          `INSERT INTO ops_revoked_sessions (jti, role, expires_at, reason)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (jti) DO NOTHING`,
          [cleanJti, params.role, new Date(expiresAtMs).toISOString(), reason],
        );
      }
    } catch {
      // Non-fatal
    }
  }

  void recordSecurityEvent({
    eventType: 'session_revoked',
    severity: 'info',
    actorRole: params.role,
    detail: { reason },
  });
}

/**
 * Revokes ALL active cookie sessions for a given staff role issued at or before `Date.now()`.
 */
export async function revokeAllSessionsForRoleAsync(
  role: LeadStaffRole,
  reason = 'revoke_all_sessions',
): Promise<number> {
  const cutoff = Date.now();
  const expiresAtMs = cutoff + DEFAULT_TTL_SECONDS * 1000;
  _roleRevokedBefore.set(role, cutoff);

  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(`${REDIS_ROLE_BEFORE_PREFIX}${role}`, String(cutoff), {
        ex: DEFAULT_TTL_SECONDS,
      });
    } catch {
      // Non-fatal
    }
  }

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        await pool.query(
          `INSERT INTO ops_revoked_sessions (jti, role, expires_at, reason)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (jti) DO NOTHING`,
          [
            `role_before:${role}:${cutoff}`,
            role,
            new Date(expiresAtMs).toISOString(),
            reason.slice(0, 120),
          ],
        );
      }
    } catch {
      // Non-fatal
    }
  }

  void recordSecurityEvent({
    eventType: 'session_revoked',
    severity: 'warn',
    actorRole: role,
    detail: { reason, scope: 'all_role_sessions', cutoff },
  });

  return cutoff;
}

/**
 * Distributed revocation check across memory -> Redis -> PostgreSQL.
 * Hydrates the local in-process cache on hit so repeated checks stay fast.
 */
export async function isSessionRevokedAsync(
  jti?: string,
  role?: LeadStaffRole,
  issuedAtMs?: number,
): Promise<boolean> {
  if (isSessionRevokedSync(jti, role, issuedAtMs)) {
    return true;
  }

  const redis = getRedis();
  if (redis) {
    try {
      if (jti) {
        const hit = await redis.get<string>(`${REDIS_JTI_PREFIX}${jti}`);
        if (hit !== null && hit !== undefined) {
          _revokedJtis.set(jti, Date.now() + DEFAULT_TTL_SECONDS * 1000);
          return true;
        }
      }
      if (role && typeof issuedAtMs === 'number') {
        const rawCutoff = await redis.get<string | number>(`${REDIS_ROLE_BEFORE_PREFIX}${role}`);
        const cutoff = Number(rawCutoff);
        if (Number.isFinite(cutoff) && cutoff > 0) {
          _roleRevokedBefore.set(role, cutoff);
          if (issuedAtMs <= cutoff) return true;
        }
      }
    } catch {
      // Fall through to PostgreSQL
    }
  }

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        if (jti) {
          const res = await pool.query<{ expires_at: string | Date }>(
            `SELECT expires_at FROM ops_revoked_sessions WHERE jti = $1 AND expires_at > NOW() LIMIT 1`,
            [jti],
          );
          if (res.rows.length > 0) {
            const exp = new Date(res.rows[0].expires_at).getTime();
            _revokedJtis.set(jti, Number.isFinite(exp) ? exp : Date.now() + DEFAULT_TTL_SECONDS * 1000);
            return true;
          }
        }
        if (role && typeof issuedAtMs === 'number') {
          const res = await pool.query<{ jti: string }>(
            `SELECT jti FROM ops_revoked_sessions
             WHERE role = $1 AND jti LIKE $2 AND expires_at > NOW()
             ORDER BY revoked_at DESC LIMIT 1`,
            [role, `role_before:${role}:%`],
          );
          if (res.rows.length > 0) {
            const parsedCutoff = Number(res.rows[0].jti.split(':').pop());
            if (Number.isFinite(parsedCutoff) && parsedCutoff > 0) {
              _roleRevokedBefore.set(role, parsedCutoff);
              if (issuedAtMs <= parsedCutoff) return true;
            }
          }
        }
      }
    } catch {
      // Fail open to memory/Redis on transient DB blip
    }
  }

  return false;
}

/** Clears in-process revocation maps (for unit tests). */
export function resetSessionRevocationStoreForTests(): void {
  _revokedJtis.clear();
  _roleRevokedBefore.clear();
}
