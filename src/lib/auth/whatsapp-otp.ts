import crypto from 'node:crypto';
import { getRedis } from '@/lib/cache/redis';
import { isConfiguredSecret } from '@/lib/config/integrations';
import { timingSafeCompare } from '@/lib/webhook/security';

const OTP_TTL_SECONDS = 600;
const DEV_OTP_SALT = 'henotic-dev-whatsapp-otp-salt-v1';

const inMemoryOtpStore = new Map<string, { hash: string; expiresAtMs: number }>();

function getOtpSalt(): string {
  return (
    process.env.REPORT_SESSION_SECRET ||
    process.env.PAYLOAD_SECRET ||
    (process.env.NODE_ENV !== 'production' ? DEV_OTP_SALT : '')
  ).trim();
}

function hashOtp(phone10: string, code: string): string {
  return crypto
    .createHash('sha256')
    .update(`${getOtpSalt()}:${phone10}:${code}`)
    .digest('hex');
}

export function isWhatsAppOtpConfigured(): boolean {
  return (
    isConfiguredSecret(process.env.WHATSAPP_API_TOKEN) &&
    isConfiguredSecret(process.env.WHATSAPP_PHONE_NUMBER_ID)
  );
}

export async function issueAndSendWhatsAppOtp(
  phone10: string,
  options: { fetchImpl?: typeof fetch } = {},
): Promise<{ sent: boolean; code?: string; error?: string }> {
  const token = (process.env.WHATSAPP_API_TOKEN || '').trim();
  const phoneNumberId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  if (!isConfiguredSecret(token) || !isConfiguredSecret(phoneNumberId)) {
    return { sent: false, error: 'WhatsApp Cloud API OTP credentials not configured.' };
  }

  const code = String(crypto.randomInt(100000, 1000000));
  const digest = hashOtp(phone10, code);
  const expiresAtMs = Date.now() + OTP_TTL_SECONDS * 1000;
  const key = `henotic:otp:${phone10}`;

  const redis = getRedis() as unknown as {
    set?: (k: string, v: string, opts?: Record<string, unknown>) => Promise<unknown>;
  } | null;

  if (redis && typeof redis.set === 'function') {
    await redis.set(key, digest, { ex: OTP_TTL_SECONDS });
  } else {
    inMemoryOtpStore.set(key, { hash: digest, expiresAtMs });
  }

  const apiVersion = (
    process.env.WHATSAPP_GRAPH_VERSION ||
    process.env.WHATSAPP_API_VERSION ||
    'v21.0'
  ).trim();
  const endpoint = `https://graph.facebook.com/${apiVersion}/${encodeURIComponent(phoneNumberId)}/messages`;
  const fetchFn = options.fetchImpl ?? fetch;

  const otpTemplateName = (process.env.WHATSAPP_OTP_TEMPLATE_NAME || '').trim();
  const useTemplate = isConfiguredSecret(otpTemplateName);
  const templateLang = (
    process.env.WHATSAPP_OTP_TEMPLATE_LANG ||
    process.env.WHATSAPP_TEMPLATE_LANG ||
    'en'
  ).trim();

  const messagePayload = useTemplate
    ? {
        messaging_product: 'whatsapp',
        to: `91${phone10}`,
        type: 'template',
        template: {
          name: otpTemplateName,
          language: { code: templateLang },
          components: [
            {
              type: 'body',
              parameters: [{ type: 'text', text: code }],
            },
            ...(process.env.WHATSAPP_OTP_TEMPLATE_HAS_COPY_BUTTON === 'true'
              ? [
                  {
                    type: 'button',
                    sub_type: 'url',
                    index: '0',
                    parameters: [{ type: 'text', text: code }],
                  },
                ]
              : []),
          ],
        },
      }
    : {
        messaging_product: 'whatsapp',
        to: `91${phone10}`,
        type: 'text',
        text: {
          body: `Your Henotic Diagnostics secure report portal OTP is ${code}. Valid for 10 minutes. Do not share this code with anyone.`,
        },
      };

  const res = await fetchFn(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(messagePayload),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    return { sent: false, error: `WhatsApp OTP dispatch failed (${res.status})` };
  }

  return {
    sent: true,
    ...(process.env.NODE_ENV !== 'production' ? { code } : {}),
  };
}

export async function verifyStoredWhatsAppOtp(phone10: string, code: string): Promise<boolean> {
  const key = `henotic:otp:${phone10}`;
  const expectedHash = hashOtp(phone10, code);

  const redis = getRedis() as unknown as {
    get?: <T = string>(k: string) => Promise<T | null>;
    del?: (k: string) => Promise<unknown>;
  } | null;

  let storedHash: string | null = null;
  if (redis && typeof redis.get === 'function') {
    const raw = await redis.get<string>(key);
    storedHash = typeof raw === 'string' ? raw : null;
  } else {
    const entry = inMemoryOtpStore.get(key);
    if (entry && entry.expiresAtMs >= Date.now()) {
      storedHash = entry.hash;
    } else if (entry) {
      inMemoryOtpStore.delete(key);
    }
  }

  if (!storedHash) return false;
  const matched = timingSafeCompare(storedHash, expectedHash);
  if (matched) {
    if (redis && typeof redis.del === 'function') {
      await redis.del(key).catch(() => undefined);
    }
    inMemoryOtpStore.delete(key);
  }
  return matched;
}

export function clearInMemoryOtpStoreForTests(): void {
  inMemoryOtpStore.clear();
}
