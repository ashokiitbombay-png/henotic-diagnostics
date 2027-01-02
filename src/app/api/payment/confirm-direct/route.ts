import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  DIRECT_PAYMENT_MODES,
  DIRECT_PAYMENT_MODE_LABELS,
  HENOTIC_PAYMENT_METHODS,
} from '@/config/payment';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import { getStoredPaymentsAsync, recordLead, recordPayment } from '@/lib/leads/lead-service';
import { buildPaymentReceiptUrl } from '@/lib/commerce/gst-invoice-pdf';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';
import { sendBookingAlerts } from '@/lib/notifications/booking-alerts';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

const directPaymentSchema = z.object({
  amount: z.preprocess(
    (val) => {
      if (typeof val === 'number') return val;
      if (typeof val === 'string') {
        const cleaned = val.replace(/[₹,\s]/g, '');
        return cleaned ? Number(cleaned) : NaN;
      }
      return NaN;
    },
    z
      .number()
      .int('Amount must be a whole rupee value')
      .min(100, 'Minimum online payment amount is ₹100')
      .max(500_000, 'Maximum online payment amount is ₹5,00,000'),
  ),
  serviceName: z
    .string()
    .trim()
    .min(2, 'Please enter the test or service name')
    .max(200, 'Service name is too long'),
  serviceSlug: z.string().trim().max(120).optional(),
  patientName: z
    .string()
    .trim()
    .min(2, 'Please enter patient full name')
    .max(120, 'Patient name is too long'),
  patientPhone: z
    .string()
    .trim()
    .transform((val) => normalizeIndianMobile(val) || '')
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: 'Please enter a valid 10-digit Indian mobile number',
    }),
  patientEmail: z.preprocess(
    (val) => (typeof val === 'string' && val.trim() === '' ? undefined : val),
    z.string().trim().email('Please enter a valid email address').optional(),
  ),
  bookingRef: z.preprocess(
    (val) => (typeof val === 'string' && val.trim() === '' ? undefined : val),
    z.string().trim().max(40).optional(),
  ),
  paymentMode: z.enum(DIRECT_PAYMENT_MODES),
  utrReference: z
    .string()
    .trim()
    .transform((val) => val.toUpperCase().replace(/\s+/g, ''))
    .refine((val) => /^[A-Z0-9][A-Z0-9\-/]{5,39}$/.test(val), {
      message: 'Enter a valid 6–40 character UTR / Transaction Reference Number',
    }),
  payerDetail: z.preprocess(
    (val) => (typeof val === 'string' && val.trim() === '' ? undefined : val),
    z.string().trim().max(120).optional(),
  ),
  notes: z.preprocess(
    (val) => (typeof val === 'string' && val.trim() === '' ? undefined : val),
    z.string().trim().max(300).optional(),
  ),
});

