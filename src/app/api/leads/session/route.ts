import { NextResponse } from 'next/server';
import {
  LEAD_SESSION_COOKIE,
  LEAD_SESSION_TTL_SECONDS,
  createLeadSessionCookieValue,
  verifyAdminLeadRequest,
  verifyLeadToken,
} from '@/lib/leads/lead-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

/**
 * GET /api/leads/session — checks whether the caller holds a valid staff session or token.
 */
export async function GET(request: Request) {
  const auth = verifyAdminLeadRequest(request);
  if (!auth.authorized || !auth.role) {
    return NextResponse.json({ authenticated: false }, { status: 200, headers: NO_STORE_HEADERS });
  }
  return NextResponse.json(
    { authenticated: true, role: auth.role },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}

/**
 * POST /api/leads/session — validates a role token and issues a signed HttpOnly session cookie.
 */
export async function POST(request: Request) {
  let bodyToken = '';
  const body = await request.json().catch(() => null);
  if (body && typeof body === 'object' && typeof (body as { token?: unknown }).token === 'string') {
    bodyToken = (body as { token: string }).token.trim();
  }

  const headerToken = (request.headers.get('x-admin-token') || '').trim();
  const bearerToken = (request.headers.get('authorization') || '')
    .replace(/^Bearer\s+/i, '')
    .trim();
  const candidate = bodyToken || headerToken || bearerToken;

  const auth = verifyLeadToken(candidate);
  if (!auth.authorized || !auth.role) {
    return NextResponse.json(
      {
        authenticated: false,
        error:
          'Invalid operations token. Check ADMIN_EXPORT_TOKEN, COORDINATOR_TOKEN, or PHLEBOTOMY_DISPATCH_TOKEN.',
      },
      { status: 401, headers: NO_STORE_HEADERS },
    );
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

  const response = NextResponse.json(
    { authenticated: true, role: auth.role },
    { status: 200, headers: NO_STORE_HEADERS },
  );

  response.cookies.set(LEAD_SESSION_COOKIE, cookieValue, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: LEAD_SESSION_TTL_SECONDS,
  });

  return response;
}

/**
 * DELETE /api/leads/session — clears the signed HttpOnly staff session cookie.
 */
export async function DELETE() {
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

  return response;
}
