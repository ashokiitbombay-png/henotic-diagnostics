import { NextResponse } from 'next/server';
import type { LeadStaffRole } from '@/lib/leads/lead-validation';
import {
  hasLeadRole,
  verifyAdminLeadRequest,
  verifyAdminLeadRequestAsync,
  type LeadAuthResult,
} from '@/lib/leads/lead-auth';
import { verifyStaffCsrfRequest } from '@/lib/auth/csrf';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';

export type StaffRole = LeadStaffRole;

export const ADMIN_ONLY_ROLES: readonly StaffRole[] = ['admin'];
export const OPS_STAFF_ROLES: readonly StaffRole[] = [
  'admin',
  'front_desk_coordinator',
  'phlebotomy_dispatch',
];

export type RequireStaffResult =
  | { ok: true; role: StaffRole; auth: LeadAuthResult }
  | { ok: false; response: NextResponse };

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function extractRoutePath(request: Request): string {
  try {
    return new URL(request.url).pathname;
  } catch {
    return '';
  }
}

function extractIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function finalizeStaffGuard(
  request: Request,
  auth: LeadAuthResult,
  allowedRoles: readonly StaffRole[],
  options: { skipCsrf?: boolean } = {},
): RequireStaffResult {
  if (!auth.authorized || !auth.role) {
    void recordSecurityEvent({
      eventType: 'auth_failure',
      ip: extractIp(request),
      route: extractRoutePath(request),
      detail: { reason: auth.rejectedReason || 'unauthorized' },
    });
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401, headers: NO_STORE_HEADERS },
      ),
    };
  }

  if (!hasLeadRole(auth.role, allowedRoles)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Forbidden: insufficient role permissions' },
        { status: 403, headers: NO_STORE_HEADERS },
      ),
    };
  }

  if (!options.skipCsrf) {
    const csrf = verifyStaffCsrfRequest(request, auth.authMethod);
    if (!csrf.ok) {
      void recordSecurityEvent({
        eventType: 'csrf_rejected',
        severity: 'high',
        ip: extractIp(request),
        route: extractRoutePath(request),
        actorRole: auth.role,
        detail: { reason: csrf.reason },
      });
      return {
        ok: false,
        response: NextResponse.json(
          { error: 'CSRF validation failed. Refresh the page and try again.' },
          { status: 403, headers: NO_STORE_HEADERS },
        ),
      };
    }
  }

  return { ok: true, role: auth.role, auth };
}

/**
 * Enforces staff authentication, role authorization, and CSRF double-submit protection
 * on cookie-authenticated mutations:
 *   - Returns `401 Unauthorized` when missing/invalid/revoked credentials.
 *   - Returns `403 Forbidden` when role is insufficient or CSRF check fails.
 */
export function requireStaff(
  request: Request,
  allowedRoles: readonly StaffRole[] = OPS_STAFF_ROLES,
  options: { allowQueryToken?: boolean; skipCsrf?: boolean } = {},
): RequireStaffResult {
  const auth = verifyAdminLeadRequest(request, options);
  return finalizeStaffGuard(request, auth, allowedRoles, options);
}

/**
 * Async staff guard that also verifies distributed Redis/PostgreSQL `jti` session revocation.
 */
export async function requireStaffAsync(
  request: Request,
  allowedRoles: readonly StaffRole[] = OPS_STAFF_ROLES,
  options: { allowQueryToken?: boolean; skipCsrf?: boolean } = {},
): Promise<RequireStaffResult> {
  const auth = await verifyAdminLeadRequestAsync(request, options);
  return finalizeStaffGuard(request, auth, allowedRoles, options);
}

export { hasLeadRole };
