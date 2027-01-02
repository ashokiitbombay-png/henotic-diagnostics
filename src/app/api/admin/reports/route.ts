import { NextRequest, NextResponse } from 'next/server';
import { requireStaffAsync } from '@/lib/auth';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';
import { listPatientReportsAsync, savePatientReportAsync } from '@/lib/reports/lims-reports';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store',
};

export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ['admin', 'front_desk_coordinator']);
  if (!guard.ok) return guard.response;

  const limitParam = Number(request.nextUrl.searchParams.get('limit') || '100');
  const patientPhone = request.nextUrl.searchParams.get('phone') || undefined;
  const reports = await listPatientReportsAsync({
    patientPhone,
    limit: Number.isFinite(limitParam) ? limitParam : 100,
  });

  return NextResponse.json(
    { total: reports.length, reports },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}

export async function POST(request: NextRequest) {
  const guard = await requireStaffAsync(request, ['admin', 'front_desk_coordinator']);
  if (!guard.ok) return guard.response;

  try {
    const formData = await request.formData();
    const patientPhone = String(formData.get('patientPhone') || '');
    const labId = String(formData.get('labId') || '');
    const testName = String(formData.get('testName') || '');
    const patientName = String(formData.get('patientName') || '').trim() || undefined;
    const leadId = String(formData.get('leadId') || '').trim() || undefined;
    const doctorName = String(formData.get('doctorName') || '').trim() || undefined;
    const location = String(formData.get('location') || '').trim() || undefined;
    const reportDate = String(formData.get('reportDate') || '').trim() || undefined;
    const category = String(formData.get('category') || '').trim() || undefined;
    const biomarkersRaw = String(formData.get('biomarkersJson') || '').trim();

    let biomarkers: unknown = [];
    if (biomarkersRaw) {
      try {
        biomarkers = JSON.parse(biomarkersRaw);
      } catch {
        return NextResponse.json(
          { success: false, error: 'biomarkersJson must be valid JSON array.' },
          { status: 400, headers: NO_STORE_HEADERS },
        );
      }
    }

    const maybeFile = formData.get('file');
    let pdfBuffer: Buffer | undefined;
    if (maybeFile && typeof maybeFile !== 'string' && maybeFile.size > 0) {
      pdfBuffer = Buffer.from(await maybeFile.arrayBuffer());
    }

    const report = await savePatientReportAsync({
      patientPhone,
      labId,
      testName,
      patientName,
      leadId,
      doctorName,
      location,
      reportDate,
      category,
      biomarkers,
      uploadedBy: guard.role || 'admin',
      pdfBuffer,
    });

    await recordStaffAuditLogAsync({
      request,
      actorRole: guard.role || 'admin',
      action: 'upload_patient_report',
      targetCollection: 'ops-patient-reports',
      targetId: report.id,
    });

    return NextResponse.json(
      { success: true, report },
      { status: 201, headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to save LIMS report.',
      },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }
}