function buildReceiptWhatsAppUrl(params: {
  receiptId: string;
  amount: number;
  paymentMode: (typeof DIRECT_PAYMENT_MODES)[number];
  utrReference: string;
  serviceName: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  bookingRef?: string;
  payerDetail?: string;
  notes?: string;
}): string {
  const modeLabel = DIRECT_PAYMENT_MODE_LABELS[params.paymentMode];
  const isBank = params.paymentMode === 'imps' || params.paymentMode === 'neft';
  const beneficiary = isBank
    ? `${HENOTIC_PAYMENT_METHODS.bank.accountHolderName} — ${HENOTIC_PAYMENT_METHODS.bank.bankName} A/c ${HENOTIC_PAYMENT_METHODS.bank.accountNumber} (${HENOTIC_PAYMENT_METHODS.bank.neftIfsc})`
    : `${HENOTIC_PAYMENT_METHODS.upi.payeeName} — UPI ${HENOTIC_PAYMENT_METHODS.upi.vpa}`;

  const message = buildWhatsAppBookingMessage({
    title: 'ONLINE PAYMENT RECEIPT — CONFIRMATION',
    serviceDetails: [
      { icon: '🧾', label: 'Receipt ID', value: params.receiptId },
      { icon: '💰', label: 'Amount Paid', value: formatWhatsAppPrice(params.amount) },
      { icon: '💳', label: 'Payment Mode', value: modeLabel },
      { icon: '🔑', label: 'UTR / Ref No', value: params.utrReference },
      { icon: '🏦', label: 'Beneficiary', value: beneficiary },
      { icon: '🔬', label: 'Test / Service', value: params.serviceName },
      { icon: '🆔', label: 'Booking Ref', value: params.bookingRef },
    ],
    patientDetails: [
      { icon: '👤', label: 'Patient Name', value: params.patientName },
      { icon: '📞', label: 'Phone Number', value: params.patientPhone },
      { icon: '📧', label: 'Email', value: params.patientEmail },
      { icon: '🏧', label: 'Payer Details', value: params.payerDetail },
      { icon: '📝', label: 'Notes', value: params.notes },
    ],
    portalName: 'Online Payment Portal',
  });

  return buildWhatsAppSendUrl(message, HENOTIC_PAYMENT_METHODS.whatsappReceiptPhone);
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIP(request);
    const limiter = await rateLimitDistributed(`payment-direct:${ip}`, 10, 60_000);
    if (!limiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: '/api/payment/confirm-direct',
      });
      return NextResponse.json(
        {
          success: false,
          error: 'Too many payment confirmations submitted. Please wait a minute and try again.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(Math.ceil((limiter.resetTime - Date.now()) / 1000)) },
        },
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request payload' },
        { status: 400 },
      );
    }

    const parsed = directPaymentSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          success: false,
          error: firstIssue?.message || 'Please check all payment confirmation fields',
        },
        { status: 400 },
      );
    }

    const {
      amount,
      serviceName,
      serviceSlug,
      patientName,
      patientPhone,
      patientEmail,
      bookingRef,
      paymentMode,
      utrReference,
      payerDetail,
      notes,
    } = parsed.data;

    // Idempotent duplicate protection by UTR / transaction reference
    const existing = (await getStoredPaymentsAsync(500)).find(
      (p) => (p.paymentId || '').toUpperCase() === utrReference,
    );

    if (existing) {
      const existingReceiptId =
        existing.bookingRef || `PAY-UPI-${utrReference.slice(-8).toUpperCase()}`;
      return NextResponse.json(
        {
          success: true,
          duplicate: true,
          receiptId: existingReceiptId,
          orderId: existing.orderId,
          paymentId: existing.paymentId,
          status: existing.status,
          amount: existing.amount,
          paymentMode: existing.paymentMethod || paymentMode,
          recordedAt: existing.createdAt,
          receiptDownloadUrl: buildPaymentReceiptUrl(existing.id),
          whatsappConfirmUrl: buildReceiptWhatsAppUrl({
            receiptId: existingReceiptId,
            amount: existing.amount,
            paymentMode,
            utrReference,
            serviceName,
            patientName,
            patientPhone,
            patientEmail,
            bookingRef,
            payerDetail,
            notes,
          }),
        },
        { status: 200 },
      );
    }

    const receiptSuffix = utrReference.replace(/[^A-Z0-9]/g, '').slice(-8).toUpperCase();
    const receiptId = `PAY-UPI-${receiptSuffix || Date.now().toString(36).toUpperCase().slice(-8)}`;
    const orderId = `direct_${paymentMode}_${Date.now()}`;
    const recordedAt = new Date().toISOString();

    const recordedDirect = await recordPayment({
      orderId,
      paymentId: utrReference,
      amount,
      currency: 'INR',
      serviceSlug: serviceSlug || serviceName,
      patientName,
      patientPhone,
      patientEmail: patientEmail || undefined,
      status: 'utr_submitted',
      paymentMethod: paymentMode,
      utrReference,
      bookingRef: receiptId,
    });
    const receiptDownloadUrl = buildPaymentReceiptUrl(recordedDirect.id);

    const whatsappConfirmUrl = buildReceiptWhatsAppUrl({
      receiptId,
      amount,
      paymentMode,
      utrReference,
      serviceName,
      patientName,
      patientPhone,
      patientEmail,
      bookingRef,
      payerDetail,
      notes,
    });

    const modeLabel = DIRECT_PAYMENT_MODE_LABELS[paymentMode];
    const alertNotes = [
      `Direct Payment Confirmation (${modeLabel})`,
      `UTR/Ref: ${utrReference}`,
      `Receipt: ${receiptId}`,
      bookingRef ? `Booking Ref: ${bookingRef}` : null,
      payerDetail ? `Payer: ${payerDetail}` : null,
      notes || null,
    ]
      .filter(Boolean)
      .join(' | ');

    const alerts = await sendBookingAlerts({
      appointmentId: receiptId,
      name: patientName,
      phone: patientPhone,
      email: patientEmail,
      service: serviceName,
      price: amount,
      notes: alertNotes,
      channel: 'direct_upi_bank',
      source: '/api/payment/confirm-direct',
    }).catch((err) => {
      console.warn(
        '[payment/confirm-direct] Alert dispatch note:',
        err instanceof Error ? err.message : String(err),
      );
      return null;
    });

    await recordLead({
      appointmentId: receiptId,
      name: patientName,
      phone: patientPhone,
      email: patientEmail,
      service: serviceName,
      serviceSlug: serviceSlug || undefined,
      price: amount,
      notes: alertNotes,
      status:
        alerts?.adminWhatsApp.status === 'sent' || alerts?.patientWhatsApp.status === 'sent'
          ? 'whatsapp_sent'
          : alerts?.adminEmail.status === 'sent'
            ? 'email_sent'
            : 'new',
      channel: 'direct_upi_bank',
      source: '/api/payment/confirm-direct',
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
    }).catch((err) => {
      console.warn(
        '[payment/confirm-direct] Lead persistence note:',
        err instanceof Error ? err.message : String(err),
      );
    });

    return NextResponse.json(
      {
        success: true,
        receiptId,
        orderId,
        paymentId: utrReference,
        status: 'utr_submitted',
        amount,
        paymentMode,
        receiptDownloadUrl,
        recordedAt,
        whatsappConfirmUrl,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('[payment/confirm-direct] Unexpected error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to record payment confirmation' },
      { status: 500 },
    );
  }
}
