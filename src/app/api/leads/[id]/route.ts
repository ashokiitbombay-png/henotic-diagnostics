import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminLeadRequestAsync } from '@/lib/leads/lead-auth';
import { verifyStaffCsrfRequest } from '@/lib/auth/csrf';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import { getLeadByIdAsync, updateLeadRecord } from '@/lib/leads/lead-service';
import { leadStatusUpdateSchema } from '@/lib/leads/lead-validation';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await verifyAdminLeadRequestAsync(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const { id } = await context.params;
  const lead = await getLeadByIdAsync(id);
  if (!lead) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404, headers: NO_STORE_HEADERS });
  }

  await recordStaffAuditLogAsync({
    request,
    actorRole: auth.role || 'admin',
    action: 'view_patient_lead',
    targetCollection: 'booking-leads',
    targetId: lead.id,
  });

  return NextResponse.json({ lead }, { headers: NO_STORE_HEADERS });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await verifyAdminLeadRequestAsync(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const csrf = verifyStaffCsrfRequest(request, auth.authMethod);
  if (!csrf.ok) {
    void recordSecurityEvent({
      eventType: 'csrf_rejected',
      severity: 'high',
      route: '/api/leads/[id]',
      actorRole: auth.role,
      detail: { reason: csrf.reason },
    });
    return NextResponse.json(
      { error: 'CSRF validation failed. Refresh the page and try again.' },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = leadStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid update payload.' },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const updated = await updateLeadRecord(id, parsed.data);
  if (!updated) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json({ success: true, lead: updated }, { headers: NO_STORE_HEADERS });
}
