import { NextResponse } from 'next/server';
import {
  LEAD_SESSION_COOKIE,
  LEAD_SESSION_TTL_SECONDS,
  createLeadSessionCookieValue,
  verifyAdminLeadRequestAsync,
  verifyLeadSessionCookieValue,
  verifyLeadToken,
} from '@/lib/leads/lead-auth';
import {
  CSRF_COOKIE_NAME,
  CSRF_HEADER_NAME,
  extractCookieFromHeader,
  generateCsrfToken,
} from '@/lib/auth/csrf';
import {
  revokeAllSessionsForRoleAsync,
  revokeSessionAsync,
} from '@/lib/auth/session-revocation';
import { getTotpSecretForRole, verifyTotpCode } from '@/lib/auth/totp';
import { getClientIP, rateLimitDistributed } from '@/lib/rate-limit';
import {
  clearAuthFailures,
  isIpLockedOut,
  recordAuthFailureAndCheckLockout,
  recordSecurityEvent,
} from '@/lib/security/abuse-telemetry';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

/**
 * GET /api/leads/session — checks whether the caller holds a valid, non-revoked staff session.
 * Preserves the exact JSON shape `{ authenticated: true, role }` / `{ authenticated: false }`
 * and ensures a double-submit `henotic_csrf_token` cookie is issued for authenticated sessions.
 */
