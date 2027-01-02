import { NextRequest, NextResponse } from 'next/server';
import { normalizeIndianPhone } from '@/lib/auth/otp';
import { getLeadByIdAsync } from '@/lib/leads/lead-service';
import {
  getPatientReportByIdAsync,
  readPatientReportPdfAsync,
} from '@/lib/reports/lims-reports';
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
  const isInline = request.nextUrl.searchParams.get('inline') === '1';
  if (!isValidReportId(id)) {
    return NextResponse.json(
      { error: 'Invalid report reference ID.' },
      { status: 400, headers: PRIVATE_DOWNLOAD_HEADERS },
    );
  }

  const dispositionType = isInline ? 'inline' : 'attachment';

  // 1. Check LIMS uploaded reports first (strict patient phone binding)
  const limsReport = await getPatientReportByIdAsync(id);
  if (limsReport) {
    if (normalizeIndianPhone(limsReport.patientPhone) !== session.phone) {
      return NextResponse.json(
        { error: 'Forbidden. You can only access reports linked to your verified mobile number.' },
        { status: 403, headers: PRIVATE_DOWNLOAD_HEADERS },
      );
    }

    const pdf = await readPatientReportPdfAsync(id);
    if (pdf) {
      return new NextResponse(new Uint8Array(pdf.buffer), {
        status: 200,
        headers: {
          ...PRIVATE_DOWNLOAD_HEADERS,
          'Content-Type': pdf.contentType,
          'Content-Disposition': `${dispositionType}; filename="${pdf.filename}"`,
        },
      });
    }

    const slipItem: PatientReportItem = {
      id: limsReport.id,
      testName: limsReport.testName,
      date: limsReport.reportDate,
      status: limsReport.status,
      doctor: limsReport.doctorName,
      location: limsReport.location,
      hasFile: false,
      downloadUrl: `/api/reports/download?id=${encodeURIComponent(limsReport.id)}`,
      whatsappUrl: buildReportDeskWhatsAppUrl({
        phone: session.phone,
        labId: limsReport.labId,
        testName: limsReport.testName,
        patientName: limsReport.patientName,
      }),
    };
    const html = buildReportDeliverySlipHtml(slipItem, session.phone, limsReport.patientName);
    return new NextResponse(html, {
      status: 200,
      headers: {
        ...PRIVATE_DOWNLOAD_HEADERS,
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': `attachment; filename="Henotic-Report-Slip-${id}.html"`,
      },
    });
  }

  // 2. Fallback to linked booking lead
  const lead = await getLeadByIdAsync(id);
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
        'Content-Disposition': `${dispositionType}; filename="${storedFile.filename}"`,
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
