import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminLeadRequest } from '@/lib/leads/lead-auth';
import { buildLeadsCsv, filterLeads, type LeadDateRange } from '@/lib/leads/lead-metrics';
import { getAllMergedLeads } from '@/lib/leads/lead-service';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const VALID_RANGES = new Set<LeadDateRange>(['today', '7d', '30d', 'all', 'custom']);

/**
 * Authenticated, filtered CSV download endpoint for patient booking leads.
 * Neutralizes spreadsheet formula injection and supports date, status, test, city, channel & search filters.
 */
export async function GET(request: NextRequest) {
  const auth = verifyAdminLeadRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized CSV export access.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const sp = request.nextUrl.searchParams;
  const rawRange = (sp.get('range') || 'all').toLowerCase() as LeadDateRange;
  const range: LeadDateRange = VALID_RANGES.has(rawRange) ? rawRange : 'all';

  const filtered = filterLeads(getAllMergedLeads(), {
    range,
    from: sp.get('from') || undefined,
    to: sp.get('to') || undefined,
    status: sp.get('status') || undefined,
    service: sp.get('service') || undefined,
    city: sp.get('city') || undefined,
    channel: sp.get('channel') || undefined,
    q: sp.get('q') || undefined,
  });

  const csv = buildLeadsCsv(filtered);
  const dateStamp = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(
    new Date(),
  );

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="henotic_booking_leads_${dateStamp}.csv"`,
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
