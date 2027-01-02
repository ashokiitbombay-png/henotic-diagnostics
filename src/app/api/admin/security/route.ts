import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth/rbac';
import { revokeAllSessionsForRoleAsync } from '@/lib/auth/session-revocation';
import {
  buildTotpUri,
  generateTotpSecret,
  isTotpEnforcedForRole,
} from '@/lib/auth/totp';
import { getRateLimitBackendInfo } from '@/lib/rate-limit';
import { listRecentSecurityEventsAsync } from '@/lib/security/abuse-telemetry';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';
import type { LeadStaffRole } from '@/lib/leads/lead-validation';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

const ALL_STAFF_ROLES: readonly LeadStaffRole[] = [
  'admin',
  'front_desk_coordinator',
  'phlebotomy_dispatch',
];

function isValidRole(value: unknown): value is LeadStaffRole {
  return (
    value === 'admin' ||
    value === 'front_desk_coordinator' ||
    value === 'phlebotomy_dispatch'
  );
}

/**
 * GET /api/admin/security — returns zero-trust posture snapshot + recent security telemetry.
 */
export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const limitParam = Number(request.nextUrl.searchParams.get('limit') || 100);
  const telemetry = await listRecentSecurityEventsAsync(
    Number.isFinite(limitParam) ? limitParam : 100,
  );

  return NextResponse.json(
    {
      ok: true,
      security: {
        cspMode: 'dual-tier-strict-nonce-admin',
        rateLimiter: getRateLimitBackendInfo(),
        totpEnforced: {
          admin: isTotpEnforcedForRole('admin'),
          front_desk_coordinator: isTotpEnforcedForRole('front_desk_coordinator'),
          phlebotomy_dispatch: isTotpEnforcedForRole('phlebotomy_dispatch'),
        },
        queryTokenDisabledInProd: process.env.ALLOW_LEGACY_QUERY_TOKEN !== 'true',
        csrfProtection: 'double-submit-cookie+origin',
      },
      events: telemetry.events,
      summary: telemetry.summary,
      total: telemetry.total,
    },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}

/**
 * POST /api/admin/security — admin security operations:
 *   - `{ action: 'revoke_all_sessions', role?: LeadStaffRole | 'all' }`
 *   - `{ action: 'generate_totp_setup', role?: LeadStaffRole }`
 */
export async function POST(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => null);
  const action = body && typeof body === 'object' ? (body as { action?: unknown }).action : '';

  if (action === 'revoke_all_sessions') {
    const requestedRole = (body as { role?: unknown }).role;
    const rolesToRevoke: readonly LeadStaffRole[] = isValidRole(requestedRole)
      ? [requestedRole]
      : ALL_STAFF_ROLES;

    let revokedBeforeMs = 0;
    for (const role of rolesToRevoke) {
      revokedBeforeMs = await revokeAllSessionsForRoleAsync(role, 'admin_emergency_revoke');
    }

    await recordStaffAuditLogAsync({
      request,
      actorRole: guard.role,
      action: 'revoke_all_sessions',
      targetCollection: 'ops-sessions',
      targetId: rolesToRevoke.join(','),
    });

    return NextResponse.json(
      {
        success: true,
        revokedRoles: [...rolesToRevoke],
        revokedBeforeMs,
      },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  if (action === 'generate_totp_setup') {
    const requestedRole = (body as { role?: unknown }).role;
    const role: LeadStaffRole = isValidRole(requestedRole) ? requestedRole : 'admin';
    const secret = generateTotpSecret(20);
    const envVarName =
      role === 'admin'
        ? 'ADMIN_TOTP_SECRET'
        : role === 'front_desk_coordinator'
          ? 'COORDINATOR_TOTP_SECRET'
          : 'PHLEBOTOMY_TOTP_SECRET';
    const otpauthUri = buildTotpUri({
      secret,
      accountName: `${role}@henoticdiagnostics.com`,
      issuer: 'Henotic Diagnostics',
    });

    return NextResponse.json(
      {
        success: true,
        role,
        envVarName,
        secret,
        otpauthUri,
      },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  return NextResponse.json(
    { error: 'Unsupported security action.' },
    { status: 400, headers: NO_STORE_HEADERS },
  );
}
