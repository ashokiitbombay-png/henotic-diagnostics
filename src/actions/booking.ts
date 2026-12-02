"use server";

import { validateBooking } from "@/lib/validations/bookingSchema";
import { createCrmAppointment } from "@/lib/crm/client";
import { recordLead, type BookingLeadChannel } from "@/lib/leads/lead-service";
import { sendBookingAlerts } from "@/lib/notifications/booking-alerts";

interface BookingData {
  name: string;
  phone: string;
  service: string;
  email?: string;
  location?: string;
  date?: string;
  time?: string;
  slotId?: string;
  price?: number;
  collectionType?: string;
  notes?: string;
  source?: string;
  channel?: BookingLeadChannel;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

/**
 * Next.js Server Action to handle diagnostic appointment bookings
 * and dispatch unified Admin + Patient WhatsApp & Email alerts.
 */
export async function submitBookingAction(formData: BookingData) {
  try {
    const validation = validateBooking({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      email: formData.email,
      location: formData.location,
      date: formData.date,
      time: formData.time,
      price: formData.price,
      collectionType: formData.collectionType,
      notes: formData.notes,
      source: formData.source,
    });

    if (!validation.success || !validation.data) {
      const errorMsg = Object.values(validation.errors || {}).join(" ");
      return { success: false, error: errorMsg || "Validation failed." };
    }

    const { name, phone, service, location, email, date, time, price, collectionType, notes, source } =
      validation.data;

    // 1. Attempt CRM Booking
    let crmSuccess = false;
    let appointmentId = `HN-${Date.now().toString(36).toUpperCase().slice(-4)}${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    try {
      const crmResponse = await createCrmAppointment({
        patientName: name,
        phone,
        serviceId: service,
        locationId: location || "general",
        date: date || "",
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
    } catch (crmErr: any) {
      console.warn(`⚠️ [CRM BOOKING FAILED] Using generated appointment ID ${appointmentId}:`, crmErr.message);
    }

    const resolvedChannel: BookingLeadChannel = formData.channel || "booking_form";

    // 2. Dispatch parallel Admin (ashokiitbombay@gmail.com + 918879327184) & Patient alerts
    const alerts = await sendBookingAlerts({
      appointmentId,
      name,
      phone,
      service,
      email,
      location,
      date,
      time,
      price,
      collectionType,
      notes,
      source,
      channel: resolvedChannel,
      utmSource: formData.utmSource,
      utmMedium: formData.utmMedium,
      utmCampaign: formData.utmCampaign,
    });

    // 3. Zero-Drop Lead Persistence with Alert Delivery Audit
    await recordLead({
      appointmentId,
      name,
      phone,
      service,
      email,
      location,
      date,
      time,
      slotId: formData.slotId,
      price,
      collectionType,
      source,
      notes,
      utmSource: formData.utmSource,
      utmMedium: formData.utmMedium,
      utmCampaign: formData.utmCampaign,
      utmTerm: formData.utmTerm,
      utmContent: formData.utmContent,
      status:
        alerts.adminWhatsApp.status === "sent" || alerts.patientWhatsApp.status === "sent"
          ? "whatsapp_sent"
          : alerts.adminEmail.status === "sent"
          ? "email_sent"
          : "new",
      channel: resolvedChannel,
      alertStatus: {
        adminEmail: alerts.adminEmail.status,
        adminWhatsApp: alerts.adminWhatsApp.status,
        patientWhatsApp: alerts.patientWhatsApp.status,
        patientEmail: alerts.patientEmail.status,
      },
    }).catch((err) => console.warn("[submitBookingAction] Lead persistence note:", err.message));

    return {
      success: true,
      crmBooked: crmSuccess,
      appointmentId,
      alerts,
      message: `Appointment successfully registered! ID: ${appointmentId}`,
    };
  } catch (error: any) {
    console.error("❌ [submitBookingAction] Server Action Error:", error.message);
    return { success: false, error: "Failed to process booking." };
  }
}
