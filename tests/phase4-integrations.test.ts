import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  getIntegrationReadinessSnapshot,
  getOtpIntegrationStatus,
  isPlaceholderEnvValue,
  isValidHttpWebhookUrl,
  isValidTawkPropertyId,
  parseSentryDsn,
} from '@/lib/config/integrations';
import { isRazorpayConfigured } from '@/config/payment';
import { POST as createPaymentOrder } from '@/app/api/payment/create-order/route';
import { POST as verifyPayment } from '@/app/api/payment/verify/route';
import { POST as razorpayWebhook } from '@/app/api/payment/webhook/route';
import { POST as sendOtp } from '@/app/api/reports/send-otp/route';
import { POST as verifyOtp } from '@/app/api/reports/verify-otp/route';
import { GET as getHealth } from '@/app/api/health/route';
import { buildSentryEnvelope, captureServerException } from '@/lib/monitoring/sentry';
import { purgeNginxAndEdgeCache } from '@/lib/cache/nginx-purge';
import { notifyLeadCreated } from '@/lib/leads/lead-notifications';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';

describe('Phase 4 — External Integrations Hardening & Readiness', () => {
  const originalEnv = { ...process.env };
  let tempDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase4-test-'));
    process.env.LEAD_DATA_DIR = tempDir;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.REDIS_URL;
    delete process.env.MONGODB_URI;
    delete process.env.CLOUDFLARE_ZONE_ID;
    delete process.env.CLOUDFLARE_API_TOKEN;
    delete process.env.SENTRY_DSN;
    delete process.env.NEXT_PUBLIC_SENTRY_DSN;
    delete process.env.CRM_LEAD_WEBHOOK_URL;
    delete process.env.WHATSAPP_WEBHOOK_URL;
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.WHATSAPP_API_TOKEN;
    delete process.env.WHATSAPP_ACCESS_TOKEN;
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;
    delete process.env.OTP_PROVIDER;
    delete process.env.TWILIO_ACCOUNT_SID;
    delete process.env.TWILIO_AUTH_TOKEN;
    delete process.env.TWILIO_VERIFY_SID;
    delete process.env.MSG91_AUTH_KEY;
    delete process.env.MSG91_TEMPLATE_ID;
    delete process.env.NEXT_PUBLIC_HAS_REPORT_BACKEND;
    delete process.env.PRESCRIPTION_ENCRYPTION_KEY;
    delete process.env.PRESCRIPTION_GCS_BUCKET;
    delete process.env.PRESCRIPTION_GCS_KEY_FILE;
    delete process.env.GCS_BACKUP_KEY_FILE;
    delete process.env.ADMIN_TOTP_SECRET;
    delete process.env.SRE_ALERT_WEBHOOK_URL;
    delete process.env.WHATSAPP_OTP_TEMPLATE_NAME;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    process.env = { ...originalEnv };
    resetRateLimitMemoryStore();
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('rejects template placeholders while accepting real & test-fixture credentials', () => {
    expect(isPlaceholderEnvValue('')).toBe(true);
    expect(isPlaceholderEnvValue('   ')).toBe(true);
    expect(isPlaceholderEnvValue('<YOUR_RAZORPAY_KEY_ID>')).toBe(true);
    expect(isPlaceholderEnvValue('YOUR_KEY')).toBe(true);
    expect(isPlaceholderEnvValue('your-razorpay-secret')).toBe(true);
    expect(isPlaceholderEnvValue('placeholder')).toBe(true);
    expect(isPlaceholderEnvValue('rzp_test_xxxxx')).toBe(true);
    expect(isPlaceholderEnvValue('rzp_live_xxxxx')).toBe(true);
    expect(isPlaceholderEnvValue('https://xxx@sentry.io/xxx')).toBe(true);
    expect(isPlaceholderEnvValue('https://your-crm.com/webhooks/henotic-leads')).toBe(true);

    // Must NOT reject legitimate test fixture values
    expect(isPlaceholderEnvValue('rzp-test-secret')).toBe(false);
    expect(isPlaceholderEnvValue('rzp-wh-secret')).toBe(false);
    expect(isPlaceholderEnvValue('rzp-webhook-secret-123')).toBe(false);
    expect(isPlaceholderEnvValue('rzp_live_abc123456789')).toBe(false);
    expect(isPlaceholderEnvValue('live_secret_value_xyz')).toBe(false);
    expect(isPlaceholderEnvValue('whsec_live_value_xyz')).toBe(false);
    expect(isPlaceholderEnvValue('zone_123')).toBe(false);
    expect(isPlaceholderEnvValue('cf_token_abc')).toBe(false);

    expect(isRazorpayConfigured('rzp_test_xxxxx')).toBe(false);
    expect(isRazorpayConfigured('rzp_live_abc123456789')).toBe(true);

    expect(isValidHttpWebhookUrl('https://your-crm.com/webhooks/henotic-leads')).toBe(false);
    expect(isValidHttpWebhookUrl('http://insecure.remote-crm.net/hook')).toBe(false);
    expect(isValidHttpWebhookUrl('http://127.0.0.1:4000/hook')).toBe(true);
    expect(isValidHttpWebhookUrl('https://hooks.henotic-crm.in/leads')).toBe(true);

    expect(isValidTawkPropertyId('6a492d5fb271bd1d477eafc0')).toBe(true);
    expect(isValidTawkPropertyId('your-tawkto-property-id')).toBe(false);

    const validDsn = parseSentryDsn('https://abcdef123456@o12345.ingest.sentry.io/67890');
    expect(validDsn).not.toBeNull();
    expect(validDsn?.envelopeUrl).toBe(
      'https://o12345.ingest.sentry.io/api/67890/envelope/?sentry_key=abcdef123456&sentry_version=7'
    );
    expect(parseSentryDsn('https://xxx@sentry.io/xxx')).toBeNull();
    expect(parseSentryDsn('not-a-dsn')).toBeNull();

    const otp = getOtpIntegrationStatus({
      OTP_PROVIDER: 'twilio',
      TWILIO_ACCOUNT_SID: 'AC123',
      TWILIO_AUTH_TOKEN: 'tok123',
      TWILIO_VERIFY_SID: 'VA123',
      NEXT_PUBLIC_HAS_REPORT_BACKEND: 'true',
    });
    expect(otp.ready).toBe(true);
    expect(otp.provider).toBe('twilio');

    const waOtp = getOtpIntegrationStatus({
      OTP_PROVIDER: 'whatsapp',
      WHATSAPP_API_TOKEN: 'EAA_live_token_123',
      WHATSAPP_PHONE_NUMBER_ID: '1547994531712020',
      NEXT_PUBLIC_HAS_REPORT_BACKEND: 'true',
    });
    expect(waOtp.provider).toBe('whatsapp');
    expect(waOtp.whatsappOtpConfigured).toBe(true);
    expect(waOtp.configured).toBe(true);
    expect(waOtp.ready).toBe(true);

    const waOtpPlaceholder = getOtpIntegrationStatus({
      OTP_PROVIDER: 'whatsapp',
      WHATSAPP_API_TOKEN: 'your-permanent-system-user-whatsapp-token',
      WHATSAPP_PHONE_NUMBER_ID: '1547994531712020',
      NEXT_PUBLIC_HAS_REPORT_BACKEND: 'true',
    });
    expect(waOtpPlaceholder.whatsappOtpConfigured).toBe(false);
    expect(waOtpPlaceholder.configured).toBe(false);
    expect(waOtpPlaceholder.ready).toBe(false);

    const snap = getIntegrationReadinessSnapshot({
      NEXT_PUBLIC_RAZORPAY_KEY_ID: 'rzp_test_xxxxx',
      RAZORPAY_KEY_SECRET: 'your-razorpay-secret',
      NEXT_PUBLIC_TAWKTO_ID: '6a492d5fb271bd1d477eafc0',
      PRESCRIPTION_ENCRYPTION_KEY: 'placeholder',
      PRESCRIPTION_GCS_BUCKET: 'my-bucket',
      ADMIN_TOTP_SECRET: 'your-totp-secret',
      SRE_ALERT_WEBHOOK_URL: 'http://insecure.example.net/hook',
    });
    expect(snap.razorpayCheckout).toBe(false);
    expect(snap.tawktoConfigured).toBe(true);
    expect(snap.prescriptionEncryptionDedicated).toBe(false);
    expect(snap.prescriptionGcsConfigured).toBe(false);
    expect(snap.adminTotpConfigured).toBe(false);
    expect(snap.sreAlertWebhookConfigured).toBe(false);
    expect(snap.limsWebhookConfigured).toBe(false);

    const opsReadySnap = getIntegrationReadinessSnapshot({
      PRESCRIPTION_ENCRYPTION_KEY: 'hn_rxk_real_secret_value_123',
      PRESCRIPTION_GCS_BUCKET: 'henotic-private-rx-bucket',
      GCS_BACKUP_KEY_FILE: '/var/www/henotic-diagnostics/.secrets/gcs-backup-sa.json',
      ADMIN_TOTP_SECRET: 'JBSWY3DPEHPK3PXP',
      SRE_ALERT_WEBHOOK_URL: 'https://alerts.henotic-ops.in/sre',
      LIMS_WEBHOOK_SECRET: 'hn_lims_secret_xyz_123',
    });
    expect(opsReadySnap.prescriptionEncryptionDedicated).toBe(true);
    expect(opsReadySnap.prescriptionGcsConfigured).toBe(true);
    expect(opsReadySnap.adminTotpConfigured).toBe(true);
    expect(opsReadySnap.sreAlertWebhookConfigured).toBe(true);
    expect(opsReadySnap.limsWebhookConfigured).toBe(true);
  });

  it('fails closed in production when Razorpay keys are placeholders', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID = 'rzp_test_xxxxx';
    process.env.RAZORPAY_KEY_SECRET = 'your-razorpay-secret';
    process.env.RAZORPAY_WEBHOOK_SECRET = 'placeholder';

    const orderRes = await createPaymentOrder(
      new NextRequest('http://localhost:3000/api/payment/create-order', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.40.0.1' },
        body: JSON.stringify({ amount: 4500, serviceSlug: 'mri-scan' }),
      })
    );
    expect(orderRes.status).toBe(503);

    const verifyRes = await verifyPayment(
      new NextRequest('http://localhost:3000/api/payment/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.40.0.2' },
        body: JSON.stringify({
          razorpay_order_id: 'ord_1',
          razorpay_payment_id: 'pay_1',
          razorpay_signature: 'sig_1',
        }),
      })
    );
    expect(verifyRes.status).toBe(500);

    const whRes = await razorpayWebhook(
      new NextRequest('http://localhost:3000/api/payment/webhook', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-forwarded-for': '10.40.0.3',
          'x-razorpay-signature': 'sig_1',
        },
        body: JSON.stringify({ event: 'payment.captured' }),
      })
    );
    expect(whRes.status).toBe(503);
  });

  it('POST /api/reports/send-otp validates, mocks in dev, dispatches Twilio/MSG91, rate-limits, and fails closed on placeholders', async () => {
    // Invalid phone -> 400
    const badRes = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.1' },
        body: JSON.stringify({ phone: '12345' }),
      })
    );
    expect(badRes.status).toBe(400);

    // Dev mock -> 200
    process.env.OTP_PROVIDER = 'mock';
    const mockRes = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.2' },
        body: JSON.stringify({ phone: '9820111222' }),
      })
    );
    expect(mockRes.status).toBe(200);
    expect((await mockRes.json()).mock).toBe(true);

    // Production unset -> 503 with WhatsApp fallback URL
    vi.stubEnv('NODE_ENV', 'production');
    delete process.env.OTP_PROVIDER;
    const unconfRes = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.3' },
        body: JSON.stringify({ phone: '9820333444' }),
      })
    );
    expect(unconfRes.status).toBe(503);
    expect((await unconfRes.json()).whatsappDeskUrl).toContain('918879327184');

    // Production placeholder Twilio -> 503, zero outbound fetch
    const placeholderFetch = vi.fn();
    vi.stubGlobal('fetch', placeholderFetch);
    process.env.OTP_PROVIDER = 'twilio';
    process.env.TWILIO_ACCOUNT_SID = 'your-twilio-sid';
    process.env.TWILIO_AUTH_TOKEN = 'your-twilio-token';
    process.env.TWILIO_VERIFY_SID = 'your-twilio-verify-service-sid';
    const phTwilioRes = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.4' },
        body: JSON.stringify({ phone: '9820555666' }),
      })
    );
    expect(phTwilioRes.status).toBe(503);
    expect(placeholderFetch).not.toHaveBeenCalled();

    // Production valid Twilio Verify -> 200
    resetRateLimitMemoryStore();
    const twilioFetch = vi.fn().mockImplementation(async () =>
      new Response(JSON.stringify({ status: 'pending' }), { status: 201 })
    );
    vi.stubGlobal('fetch', twilioFetch);
    process.env.TWILIO_ACCOUNT_SID = 'AC1234567890';
    process.env.TWILIO_AUTH_TOKEN = 'real_auth_token';
    process.env.TWILIO_VERIFY_SID = 'VA9876543210';
    const twilioRes = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.5' },
        body: JSON.stringify({ phone: '9820777888' }),
      })
    );
    expect(twilioRes.status).toBe(200);
    expect((await twilioRes.json()).provider).toBe('twilio');
    expect(twilioFetch.mock.calls[0][0]).toBe(
      'https://verify.twilio.com/v2/Services/VA9876543210/Verifications'
    );
    const twilioHeaders = twilioFetch.mock.calls[0][1].headers as Record<string, string>;
    expect(twilioHeaders.Authorization).toBe(
      `Basic ${Buffer.from('AC1234567890:real_auth_token').toString('base64')}`
    );
    expect(String(twilioFetch.mock.calls[0][1].body)).toContain('To=%2B919820777888');
    expect(String(twilioFetch.mock.calls[0][1].body)).toContain('Channel=sms');

    // Rate limit per phone: 3 allowed, 4th -> 429
    for (let i = 0; i < 2; i++) {
      const ok = await sendOtp(
        new NextRequest('http://localhost:3000/api/reports/send-otp', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.5' },
          body: JSON.stringify({ phone: '9820777888' }),
        })
      );
      expect(ok.status).toBe(200);
    }
    const limited = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.5' },
        body: JSON.stringify({ phone: '9820777888' }),
      })
    );
    expect(limited.status).toBe(429);

    // Production valid MSG91 -> 200
    resetRateLimitMemoryStore();
    const msg91Fetch = vi.fn().mockImplementation(async () =>
      new Response(JSON.stringify({ type: 'success' }), { status: 200 })
    );
    vi.stubGlobal('fetch', msg91Fetch);
    process.env.OTP_PROVIDER = 'msg91';
    process.env.MSG91_AUTH_KEY = 'msg91_live_key';
    process.env.MSG91_TEMPLATE_ID = 'tpl_12345';
    const msg91Res = await sendOtp(
      new NextRequest('http://localhost:3000/api/reports/send-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.41.0.6' },
        body: JSON.stringify({ phone: '9820999000' }),
      })
    );
    expect(msg91Res.status).toBe(200);
    expect((await msg91Res.json()).provider).toBe('msg91');
    expect(msg91Fetch.mock.calls[0][0]).toBe('https://control.msg91.com/api/v5/otp');
    expect((msg91Fetch.mock.calls[0][1].headers as Record<string, string>).authkey).toBe(
      'msg91_live_key'
    );
    expect(JSON.parse(String(msg91Fetch.mock.calls[0][1].body))).toEqual({
      mobile: '919820999000',
      template_id: 'tpl_12345',
    });
  });

  it('POST /api/reports/verify-otp rejects placeholder provider credentials without calling upstream', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const mockFetch = vi.fn();
    vi.stubGlobal('fetch', mockFetch);

    process.env.OTP_PROVIDER = 'twilio';
    process.env.TWILIO_ACCOUNT_SID = 'your-twilio-sid';
    process.env.TWILIO_AUTH_TOKEN = 'your-twilio-token';
    process.env.TWILIO_VERIFY_SID = 'your-twilio-verify-service-sid';
    const twilioRes = await verifyOtp(
      new NextRequest('http://localhost:3000/api/reports/verify-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.42.0.1' },
        body: JSON.stringify({ phone: '9820111222', otp: '123456' }),
      })
    );
    expect(twilioRes.status).toBe(503);

    process.env.OTP_PROVIDER = 'msg91';
    process.env.MSG91_AUTH_KEY = 'your-msg91-auth-key';
    const msg91Res = await verifyOtp(
      new NextRequest('http://localhost:3000/api/reports/verify-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.42.0.2' },
        body: JSON.stringify({ phone: '9820111222', otp: '123456' }),
      })
    );
    expect(msg91Res.status).toBe(503);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('builds and posts Sentry envelopes only when a valid non-placeholder DSN is configured', async () => {
    const mockFetch = vi.fn().mockResolvedValue(new Response('', { status: 200 }));
    vi.stubGlobal('fetch', mockFetch);

    process.env.SENTRY_DSN = 'https://xxx@sentry.io/xxx';
    expect(await captureServerException(new Error('Should skip'))).toBe(false);
    expect(mockFetch).not.toHaveBeenCalled();

    process.env.SENTRY_DSN = 'https://pub12345@o999.ingest.sentry.io/4242';
    const envelope = buildSentryEnvelope(new TypeError('Boom'), {
      runtime: 'server',
      route: '/api/test',
      digest: 'DIG-1',
    });
    const lines = envelope.split('\n');
    expect(lines).toHaveLength(3);
    expect(JSON.parse(lines[1]).type).toBe('event');
    expect(JSON.parse(lines[2]).exception.values[0]).toEqual({ type: 'TypeError', value: 'Boom' });

    expect(await captureServerException(new Error('Server fail'), { route: '/api/x' })).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch.mock.calls[0][0]).toBe(
      'https://o999.ingest.sentry.io/api/4242/envelope/?sentry_key=pub12345&sentry_version=7'
    );
  });

  it('skips Cloudflare API calls and CRM webhooks when values are placeholders', async () => {
    const mockFetch = vi.fn();
    vi.stubGlobal('fetch', mockFetch);

    process.env.CLOUDFLARE_ZONE_ID = 'your-cloudflare-zone-id';
    process.env.CLOUDFLARE_API_TOKEN = 'your-cloudflare-purge-api-token';
    const purgeRes = await purgeNginxAndEdgeCache(['/services/mri-scan'], {
      cacheDir: tempDir,
    });
    expect(purgeRes.cloudflarePurged).toBe(0);

    process.env.CRM_LEAD_WEBHOOK_URL = 'https://your-crm.com/webhooks/henotic-leads';
    const leadNotify = await notifyLeadCreated({
      appointmentId: 'HN-TEST01',
      name: 'Test Patient',
      phone: '9820111222',
      service: 'MRI Brain',
    });
    expect(leadNotify.crmWebhookStatus).toBe('skipped');
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('GET /api/health?deep=1 returns boolean integrations snapshot with zero secret leakage', async () => {
    process.env.ADMIN_EXPORT_TOKEN = 'super_secret_admin_token_999';
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID = 'rzp_live_secretkey999';
    process.env.RAZORPAY_KEY_SECRET = 'ultra_secret_razorpay_val_888';
    process.env.RAZORPAY_WEBHOOK_SECRET = 'ultra_secret_wh_val_777';
    process.env.CLOUDFLARE_API_TOKEN = 'ultra_secret_cf_token_666';
    process.env.CLOUDFLARE_ZONE_ID = 'cfzone_real_555';
    process.env.SENTRY_DSN = 'https://ultra_secret_sentry_key@o123.ingest.sentry.io/456';
    process.env.MSG91_AUTH_KEY = 'ultra_secret_msg91_444';
    process.env.OTP_PROVIDER = 'msg91';
    process.env.NEXT_PUBLIC_HAS_REPORT_BACKEND = 'true';
    process.env.NEXT_PUBLIC_TAWKTO_ID = '6a492d5fb271bd1d477eafc0';
    process.env.PRESCRIPTION_ENCRYPTION_KEY = 'ultra_secret_rx_key_333';
    process.env.PRESCRIPTION_GCS_BUCKET = 'henotic-private-rx-bucket';
    process.env.GCS_BACKUP_KEY_FILE = '/var/www/henotic-diagnostics/.secrets/gcs-backup-sa.json';
    process.env.ADMIN_TOTP_SECRET = 'ULTRASECRETTOTP222';
    process.env.SRE_ALERT_WEBHOOK_URL = 'https://ultra-secret-sre-hook.henotic-ops.in/alert';

    const res = await getHealth(
      new NextRequest('http://localhost:3000/api/health?deep=1', {
        headers: { 'x-admin-token': 'super_secret_admin_token_999' },
      })
    );
    expect(res.status).toBe(200);
    const rawText = await res.text();
    const json = JSON.parse(rawText);

    expect(json.integrations).toMatchObject({
      razorpayCheckout: true,
      razorpayWebhook: true,
      cloudflarePurge: true,
      otpProvider: 'msg91',
      otpConfigured: true,
      reportsPortalOtpEnabled: true,
      sentryConfigured: true,
      tawktoConfigured: true,
      prescriptionEncryptionDedicated: true,
      prescriptionGcsConfigured: true,
      adminTotpConfigured: true,
      sreAlertWebhookConfigured: true,
    });

    // Zero raw secret leakage
    for (const secret of [
      'super_secret_admin_token_999',
      'rzp_live_secretkey999',
      'ultra_secret_razorpay_val_888',
      'ultra_secret_wh_val_777',
      'ultra_secret_cf_token_666',
      'ultra_secret_sentry_key',
      'ultra_secret_msg91_444',
      'ultra_secret_rx_key_333',
      'ULTRASECRETTOTP222',
      'ultra-secret-sre-hook.henotic-ops.in',
    ]) {
      expect(rawText).not.toContain(secret);
    }
  });
});
