import crypto from 'crypto';
import { isConfiguredSecret } from '@/lib/config/integrations';
import { timingSafeCompare } from '@/lib/webhook/security';
import type { LeadStaffRole } from '@/lib/leads/lead-validation';

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const DEFAULT_STEP_SECONDS = 30;
const DEFAULT_DIGITS = 6;
const MAX_REPLAY_ENTRIES = 1000;

const _usedTotpSteps = new Set<string>();

/** Encodes raw bytes as uppercase RFC 4648 Base32 (no padding). */
export function base32Encode(buffer: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = '';

  for (let i = 0; i < buffer.length; i += 1) {
    value = (value << 8) | buffer[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }

  return output;
}

/** Decodes an RFC 4648 Base32 secret (ignoring spaces, hyphens, and `=` padding). */
export function base32Decode(input: string): Buffer {
  const cleaned = (input || '').toUpperCase().replace(/[\s\-=]+/g, '');
  if (!cleaned) return Buffer.alloc(0);

  let bits = 0;
  let value = 0;
  const bytes: number[] = [];

  for (let i = 0; i < cleaned.length; i += 1) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) {
      throw new Error(`Invalid Base32 character: ${cleaned[i]}`);
    }
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }

  return Buffer.from(bytes);
}

/** Generates a random RFC 6238 Base32 shared secret (default 160 bits / 20 bytes). */
export function generateTotpSecret(numBytes = 20): string {
  return base32Encode(crypto.randomBytes(Math.max(10, numBytes)));
}

function hotp(secretBytes: Buffer, counter: number, digits = DEFAULT_DIGITS): string {
  const counterBuf = Buffer.alloc(8);
  const high = Math.floor(counter / 0x100000000);
  const low = counter >>> 0;
  counterBuf.writeUInt32BE(high, 0);
  counterBuf.writeUInt32BE(low, 4);

  const hmac = crypto.createHmac('sha1', secretBytes).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const mod = 10 ** digits;
  return String(binary % mod).padStart(digits, '0');
}

/** Generates an RFC 6238 TOTP code (HMAC-SHA1, 30s step, 6 digits). */
export function generateTotpCode(
  base32Secret: string,
  timestampMs = Date.now(),
  stepSeconds = DEFAULT_STEP_SECONDS,
  digits = DEFAULT_DIGITS,
): string {
  const secretBytes = base32Decode(base32Secret);
  if (secretBytes.length === 0) {
    throw new Error('TOTP secret must be non-empty Base32.');
  }
  const counter = Math.floor(timestampMs / 1000 / stepSeconds);
  return hotp(secretBytes, counter, digits);
}

/**
 * Verifies a 6-digit RFC 6238 TOTP code with ±`windowSteps` drift tolerance
 * (default ±1 step = ±30s) and optional single-step replay protection.
 */
export function verifyTotpCode(
  base32Secret: string,
  candidateCode: string,
  opts?: {
    nowMs?: number;
    windowSteps?: number;
    stepSeconds?: number;
    digits?: number;
    preventReplay?: boolean;
  },
): boolean {
  const digits = opts?.digits ?? DEFAULT_DIGITS;
  const stepSeconds = opts?.stepSeconds ?? DEFAULT_STEP_SECONDS;
  const windowSteps = Math.max(0, Math.min(3, opts?.windowSteps ?? 1));
  const nowMs = opts?.nowMs ?? Date.now();
  const preventReplay = opts?.preventReplay !== false;

  const cleanCode = String(candidateCode || '').replace(/\s+/g, '');
  if (!new RegExp(`^\\d{${digits}}$`).test(cleanCode)) {
    return false;
  }

  let secretBytes: Buffer;
  try {
    secretBytes = base32Decode(base32Secret);
  } catch {
    return false;
  }
  if (secretBytes.length === 0) return false;

  const secretFp = crypto.createHash('sha256').update(secretBytes).digest('hex').slice(0, 12);
  const currentStep = Math.floor(nowMs / 1000 / stepSeconds);

  let matchedStep: number | null = null;
  for (let delta = -windowSteps; delta <= windowSteps; delta += 1) {
    const step = currentStep + delta;
    if (step < 0) continue;
    const expected = hotp(secretBytes, step, digits);
    if (timingSafeCompare(cleanCode, expected)) {
      matchedStep = step;
      break;
    }
  }

  if (matchedStep === null) return false;

  if (preventReplay) {
    const replayKey = `${secretFp}:${matchedStep}`;
    if (_usedTotpSteps.has(replayKey)) {
      return false;
    }
    if (_usedTotpSteps.size >= MAX_REPLAY_ENTRIES) {
      const oldest = _usedTotpSteps.values().next().value;
      if (oldest !== undefined) _usedTotpSteps.delete(oldest);
    }
    _usedTotpSteps.add(replayKey);
  }

  return true;
}

/** Builds an `otpauth://totp/...` provisioning URI compatible with Google Authenticator / Authy. */
export function buildTotpUri(params: {
  secret: string;
  accountName?: string;
  issuer?: string;
}): string {
  const issuer = (params.issuer || 'Henotic Diagnostics').trim();
  const account = (params.accountName || 'admin@henoticdiagnostics.com').trim();
  const cleanSecret = params.secret.toUpperCase().replace(/[\s\-=]+/g, '');
  const label = `${encodeURIComponent(issuer)}:${encodeURIComponent(account)}`;
  const qs = new URLSearchParams({
    secret: cleanSecret,
    issuer,
    algorithm: 'SHA1',
    digits: String(DEFAULT_DIGITS),
    period: String(DEFAULT_STEP_SECONDS),
  });
  return `otpauth://totp/${label}?${qs.toString()}`;
}

/**
 * Returns the configured real Base32 TOTP secret for a given staff role,
 * or `''` if unset or holding a template placeholder.
 */
export function getTotpSecretForRole(role: LeadStaffRole): string {
  const raw =
    role === 'admin'
      ? process.env.ADMIN_TOTP_SECRET
      : role === 'front_desk_coordinator'
        ? process.env.COORDINATOR_TOTP_SECRET
        : process.env.PHLEBOTOMY_TOTP_SECRET;

  if (!isConfiguredSecret(raw)) return '';
  return (raw as string).trim();
}

/** Returns true when TOTP 2FA is configured and enforced for the given role. */
export function isTotpEnforcedForRole(role: LeadStaffRole): boolean {
  return Boolean(getTotpSecretForRole(role));
}

/** Clears the TOTP replay protection cache (for unit tests). */
export function resetTotpReplayCacheForTests(): void {
  _usedTotpSteps.clear();
}
