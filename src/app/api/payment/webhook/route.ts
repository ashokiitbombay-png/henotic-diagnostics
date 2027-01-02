import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { timingSafeCompare } from '@/lib/webhook/security';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import { getStoredPaymentsAsync, recordLead, recordPayment } from '@/lib/leads/lead-service';
import { sendBookingAlerts } from '@/lib/notifications/booking-alerts';
import { isRazorpayConfigured } from '@/config/payment';
import { buildPaymentReceiptUrl } from '@/lib/commerce/gst-invoice-pdf';
import { reconcilePaymentWithLead } from '@/lib/commerce/reconcile-payment';

const HANDLED_PAYMENT_EVENTS = new Set(['payment.captured', 'order.paid']);

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIP(request);
    const limiter = await rateLimitDistributed(`payment-webhook:${ip}`, 60, 60_000);
    if (!limiter.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((limiter.resetTime - Date.now()) / 1000)) } }
      );
    }

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || '';
    if (!isRazorpayConfigured(webhookSecret)) {
      return NextResponse.json({ error: 'Payment webhook secret not configured' }, { status: 503 });
    }

    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature')?.trim();
    if (!signature) {
      return NextResponse.json({ error: 'Missing Razorpay signature header' }, { status: 401 });
    }

    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');

    if (!timingSafeCompare(expectedSignature, signature)) {
      return NextResponse.json({ error: 'Invalid Razorpay webhook signature' }, { status: 401 });
    }

    let eventPayload: {
      event?: unknown;
      payload?: {
        payment?: { entity?: Record<string, unknown> };
        order?: { entity?: Record<string, unknown> };
      };
    };
    try {
      eventPayload = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: 'Invalid JSON webhook payload' }, { status: 400 });
    }

    const event = typeof eventPayload?.event === 'string' ? eventPayload.event : '';
    if (!HANDLED_PAYMENT_EVENTS.has(event)) {
      return NextResponse.json({ received: true, ignored: true, event });
    }

    const paymentEntity = eventPayload?.payload?.payment?.entity;
    const orderEntity = eventPayload?.payload?.order?.entity;

    const orderId = String(paymentEntity?.order_id || orderEntity?.id || '').trim();
    const paymentId = String(paymentEntity?.id || '').trim();
    const amountPaise = Number(paymentEntity?.amount ?? orderEntity?.amount ?? 0);
    const amountInr = Number.isFinite(amountPaise) ? Math.round(amountPaise / 100) : 0;
    const currency = String(paymentEntity?.currency || orderEntity?.currency || 'INR').trim() || 'INR';
    const notes = (paymentEntity?.notes || orderEntity?.notes || {}) as Record<string, unknown>;

    if (!paymentId || !orderId) {
      return NextResponse.json({ error: 'Webhook missing payment or order identifier' }, { status: 400 });
    }

    // Idempotent deduplication so Razorpay webhook retries never record duplicate payments
    const existingPayments = await getStoredPaymentsAsync(500);
    const alreadyRecorded = existingPayments.some(
      (p) =>
        p.paymentId === paymentId ||
        (orderId && p.orderId === orderId && p.status === 'verified')
    );

    if (alreadyRecorded) {
      return NextResponse.json({ received: true, duplicate: true, paymentId });
    }

    const serviceSlug = typeof notes.service === 'string' ? notes.service : undefined;
    const patientName = typeof notes.patient_name === 'string' ? notes.patient_name : undefined;
    const patientPhone = typeof notes.patient_phone === 'string' ? notes.patient_phone : undefined;
    const patientEmail =
      typeof notes.patient_email === 'string' && notes.patient_email.trim()
        ? notes.patient_email.trim()
        : typeof paymentEntity?.email === 'string' && paymentEntity.email.trim()
        ? paymentEntity.email.trim()
        : undefined;

    const recordedPayment = await recordPayment({
      orderId,
      paymentId,
      amount: amountInr,
      currency,
      serviceSlug,
      patientName,
      patientPhone,
      patientEmail,
      status: 'verified',
    });

    const reconciliation = await reconcilePaymentWithLead(recordedPayment).catch(() => ({
      action: 'none' as const,
      matchedLeadId: undefined,
    }));

    if (reconciliation.action === 'none' && (patientName || patientPhone)) {
      const appointmentId = `PAY-${paymentId.slice(-8).toUpperCase()}`;
      const resolvedName = patientName?.trim() || 'Paid Online Patient';
      const resolvedPhone = patientPhone?.trim() || '';
      const resolvedService = serviceSlug?.trim() || 'Online Paid Diagnostic Booking';
      const alertNotes = `Razorpay Webhook Captured (${event}) | Payment ID: ${paymentId} | Order ID: ${orderId}`;

      const alerts = await sendBookingAlerts({
        appointmentId,
        name: resolvedName,
        phone: resolvedPhone,
        email: patientEmail,
        service: resolvedService,
        price: amountInr > 0 ? amountInr : undefined,
        notes: alertNotes,
        channel: 'razorpay_checkout',
        source: '/api/payment/webhook',
      }).catch((err) => {
        console.warn('[payment/webhook] Alert dispatch note:', err instanceof Error ? err.message : String(err));
        return null;
      });

      await recordLead({
        appointmentId,
        name: resolvedName,
        phone: resolvedPhone,
        email: patientEmail,
        service: resolvedService,
        price: amountInr > 0 ? amountInr : undefined,
        notes: alertNotes,
        status:
          alerts?.adminWhatsApp.status === 'sent' || alerts?.patientWhatsApp.status === 'sent'
            ? 'whatsapp_sent'
            : alerts?.adminEmail.status === 'sent'
            ? 'email_sent'
            : 'new',
        channel: 'razorpay_checkout',
        source: '/api/payment/webhook',
        ...(alerts
          ? {
              alertStatus: {
                adminEmail: alerts.adminEmail.status,
                adminWhatsApp: alerts.adminWhatsApp.status,
                patientWhatsApp: alerts.patientWhatsApp.status,
                patientEmail: alerts.patientEmail.status,
              },
            }
          : {}),
      }).catch((err) => console.warn('[payment/webhook] Lead persistence note:', err instanceof Error ? err.message : String(err)));
    }

    return NextResponse.json({
      received: true,
      recorded: true,
      paymentId,
      reconciledLeadId: reconciliation.matchedLeadId,
      receiptDownloadUrl: buildPaymentReceiptUrl(recordedPayment.id),
    });
  } catch (error: unknown) {
    console.error('[payment/webhook] Unhandled error:', error instanceof Error ? error.message : error);
    return NextResponse.json({ error: 'Failed to process Razorpay webhook' }, { status: 500 });
  }
}
