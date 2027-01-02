import crypto from 'crypto';
import { timingSafeCompare } from '@/lib/webhook/security';

export const CSRF_COOKIE_NAME = 'henotic_csrf_token';
export const CSRF_HEADER_NAME = 'x-csrf-token';

/** Generates a 192-bit URL-safe CSRF double-submit token. */
export function generateCsrfToken(): string {
  return crypto.randomBytes(24).toString('base64url');
}

/** Safely extracts a cookie value by name from a raw `Cookie` header string. */
export function extractCookieFromHeader(cookieHeader: string, cookieName: string): string {
  if (!cookieHeader) return '';
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = part.slice(0, eqIdx).trim();
    if (name === cookieName) {
      const rawVal = part.slice(eqIdx + 1).trim();
      try {
        return decodeURIComponent(rawVal);
      } catch {
        return rawVal;
      }
    }
  }
  return '';
}

/** Returns true for state-changing HTTP methods requiring CSRF protection under cookie auth. */
export function isMutatingHttpMethod(method?: string): boolean {
  const upper = (method || 'GET').toUpperCase();
  return upper === 'POST' || upper === 'PUT' || upper === 'PATCH' || upper === 'DELETE';
}

/**
 * Verifies CSRF double-submit cookie + header + same-origin `Origin` check
 * for state-changing staff endpoints authenticated via the HttpOnly session cookie.
 *
 * Explicit header-token clients (`x-admin-token` / `Authorization: Bearer`) are CSRF-immune
 * and bypass this check automatically.
 */
export function verifyStaffCsrfRequest(
  request: Request,
  authMethod?: 'header_token' | 'cookie' | 'query_token',
): { ok: true } | { ok: false; reason: string } {
  if (!isMutatingHttpMethod(request.method)) {
    return { ok: true };
  }

  if (authMethod !== 'cookie') {
    return { ok: true };
  }

  const originHeader = (request.headers.get('origin') || '').trim();
  if (originHeader) {
    try {
      const originHost = new URL(originHeader).host.toLowerCase();
      const requestHost = new URL(request.url).host.toLowerCase();
      if (originHost && requestHost && originHost !== requestHost) {
        return { ok: false, reason: 'origin_mismatch' };
      }
    } catch {
      return { ok: false, reason: 'invalid_origin' };
    }
  }

  const cookieHeader = request.headers.get('cookie') || '';
  const cookieToken = extractCookieFromHeader(cookieHeader, CSRF_COOKIE_NAME).trim();
  const headerToken = (request.headers.get(CSRF_HEADER_NAME) || '').trim();

  if (!cookieToken || cookieToken.length < 16) {
    return { ok: false, reason: 'missing_csrf_cookie' };
  }
  if (!headerToken || headerToken.length < 16) {
    return { ok: false, reason: 'missing_csrf_header' };
  }
  if (!timingSafeCompare(cookieToken, headerToken)) {
    return { ok: false, reason: 'csrf_token_mismatch' };
  }

  return { ok: true };
}
