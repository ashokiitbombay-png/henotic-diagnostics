import { NextRequest, NextResponse } from 'next/server';
import { requireStaffAsync } from '@/lib/auth';
import { buildLeadsCsv, filterLeads, type LeadDateRange } from '@/lib/leads/lead-metrics';
import { getAllMergedLeadsAsync } from '@/lib/leads/lead-service';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const VALID_RANGES = new Set<LeadDateRange>(['today', '7d', '30d', 'all', 'custom']);

/**
 * Authenticated, filtered CSV download endpoint for patient booking leads.
 * Neutralizes spreadsheet formula injection and records every export in `StaffAuditLogs`.
 */
export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ['admin', 'front_desk_coordinator']);
  if (!guard.ok) {
    return guard.response;
  }

  const sp = request.nextUrl.searchParams;
  const rawRange = (sp.get('range') || 'all').toLowerCase() as LeadDateRange;
  const range: LeadDateRange = VALID_RANGES.has(rawRange) ? rawRange : 'all';

  const filtered = filterLeads(await getAllMergedLeadsAsync(), {
    range,
    from: sp.get('from') || undefined,
    to: sp.get('to') || undefined,
    status: sp.get('status') || undefined,
    service: sp.get('service') || undefined,
    city: sp.get('city') || undefined,
    channel: sp.get('channel') || undefined,
    q: sp.get('q') || undefined,
  });

  await recordStaffAuditLogAsync({
    request,
    actorRole: guard.role,
    action: 'export_leads_csv',
    targetCollection: 'booking-leads',
    targetId: `range=${range};rows=${filtered.length}`,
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
