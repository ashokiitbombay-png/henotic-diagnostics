"use server";

import { createCrmAppointment } from "@/lib/crm/client";
import { createBookingLead } from "@/lib/leads/create-booking-lead";
import type { BookingLeadChannel } from "@/lib/leads/lead-service";

interface BookingData {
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
  slotId?: string;
  price?: number;
  collectionType?: string;
  notes?: string;
  source?: string;
  sourcePagePath?: string;
  pageUrl?: string;
  referrer?: string;
  consentAcceptedAt?: string;
  channel?: BookingLeadChannel;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  fbclid?: string;
  website?: string;
}

/**
 * Next.js Server Action to handle diagnostic appointment bookings.
 * Attempts CRM slot creation and delegates validation, persistence, live Redis Pub/Sub
 * fanout, DPDP consent timestamping, and alert dispatch to `createBookingLead()`.
 */
export async function submitBookingAction(formData: BookingData) {
  try {
    let crmSuccess = false;
    let appointmentId = `HN-${Date.now().toString(36).toUpperCase().slice(-4)}${Math.floor(
      1000 + Math.random() * 9000,
    )}`;

    try {
      const crmResponse = await createCrmAppointment({
        patientName: formData.name,
        phone: formData.phone,
        serviceId: formData.service,
        locationId: formData.location || "general",
        date: formData.date || "",
        slotId: formData.slotId || "general_slot",
        utmSource: formData.utmSource,
        utmMedium: formData.utmMedium,
        utmCampaign: formData.utmCampaign,
        utmTerm: formData.utmTerm,
        utmContent: formData.utmContent,
      });

      if (crmResponse.success) {
        crmSuccess = true;
        if (crmResponse.appointmentId) {
          appointmentId = crmResponse.appointmentId;
        }
        console.log(`✅ [CRM BOOKING SUCCESS] Appointment created in CRM. ID: ${appointmentId}`);
      }
    } catch (crmErr: unknown) {
      console.warn(
        `⚠️ [CRM BOOKING FAILED] Using generated appointment ID ${appointmentId}:`,
        crmErr instanceof Error ? crmErr.message : String(crmErr),
      );
    }

    const result = await createBookingLead({
      payload: formData as unknown as Record<string, unknown>,
      defaultChannel: formData.channel || "booking_form",
      appointmentIdOverride: appointmentId,
      slotId: formData.slotId,
      skipRateLimit: true,
    });

    if (!result.ok) {
      return { success: false, error: result.error || "Validation failed." };
    }

    if (result.honeypot) {
      return {
        success: true,
        crmBooked: false,
        appointmentId: result.appointmentId,
        message: result.message,
      };
    }

    return {
      success: true,
      crmBooked: crmSuccess,
      appointmentId: result.appointmentId,
      alerts: result.alerts,
      consentAcceptedAt: result.consentAcceptedAt,
      message: `Appointment successfully registered! ID: ${result.appointmentId}`,
    };
  } catch (error: unknown) {
    console.error(
      "❌ [submitBookingAction] Server Action Error:",
      error instanceof Error ? error.message : String(error),
    );
    return { success: false, error: "Failed to process booking." };
  }
}
