import { NextRequest, NextResponse } from 'next/server';
import { normalizeIndianPhone } from '@/lib/auth/otp';
import {
  generateGstInvoicePdfBuffer,
  verifyPaymentReceiptToken,
} from '@/lib/commerce/gst-invoice-pdf';
import { verifyAdminLeadRequestAsync } from '@/lib/leads/lead-auth';
import { getPaymentByIdAsync } from '@/lib/leads/lead-service';
import { extractReportSessionFromRequest } from '@/lib/reports/report-session';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
};

/**
 * Generates and downloads a GST-compliant PDF 1.4 receipt/invoice for a recorded payment.
 * Authorized via: (1) admin staff session/token, (2) valid HMAC receipt token, or
 * (3) verified patient report session whose phone matches the payment record.
 */
export async function GET(request: NextRequest) {
  const id = (request.nextUrl.searchParams.get('id') || '').trim();
  if (!id) {
    return NextResponse.json(
      { error: 'Payment reference id is required.' },
      { status: 400, headers: PRIVATE_HEADERS },
    );
  }

  const payment = await getPaymentByIdAsync(id);
  if (!payment) {
    return NextResponse.json(
      { error: 'Payment receipt not found.' },
      { status: 404, headers: PRIVATE_HEADERS },
    );
  }

  const token = (request.nextUrl.searchParams.get('token') || '').trim();
  const adminAuth = await verifyAdminLeadRequestAsync(request);
  const isAdmin = adminAuth.authorized && adminAuth.role === 'admin';
  const hasValidToken =
    Boolean(token) &&
    (verifyPaymentReceiptToken(payment.id, token) ||
      verifyPaymentReceiptToken(payment.paymentId, token) ||
      verifyPaymentReceiptToken(payment.orderId, token));

  const reportSession = extractReportSessionFromRequest(request);
  const paymentPhone = normalizeIndianPhone(payment.patientPhone || '');
  const matchesPatientSession =
    reportSession.valid &&
    Boolean(reportSession.phone) &&
    Boolean(paymentPhone) &&
    reportSession.phone === paymentPhone;

  if (!isAdmin && !hasValidToken && !matchesPatientSession) {
    return NextResponse.json(
      { error: 'Unauthorized receipt download.' },
      { status: 401, headers: PRIVATE_HEADERS },
    );
  }

  const pdfBuffer = generateGstInvoicePdfBuffer(payment);
  const safeRef = (payment.bookingRef || payment.paymentId || payment.id)
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 32);

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      ...PRIVATE_HEADERS,
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="Henotic-Receipt-${safeRef || 'payment'}.pdf"`,
    },
  });
}
