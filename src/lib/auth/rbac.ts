import { NextResponse } from 'next/server';
import type { LeadStaffRole } from '@/lib/leads/lead-validation';
import { hasLeadRole, verifyAdminLeadRequest, type LeadAuthResult } from '@/lib/leads/lead-auth';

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

/**
 * Enforces staff authentication & role authorization:
 *   - Returns `401 Unauthorized` when missing/invalid credentials.
 *   - Returns `403 Forbidden` when authenticated with an insufficient role.
 */
export function requireStaff(
  request: Request,
  allowedRoles: readonly StaffRole[] = OPS_STAFF_ROLES,
  options: { allowQueryToken?: boolean } = {},
): RequireStaffResult {
  const auth = verifyAdminLeadRequest(request, options);
  if (!auth.authorized || !auth.role) {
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

  return { ok: true, role: auth.role, auth };
}

export { hasLeadRole };