export async function GET(request: Request) {
  const auth = await verifyAdminLeadRequestAsync(request);
  if (!auth.authorized || !auth.role) {
    return NextResponse.json({ authenticated: false }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const response = NextResponse.json(
    { authenticated: true, role: auth.role },
    { status: 200, headers: NO_STORE_HEADERS },
  );

  const existingCsrf = extractCookieFromHeader(
    request.headers.get('cookie') || '',
    CSRF_COOKIE_NAME,
  );
  const csrfToken = existingCsrf && existingCsrf.length >= 16 ? existingCsrf : generateCsrfToken();

  response.headers.set(CSRF_HEADER_NAME, csrfToken);
  if (!existingCsrf || existingCsrf.length < 16) {
    response.cookies.set(CSRF_COOKIE_NAME, csrfToken, {
      httpOnly: false,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: LEAD_SESSION_TTL_SECONDS,
    });
  }

  return response;
}

/**
 * POST /api/leads/session — validates a role token (plus RFC 6238 TOTP 2FA code when configured
 * for the role), enforces progressive IP lockout on failures, and issues:
 *   1. Signed HttpOnly `henotic_ops_session` cookie containing a revocable `jti`
 *   2. Non-HttpOnly double-submit `henotic_csrf_token` cookie
 */
export async function POST(request: Request) {
  const ip = getClientIP(request);

  const lockout = await isIpLockedOut(ip, 'staff_login');
  if (lockout.locked) {
    return NextResponse.json(
      {
        authenticated: false,
        error: 'Too many failed sign-in attempts. Please wait and try again later.',
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          'Retry-After': String(lockout.retryAfterSeconds),
        },
      },
    );
  }

  const limiter = await rateLimitDistributed(`staff-login:${ip}`, 15, 15 * 60_000);
  if (!limiter.success) {
    void recordSecurityEvent({
      eventType: 'rate_limit_exceeded',
      ip,
      route: '/api/leads/session',
    });
    return NextResponse.json(
      {
        authenticated: false,
        error: 'Too many sign-in attempts. Please try again later.',
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          'Retry-After': String(Math.max(1, Math.ceil((limiter.resetTime - Date.now()) / 1000))),
        },
      },
    );
  }

  let bodyToken = '';
  let totpCode = '';
  const body = await request.json().catch(() => null);
  if (body && typeof body === 'object') {
    const parsedBody = body as { token?: unknown; totpCode?: unknown; otp?: unknown };
    if (typeof parsedBody.token === 'string') {
      bodyToken = parsedBody.token.trim();
    }
    if (typeof parsedBody.totpCode === 'string') {
      totpCode = parsedBody.totpCode.trim();
    } else if (typeof parsedBody.otp === 'string') {
      totpCode = parsedBody.otp.trim();
    }
  }

  const headerToken = (request.headers.get('x-admin-token') || '').trim();
  const bearerToken = (request.headers.get('authorization') || '')
    .replace(/^Bearer\s+/i, '')
    .trim();
  const candidate = bodyToken || headerToken || bearerToken;

  const auth = verifyLeadToken(candidate);
  if (!auth.authorized || !auth.role) {
    await recordAuthFailureAndCheckLockout(ip, 'staff_login');
    await recordSecurityEvent({
      eventType: 'auth_failure',
      ip,
      route: '/api/leads/session',
      detail: { reason: 'invalid_token' },
    });
    return NextResponse.json(
      {
        authenticated: false,
        error:
          'Invalid operations token. Check ADMIN_EXPORT_TOKEN, COORDINATOR_TOKEN, or PHLEBOTOMY_DISPATCH_TOKEN.',
      },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const totpSecret = getTotpSecretForRole(auth.role);
  if (totpSecret) {
    if (!totpCode) {
      return NextResponse.json(
        {
          authenticated: false,
          totpRequired: true,
          error: '6-digit authenticator code (2FA) is required for this role.',
        },
        { status: 401, headers: NO_STORE_HEADERS },
      );
    }

    const totpOk = verifyTotpCode(totpSecret, totpCode);
    if (!totpOk) {
      await recordAuthFailureAndCheckLockout(ip, 'staff_login');
      await recordSecurityEvent({
        eventType: 'totp_failure',
        severity: 'high',
        ip,
        route: '/api/leads/session',
        actorRole: auth.role,
      });
      return NextResponse.json(
        {
          authenticated: false,
          totpRequired: true,
          error: 'Invalid or expired 6-digit authenticator code.',
        },
        { status: 401, headers: NO_STORE_HEADERS },
      );
    }
  }

  const cookieValue = createLeadSessionCookieValue(auth.role);
  if (!cookieValue) {
    return NextResponse.json(
      {
        authenticated: false,
        error: 'Session signing is not configured on this server.',
      },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  await clearAuthFailures(ip, 'staff_login');
  const csrfToken = generateCsrfToken();

  const response = NextResponse.json(
    { authenticated: true, role: auth.role },
    { status: 200, headers: NO_STORE_HEADERS },
  );

  response.headers.set(CSRF_HEADER_NAME, csrfToken);

  response.cookies.set(LEAD_SESSION_COOKIE, cookieValue, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: LEAD_SESSION_TTL_SECONDS,
  });

  response.cookies.set(CSRF_COOKIE_NAME, csrfToken, {
    httpOnly: false,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: LEAD_SESSION_TTL_SECONDS,
  });

  return response;
}

/**
 * DELETE /api/leads/session — immediately revokes the session `jti` (and optionally all
 * sessions for the role when `?all=1`) and clears both session & CSRF cookies.
 * `request` stays optional for direct unit-test invocation compatibility.
 */
export async function DELETE(request?: Request) {
  if (request) {
    const cookieHeader = request.headers.get('cookie') || '';
    const rawSession = extractCookieFromHeader(cookieHeader, LEAD_SESSION_COOKIE);
    const verifiedCookie = rawSession ? verifyLeadSessionCookieValue(rawSession) : null;

    if (verifiedCookie?.authorized && verifiedCookie.role) {
      let revokeAll = false;
      try {
        revokeAll = new URL(request.url).searchParams.get('all') === '1';
      } catch {
        revokeAll = false;
      }

      if (revokeAll) {
        await revokeAllSessionsForRoleAsync(verifiedCookie.role, 'logout_all');
      } else if (verifiedCookie.jti) {
        await revokeSessionAsync({
          jti: verifiedCookie.jti,
          role: verifiedCookie.role,
          expiresAtMs: verifiedCookie.expiresAtMs || Date.now() + LEAD_SESSION_TTL_SECONDS * 1000,
          reason: 'logout',
        });
      }
    }
  }

  const response = NextResponse.json(
    { authenticated: false },
    { status: 200, headers: NO_STORE_HEADERS },
  );

  response.cookies.set(LEAD_SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });

  response.cookies.set(CSRF_COOKIE_NAME, '', {
    httpOnly: false,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });

  return response;
}
