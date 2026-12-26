/**
 * Shared OTP normalization & validation helpers for `/api/reports/verify-otp`.
 */
export function normalizeIndianPhone(input: string): string | null {
  const digits = (input || '').replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

export function isValidOtpCode(code: string): boolean {
  return /^\d{4,6}$/.test((code || '').trim());
}

export function isMockOtpAllowed(): boolean {
  return process.env.NODE_ENV !== 'production';
}
