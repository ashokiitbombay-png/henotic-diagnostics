import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import {
  recordLead,
  type BookingLead,
  type BookingLeadChannel,
  type PrescriptionMetadata,
} from '@/lib/leads/lead-service';
import { savePrescriptionEncryptedAsync } from '@/lib/leads/prescription-storage';
import {
  validateLeadSubmission,
  validatePrescriptionFile,
} from '@/lib/leads/lead-validation';
import { notifyLeadCreated, type LeadNotificationResult } from '@/lib/leads/lead-notifications';
import type { BookingAlertSummary } from '@/lib/notifications/booking-alerts';

export interface CreateBookingLeadOptions {
  request?: Request;
  clientIp?: string;
  payload: Record<string, unknown>;
  prescriptionFile?: File | null;
  defaultChannel?: BookingLeadChannel;
  rateLimitPrefix?: string;
  rateLimitMax?: number;
  rateLimitWindowMs?: number;
  appointmentIdOverride?: string;
  slotId?: string;
  skipRateLimit?: boolean;
}

export type CreateBookingLeadResult =
  | {
      ok: false;
      status: 429;
      error: string;
      retryAfterSeconds: number;
    }
  | {
      ok: false;
      status: 400;
      error: string;
      errors?: Record<string, string>;
    }
  | {
      ok: true;
      status: 200;
      honeypot: true;
      appointmentId: string;
      message: string;
    }
  | {
      ok: true;
      status: 201;
      honeypot: false;
      lead: BookingLead;
      appointmentId: string;
      prescriptionUploaded: boolean;
      consentAcceptedAt: string;
      alerts: BookingAlertSummary;
      crmWebhookStatus: LeadNotificationResult['crmWebhookStatus'];
      message: string;
    };

function resolveSourcePagePath(sourcePagePath?: string, pageUrl?: string, source?: string): string | undefined {
  const candidate = (sourcePagePath || source || pageUrl || '').trim();
  if (!candidate) return undefined;
  if (/^https?:\/\//i.test(candidate)) {
    try {
      return new URL(candidate).pathname || '/';
    } catch {
      return candidate.slice(0, 400);
    }
  }
  return candidate.slice(0, 400);
}

