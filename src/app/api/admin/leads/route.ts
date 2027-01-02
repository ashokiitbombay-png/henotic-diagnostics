import { NextRequest, NextResponse } from 'next/server';
import { getStoredLeadsAsync, getStoredPaymentsAsync, getStoredInquiriesAsync } from '@/lib/leads/lead-service';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const format = searchParams.get('format') || 'json';
  const type = searchParams.get('type') || 'leads';

  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) {
    return guard.response;
  }

  // 1. Payments Export
  if (type === 'payments') {
    const payments = await getStoredPaymentsAsync(500);
    if (format === 'csv') {
      const headers = ['ID', 'Date', 'OrderID', 'PaymentID', 'Amount', 'Currency', 'Service', 'PatientName', 'PatientPhone', 'Status', 'PaymentMethod', 'PatientEmail', 'VerifiedAt', 'VerifiedBy'];
      const rows = payments.map((p) => [
        p.id,
        p.createdAt,
        p.orderId,
        p.paymentId,
        p.amount,
        p.currency,
        `"${(p.serviceSlug || '').replace(/"/g, '""')}"`,
        `"${(p.patientName || '').replace(/"/g, '""')}"`,
        p.patientPhone || '',
        p.status,
        p.paymentMethod || 'razorpay',
        `"${(p.patientEmail || '').replace(/"/g, '""')}"`,
        p.verifiedAt || '',
        p.verifiedBy || '',
      ]);
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="henotic_payments_${new Date().toISOString().split('T')[0]}.csv"`,
          ...NO_STORE_HEADERS,
        },
      });
    }
    return NextResponse.json({ total: payments.length, payments }, { headers: NO_STORE_HEADERS });
  }

  // 2. Newsletter / Inquiries Export
  if (type === 'inquiries') {
    const inquiries = await getStoredInquiriesAsync(500);
    if (format === 'csv') {
      const headers = ['ID', 'Date', 'Email', 'Source'];
      const rows = inquiries.map((i) => [
        i.id,
        i.createdAt,
        `"${(i.email || '').replace(/"/g, '""')}"`,
        i.source,
      ]);
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="henotic_inquiries_${new Date().toISOString().split('T')[0]}.csv"`,
          ...NO_STORE_HEADERS,
        },
      });
    }
    return NextResponse.json({ total: inquiries.length, inquiries }, { headers: NO_STORE_HEADERS });
  }

  // 3. Leads Export (Default)
  const leads = await getStoredLeadsAsync(500);

  if (format === 'csv') {
    await recordStaffAuditLogAsync({
      request,
      actorRole: guard.role,
      action: 'export_leads_csv',
      targetCollection: 'booking-leads',
      targetId: `admin-export;rows=${leads.length}`,
    });

    const headers = ['ID', 'Date', 'Name', 'Phone', 'Service', 'Location', 'Slot', 'Status', 'Channel', 'UTM Source', 'UTM Campaign'];
    const rows = leads.map((l) => [
      l.id,
      l.createdAt,
      `"${(l.name || '').replace(/"/g, '""')}"`,
      l.phone,
      `"${(l.service || '').replace(/"/g, '""')}"`,
      `"${(l.location || '').replace(/"/g, '""')}"`,
      `"${l.date || ''} ${l.time || ''}"`,
      l.status,
      l.channel || '',
      l.utmSource || '',
      l.utmCampaign || '',
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="henotic_leads_${new Date().toISOString().split('T')[0]}.csv"`,
        'X-Content-Type-Options': 'nosniff',
        ...NO_STORE_HEADERS,
      },
    });
  }

  return NextResponse.json({
    total: leads.length,
    leads,
  }, { headers: NO_STORE_HEADERS });
}
