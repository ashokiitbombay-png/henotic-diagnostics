import { NextResponse } from 'next/server';
import { createBookingLead } from '@/lib/leads/create-booking-lead';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Validated, rate-limited patient booking lead capture endpoint.
 * Accepts both `application/json` and `multipart/form-data` (with optional `prescription` file).
 * Delegates through the unified `createBookingLead()` write path.
 */
export async function POST(request: Request) {
  try {
    const contentType = (request.headers.get('content-type') || '').toLowerCase();
    let payload: Record<string, unknown> = {};
    let prescriptionFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      for (const [key, value] of formData.entries()) {
        if (key === 'prescription' && value instanceof File && value.size > 0) {
          prescriptionFile = value;
        } else if (typeof value === 'string') {
          payload[key] = value;
        }
      }
    } else {
      const json = await request.json().catch(() => null);
      if (!json || typeof json !== 'object') {
        return NextResponse.json(
          { success: false, error: 'Invalid booking request payload.' },
          { status: 400 },
        );
      }
      payload = json as Record<string, unknown>;
    }

    const result = await createBookingLead({
      request,
      payload,
      prescriptionFile,
      defaultChannel: 'patient_booking_form',
      rateLimitPrefix: 'leads:submit',
      rateLimitMax: 8,
      rateLimitWindowMs: 60_000,
    });

    if (!result.ok) {
      if (result.status === 429) {
        return NextResponse.json(
          { success: false, error: result.error },
          {
            status: 429,
            headers: { 'Retry-After': String(result.retryAfterSeconds) },
          },
        );
      }
      return NextResponse.json(
        { success: false, error: result.error, errors: result.errors },
        { status: 400 },
      );
    }

    if (result.honeypot) {
      return NextResponse.json({
        success: true,
        appointmentId: result.appointmentId,
        message: result.message,
      });
    }

    return NextResponse.json(
      {
        success: true,
        id: result.lead.id,
        appointmentId: result.appointmentId,
        workflowStatus: result.lead.workflowStatus,
        prescriptionUploaded: result.prescriptionUploaded,
        consentAcceptedAt: result.consentAcceptedAt,
        alerts: result.alerts,
        crmWebhookStatus: result.crmWebhookStatus,
        message: result.message,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('[api/leads/submit] Unexpected error:', err instanceof Error ? err.message : err);
    return NextResponse.json(
      { success: false, error: 'Unable to submit booking request right now. Please call 088793 27184.' },
      { status: 500 },
    );
  }
}
