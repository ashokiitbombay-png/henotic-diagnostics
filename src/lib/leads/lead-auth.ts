import crypto from 'crypto';
import { timingSafeCompare } from '@/lib/webhook/security';
import { isSessionRevokedAsync, isSessionRevokedSync } from '@/lib/auth/session-revocation';
import { extractCookieFromHeader } from '@/lib/auth/csrf';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import type { LeadStaffRole } from './lead-validation';

export type LeadAuthMethod = 'header_token' | 'cookie' | 'query_token';

export interface LeadAuthResult {
  authorized: boolean;
  role?: LeadStaffRole;
  authMethod?: LeadAuthMethod;
  jti?: string;
  issuedAtMs?: number;
  expiresAtMs?: number;
  rejectedReason?: string;
}

export const LEAD_SESSION_COOKIE = 'henotic_ops_session';
export const LEAD_SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours

const DEV_FALLBACK_ADMIN_TOKEN = 'henotic_admin_lead_export';
const DEV_FALLBACK_SESSION_SECRET = 'henotic_dev_session_secret';

function getExpectedTokenForRole(role: LeadStaffRole): string {
  switch (role) {
    case 'admin':
      return (
        process.env.ADMIN_EXPORT_TOKEN ||
        (process.env.NODE_ENV === 'development' ? DEV_FALLBACK_ADMIN_TOKEN : '')
      );
    case 'front_desk_coordinator':
      return process.env.COORDINATOR_TOKEN || '';
    case 'phlebotomy_dispatch':
      return process.env.PHLEBOTOMY_DISPATCH_TOKEN || '';
  }
}

function getSessionSigningSecret(): string {
  return (
    process.env.PAYLOAD_SECRET ||
    process.env.ADMIN_EXPORT_TOKEN ||
    (process.env.NODE_ENV === 'development' ? DEV_FALLBACK_SESSION_SECRET : '')
  );
}

function computeTokenFingerprint(expectedToken: string): string {
  return crypto.createHash('sha256').update(expectedToken).digest('hex').slice(0, 12);
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
}

function isLegacyQueryTokenDisallowed(): boolean {
  return (
    process.env.NODE_ENV === 'production' &&
    process.env.ALLOW_LEGACY_QUERY_TOKEN !== 'true'
  );
}

/**
 * Verifies a raw staff API token against configured role tokens using constant-time comparison.
 */
export function verifyLeadToken(candidate: string): LeadAuthResult {
  const trimmed = (candidate || '').trim();
  if (!trimmed) return { authorized: false };

  const roles: readonly LeadStaffRole[] = [
    'admin',
    'front_desk_coordinator',
    'phlebotomy_dispatch',
  ];

  for (const role of roles) {
    const expected = getExpectedTokenForRole(role);
    if (expected && timingSafeCompare(trimmed, expected)) {
      return { authorized: true, role };
    }
  }

  return { authorized: false };
}

/**
 * Creates an HMAC-SHA256 signed session cookie value bound to:
 *   - Role's current token fingerprint (rotating token invalidates existing cookies)
 *   - Unique `jti` session ID (supports immediate single-session logout revocation)
 *   - `i` issued-at timestamp (supports instant "revoke all sessions" for a role)
 */
export function createLeadSessionCookieValue(role: LeadStaffRole): string | null {
  const secret = getSessionSigningSecret();
  const expectedToken = getExpectedTokenForRole(role);
  if (!secret || !expectedToken) return null;

  const now = Date.now();
  const payload = {
    r: role,
    i: now,
    e: now + LEAD_SESSION_TTL_SECONDS * 1000,
    fp: computeTokenFingerprint(expectedToken),
    jti: crypto.randomUUID(),
  };

  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encoded, secret);
  return `${encoded}.${sig}`;
}

/**
 * Verifies an HMAC-SHA256 signed `henotic_ops_session` cookie value synchronously,
 * including an in-process check against revoked `jti` and role revocation cutoffs.
 */
