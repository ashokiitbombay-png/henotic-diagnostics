/**
 * Isomorphic external-integration environment validation & readiness snapshot.
 * Zero Node built-ins / zero `server-only` imports so it can safely run in
 * Route Handlers, Server Components, Client Components, and CLI audit scripts.
 *
 * SECURITY: Never return or log raw secret values from this module.
 */

export type OtpProviderName = 'twilio' | 'msg91' | 'whatsapp' | 'none';

export interface ParsedSentryDsn {
  publicKey: string;
  host: string;
  projectId: string;
  envelopeUrl: string;
}

export interface OtpIntegrationStatus {
  provider: OtpProviderName;
  twilioConfigured: boolean;
  msg91Configured: boolean;
  whatsappOtpConfigured: boolean;
  configured: boolean;
  reportBackendEnabled: boolean;
  ready: boolean;
}

export interface IntegrationReadinessSnapshot {
  razorpayCheckout: boolean;
  razorpayWebhook: boolean;
  cloudflarePurge: boolean;
  otpProvider: OtpProviderName;
  otpConfigured: boolean;
  reportsPortalOtpEnabled: boolean;
  smtpConfigured: boolean;
  whatsappCloudConfigured: boolean;
  twilioSmsFallbackConfigured: boolean;
  sentryConfigured: boolean;
  tawktoConfigured: boolean;
  gtmConfigured: boolean;
  clarityConfigured: boolean;
  ga4Configured: boolean;
  metaPixelConfigured: boolean;
  crmWebhookConfigured: boolean;
  partnerExpiryWebhookConfigured: boolean;
  payloadCmsConfigured: boolean;
  prescriptionEncryptionDedicated: boolean;
  prescriptionGcsConfigured: boolean;
  adminTotpConfigured: boolean;
  sreAlertWebhookConfigured: boolean;
  limsWebhookConfigured: boolean;
}

const PLACEHOLDER_PATTERNS: RegExp[] = [
  /^<.*>$/,
  /\[SENSITIVE\]/i,
  /^(?:YOUR_|your-|PASTE_|CHANGE_ME|change-me)/,
  /<YOUR_|PASTE_THE_|PASTE_YOUR_|PLACEHOLDER/i,
  /^placeholder$/i,
  /^rzp_(?:test|live)_x{3,}$/i,
  /^(?:GTM|G)-X{3,}$/i,
  /^https?:\/\/xxx@sentry\.io\/xxx\/?$/i,
  /\b(?:your-crm\.com|your-whatsapp-gateway\.com|your-redis\.upstash\.io|example\.com)\b/i,
];

/**
 * Returns true when an env value is missing, blank, or matches a known template placeholder.
 * Deliberately does NOT reject short legitimate unit-test secrets such as
 * 'rzp-test-secret', 'rzp-wh-secret', 'rzp_live_abc123456789', 'zone_123', or 'cf_token_abc'.
 */
export function isPlaceholderEnvValue(value?: string): boolean {
  const clean = (value || '').trim();
  if (!clean) return true;
  return PLACEHOLDER_PATTERNS.some((re) => re.test(clean));
}

export function isConfiguredSecret(value?: string): boolean {
  return !isPlaceholderEnvValue(value);
}

/**
 * Validates outbound webhook URLs.
 * Allows https: everywhere; allows http: strictly for localhost / loopback.
 */
export function isValidHttpWebhookUrl(value?: string): boolean {
  if (!isConfiguredSecret(value)) return false;
  try {
    const url = new URL((value as string).trim());
    if (url.protocol === 'https:') return Boolean(url.hostname);
    if (url.protocol === 'http:') {
      return (
        url.hostname === 'localhost' ||
        url.hostname === '127.0.0.1' ||
        url.hostname === '::1' ||
        url.hostname === '[::1]'
      );
    }
    return false;
  } catch {
    return false;
  }
}

export function isValidTawkPropertyId(value?: string): boolean {
  return /^[a-f0-9]{24}$/i.test((value || '').trim());
}

