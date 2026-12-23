import { NextResponse } from 'next/server';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import { recordLead, type BookingLeadChannel } from '@/lib/leads/lead-service';
import { validateBooking } from '@/lib/validations/bookingSchema';
import { sendBookingAlerts } from '@/lib/notifications/booking-alerts';

const ALLOWED_CHANNELS = new Set<BookingLeadChannel>([
  'booking_form',
  'floating_bar',
  'direct_modal',
  'allergy_modal',
  'liquid_biopsy_modal',
  'wes_modal',
  'dexa_modal',
  'nipt_modal',
  'health_checkup_modal',
  'health_packages_modal',
  'about_form',
  'contact_form',
  'partner_modal',
  'booking_system',
  'cost_estimator',
  'razorpay_checkout',
]);

export async function POST(req: Request) {
  try {
    // Rate limit: 5 bookings per minute per IP
    const ip = getClientIP(req);
    const limiter = await rateLimitDistributed(`booking:${ip}`, 5, 60_000);
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: 'Too many booking requests. Please try again later.' },
        {
          status: 429,
          headers: { 'Retry-After': String(Math.ceil((limiter.resetTime - Date.now()) / 1000)) },
        }
      );
    }

    const body = await req.json();
    const {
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
      channel,
      age,
      gender,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      gclid,
      fbclid,
      city,
      pincode,
      serviceSlug,
      pageUrl,
    } = body ?? {};

    if (typeof name !== 'string' || typeof phone !== 'string' || typeof service !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid required fields.' },
        { status: 400 }
      );
    }

    const validation = validateBooking({
      name,
      phone,
      service,
      email,
      location,
      date,
      time,
      price: typeof price === 'number' ? price : undefined,
      collectionType,
      notes,
      source,
    });

    if (!validation.success || !validation.data) {
      const errorMessage =
        validation.errors?.phone ||
        Object.values(validation.errors || {})[0] ||
        'Missing or invalid required fields.';
      return NextResponse.json({ success: false, error: errorMessage }, { status: 400 });
    }

    const clean = validation.data;
    const cleanChannel: BookingLeadChannel =
      typeof channel === 'string' && ALLOWED_CHANNELS.has(channel as BookingLeadChannel)
        ? (channel as BookingLeadChannel)
        : 'direct_modal';

    const appointmentId = `HN-${Date.now().toString(36).toUpperCase().slice(-4)}${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const alerts = await sendBookingAlerts({
      appointmentId,
      name: clean.name,
      phone: clean.phone,
      service: clean.service,
      email: clean.email,
      location: clean.location,
      date: clean.date,
      time: clean.time,
      price: clean.price,
      collectionType: clean.collectionType,
      age: typeof age === 'string' || typeof age === 'number' ? String(age).trim().slice(0, 10) : undefined,
      gender: typeof gender === 'string' ? gender.trim().slice(0, 20) : undefined,
      notes: clean.notes,
      source: clean.source,
      channel: cleanChannel,
      utmSource: typeof utmSource === 'string' ? utmSource.trim().slice(0, 120) : undefined,
      utmMedium: typeof utmMedium === 'string' ? utmMedium.trim().slice(0, 120) : undefined,
      utmCampaign: typeof utmCampaign === 'string' ? utmCampaign.trim().slice(0, 120) : undefined,
    });

    const leadStatus =
      alerts.adminWhatsApp.status === 'sent' || alerts.patientWhatsApp.status === 'sent'
        ? 'whatsapp_sent'
        : alerts.adminEmail.status === 'sent'
        ? 'email_sent'
        : 'new';

    // 🛡️ ZERO-DROP LEAD PERSISTENCE (runs synchronously after alert summary so status is recorded)
    await recordLead({
      appointmentId,
      name: clean.name,
      phone: clean.phone,
      service: clean.service,
      email: clean.email,
      location: clean.location,
      date: clean.date,
      time: clean.time,
      price: clean.price,
      collectionType: clean.collectionType,
      source: clean.source,
      notes: clean.notes,
      utmSource: typeof utmSource === 'string' ? utmSource.trim().slice(0, 120) : undefined,
      utmMedium: typeof utmMedium === 'string' ? utmMedium.trim().slice(0, 120) : undefined,
      utmCampaign: typeof utmCampaign === 'string' ? utmCampaign.trim().slice(0, 120) : undefined,
      utmTerm: typeof utmTerm === 'string' ? utmTerm.trim().slice(0, 160) : undefined,
      utmContent: typeof utmContent === 'string' ? utmContent.trim().slice(0, 160) : undefined,
      gclid: typeof gclid === 'string' ? gclid.trim().slice(0, 200) : undefined,
      fbclid: typeof fbclid === 'string' ? fbclid.trim().slice(0, 200) : undefined,
      city: typeof city === 'string' ? city.trim().slice(0, 120) : undefined,
      pincode: typeof pincode === 'string' ? pincode.trim().slice(0, 10) : undefined,
      serviceSlug: typeof serviceSlug === 'string' ? serviceSlug.trim().slice(0, 160) : undefined,
      pageUrl: typeof pageUrl === 'string' ? pageUrl.trim().slice(0, 600) : undefined,
      status: leadStatus,
      workflowStatus: 'new',
      channel: cleanChannel,
      alertStatus: {
        adminEmail: alerts.adminEmail.status,
        adminWhatsApp: alerts.adminWhatsApp.status,
        patientWhatsApp: alerts.patientWhatsApp.status,
        patientEmail: alerts.patientEmail.status,
      },
    }).catch((err) => console.warn('[api/booking] Lead persistence note:', err.message));

    return NextResponse.json({
      success: true,
      appointmentId,
      alerts,
      message:
        alerts.patientWhatsApp.status === 'sent' || alerts.adminWhatsApp.status === 'sent'
          ? 'Booking confirmed! Alert notifications have been dispatched.'
          : 'Booking confirmed! A member of our clinical team will contact you shortly.',
    });
  } catch (error: any) {
    console.error('❌ [api/booking] Request error:', error?.message || error);
    return NextResponse.json(
      { success: false, error: 'Invalid booking request payload.' },
      { status: 400 }
    );
  }
}
