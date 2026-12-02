import { NextRequest, NextResponse } from 'next/server';
import { getClientIP, rateLimitDistributed } from '@/lib/rate-limit';
import { timingSafeCompare } from '@/lib/webhook/security';
import {
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_WHATSAPP,
  getAlertConfigurationHealth,
  sendBookingAlerts,
} from '@/lib/notifications/booking-alerts';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function authorizeAdminRequest(request: NextRequest) {
  const configuredToken =
    process.env.ADMIN_TASK_TOKEN ||
    process.env.ADMIN_EXPORT_TOKEN ||
    (process.env.NODE_ENV === 'development' ? 'henotic_admin_lead_export' : '');

  if (!configuredToken) {
    return { configured: false as const, authorized: false as const };
  }

  const authHeader = request.headers.get('authorization') || '';
  const bearer = authHeader.replace(/^Bearer\s+/i, '');
  const headerToken = request.headers.get('x-admin-token') || bearer;

  if (!headerToken || !timingSafeCompare(headerToken, configuredToken)) {
    return { configured: true as const, authorized: false as const };
  }

  return { configured: true as const, authorized: true as const };
}

async function verifyMetaTokenMetadata() {
  const token = (process.env.WHATSAPP_API_TOKEN || process.env.WHATSAPP_ACCESS_TOKEN || '').trim();
  if (!token) return null;

  try {
    const url = `https://graph.facebook.com/v21.0/debug_token?input_token=${encodeURIComponent(
      token
    )}&access_token=${encodeURIComponent(token)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const json = await res.json().catch(() => ({}));
    const data = json?.data;
    if (!data) {
      return {
        checked: true,
        isValid: false,
        error: json?.error?.message || `HTTP ${res.status}`,
      };
    }

    const expiresAt = typeof data.expires_at === 'number' && data.expires_at > 0 ? data.expires_at : null;
    const expiresAtIso = expiresAt ? new Date(expiresAt * 1000).toISOString() : null;
    const msLeft = expiresAt ? expiresAt * 1000 - Date.now() : null;

    return {
      checked: true,
      isValid: Boolean(data.is_valid),
      type: data.type || null,
      appId: data.app_id || null,
      application: data.application || null,
      expiresAtIso,
      isExpiringSoon: msLeft !== null && msLeft < 72 * 3600 * 1000,
      scopes: Array.isArray(data.scopes) ? data.scopes : [],
    };
  } catch (err) {
    return {
      checked: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function GET(request: NextRequest) {
  const auth = authorizeAdminRequest(request);
  if (!auth.configured) {
    return NextResponse.json(
      { error: 'Admin alert diagnostics token not configured' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const health = getAlertConfigurationHealth();
  const verifyToken = request.nextUrl.searchParams.get('verifyToken') === '1';
  const tokenDiagnostics = verifyToken ? await verifyMetaTokenMetadata() : null;

  return NextResponse.json(
    {
      ok: true,
      health,
      ...(tokenDiagnostics ? { whatsappToken: tokenDiagnostics } : {}),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  const auth = authorizeAdminRequest(request);
  if (!auth.configured) {
    return NextResponse.json(
      { error: 'Admin alert diagnostics token not configured' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const ip = getClientIP(request);
  const limiter = await rateLimitDistributed(`admin-alert-test:${ip}`, 5, 60_000);
  if (!limiter.success) {
    return NextResponse.json(
      { error: 'Too many alert test requests. Please wait a minute.' },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          'Retry-After': String(Math.ceil((limiter.resetTime - Date.now()) / 1000)),
        },
      }
    );
  }

  const body = await request.json().catch(() => ({}));
  const channels = Array.isArray(body?.channels) ? body.channels : ['email', 'whatsapp'];
  const testName =
    typeof body?.testName === 'string' && body.testName.trim()
      ? body.testName.trim().slice(0, 80)
      : 'Henotic Diagnostics Test Patient';
  const testService =
    typeof body?.testService === 'string' && body.testService.trim()
      ? body.testService.trim().slice(0, 120)
      : '3.0T MRI Brain Scan (Alert Verification)';

  const appointmentId = `TEST-${Date.now().toString(36).toUpperCase().slice(-5)}`;
  const alerts = await sendBookingAlerts({
    appointmentId,
    name: testName,
    phone: DEFAULT_ADMIN_WHATSAPP,
    service: testService,
    location: 'Kharghar Flagship Center',
    date: new Date().toISOString().slice(0, 10),
    time: 'Immediate Verification',
    price: 4500,
    channel: 'direct_modal',
    source: '/api/admin/alerts/test',
    notes: `Requested channels: ${channels.join(', ')}`,
    isTest: true,
    skipPatientNotifications: true,
  });

  return NextResponse.json(
    {
      ok: true,
      targets: {
        adminEmail: process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL,
        adminWhatsApp: process.env.WHATSAPP_ADMIN_PHONE || DEFAULT_ADMIN_WHATSAPP,
      },
      health: getAlertConfigurationHealth(),
      alerts,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