export function isValidTawkWidgetId(value?: string): boolean {
  return /^[a-z0-9]{6,24}$/i.test((value || '').trim());
}

export function isValidGtmId(value?: string): boolean {
  const clean = (value || '').trim();
  return /^GTM-[A-Z0-9]{5,}$/i.test(clean) && !/^GTM-X+$/i.test(clean);
}

export function isValidGa4Id(value?: string): boolean {
  const clean = (value || '').trim();
  return /^G-[A-Z0-9]{6,}$/i.test(clean) && !/^G-X+$/i.test(clean);
}

export function isValidMetaPixelId(value?: string): boolean {
  return /^\d{8,20}$/.test((value || '').trim());
}

export function isValidClarityId(value?: string): boolean {
  const clean = (value || '').trim();
  return isConfiguredSecret(clean) && /^[a-z0-9]{6,20}$/i.test(clean);
}

/**
 * Parses a Sentry DSN into its ingest envelope URL without shipping @sentry/nextjs.
 * Returns null if unset, placeholder, or malformed.
 */
export function parseSentryDsn(dsn?: string): ParsedSentryDsn | null {
  if (!isConfiguredSecret(dsn)) return null;
  try {
    const url = new URL((dsn as string).trim());
    const isLocalHttp =
      url.protocol === 'http:' &&
      (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]');
    if (url.protocol !== 'https:' && !isLocalHttp) return null;

    const publicKey = (url.username || '').trim();
    if (!publicKey || /^x+$/i.test(publicKey)) return null;
    if (!url.host) return null;

    const pathMatch = url.pathname.match(/^(.*)\/(\d+)\/?$/);
    if (!pathMatch) return null;

    const prefix = pathMatch[1] && pathMatch[1] !== '/' ? pathMatch[1].replace(/\/+$/, '') : '';
    const projectId = pathMatch[2];
    const envelopeUrl = `${url.protocol}//${url.host}${prefix}/api/${projectId}/envelope/?sentry_key=${encodeURIComponent(publicKey)}&sentry_version=7`;

    return {
      publicKey,
      host: url.host,
      projectId,
      envelopeUrl,
    };
  } catch {
    return null;
  }
}

export function getOtpIntegrationStatus(
  env: Record<string, string | undefined> = process.env
): OtpIntegrationStatus {
  const rawProvider = (env.OTP_PROVIDER || '').trim().toLowerCase();
  const provider: OtpProviderName =
    rawProvider === 'twilio' || rawProvider === 'msg91' || rawProvider === 'whatsapp'
      ? rawProvider
      : 'none';

  const twilioConfigured =
    provider === 'twilio' &&
    isConfiguredSecret(env.TWILIO_ACCOUNT_SID) &&
    isConfiguredSecret(env.TWILIO_AUTH_TOKEN) &&
    isConfiguredSecret(env.TWILIO_VERIFY_SID);

  const msg91Configured = provider === 'msg91' && isConfiguredSecret(env.MSG91_AUTH_KEY);
  const whatsappOtpConfigured =
    provider === 'whatsapp' &&
    isConfiguredSecret(env.WHATSAPP_API_TOKEN || env.WHATSAPP_ACCESS_TOKEN) &&
    isConfiguredSecret(env.WHATSAPP_PHONE_NUMBER_ID);
  const configured = twilioConfigured || msg91Configured || whatsappOtpConfigured;
  const reportBackendEnabled = env.NEXT_PUBLIC_HAS_REPORT_BACKEND === 'true';

  return {
    provider,
    twilioConfigured,
    msg91Configured,
    whatsappOtpConfigured,
    configured,
    reportBackendEnabled,
    ready: configured && reportBackendEnabled,
  };
}

