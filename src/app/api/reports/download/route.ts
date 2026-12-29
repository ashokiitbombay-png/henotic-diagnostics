import { NextRequest, NextResponse } from 'next/server';
import { normalizeIndianPhone } from '@/lib/auth/otp';
import { getAllMergedLeads } from '@/lib/leads/lead-service';
import {
  buildReportDeliverySlipHtml,
  buildReportDeskWhatsAppUrl,
  extractReportSessionFromRequest,
  isValidReportId,
  readPrivateReportFile,
  type PatientReportItem,
} from '@/lib/reports/report-session';

export const dynamic = 'force-dynamic';

const PRIVATE_DOWNLOAD_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
};

export async function GET(request: NextRequest) {
  const session = extractReportSessionFromRequest(request);
  if (!session.valid || !session.phone) {
    return NextResponse.json(
      { error: 'Unauthorized. Please verify your mobile number via OTP first.' },
      { status: 401, headers: PRIVATE_DOWNLOAD_HEADERS },
    );
  }

  const id = (request.nextUrl.searchParams.get('id') || '').trim();
  if (!isValidReportId(id)) {
    return NextResponse.json(
      { error: 'Invalid report reference ID.' },
      { status: 400, headers: PRIVATE_DOWNLOAD_HEADERS },
    );
  }

  const lead = getAllMergedLeads().find((l) => l.id === id);
  if (!lead) {
    return NextResponse.json(
      { error: 'Report not found.' },
      { status: 404, headers: PRIVATE_DOWNLOAD_HEADERS },
    );
  }

  if (normalizeIndianPhone(lead.phone) !== session.phone) {
    return NextResponse.json(
      { error: 'Forbidden. You can only access reports linked to your verified mobile number.' },
      { status: 403, headers: PRIVATE_DOWNLOAD_HEADERS },
    );
  }

  const storedFile = readPrivateReportFile(id);
  if (storedFile) {
    return new NextResponse(new Uint8Array(storedFile.buffer), {
      status: 200,
      headers: {
        ...PRIVATE_DOWNLOAD_HEADERS,
        'Content-Type': storedFile.contentType,
        'Content-Disposition': `attachment; filename="${storedFile.filename}"`,
      },
    });
  }

  const isCompleted =
    lead.workflowStatus === 'completed' ||
    (lead as unknown as { status?: string }).status === 'completed';

  const report: PatientReportItem = {
    id: lead.id,
    testName: lead.service || 'Diagnostic Investigation',
    date: lead.createdAt,
    status: isCompleted ? 'Ready' : 'Processing',
    doctor: 'Henotic Clinical Board (NABL / MD)',
    location: lead.location || 'Henotic Diagnostics Flagship Center, Kharghar',
    hasFile: false,
    downloadUrl: `/api/reports/download?id=${encodeURIComponent(lead.id)}`,
    whatsappUrl: buildReportDeskWhatsAppUrl({
      phone: session.phone,
      labId: lead.appointmentId || lead.id,
      testName: lead.service || 'Diagnostic Investigation',
      patientName: lead.name,
    }),
  };

  const html = buildReportDeliverySlipHtml(report, session.phone, lead.name);
  return new NextResponse(html, {
    status: 200,
    headers: {
      ...PRIVATE_DOWNLOAD_HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Disposition': `attachment; filename="Henotic-Report-Slip-${id}.html"`,
    },
  });
}
