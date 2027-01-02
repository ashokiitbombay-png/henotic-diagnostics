import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth/rbac';
import { getWebVitalsSummaryAsync } from '@/lib/performance/web-vitals-store';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

/**
 * GET /api/admin/vitals — admin-only p50/p75/p95 Core Web Vitals RUM summary.
 */
export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const hoursRaw = Number(request.nextUrl.searchParams.get('hours') || '24');
  const limitRaw = Number(request.nextUrl.searchParams.get('limit') || '500');

  const summary = await getWebVitalsSummaryAsync({
    windowHours: Number.isFinite(hoursRaw) ? hoursRaw : 24,
    limit: Number.isFinite(limitRaw) ? limitRaw : 500,
  });

  return NextResponse.json(
    { ok: true, ...summary },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}
