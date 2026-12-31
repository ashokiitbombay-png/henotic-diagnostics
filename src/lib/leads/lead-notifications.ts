import crypto from 'node:crypto';
import {
  sendBookingAlerts,
  type BookingAlertSummary,
} from '@/lib/notifications/booking-alerts';
import { isValidHttpWebhookUrl } from '@/lib/config/integrations';
import type { BookingLead } from './lead-service';

export interface LeadNotificationResult {
  alerts: BookingAlertSummary;
  crmWebhookStatus: 'sent' | 'skipped' | 'failed';
}

/**
 * Dispatches multi-channel notifications for a newly captured patient booking lead:
 *   1. Nodemailer Gmail SMTP + Meta WhatsApp Cloud API (reuses `sendBookingAlerts`).
 *   2. Optional signed HTTP webhook (`CRM_LEAD_WEBHOOK_URL` or `WHATSAPP_WEBHOOK_URL`).
 *
 * Safe in local dev & tests: never throws if credentials are unset or unreachable.
 */
export async function notifyLeadCreated(
  lead: Omit<BookingLead, 'id' | 'createdAt' | 'status' | 'alertStatus'> & {
    appointmentId: string;
    age?: string;
    gender?: string;
  },
): Promise<LeadNotificationResult> {
  const alerts = await sendBookingAlerts({
    appointmentId: lead.appointmentId,
    name: lead.name,
    phone: lead.phone,
    service: lead.service,
    email: lead.email,
    location: lead.location || lead.city,
    date: lead.date,
    time: lead.time,
    price: lead.price,
    collectionType: lead.collectionType,
    age: lead.age,
    gender: lead.gender,
    notes: lead.notes,
    source: lead.pageUrl || lead.source,
    channel: lead.channel || 'patient_booking_form',
    utmSource: lead.utmSource,
    utmMedium: lead.utmMedium,
    utmCampaign: lead.utmCampaign,
  });

  const webhookUrl = (
    process.env.CRM_LEAD_WEBHOOK_URL ||
    process.env.WHATSAPP_WEBHOOK_URL ||
    ''
  ).trim();

  if (!isValidHttpWebhookUrl(webhookUrl)) {
    return { alerts, crmWebhookStatus: 'skipped' };
  }

  try {
    const payload = JSON.stringify({
      event: 'booking_lead.created',
      timestamp: new Date().toISOString(),
      lead: {
        appointmentId: lead.appointmentId,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        service: lead.service,
        serviceSlug: lead.serviceSlug,
        city: lead.city,
        location: lead.location,
        pincode: lead.pincode,
        collectionType: lead.collectionType,
        date: lead.date,
        time: lead.time,
        price: lead.price,
        pageUrl: lead.pageUrl || lead.source,
        utmSource: lead.utmSource,
        utmMedium: lead.utmMedium,
        utmCampaign: lead.utmCampaign,
        utmTerm: lead.utmTerm,
        utmContent: lead.utmContent,
        gclid: lead.gclid,
        fbclid: lead.fbclid,
      },
    });

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const secret = process.env.WEBHOOK_SIGNING_SECRET || process.env.PAYLOAD_WEBHOOK_SECRET;
    if (secret) {
      headers['X-Henotic-Signature'] = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: payload,
      signal: AbortSignal.timeout(5000),
    });

    return {
      alerts,
      crmWebhookStatus: res.ok ? 'sent' : 'failed',
    };
  } catch (err) {
    console.warn(
      '[LeadNotifications] Optional CRM/WhatsApp webhook failed:',
      err instanceof Error ? err.message : String(err),
    );
    return { alerts, crmWebhookStatus: 'failed' };
  }
}

/**
 * Payload CMS v3 `afterChange` collection hook for `BookingLeads`.
 * Fires Email (SMTP) + WhatsApp Business alerts only on document `create`.
 */
export async function bookingLeadAfterChangeHook({
  doc,
  operation,
}: {
  doc?: Record<string, unknown>;
  operation?: string;
}): Promise<Record<string, unknown> | undefined> {
  if (operation !== 'create' || !doc) return doc;
  if (doc.alertsDispatched === true) return doc;

  const phone = typeof doc.phone === 'string' ? doc.phone : '';
  const name = typeof doc.name === 'string' ? doc.name : '';
  const service = typeof doc.service === 'string' ? doc.service : '';
  const appointmentId =
    typeof doc.appointmentId === 'string' && doc.appointmentId
      ? doc.appointmentId
      : `HN-${String(doc.id ?? Date.now()).slice(-6).toUpperCase()}`;

  if (!phone || !name || !service) return doc;

  try {
    await notifyLeadCreated({
      appointmentId,
      name,
      phone,
      service,
      email: typeof doc.email === 'string' ? doc.email : undefined,
      city: typeof doc.city === 'string' ? doc.city : undefined,
      location: typeof doc.location === 'string' ? doc.location : undefined,
      pincode: typeof doc.pincode === 'string' ? doc.pincode : undefined,
      collectionType: typeof doc.collectionType === 'string' ? doc.collectionType : undefined,
      date: typeof doc.date === 'string' ? doc.date : undefined,
      time: typeof doc.time === 'string' ? doc.time : undefined,
      price: typeof doc.price === 'number' ? doc.price : undefined,
      notes: typeof doc.notes === 'string' ? doc.notes : undefined,
      pageUrl: typeof doc.pageUrl === 'string' ? doc.pageUrl : undefined,
      source: typeof doc.source === 'string' ? doc.source : undefined,
      utmSource: typeof doc.utmSource === 'string' ? doc.utmSource : undefined,
      utmMedium: typeof doc.utmMedium === 'string' ? doc.utmMedium : undefined,
      utmCampaign: typeof doc.utmCampaign === 'string' ? doc.utmCampaign : undefined,
      utmTerm: typeof doc.utmTerm === 'string' ? doc.utmTerm : undefined,
      utmContent: typeof doc.utmContent === 'string' ? doc.utmContent : undefined,
      gclid: typeof doc.gclid === 'string' ? doc.gclid : undefined,
      fbclid: typeof doc.fbclid === 'string' ? doc.fbclid : undefined,
    });
  } catch (err) {
    console.warn(
      '[BookingLeads afterChange] Alert dispatch failed gracefully:',
      err instanceof Error ? err.message : String(err),
    );
  }

  return doc;
}