export function verifyLeadSessionCookieValue(rawCookieValue: string): LeadAuthResult {
  const value = (rawCookieValue || '').trim();
  if (!value) return { authorized: false };

  const dotIdx = value.indexOf('.');
  if (dotIdx <= 0 || dotIdx === value.length - 1) return { authorized: false };

  const encoded = value.slice(0, dotIdx);
  const sig = value.slice(dotIdx + 1);
  if (!encoded || !sig) return { authorized: false };

  const secret = getSessionSigningSecret();
  if (!secret) return { authorized: false };

  const expectedSig = signPayload(encoded, secret);
  if (!timingSafeCompare(sig, expectedSig)) return { authorized: false };

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      r?: unknown;
      i?: unknown;
      e?: unknown;
      fp?: unknown;
      jti?: unknown;
    };

    const role = parsed.r;
    if (
      role !== 'admin' &&
      role !== 'front_desk_coordinator' &&
      role !== 'phlebotomy_dispatch'
    ) {
      return { authorized: false };
    }

    if (typeof parsed.e !== 'number' || Date.now() >= parsed.e) {
      return { authorized: false };
    }

    const expectedToken = getExpectedTokenForRole(role);
    if (!expectedToken) return { authorized: false };

    const expectedFp = computeTokenFingerprint(expectedToken);
    if (typeof parsed.fp !== 'string' || !timingSafeCompare(parsed.fp, expectedFp)) {
      return { authorized: false };
    }

    const jti = typeof parsed.jti === 'string' && parsed.jti.trim() ? parsed.jti.trim() : undefined;
    const issuedAtMs = typeof parsed.i === 'number' && Number.isFinite(parsed.i) ? parsed.i : undefined;

    if (isSessionRevokedSync(jti, role, issuedAtMs)) {
      return { authorized: false, rejectedReason: 'session_revoked' };
    }

    return {
      authorized: true,
      role,
      authMethod: 'cookie',
      jti,
      issuedAtMs,
      expiresAtMs: parsed.e,
    };
  } catch {
    return { authorized: false };
  }
}

/**
 * Authenticates protected staff routes in order:
 *   1. `x-admin-token` header
 *   2. `Authorization: Bearer <token>` header
 *   3. `henotic_ops_session` HttpOnly signed cookie
 *   4. `?token=<token>` query param (only when `allowQueryToken: true`; disabled in production
 *      unless `ALLOW_LEGACY_QUERY_TOKEN=true` to prevent credential leakage in logs/referers)
 */
export function verifyAdminLeadRequest(
  request: Request,
  options: { allowQueryToken?: boolean } = {},
): LeadAuthResult {
  const headerToken = (request.headers.get('x-admin-token') || '').trim();
  if (headerToken) {
    const res = verifyLeadToken(headerToken);
    return res.authorized ? { ...res, authMethod: 'header_token' } : res;
  }

  const authHeader = (request.headers.get('authorization') || '').trim();
  const bearerToken = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (bearerToken) {
    const res = verifyLeadToken(bearerToken);
    return res.authorized ? { ...res, authMethod: 'header_token' } : res;
  }

  const cookieHeader = request.headers.get('cookie') || '';
  const sessionCookie = extractCookieFromHeader(cookieHeader, LEAD_SESSION_COOKIE);
  if (sessionCookie) {
    const cookieResult = verifyLeadSessionCookieValue(sessionCookie);
    if (cookieResult.authorized) return cookieResult;
    if (cookieResult.rejectedReason === 'session_revoked') {
      return cookieResult;
    }
  }

  if (options.allowQueryToken) {
    let queryToken = '';
    let routePath = '';
    try {
      const url = new URL(request.url);
      queryToken = (url.searchParams.get('token') || '').trim();
      routePath = url.pathname;
    } catch {
      queryToken = '';
    }
    if (queryToken) {
      if (isLegacyQueryTokenDisallowed()) {
        const ip =
          request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
          request.headers.get('x-real-ip') ||
          'unknown';
        void recordSecurityEvent({
          eventType: 'query_token_blocked',
          severity: 'high',
          ip,
          route: routePath,
          detail: { reason: 'query_token_disallowed_in_production' },
        });
        return {
          authorized: false,
          rejectedReason: 'query_token_disallowed_in_production',
        };
      }
      const res = verifyLeadToken(queryToken);
      return res.authorized ? { ...res, authMethod: 'query_token' } : res;
    }
  }

  return { authorized: false };
}

/**
 * Async variant of `verifyAdminLeadRequest` that also checks distributed session
 * revocation in Redis & PostgreSQL for cookie-authenticated sessions.
 */
export async function verifyAdminLeadRequestAsync(
  request: Request,
  options: { allowQueryToken?: boolean } = {},
): Promise<LeadAuthResult> {
  const result = verifyAdminLeadRequest(request, options);
  if (!result.authorized || result.authMethod !== 'cookie') {
    return result;
  }

  const revoked = await isSessionRevokedAsync(result.jti, result.role, result.issuedAtMs);
  if (revoked) {
    return {
      authorized: false,
      rejectedReason: 'session_revoked',
    };
  }

  return result;
}

/**
 * Checks whether a given role satisfies a required list of allowed roles.
 */
export function hasLeadRole(
  role: LeadStaffRole | undefined,
  allowed: readonly LeadStaffRole[],
): boolean {
  return Boolean(role && allowed.includes(role));
}
