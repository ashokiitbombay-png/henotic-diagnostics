import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { timingSafeCompare } from '@/lib/webhook/security';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import { getStoredPaymentsAsync, recordLead, recordPayment } from '@/lib/leads/lead-service';
import { sendBookingAlerts } from '@/lib/notifications/booking-alerts';
import { isRazorpayConfigured } from '@/config/payment';
import { buildPaymentReceiptUrl } from '@/lib/commerce/gst-invoice-pdf';
import { reconcilePaymentWithLead } from '@/lib/commerce/reconcile-payment';

export async function POST(request: NextRequest) {
  try {
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || '';
    // Rate limit: 10 payment verifications per minute per IP
    const ip = getClientIP(request);
    const limiter = await rateLimitDistributed(`payment-verify:${ip}`, 10, 60_000);
    if (!limiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: '/api/payment/verify',
      });
      return NextResponse.json(
        { verified: false, message: 'Too many requests. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((limiter.resetTime - Date.now()) / 1000)) } }
      );
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      patientName,
      patientPhone,
      patientEmail,
      serviceSlug,
    } = await request.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ verified: false, message: 'Missing parameters' }, { status: 400 });
    }

    const isProd = process.env.NODE_ENV === 'production';

    // If Razorpay not configured (or holds placeholder value), fail closed in production; allow mock in dev only
    if (!isRazorpayConfigured(razorpayKeySecret)) {
      if (isProd) {
        console.error('[payment/verify] RAZORPAY_KEY_SECRET is unset or placeholder in production. Rejecting verification.');
        return NextResponse.json({ verified: false, message: 'Payment gateway configuration error' }, { status: 500 });
      }

      await recordPayment({
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        amount: amount || 0,
        currency: 'INR',
        serviceSlug,
        patientName,
        patientPhone,
        status: 'mock_verified',
      }).catch(() => {});

      return NextResponse.json({ verified: true, mock: true });
    }

    // Verify payment signature
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', razorpayKeySecret)
      .update(body)
      .digest('hex');

    const verified = timingSafeCompare(expectedSignature, razorpay_signature);

    if (verified) {
      const existingPayments = await getStoredPaymentsAsync(500);
      const alreadyRecorded = existingPayments.some(
        (p) =>
          p.paymentId === razorpay_payment_id ||
          (razorpay_order_id && p.orderId === razorpay_order_id && p.status === 'verified')
      );

      let receiptDownloadUrl: string | undefined;
      if (!alreadyRecorded) {
        const recordedPayment = await recordPayment({
          orderId: razorpay_order_id,
          paymentId: razorpay_payment_id,
          amount: amount || 0,
          currency: 'INR',
          serviceSlug,
          patientName,
          patientPhone,
          patientEmail,
          status: 'verified',
        }).catch(err => {
          console.warn('[payment/verify] Record payment error:', err.message);
          return null;
        });

        let reconciled = false;
        if (recordedPayment) {
          receiptDownloadUrl = buildPaymentReceiptUrl(recordedPayment.id);
          const rec = await reconcilePaymentWithLead(recordedPayment).catch(() => ({
            action: 'none' as const,
          }));
          reconciled = rec.action === 'linked_existing';
        }

        if (!reconciled && (patientName || patientPhone)) {
          const appointmentId = `PAY-${String(razorpay_payment_id).slice(-8).toUpperCase()}`;
          const resolvedName = typeof patientName === 'string' && patientName.trim() ? patientName.trim() : 'Paid Online Patient';
          const resolvedPhone = typeof patientPhone === 'string' ? patientPhone.trim() : '';
          const resolvedEmail = typeof patientEmail === 'string' && patientEmail.trim() ? patientEmail.trim() : undefined;
          const resolvedService = typeof serviceSlug === 'string' && serviceSlug.trim() ? serviceSlug.trim() : 'Online Paid Diagnostic Booking';
          const numericAmount = typeof amount === 'number' && Number.isFinite(amount) && amount > 0 ? amount : undefined;
          const notes = `Razorpay Payment Verified | Payment ID: ${razorpay_payment_id} | Order ID: ${razorpay_order_id}`;

          const alerts = await sendBookingAlerts({
            appointmentId,
            name: resolvedName,
            phone: resolvedPhone,
            email: resolvedEmail,
            service: resolvedService,
            price: numericAmount,
            notes,
            channel: 'razorpay_checkout',
            source: '/api/payment/verify',
          }).catch(err => {
            console.warn('[payment/verify] Alert dispatch note:', err instanceof Error ? err.message : String(err));
            return null;
          });

          await recordLead({
            appointmentId,
            name: resolvedName,
            phone: resolvedPhone,
            email: resolvedEmail,
            service: resolvedService,
            price: numericAmount,
            notes,
            status:
              alerts?.adminWhatsApp.status === 'sent' || alerts?.patientWhatsApp.status === 'sent'
                ? 'whatsapp_sent'
                : alerts?.adminEmail.status === 'sent'
                ? 'email_sent'
                : 'new',
            channel: 'razorpay_checkout',
            source: '/api/payment/verify',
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
          }).catch(err => console.warn('[payment/verify] Lead persistence note:', err.message));
        }
      } else {
        const matchedExisting = existingPayments.find(
          (p) =>
            p.paymentId === razorpay_payment_id ||
            (razorpay_order_id && p.orderId === razorpay_order_id && p.status === 'verified'),
        );
        if (matchedExisting) {
          receiptDownloadUrl = buildPaymentReceiptUrl(matchedExisting.id);
        }
      }

      return NextResponse.json({
        verified,
        message: 'Payment verified successfully',
        ...(receiptDownloadUrl ? { receiptDownloadUrl } : {}),
      });
    }

    return NextResponse.json({
      verified,
      message: 'Invalid payment signature',
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json({ verified: false, message: 'Verification failed' }, { status: 500 });
  }
}
