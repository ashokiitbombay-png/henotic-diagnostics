import crypto from 'crypto';
import { timingSafeCompare } from '@/lib/webhook/security';
import type { LeadStaffRole } from './lead-validation';

export interface LeadAuthResult {
  authorized: boolean;
  role?: LeadStaffRole;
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

function extractCookieValue(cookieHeader: string, cookieName: string): string {
  if (!cookieHeader) return '';
  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) continue;
    const name = part.slice(0, eqIndex).trim();
    if (name === cookieName) {
      const rawVal = part.slice(eqIndex + 1).trim();
      try {
        return decodeURIComponent(rawVal);
      } catch {
        return rawVal;
      }
    }
  }
  return '';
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
 * Creates an HMAC-SHA256 signed session cookie value bound to the role's current token fingerprint.
 * Rotating the role token in `.env.local` immediately invalidates existing cookies for that role.
 */
export function createLeadSessionCookieValue(role: LeadStaffRole): string | null {
  const secret = getSessionSigningSecret();
  const expectedToken = getExpectedTokenForRole(role);
  if (!secret || !expectedToken) return null;

  const payload = {
    r: role,
    e: Date.now() + LEAD_SESSION_TTL_SECONDS * 1000,
    fp: computeTokenFingerprint(expectedToken),
  };

  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encoded, secret);
  return `${encoded}.${sig}`;
}

/**
 * Verifies an HMAC-SHA256 signed `henotic_ops_session` cookie value.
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
      e?: unknown;
      fp?: unknown;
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

    return { authorized: true, role };
  } catch {
    return { authorized: false };
  }
}

/**
 * Authenticates protected `/api/leads/*` requests in order:
 *   1. `x-admin-token` header
 *   2. `Authorization: Bearer <token>` header
 *   3. `henotic_ops_session` HttpOnly signed cookie
 *   4. `?token=<token>` query param (only when `allowQueryToken: true`)
 */
export function verifyAdminLeadRequest(
  request: Request,
  options: { allowQueryToken?: boolean } = {},
): LeadAuthResult {
  const headerToken = (request.headers.get('x-admin-token') || '').trim();
  if (headerToken) {
    return verifyLeadToken(headerToken);
  }

  const authHeader = (request.headers.get('authorization') || '').trim();
  const bearerToken = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (bearerToken) {
    return verifyLeadToken(bearerToken);
  }

  const cookieHeader = request.headers.get('cookie') || '';
  const sessionCookie = extractCookieValue(cookieHeader, LEAD_SESSION_COOKIE);
  if (sessionCookie) {
    const cookieResult = verifyLeadSessionCookieValue(sessionCookie);
    if (cookieResult.authorized) return cookieResult;
  }

  if (options.allowQueryToken) {
    let queryToken = '';
    try {
      const url = new URL(request.url);
      queryToken = (url.searchParams.get('token') || '').trim();
    } catch {
      queryToken = '';
    }
    if (queryToken) {
      return verifyLeadToken(queryToken);
    }
  }

  return { authorized: false };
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
