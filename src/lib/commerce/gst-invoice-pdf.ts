import crypto from 'node:crypto';
import type { PaymentRecord } from '@/lib/leads/lead-service';
import { timingSafeCompare } from '@/lib/webhook/security';

const DEV_RECEIPT_SECRET = 'henotic-dev-payment-receipt-secret-v1';

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitsToWords(n: number): string {
  if (n < 20) return ONES[n] || '';
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o ? `${TENS[t]} ${ONES[o]}` : TENS[t];
}

function threeDigitsToWords(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h > 0 && rem > 0) return `${ONES[h]} Hundred ${twoDigitsToWords(rem)}`;
  if (h > 0) return `${ONES[h]} Hundred`;
  return twoDigitsToWords(rem);
}

/** Converts a non-negative INR integer to Indian numbering system words. */
export function numberToIndianWords(amountInr: number): string {
  const amount = Math.max(0, Math.round(Number.isFinite(amountInr) ? amountInr : 0));
  if (amount === 0) return 'Rupees Zero Only';

  let remaining = amount;
  const parts: string[] = [];

  const crore = Math.floor(remaining / 10_000_000);
  if (crore > 0) {
    parts.push(`${numberToIndianWordsCore(crore)} Crore`);
    remaining %= 10_000_000;
  }

  const lakh = Math.floor(remaining / 100_000);
  if (lakh > 0) {
    parts.push(`${twoDigitsToWords(lakh)} Lakh`);
    remaining %= 100_000;
  }

  const thousand = Math.floor(remaining / 1000);
  if (thousand > 0) {
    parts.push(`${twoDigitsToWords(thousand)} Thousand`);
    remaining %= 1000;
  }

  if (remaining > 0) {
    parts.push(threeDigitsToWords(remaining));
  }

  return `Rupees ${parts.join(' ').replace(/\s+/g, ' ').trim()} Only`;
}

function numberToIndianWordsCore(n: number): string {
  const parts: string[] = [];
  let rem = n;
  const lakh = Math.floor(rem / 100_000);
  if (lakh > 0) {
    parts.push(`${twoDigitsToWords(lakh)} Lakh`);
    rem %= 100_000;
  }
  const thousand = Math.floor(rem / 1000);
  if (thousand > 0) {
    parts.push(`${twoDigitsToWords(thousand)} Thousand`);
    rem %= 1000;
  }
  if (rem > 0) parts.push(threeDigitsToWords(rem));
  return parts.join(' ').trim();
}

function getReceiptSigningSecret(): string {
  return (
    process.env.PAYMENT_RECEIPT_SECRET ||
    process.env.PAYLOAD_SECRET ||
    process.env.ADMIN_EXPORT_TOKEN ||
    (process.env.NODE_ENV !== 'production' ? DEV_RECEIPT_SECRET : '')
  ).trim();
}

/** Creates a deterministic HMAC-SHA256 receipt download token bound to a payment ID. */
export function createPaymentReceiptToken(paymentId: string): string {
  const secret = getReceiptSigningSecret();
  if (!secret || !paymentId) return '';
  return crypto
    .createHmac('sha256', secret)
    .update(`receipt:${paymentId.trim()}`)
    .digest('hex')
    .slice(0, 32);
}

/** Verifies an HMAC-SHA256 receipt download token using timing-safe comparison. */
export function verifyPaymentReceiptToken(paymentId: string, token: string): boolean {
  const cleanToken = (token || '').trim();
  if (!paymentId || !cleanToken) return false;
  const expected = createPaymentReceiptToken(paymentId);
  if (!expected) return false;
  return timingSafeCompare(expected, cleanToken);
}

/** Builds a signed download URL for `/api/payment/receipt`. */
export function buildPaymentReceiptUrl(paymentId: string): string {
  const cleanId = paymentId.trim();
  const token = createPaymentReceiptToken(cleanId);
  const qs = new URLSearchParams({ id: cleanId });
  if (token) qs.set('token', token);
  return `/api/payment/receipt?${qs.toString()}`;
}