export function getIntegrationReadinessSnapshot(
  env: Record<string, string | undefined> = process.env
): IntegrationReadinessSnapshot {
  const otp = getOtpIntegrationStatus(env);

  const whatsappToken = (env.WHATSAPP_API_TOKEN || env.WHATSAPP_ACCESS_TOKEN || '').trim();
  const hasWhatsappEndpoint =
    isConfiguredSecret(env.WHATSAPP_PHONE_NUMBER_ID) ||
    isValidHttpWebhookUrl(env.WHATSAPP_API_URL);

  const payloadUrl = (env.PAYLOAD_INTERNAL_URL || env.PAYLOAD_CMS_URL || '').trim();
  const crmUrl = (env.CRM_LEAD_WEBHOOK_URL || env.WHATSAPP_WEBHOOK_URL || '').trim();
  const hasPrescriptionGcsCreds =
    isConfiguredSecret(env.PRESCRIPTION_GCS_CREDENTIALS_JSON) ||
    isConfiguredSecret(env.PRESCRIPTION_GCS_KEY_FILE) ||
    isConfiguredSecret(env.GCS_BACKUP_KEY_FILE) ||
    isConfiguredSecret(env.GOOGLE_APPLICATION_CREDENTIALS);

  return {
    razorpayCheckout:
      isConfiguredSecret(env.NEXT_PUBLIC_RAZORPAY_KEY_ID) &&
      isConfiguredSecret(env.RAZORPAY_KEY_SECRET),
    razorpayWebhook: isConfiguredSecret(env.RAZORPAY_WEBHOOK_SECRET),
    cloudflarePurge:
      isConfiguredSecret(env.CLOUDFLARE_ZONE_ID) &&
      isConfiguredSecret(env.CLOUDFLARE_API_TOKEN),
    otpProvider: otp.provider,
    otpConfigured: otp.configured,
    reportsPortalOtpEnabled: otp.ready,
    smtpConfigured:
      isConfiguredSecret(env.SMTP_HOST) &&
      isConfiguredSecret(env.SMTP_USER) &&
      isConfiguredSecret(env.SMTP_PASS),
    whatsappCloudConfigured: isConfiguredSecret(whatsappToken) && hasWhatsappEndpoint,
    twilioSmsFallbackConfigured:
      isConfiguredSecret(env.TWILIO_ACCOUNT_SID) &&
      isConfiguredSecret(env.TWILIO_AUTH_TOKEN) &&
      isConfiguredSecret(env.TWILIO_FROM_NUMBER),
    sentryConfigured: Boolean(
      parseSentryDsn(env.NEXT_PUBLIC_SENTRY_DSN) || parseSentryDsn(env.SENTRY_DSN)
    ),
    tawktoConfigured: isValidTawkPropertyId(env.NEXT_PUBLIC_TAWKTO_ID),
    gtmConfigured: isValidGtmId(env.NEXT_PUBLIC_GTM_ID),
    clarityConfigured: isValidClarityId(env.NEXT_PUBLIC_CLARITY_ID),
    ga4Configured: isValidGa4Id(env.NEXT_PUBLIC_GA4_ID),
    metaPixelConfigured: isValidMetaPixelId(env.NEXT_PUBLIC_FB_PIXEL_ID),
    crmWebhookConfigured: isValidHttpWebhookUrl(crmUrl),
    partnerExpiryWebhookConfigured: isValidHttpWebhookUrl(env.PARTNER_EXPIRY_ALERT_WEBHOOK_URL),
    payloadCmsConfigured:
      isValidHttpWebhookUrl(payloadUrl) && isConfiguredSecret(env.PAYLOAD_API_KEY),
    prescriptionEncryptionDedicated: isConfiguredSecret(env.PRESCRIPTION_ENCRYPTION_KEY),
    prescriptionGcsConfigured:
      isConfiguredSecret(env.PRESCRIPTION_GCS_BUCKET) && hasPrescriptionGcsCreds,
    adminTotpConfigured: isConfiguredSecret(env.ADMIN_TOTP_SECRET),
    sreAlertWebhookConfigured: isValidHttpWebhookUrl(env.SRE_ALERT_WEBHOOK_URL),
    limsWebhookConfigured: isConfiguredSecret(env.LIMS_WEBHOOK_SECRET),
  };
}
