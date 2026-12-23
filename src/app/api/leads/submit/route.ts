import { NextResponse } from 'next/server';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import {
  recordLead,
  savePrescriptionFile,
  type BookingLeadChannel,
  type PrescriptionMetadata,
} from '@/lib/leads/lead-service';
import {
  validateLeadSubmission,
  validatePrescriptionFile,
} from '@/lib/leads/lead-validation';
import { notifyLeadCreated } from '@/lib/leads/lead-notifications';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Validated, rate-limited patient booking lead capture endpoint.
 * Accepts both `application/json` and `multipart/form-data` (with optional `prescription` file).
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIP(request);
    const limiter = await rateLimitDistributed(`leads:submit:${ip}`, 8, 60_000);
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: 'Too many booking requests. Please try again in a minute.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.max(1, Math.ceil((limiter.resetTime - Date.now()) / 1000))),
          },
        },
      );
    }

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

    const validation = validateLeadSubmission(payload);

    // Silent honeypot success — drop bot submission without persisting or sending alerts
    if (validation.isHoneypotTriggered) {
      return NextResponse.json({
        success: true,
        appointmentId: 'HN-OK',
        message: 'Booking request received.',
      });
    }

    if (!validation.success || !validation.data) {
      const firstError =
        validation.errors?.phone ||
        validation.errors?.name ||
        validation.errors?.service ||
        Object.values(validation.errors || {})[0] ||
        'Please review the highlighted booking fields.';
      return NextResponse.json(
        { success: false, error: firstError, errors: validation.errors },
        { status: 400 },
      );
    }

    let prescriptionMeta: PrescriptionMetadata | undefined;
    if (prescriptionFile) {
      const fileCheck = validatePrescriptionFile({
        name: prescriptionFile.name,
        type: prescriptionFile.type,
        size: prescriptionFile.size,
      });
      if (!fileCheck.valid || !fileCheck.extension) {
        return NextResponse.json(
          { success: false, error: fileCheck.error || 'Invalid prescription attachment.' },
          { status: 400 },
        );
      }
      const buffer = Buffer.from(await prescriptionFile.arrayBuffer());
      prescriptionMeta = savePrescriptionFile(
        buffer,
        prescriptionFile.name,
        prescriptionFile.type,
        fileCheck.extension,
      );
    }

    const clean = validation.data;
    const appointmentId = `HN-${Date.now().toString(36).toUpperCase().slice(-4)}${Math.floor(
      1000 + Math.random() * 9000,
    )}`;

    const notificationResult = await notifyLeadCreated({
      appointmentId,
      name: clean.name,
      phone: clean.phone,
      service: clean.service,
      serviceSlug: clean.serviceSlug,
      email: clean.email,
      city: clean.city,
      location: clean.location,
      pincode: clean.pincode,
      collectionType: clean.collectionType,
      date: clean.date,
      time: clean.time,
      price: clean.price,
      age: clean.age,
      gender: clean.gender,
      notes: clean.notes,
      pageUrl: clean.pageUrl,
      source: clean.source || clean.pageUrl,
      referrer: clean.referrer,
      utmSource: clean.utmSource,
      utmMedium: clean.utmMedium,
      utmCampaign: clean.utmCampaign,
      utmTerm: clean.utmTerm,
      utmContent: clean.utmContent,
      gclid: clean.gclid,
      fbclid: clean.fbclid,
      channel: clean.channel as BookingLeadChannel,
      prescription: prescriptionMeta,
    });

    const { alerts } = notificationResult;
    const legacyStatus =
      alerts.adminWhatsApp.status === 'sent' || alerts.patientWhatsApp.status === 'sent'
        ? 'whatsapp_sent'
        : alerts.adminEmail.status === 'sent'
          ? 'email_sent'
          : 'new';

    const saved = await recordLead({
      appointmentId,
      name: clean.name,
      phone: clean.phone,
      service: clean.service,
      serviceSlug: clean.serviceSlug,
      email: clean.email,
      city: clean.city,
      location: clean.location,
      pincode: clean.pincode,
      collectionType: clean.collectionType,
      date: clean.date,
      time: clean.time,
      price: clean.price,
      notes: clean.notes,
      pageUrl: clean.pageUrl,
      source: clean.source || clean.pageUrl,
      referrer: clean.referrer,
      utmSource: clean.utmSource,
      utmMedium: clean.utmMedium,
      utmCampaign: clean.utmCampaign,
      utmTerm: clean.utmTerm,
      utmContent: clean.utmContent,
      gclid: clean.gclid,
      fbclid: clean.fbclid,
      status: legacyStatus,
      workflowStatus: 'new',
      channel: clean.channel as BookingLeadChannel,
      prescription: prescriptionMeta,
      alertStatus: {
        adminEmail: alerts.adminEmail.status,
        adminWhatsApp: alerts.adminWhatsApp.status,
        patientWhatsApp: alerts.patientWhatsApp.status,
        patientEmail: alerts.patientEmail.status,
      },
    });

    return NextResponse.json(
      {
        success: true,
        id: saved.id,
        appointmentId: saved.appointmentId,
        workflowStatus: saved.workflowStatus,
        prescriptionUploaded: Boolean(prescriptionMeta),
        alerts,
        crmWebhookStatus: notificationResult.crmWebhookStatus,
        message: 'Booking request received! Our care coordinator will confirm your slot shortly.',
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