function sanitizePdfText(input: string): string {
  return String(input || '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatIstDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(d)} IST`;
}

interface PdfTextLine {
  x: number;
  y: number;
  size: number;
  bold?: boolean;
  text: string;
}

/**
 * Generates a valid, GST-compliant PDF 1.4 receipt/tax invoice using pure Node (zero external deps).
 */
export function generateGstInvoicePdfBuffer(payment: PaymentRecord): Buffer {
  const gstin = (process.env.HENOTIC_GSTIN || '').trim();
  const gstRatePct = gstin ? Number(process.env.HENOTIC_GST_RATE_PCT || '0') : 0;
  const safeRate = Number.isFinite(gstRatePct) && gstRatePct >= 0 ? gstRatePct : 0;

  const grossAmount = Math.max(0, Math.round(Number(payment.amount) || 0));
  const taxableAmount = safeRate > 0 ? Math.round((grossAmount * 100) / (100 + safeRate)) : grossAmount;
  const gstAmount = grossAmount - taxableAmount;

  const invoiceNo = `INV-HN-${(payment.bookingRef || payment.paymentId || payment.id)
    .replace(/[^a-zA-Z0-9-]/g, '')
    .slice(-12)
    .toUpperCase()}`;
  const statusLabel =
    payment.status === 'verified'
      ? 'VERIFIED PAID'
      : payment.status === 'utr_submitted'
        ? 'UTR SUBMITTED (PENDING VERIFICATION)'
        : 'MOCK VERIFIED (DEV)';

  const checksum = crypto
    .createHash('sha256')
    .update(`${payment.id}|${payment.orderId}|${payment.paymentId}|${grossAmount}|${payment.status}`)
    .digest('hex')
    .slice(0, 24)
    .toUpperCase();

  const lines: PdfTextLine[] = [
    { x: 48, y: 766, size: 18, bold: true, text: 'HENOTIC DIAGNOSTICS' },
    { x: 48, y: 748, size: 10, bold: true, text: 'Henotic Healthcare | Tax Invoice / Official Payment Receipt' },
    { x: 48, y: 732, size: 8.5, text: '2nd Floor, Millennium Empire, Plot 47, Sector 15, Kharghar, Navi Mumbai 410210' },
    { x: 48, y: 719, size: 8.5, text: 'Helpline: 088793 27184 | Email: info@henoticdiagnostics.com | www.henoticdiagnostics.com' },
    {
      x: 48,
      y: 706,
      size: 8.5,
      bold: true,
      text: gstin
        ? `GSTIN: ${gstin} | SAC: 999312 (Diagnostic Healthcare Services)`
        : 'SAC: 999312 (Healthcare Diagnostic Services - GST Exempt, Notif. 12/2017-CT(R))',
    },

    { x: 48, y: 672, size: 11, bold: true, text: 'INVOICE & TRANSACTION DETAILS' },
    { x: 48, y: 652, size: 9.5, text: `Invoice Number: ${invoiceNo}` },
    { x: 320, y: 652, size: 9.5, text: `Date: ${formatIstDateTime(payment.createdAt)}` },
    { x: 48, y: 636, size: 9.5, text: `Order ID: ${payment.orderId}` },
    { x: 320, y: 636, size: 9.5, bold: true, text: `Status: ${statusLabel}` },
    { x: 48, y: 620, size: 9.5, text: `Payment / UTR Ref: ${payment.utrReference || payment.paymentId}` },
    { x: 320, y: 620, size: 9.5, text: `Method: ${(payment.paymentMethod || 'online').toUpperCase()}` },

    { x: 48, y: 586, size: 11, bold: true, text: 'PATIENT / BILLING DETAILS' },
    { x: 48, y: 566, size: 9.5, text: `Patient Name: ${payment.patientName || 'Online Booking Patient'}` },
    { x: 320, y: 566, size: 9.5, text: `Mobile: ${payment.patientPhone || 'N/A'}` },
    { x: 48, y: 550, size: 9.5, text: `Email: ${payment.patientEmail || 'N/A'}` },
    { x: 320, y: 550, size: 9.5, text: `Booking Ref: ${payment.bookingRef || 'N/A'}` },

    { x: 48, y: 512, size: 11, bold: true, text: 'SERVICE BREAKDOWN' },
    { x: 48, y: 492, size: 9.5, bold: true, text: 'Description' },
    { x: 360, y: 492, size: 9.5, bold: true, text: 'SAC' },
    { x: 465, y: 492, size: 9.5, bold: true, text: 'Amount (INR)' },

    { x: 48, y: 472, size: 9.5, text: (payment.serviceSlug || 'Diagnostic Investigation / Health Package').slice(0, 56) },
    { x: 360, y: 472, size: 9.5, text: '999312' },
    { x: 465, y: 472, size: 9.5, text: `INR ${taxableAmount.toLocaleString('en-IN')}.00` },

    { x: 340, y: 432, size: 9.5, text: 'Taxable Subtotal:' },
    { x: 465, y: 432, size: 9.5, text: `INR ${taxableAmount.toLocaleString('en-IN')}.00` },
    { x: 340, y: 416, size: 9.5, text: safeRate > 0 ? `GST (${safeRate}% incl.):` : 'GST (Exempt Healthcare):' },
    { x: 465, y: 416, size: 9.5, text: `INR ${gstAmount.toLocaleString('en-IN')}.00` },
    { x: 340, y: 396, size: 11, bold: true, text: 'TOTAL AMOUNT PAID:' },
    { x: 465, y: 396, size: 11, bold: true, text: `INR ${grossAmount.toLocaleString('en-IN')}.00` },

    { x: 48, y: 364, size: 9.5, bold: true, text: `Amount in Words: ${numberToIndianWords(grossAmount)}` },

    { x: 48, y: 318, size: 8.5, text: 'Verification Note: This is a computer-generated official payment receipt issued by Henotic Healthcare.' },
    { x: 48, y: 304, size: 8.5, text: 'No physical signature is required. For billing assistance call 088793 27184 (24x7).' },
    ...(payment.verifiedAt
      ? [{ x: 48, y: 290, size: 8.5, text: `Reconciled On: ${formatIstDateTime(payment.verifiedAt)} | By: ${payment.verifiedBy || 'Accounts Desk'}` }]
      : []),
    { x: 48, y: 270, size: 8, bold: true, text: `SHA-256 Audit Checksum: ${checksum}` },
  ];

  const ops: string[] = [
    '0.12 0.23 0.37 RG 1.2 w',
    '48 692 m 564 692 l S',
    '0.75 0.78 0.82 RG 0.6 w',
    '48 602 m 564 602 l S',
    '48 532 m 564 532 l S',
    '48 485 m 564 485 l S',
    '48 456 m 564 456 l S',
    '48 384 m 564 384 l S',
    '0 0 0 rg',
  ];

  for (const item of lines) {
    const fontKey = item.bold ? '/F2' : '/F1';
    ops.push(`BT ${fontKey} ${item.size} Tf 1 0 0 1 ${item.x} ${item.y} Tm (${sanitizePdfText(item.text)}) Tj ET`);
  }

  const streamContent = ops.join('\n');
  const streamBytes = Buffer.byteLength(streamContent, 'latin1');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let body = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, 'latin1'));
    body += obj;
  }

  const xrefOffset = Buffer.byteLength(body, 'latin1');
  body += `xref\n0 ${objects.length + 1}\n`;
  body += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    body += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(body, 'latin1');
}
