import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminLeadRequestAsync } from '@/lib/leads/lead-auth';
import { computeLeadAnalyticsAsync, type LeadDateRange } from '@/lib/leads/lead-metrics';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

const VALID_RANGES = new Set<LeadDateRange>(['today', '7d', '30d', 'all', 'custom']);

/**
 * Authenticated KPI & Lead Generation analytics endpoint backing
 * `LeadKpiSummaryBanner` and `/admin/leads-dashboard`.
 */
export async function GET(request: NextRequest) {
  const auth = await verifyAdminLeadRequestAsync(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized lead analytics access.' },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const sp = request.nextUrl.searchParams;
  const rawRange = (sp.get('range') || '30d').toLowerCase() as LeadDateRange;
  const range: LeadDateRange = VALID_RANGES.has(rawRange) ? rawRange : '30d';
  const rawLimit = Number(sp.get('limit') || '200');
  const limit = Number.isFinite(rawLimit) ? rawLimit : 200;

  const analytics = await computeLeadAnalyticsAsync({
    range,
    from: sp.get('from') || undefined,
    to: sp.get('to') || undefined,
    status: sp.get('status') || undefined,
    service: sp.get('service') || undefined,
    city: sp.get('city') || undefined,
    channel: sp.get('channel') || undefined,
    q: sp.get('q') || undefined,
    limit,
  });

  return NextResponse.json(
    {
      ...analytics,
      viewerRole: auth.role,
    },
    { headers: NO_STORE_HEADERS },
  );
}
