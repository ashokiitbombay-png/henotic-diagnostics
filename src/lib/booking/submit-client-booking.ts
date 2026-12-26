'use client';

import type { BookingLeadChannel } from '@/lib/leads/lead-service';

/**
 * Converts HTML `<input type="time">` 24-hour `HH:MM` strings into a readable 12-hour
 * `hh:mm AM/PM` string while passing through already-formatted slots unchanged.
 */
export function formatPreferredTime12h(value?: string): string {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(trimmed);
  if (!match) return trimmed;
  const hour24 = parseInt(match[1], 10);
  const minute = match[2];
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${String(hour12).padStart(2, '0')}:${minute} ${period}`;
}

export interface ClientBookingPayload {
  name: string;
  phone: string;
  service: string;
  serviceSlug?: string;
  email?: string;
  city?: string;
  location?: string;
  pincode?: string;
  date?: string;
  time?: string;
  price?: number;
  collectionType?: string;
  notes?: string;
  age?: string;
  gender?: string;
  pageUrl?: string;
  sourcePagePath?: string;
  source?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  fbclid?: string;
  consentAcceptedAt?: string;
  website?: string;
  channel: BookingLeadChannel;
}

export interface ClientBookingResponse {
  success: boolean;
  appointmentId?: string;
  error?: string;
  message?: string;
  alerts?: {
    adminEmail?: { status: string; reason?: string };
    adminWhatsApp?: { status: string; reason?: string };
  };
}

/**
 * Dispatches a booking submission to `/api/booking` (unified `createBookingLead()` backend)
 * with automatic URL, `sourcePagePath`, referrer, UTM/`gclid`/`fbclid` attribution, and
 * DPDP `consentAcceptedAt` timestamping.
 */
export async function submitClientBooking(
  payload: ClientBookingPayload,
): Promise<ClientBookingResponse> {
  try {
    let autoPageUrl = payload.pageUrl;
    let autoPath = payload.sourcePagePath || payload.source;
    let autoReferrer = payload.referrer;
    let sp: URLSearchParams | null = null;

    if (typeof window !== 'undefined') {
      autoPageUrl = autoPageUrl || window.location.href;
      autoPath = autoPath || window.location.pathname;
      autoReferrer = autoReferrer || document.referrer || undefined;
      sp = new URLSearchParams(window.location.search);
    }

    const enriched: ClientBookingPayload = {
      ...payload,
      pageUrl: autoPageUrl,
      sourcePagePath: autoPath,
      source: payload.source || autoPath,
      referrer: autoReferrer,
      utmSource: payload.utmSource || sp?.get('utm_source') || undefined,
      utmMedium: payload.utmMedium || sp?.get('utm_medium') || undefined,
      utmCampaign: payload.utmCampaign || sp?.get('utm_campaign') || undefined,
      utmTerm: payload.utmTerm || sp?.get('utm_term') || undefined,
      utmContent: payload.utmContent || sp?.get('utm_content') || undefined,
      gclid: payload.gclid || sp?.get('gclid') || undefined,
      fbclid: payload.fbclid || sp?.get('fbclid') || undefined,
      consentAcceptedAt: payload.consentAcceptedAt || new Date().toISOString(),
    };

    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enriched),
      keepalive: true,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data) {
      return {
        success: false,
        error: data?.error || `HTTP ${res.status}`,
      };
    }

    return data as ClientBookingResponse;
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}
