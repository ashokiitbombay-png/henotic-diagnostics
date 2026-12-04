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
  email?: string;
  location?: string;
  date?: string;
  time?: string;
  price?: number;
  collectionType?: string;
  notes?: string;
  age?: string;
  gender?: string;
  source?: string;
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
 * Dispatches a non-blocking booking submission to `/api/booking` so every
 * appointment form captures a zero-drop lead and triggers server-side Admin
 * Email (`ashokiitbombay@gmail.com`) and WhatsApp (`918879327184`) alerts.
 */
export async function submitClientBooking(
  payload: ClientBookingPayload
): Promise<ClientBookingResponse> {
  try {
    const source =
      payload.source ||
      (typeof window !== 'undefined' ? window.location.pathname : undefined);

    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, source }),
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
