import { NextResponse } from 'next/server';
import { createBookingLead } from '@/lib/leads/create-booking-lead';

/**
 * Legacy-compatible patient booking endpoint (`POST /api/booking`).
 * Delegates validation, rate-limiting, DPDP consent timestamping, attribution,
 * persistence, Redis Pub/Sub live fanout, and notifications to `createBookingLead()`.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid booking request payload.' },
        { status: 400 },
      );
    }

    const result = await createBookingLead({
      request: req,
      payload: body as Record<string, unknown>,
      defaultChannel: 'direct_modal',
      rateLimitPrefix: 'booking',
      rateLimitMax: 5,
      rateLimitWindowMs: 60_000,
    });

    if (!result.ok) {
      if (result.status === 429) {
        return NextResponse.json(
          { success: false, error: 'Too many booking requests. Please try again later.' },
          {
            status: 429,
            headers: { 'Retry-After': String(result.retryAfterSeconds) },
          },
        );
      }
      return NextResponse.json(
        { success: false, error: result.error },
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

    return NextResponse.json({
      success: true,
      id: result.lead.id,
      appointmentId: result.appointmentId,
      consentAcceptedAt: result.consentAcceptedAt,
      alerts: result.alerts,
      message:
        result.alerts.patientWhatsApp.status === 'sent' ||
        result.alerts.adminWhatsApp.status === 'sent'
          ? 'Booking confirmed! Alert notifications have been dispatched.'
          : 'Booking confirmed! A member of our clinical team will contact you shortly.',
    });
  } catch (error: unknown) {
    console.error(
      '❌ [api/booking] Request error:',
      error instanceof Error ? error.message : String(error),
    );
    return NextResponse.json(
      { success: false, error: 'Invalid booking request payload.' },
      { status: 400 },
    );
  }
}