function resolveConsentAcceptedAt(raw?: string): string {
  if (raw) {
    const parsed = Date.parse(raw);
    if (Number.isFinite(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  return new Date().toISOString();
}

function buildFallbackAlerts(appointmentId: string, reason: string): BookingAlertSummary {
  return {
    appointmentId,
    adminEmail: { status: 'failed', reason },
    adminWhatsApp: { status: 'failed', reason },
    patientWhatsApp: { status: 'skipped', reason },
    patientEmail: { status: 'skipped', reason },
  };
}

/**
 * Single unified patient booking write path shared by:
 *   - `POST /api/leads/submit`
 *   - `POST /api/booking`
 *   - `submitBookingAction` (Server Action)
 *
 * Guarantees Zod validation (Indian 10-digit + NRI E.164 phones, 6-digit PIN, honeypot),
 * Redis-backed distributed rate-limiting (`x-forwarded-for`), DPDP `consentAcceptedAt`
 * timestamping, full UTM/`gclid`/`sourcePagePath` attribution, private prescription storage,
 * Redis Pub/Sub live event publishing (`henotic:leads:live`), and non-blocking alerts.
 */
export async function createBookingLead(
  options: CreateBookingLeadOptions,
): Promise<CreateBookingLeadResult> {
  const {
    request,
    clientIp,
    payload,
    prescriptionFile,
    defaultChannel = 'patient_booking_form',
    rateLimitPrefix = 'leads:submit',
    rateLimitMax = 8,
    rateLimitWindowMs = 60_000,
    appointmentIdOverride,
    slotId,
    skipRateLimit = false,
  } = options;

  const ip = clientIp || (request ? getClientIP(request) : 'unknown');
  if (!skipRateLimit) {
    const limiter = await rateLimitDistributed(
      `${rateLimitPrefix}:${ip}`,
      rateLimitMax,
      rateLimitWindowMs,
    );
    if (!limiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: `/${rateLimitPrefix}`,
        detail: { limit: rateLimitMax, windowMs: rateLimitWindowMs },
      });
      return {
        ok: false,
        status: 429,
        error: 'Too many booking requests. Please try again in a minute.',
        retryAfterSeconds: Math.max(1, Math.ceil((limiter.resetTime - Date.now()) / 1000)),
      };
    }
  }

  const normalizedPayload: Record<string, unknown> = {
    ...payload,
    channel:
      typeof payload.channel === 'string' && payload.channel.trim()
        ? payload.channel
        : defaultChannel,
    age:
      typeof payload.age === 'number'
        ? String(payload.age)
        : payload.age,
  };

  const validation = validateLeadSubmission(normalizedPayload);

  if (validation.isHoneypotTriggered) {
    void recordSecurityEvent({
      eventType: 'honeypot_triggered',
      ip,
      route: `/${rateLimitPrefix}`,
    });
    return {
      ok: true,
      status: 200,
      honeypot: true,
      appointmentId: 'HN-OK',
      message: 'Booking request received.',
    };
  }

  if (!validation.success || !validation.data) {
    const firstError =
      validation.errors?.phone ||
      validation.errors?.name ||
      validation.errors?.service ||
      validation.errors?.consentAccepted ||
      Object.values(validation.errors || {})[0] ||
      'Please review the highlighted booking fields.';
    return {
      ok: false,
      status: 400,
      error: firstError,
      errors: validation.errors,
    };
  }

  let prescriptionMeta: PrescriptionMetadata | undefined;
  if (prescriptionFile) {
    const fileCheck = validatePrescriptionFile({
      name: prescriptionFile.name,
      type: prescriptionFile.type,
      size: prescriptionFile.size,
    });
    if (!fileCheck.valid || !fileCheck.extension) {
      return {
        ok: false,
        status: 400,
        error: fileCheck.error || 'Invalid prescription attachment.',
      };
    }
    const buffer = Buffer.from(await prescriptionFile.arrayBuffer());
    try {
      const savedRx = await savePrescriptionEncryptedAsync(
        buffer,
        prescriptionFile.name,
        prescriptionFile.type,
        fileCheck.extension,
      );
      prescriptionMeta = {
        filename: savedRx.filename,
        originalName: savedRx.originalName,
        mimeType: savedRx.mimeType,
        sizeBytes: savedRx.sizeBytes,
      };
    } catch (rxErr) {
      return {
        ok: false,
        status: 400,
        error: rxErr instanceof Error ? rxErr.message : 'Invalid prescription attachment.',
      };
    }
  }

  const clean = validation.data;
  const consentAcceptedAt = resolveConsentAcceptedAt(clean.consentAcceptedAt);
  const sourcePagePath = resolveSourcePagePath(clean.sourcePagePath, clean.pageUrl, clean.source);
  const appointmentId =
    appointmentIdOverride ||
    `HN-${Date.now().toString(36).toUpperCase().slice(-4)}${Math.floor(
      1000 + Math.random() * 9000,
    )}`;

  let notificationResult: LeadNotificationResult;
  try {
    notificationResult = await notifyLeadCreated({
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
      sourcePagePath,
      source: clean.source || sourcePagePath || clean.pageUrl,
      consentAcceptedAt,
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
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Notification dispatch failed';
    console.warn('[createBookingLead] Non-blocking notification error:', reason);
    notificationResult = {
      alerts: buildFallbackAlerts(appointmentId, reason),
      crmWebhookStatus: 'failed',
    };
  }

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
    slotId,
    price: clean.price,
    notes: clean.notes,
    pageUrl: clean.pageUrl,
    sourcePagePath,
    source: clean.source || sourcePagePath || clean.pageUrl,
    consentAcceptedAt,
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

  return {
    ok: true,
    status: 201,
    honeypot: false,
    lead: saved,
    appointmentId,
    prescriptionUploaded: Boolean(prescriptionMeta),
    consentAcceptedAt,
    alerts,
    crmWebhookStatus: notificationResult.crmWebhookStatus,
    message: 'Booking request received! Our care coordinator will confirm your slot shortly.',
  };
}
