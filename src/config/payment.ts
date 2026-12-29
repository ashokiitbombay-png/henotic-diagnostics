export const PAYMENT_CONFIG = {
  razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
  currency: 'INR',
  companyName: 'Henotic Diagnostics',
  companyLogo: 'https://cdn.henoticdiagnostics.com/Reception%20Area/henotic-diagnostics-mri-scan-panvel.webp',
  description: 'Diagnostic Service Booking',
  theme: { color: '#1e3a5f' },
};

export const DIRECT_PAYMENT_MODES = [
  'gpay',
  'phonepe',
  'paytm',
  'upi_qr',
  'imps',
  'neft',
] as const;

export type DirectPaymentMode = (typeof DIRECT_PAYMENT_MODES)[number];

export const DIRECT_PAYMENT_MODE_LABELS: Record<DirectPaymentMode, string> = {
  gpay: 'Google Pay (GPay)',
  phonepe: 'PhonePe',
  paytm: 'Paytm',
  upi_qr: 'UPI QR Scan',
  imps: 'ICICI Bank IMPS',
  neft: 'ICICI Bank NEFT',
};

export const HENOTIC_PAYMENT_METHODS = {
  merchantName: 'Henotic Healthcare',
  brandName: 'Henotic Diagnostics',
  upi: {
    vpa: 'ashokiitbombay@okicici',
    payeeName: 'Henotic Healthcare',
    mobileNumber: '8879327184',
    mobileDisplay: '88793 27184',
    qrMerchantPhoneDisplay: '9372853584',
    paytmQrImagePath: '/images/payment/henotic-paytm-upi-qr.jpg',
    supportedApps: [
      'Google Pay (GPay)',
      'PhonePe',
      'Paytm',
      'BHIM UPI',
      'Credit Card on UPI',
    ],
  },
  bank: {
    accountHolderName: 'Henotic Healthcare',
    bankName: 'ICICI Bank',
    branchName: 'Kharghar Branch',
    accountNumber: '103005001895',
    neftIfsc: 'ICIC0001030',
    impsIfsc: 'ICIC0001030',
    accountType: 'Current Account',
    supportedModes: ['IMPS (Instant 24×7)', 'NEFT', 'RTGS'],
  },
  whatsappReceiptPhone: '918879327184',
  helplineDisplay: '088793 27184',
  helplineTel: 'tel:+918879327184',
} as const;

export function isRazorpayConfigured(keyId: string = PAYMENT_CONFIG.razorpayKeyId): boolean {
  const clean = (keyId || '').trim();
  if (!clean) return false;
  if (/^(?:<.*>|YOUR_|PASTE_|CHANGE_ME|placeholder)/i.test(clean)) return false;
  if (/<YOUR_|PASTE_THE_|PASTE_YOUR_|PLACEHOLDER/i.test(clean)) return false;
  return true;
}

export interface UpiPaymentUriOptions {
  amount?: number;
  note?: string;
  transactionRef?: string;
}

function buildUpiQueryString(options: UpiPaymentUriOptions = {}): string {
  const params = new URLSearchParams({
    pa: HENOTIC_PAYMENT_METHODS.upi.vpa,
    pn: HENOTIC_PAYMENT_METHODS.upi.payeeName,
    cu: 'INR',
  });

  if (typeof options.amount === 'number' && Number.isFinite(options.amount) && options.amount > 0) {
    params.set('am', options.amount.toFixed(2));
  }

  const cleanNote = options.note?.trim();
  if (cleanNote) {
    params.set('tn', cleanNote.slice(0, 80));
  }

  const cleanRef = options.transactionRef?.trim();
  if (cleanRef) {
    params.set('tr', cleanRef.slice(0, 35));
  }

  // RFC 3986 space encoding (%20) is safer than `+` across GPay / PhonePe / Paytm
  return params.toString().replace(/\+/g, '%20');
}

export function buildUpiPaymentUri(options: UpiPaymentUriOptions = {}): string {
  return `upi://pay?${buildUpiQueryString(options)}`;
}

export function buildUpiAppDeepLinks(options: UpiPaymentUriOptions = {}) {
  const qs = buildUpiQueryString(options);
  return {
    generic: `upi://pay?${qs}`,
    gpay: `tez://upi/pay?${qs}`,
    phonepe: `phonepe://pay?${qs}`,
    paytm: `paytmmp://pay?${qs}`,
  };
}

export interface PayOnlineUrlParams {
  amount?: number;
  service?: string;
  slug?: string;
  name?: string;
  phone?: string;
  email?: string;
  ref?: string;
}

/**
 * Extracts the leading rupee integer from labels such as '₹5,500', 'From ₹6,500',
 * or '₹2,499 – ₹3,999'. Returns undefined when no amount >= 100 is found.
 */
export function parseLeadingInrAmount(label?: string): number | undefined {
  if (!label || typeof label !== 'string') return undefined;
  const match = label.match(/₹\s*([\d,]+)/) || label.match(/\b([\d,]{3,})\b/);
  if (!match?.[1]) return undefined;
  const parsed = parseInt(match[1].replace(/,/g, ''), 10);
  return Number.isFinite(parsed) && parsed >= 100 ? parsed : undefined;
}

/**
 * Builds a pre-filled internal /pay-online URL omitting empty or invalid parameters.
 */
export function buildPayOnlineUrl(params: PayOnlineUrlParams = {}): string {
  const qs = new URLSearchParams();
  if (typeof params.amount === 'number' && Number.isFinite(params.amount) && params.amount >= 100) {
    qs.set('amount', String(Math.round(params.amount)));
  }
  const fields: Array<[keyof Omit<PayOnlineUrlParams, 'amount'>, string]> = [
    ['service', 'service'],
    ['slug', 'slug'],
    ['name', 'name'],
    ['phone', 'phone'],
    ['email', 'email'],
    ['ref', 'ref'],
  ];
  for (const [key, queryKey] of fields) {
    const val = params[key]?.trim();
    if (val) qs.set(queryKey, val);
  }
  const query = qs.toString();
  return query ? `/pay-online?${query}` : '/pay-online';
}
