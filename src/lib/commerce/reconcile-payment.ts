import { normalizeIndianPhone } from '@/lib/auth/otp';
import {
  getAllMergedLeadsAsync,
  updateLeadRecord,
  type PaymentRecord,
} from '@/lib/leads/lead-service';

const RECONCILIATION_WINDOW_MS = 14 * 86_400_000;

export interface PaymentReconciliationResult {
  matchedLeadId?: string;
  action: 'linked_existing' | 'none';
}

/**
 * Links a verified online payment back to an existing patient booking lead
 * (by exact `appointmentId` / `bookingRef` or 10-digit phone within 14 days),
 * promoting it to `confirmed` without creating duplicate leads.
 */
export async function reconcilePaymentWithLead(
  payment: PaymentRecord,
): Promise<PaymentReconciliationResult> {
  const leads = await getAllMergedLeadsAsync({ limit: 500 });
  if (leads.length === 0) return { action: 'none' };

  const bookingRef = (payment.bookingRef || '').trim().toUpperCase();
  const phone10 = normalizeIndianPhone(payment.patientPhone || '');
  const serviceHint = (payment.serviceSlug || '').toLowerCase();
  const paymentMs = Date.parse(payment.createdAt || '') || Date.now();

  let matched = bookingRef
    ? leads.find((l) => (l.appointmentId || '').trim().toUpperCase() === bookingRef)
    : undefined;

  if (!matched && phone10) {
    const recentForPhone = leads.filter((l) => {
      if (normalizeIndianPhone(l.phone) !== phone10) return false;
      const leadMs = Date.parse(l.createdAt || '');
      return Number.isFinite(leadMs) && Math.abs(paymentMs - leadMs) <= RECONCILIATION_WINDOW_MS;
    });
    if (recentForPhone.length > 0) {
      matched =
        recentForPhone.find(
          (l) =>
            serviceHint &&
            ((l.serviceSlug || '').toLowerCase() === serviceHint ||
              (l.service || '').toLowerCase().includes(serviceHint)),
        ) || recentForPhone[0];
    }
  }

  if (!matched) return { action: 'none' };

  const stamp = `[Payment Reconciled: ${payment.status.toUpperCase()} | Ref ${payment.utrReference || payment.paymentId} | INR ${payment.amount}]`;
  const existingNotes = (matched.internalNotes || '').trim();
  const nextNotes = existingNotes.includes(payment.utrReference || payment.paymentId)
    ? existingNotes
    : existingNotes
      ? `${existingNotes}\n${stamp}`
      : stamp;

  const preserveStatus =
    matched.workflowStatus === 'completed' || matched.workflowStatus === 'sample_collected';

  await updateLeadRecord(matched.id, {
    workflowStatus: preserveStatus ? matched.workflowStatus : 'confirmed',
    internalNotes: nextNotes.slice(0, 2000),
  });

  return {
    matchedLeadId: matched.id,
    action: 'linked_existing',
  };
}
