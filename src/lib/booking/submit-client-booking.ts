'use client';

import type { BookingLeadChannel } from '@/lib/leads/lead-service';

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
