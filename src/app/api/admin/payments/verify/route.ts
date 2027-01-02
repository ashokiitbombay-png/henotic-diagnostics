import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth';
import { getPaymentByIdAsync, verifyPaymentRecord } from '@/lib/leads/lead-service';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';
import { buildPaymentReceiptUrl } from '@/lib/commerce/gst-invoice-pdf';
import { reconcilePaymentWithLead } from '@/lib/commerce/reconcile-payment';
import {
  DIRECT_PAYMENT_MODE_LABELS,
  type DirectPaymentMode,
} from '@/config/payment';
import {
  buildPatientPaymentReceiptWhatsAppUrl,
  sendPaymentVerifiedReceipt,
} from '@/lib/notifications/booking-alerts';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function resolvePaymentModeLabel(paymentMethod?: string): string {
  if (!paymentMethod) return 'Online Payment';
  const key = paymentMethod.toLowerCase() as DirectPaymentMode;
  return DIRECT_PAYMENT_MODE_LABELS[key] || paymentMethod;
}

export async function POST(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) {
    return guard.response;
  }

  let body: {
    id?: string;
    paymentId?: string;
    sendPatientReceipt?: boolean;
    notes?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON request body.' },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const targetKey = (body?.id || body?.paymentId || '').trim();
  if (!targetKey) {
    return NextResponse.json(
      { success: false, error: 'Payment id or paymentId is required.' },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const existing = await getPaymentByIdAsync(targetKey);
  if (!existing) {
    return NextResponse.json(
      { success: false, error: 'Payment record not found.' },
      { status: 404, headers: NO_STORE_HEADERS },
    );
  }

  const alreadyVerified = existing.status === 'verified';
  const cleanNotes =
    typeof body.notes === 'string' && body.notes.trim()
      ? body.notes.trim().slice(0, 500)
      : undefined;

  const updated = await verifyPaymentRecord(existing.id, {
    verifiedBy: guard.role || 'admin',
    ...(cleanNotes !== undefined ? { verificationNotes: cleanNotes } : {}),
  });

  if (!updated) {
    return NextResponse.json(
      { success: false, error: 'Failed to update payment record.' },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }

  const reconciliation = await reconcilePaymentWithLead(updated).catch(() => ({
    action: 'none' as const,
    matchedLeadId: undefined,
  }));

  await recordStaffAuditLogAsync({
    request,
    actorRole: guard.role || 'admin',
    action: 'verify_payment_utr',
    targetCollection: 'payments',
    targetId: updated.id,
  });

  const paymentMethodLabel = resolvePaymentModeLabel(updated.paymentMethod);
  const receiptId = updated.bookingRef || updated.orderId || updated.id;
  const utrReference = updated.utrReference || updated.paymentId;
  const serviceName = updated.serviceSlug || 'Diagnostic Service';

  let alerts = null;
  let finalPayment = updated;
  let patientWhatsAppReceiptUrl = buildPatientPaymentReceiptWhatsAppUrl({
    patientPhone: updated.patientPhone,
    patientName: updated.patientName,
    serviceName,
    amount: updated.amount,
    receiptId,
    utrReference,
    paymentMethodLabel,
    verifiedAt: updated.verifiedAt,
  });

  if (body.sendPatientReceipt !== false && !alreadyVerified) {
    alerts = await sendPaymentVerifiedReceipt({
      receiptId,
      orderId: updated.orderId,
      utrReference,
      amount: updated.amount,
      serviceName,
      paymentMethodLabel,
      patientName: updated.patientName,
      patientPhone: updated.patientPhone,
      patientEmail: updated.patientEmail,
      verifiedAt: updated.verifiedAt,
    });
    patientWhatsAppReceiptUrl = alerts.patientWhatsAppReceiptUrl;

    const stamped = await verifyPaymentRecord(updated.id, {
      receiptDispatchedAt: new Date().toISOString(),
    });
    if (stamped) {
      finalPayment = stamped;
    }
  }

  return NextResponse.json(
    {
      success: true,
      alreadyVerified,
      payment: finalPayment,
      alerts,
      patientWhatsAppReceiptUrl,
      reconciledLeadId: reconciliation.matchedLeadId,
      receiptDownloadUrl: buildPaymentReceiptUrl(finalPayment.id),
    },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}
