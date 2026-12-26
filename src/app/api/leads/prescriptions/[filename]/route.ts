import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminLeadRequest } from '@/lib/leads/lead-auth';
import { readPrescriptionFile } from '@/lib/leads/lead-service';
import { recordStaffAuditLog } from '@/lib/leads/audit-log';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Serves privately stored doctor prescriptions strictly to authenticated staff.
 * Logs every view in append-only `StaffAuditLogs` for DPDP Act compliance.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ filename: string }> },
) {
  const auth = verifyAdminLeadRequest(request, { allowQueryToken: true });
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized prescription access.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const { filename } = await context.params;
  const file = readPrescriptionFile(filename);
  if (!file) {
    return NextResponse.json(
      { error: 'Prescription file not found.' },
      { status: 404, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  recordStaffAuditLog({
    request,
    actorRole: auth.role || 'admin',
    action: 'view_prescription',
    targetCollection: 'prescriptions',
    targetId: file.filename,
  });

  return new NextResponse(new Uint8Array(file.buffer), {
    status: 200,
    headers: {
      'Content-Type': file.mimeType,
      'Content-Disposition': `inline; filename="${file.filename}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
    },
  });
}
