import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { sendMailMock, createTransportMock } = vi.hoisted(() => {
  const sendMail = vi.fn().mockResolvedValue({ messageId: 'smtp-msg-123' });
  const createTransport = vi.fn(() => ({ sendMail }));
  return { sendMailMock: sendMail, createTransportMock: createTransport };
});

vi.mock('nodemailer', () => ({
  default: {
    createTransport: createTransportMock,
  },
}));

import {
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_WHATSAPP,
  getAlertConfigurationHealth,
  normalizeIndianMobile,
  resetWhatsAppDiscoveryCache,
  sendBookingAlerts,
  toWhatsAppE164,
} from '@/lib/notifications/booking-alerts';
import { POST as submitBooking } from '@/app/api/booking/route';
import { GET as getAlertsHealth, POST as postAlertsTest } from '@/app/api/admin/alerts/test/route';
import { POST as verifyPayment } from '@/app/api/payment/verify/route';
import { POST as razorpayWebhook } from '@/app/api/payment/webhook/route';
import { POST as createReminder } from '@/app/api/reminders/route';
import { POST as sendReminder } from '@/app/api/reminders/send/route';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import { getStoredLeads } from '@/lib/leads/lead-service';
import { validateBooking } from '@/lib/validations/bookingSchema';
import { formatPreferredTime12h } from '@/lib/booking/submit-client-booking';

describe('Booking Alerts Engine, /api/booking & /api/admin/alerts/test', () => {
  const originalEnv = { ...process.env };
  let tempDataDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    resetWhatsAppDiscoveryCache();
    tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-alerts-test-'));
    process.env.LEAD_DATA_DIR = tempDataDir;
    delete process.env.MONGODB_URI;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_PORT;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.SMTP_PASSWORD;
    delete process.env.SMTP_FROM;
    delete process.env.ADMIN_EMAIL;
    delete process.env.WHATSAPP_API_URL;
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;
    delete process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
    delete process.env.WHATSAPP_API_TOKEN;
    delete process.env.WHATSAPP_ACCESS_TOKEN;
    delete process.env.WHATSAPP_ADMIN_PHONE;
    delete process.env.WHATSAPP_ADMIN_TEMPLATE_NAME;
    delete process.env.WHATSAPP_ADMIN_TEMPLATE_PARAMS;
    delete process.env.WHATSAPP_TEMPLATE_LANG;
    delete process.env.TWILIO_ACCOUNT_SID;
    delete process.env.TWILIO_AUTH_TOKEN;
    delete process.env.TWILIO_FROM_NUMBER;
    sendMailMock.mockClear();
    createTransportMock.mockClear();
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.unstubAllGlobals();
    resetRateLimitMemoryStore();
    if (tempDataDir && fs.existsSync(tempDataDir)) {
      fs.rmSync(tempDataDir, { recursive: true, force: true });
    }
  });

  it('normalizes Indian mobile numbers and fixes leading-zero WhatsApp prefixes', () => {
    expect(normalizeIndianMobile('08879327184')).toBe('8879327184');
    expect(normalizeIndianMobile('+91 88793 27184')).toBe('8879327184');
    expect(normalizeIndianMobile('9108879327184')).toBe('8879327184');
    expect(normalizeIndianMobile('12345')).toBe('');

    expect(toWhatsAppE164('08879327184')).toBe('918879327184');
    expect(toWhatsAppE164('9108879327184')).toBe('918879327184');
    expect(toWhatsAppE164('+91-98200-12345')).toBe('919820012345');
  });

  it('uses ashokiitbombay@gmail.com and 918879327184 defaults in simulated mode when unconfigured', async () => {
    const summary = await sendBookingAlerts({
      appointmentId: 'HN-SIM01',
      name: 'Aarav Mehta',
      phone: '9820012345',
      service: 'DEXA Bone Scan',
      location: 'Kharghar',
    });

    expect(summary.adminEmail.status).toBe('simulated');
    expect(summary.adminEmail.recipient).toBe(DEFAULT_ADMIN_EMAIL);
    expect(summary.adminWhatsApp.status).toBe('simulated');
    expect(summary.adminWhatsApp.recipient).toBe(DEFAULT_ADMIN_WHATSAPP);
    expect(summary.patientWhatsApp.status).toBe('simulated');
    expect(summary.patientEmail.status).toBe('skipped');
  });

  it('dispatches escaped Admin + Patient SMTP emails and WhatsApp alerts with template-to-text fallback', async () => {
    process.env.SMTP_HOST = 'smtp.gmail.com';
    process.env.SMTP_PORT = '587';
    process.env.SMTP_USER = 'ashokiitbombay@gmail.com';
    process.env.SMTP_PASS = 'test-app-pass';
    process.env.ADMIN_EMAIL = 'ashokiitbombay@gmail.com';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '123456789012345';
    process.env.WHATSAPP_API_TOKEN = 'test-wa-token';
    process.env.WHATSAPP_ADMIN_PHONE = '08879327184';

    const fetchCalls: Array<{ url: string; body: Record<string, unknown> }> = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string | URL, init?: RequestInit) => {
        const parsed = init?.body ? JSON.parse(String(init.body)) : {};
        fetchCalls.push({ url: String(url), body: parsed });

        // Simulate missing patient template on Meta Graph API (132001) so patient falls back to text
        if (parsed.type === 'template') {
          return new Response(
            JSON.stringify({ error: { code: 132001, message: 'Template name does not exist' } }),
            { status: 404, headers: { 'content-type': 'application/json' } }
          );
        }

        return new Response(
          JSON.stringify({ messages: [{ id: `wamid.${parsed.to}` }] }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      })
    );

    const summary = await sendBookingAlerts({
      appointmentId: 'HN-LIVE99',
      name: '<script>alert("xss")</script> Priya',
      phone: '+91 98200 12345',
      email: 'priya@example.com',
      service: 'NIPT Screening',
      location: 'Panvel',
      price: 9999,
      channel: 'nipt_modal',
    });

    expect(summary.adminEmail.status).toBe('sent');
    expect(summary.adminEmail.recipient).toBe('ashokiitbombay@gmail.com');
    expect(summary.patientEmail.status).toBe('sent');
    expect(summary.patientEmail.recipient).toBe('priya@example.com');
    expect(summary.adminWhatsApp.status).toBe('sent');
    expect(summary.adminWhatsApp.recipient).toBe('918879327184');
    expect(summary.patientWhatsApp.status).toBe('sent');
    expect(summary.patientWhatsApp.recipient).toBe('919820012345');

    // Verify XSS escaping in admin HTML email & both recipients sent
    expect(sendMailMock).toHaveBeenCalledTimes(2);
    const adminMail = sendMailMock.mock.calls.find((c) => c[0].to === 'ashokiitbombay@gmail.com')?.[0];
    expect(adminMail).toBeDefined();
    expect(adminMail.html).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; Priya');
    expect(adminMail.html).not.toContain('<script>');
    expect(adminMail.html).toContain('NIPT Screening');

    // Verify WhatsApp Graph endpoint built with v21.0 + PHONE_NUMBER_ID and template fallback fired
    expect(fetchCalls.every((c) => c.url === 'https://graph.facebook.com/v21.0/123456789012345/messages')).toBe(true);
    expect(fetchCalls.some((c) => c.body.to === '918879327184' && c.body.type === 'text')).toBe(true);
    expect(fetchCalls.some((c) => c.body.to === '919820012345' && c.body.type === 'text')).toBe(true);
  });

  it('/api/booking never returns 500 when WhatsApp API rejects — returns 200 with lead persisted and alert details', async () => {
    process.env.WHATSAPP_PHONE_NUMBER_ID = '999888777';
    process.env.WHATSAPP_API_TOKEN = 'bad-token';

    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response(JSON.stringify({ error: { code: 190, message: 'Invalid OAuth access token' } }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        })
      )
    );

    const res = await submitBooking(
      new NextRequest('http://localhost:3000/api/booking', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.8.1' },
        body: JSON.stringify({
          name: 'Kiran Patil',
          phone: '09876543210',
          service: 'DEXA Scan',
          location: 'Kharghar',
          channel: 'dexa_modal',
        }),
      })
    );

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.appointmentId).toMatch(/^HN-/);
    expect(json.alerts.adminWhatsApp.status).toBe('failed');
    expect(json.alerts.adminWhatsApp.reason).toContain('Invalid OAuth access token');

    const leads = getStoredLeads();
    expect(leads).toHaveLength(1);
    expect(leads[0].phone).toBe('9876543210');
    expect(leads[0].channel).toBe('dexa_modal');
  });

  it('/api/admin/alerts/test enforces auth and reports configuration health + test dispatch', async () => {
    process.env.ADMIN_TASK_TOKEN = 'secret-alert-admin-123';

    const unauth = await getAlertsHealth(
      new NextRequest('http://localhost:3000/api/admin/alerts/test', {
        method: 'GET',
      })
    );
    expect(unauth.status).toBe(401);

    const healthRes = await getAlertsHealth(
      new NextRequest('http://localhost:3000/api/admin/alerts/test', {
        method: 'GET',
        headers: { 'x-admin-token': 'secret-alert-admin-123' },
      })
    );
    expect(healthRes.status).toBe(200);
    const healthJson = await healthRes.json();
    expect(healthJson.ok).toBe(true);
    expect(healthJson.health.adminEmail).toBe('ashokiitbombay@gmail.com');
    expect(healthJson.health.adminWhatsAppMasked).toBe('+91******7184');

    const testRes = await postAlertsTest(
      new NextRequest('http://localhost:3000/api/admin/alerts/test', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': 'secret-alert-admin-123',
          'x-forwarded-for': '10.9.8.2',
        },
        body: JSON.stringify({ testName: 'QA Check' }),
      })
    );
    expect(testRes.status).toBe(200);
    const testJson = await testRes.json();
    expect(testJson.ok).toBe(true);
    expect(testJson.alerts.patientWhatsApp.status).toBe('skipped');
    expect(testJson.alerts.patientEmail.status).toBe('skipped');
  });

  it('reports missing variables cleanly in getAlertConfigurationHealth()', () => {
    process.env.WHATSAPP_API_TOKEN = 'token-only';
    const health = getAlertConfigurationHealth();
    expect(health.whatsappHasToken).toBe(true);
    expect(health.whatsappHasEndpoint).toBe(false);
    expect(health.whatsappConfigured).toBe(false);
    expect(health.missingVars).toContain('WHATSAPP_PHONE_NUMBER_ID (or WHATSAPP_API_URL)');
    expect(health.missingVars).toContain('SMTP_PASS');
  });

  it('persists and dispatches alerts for booking_system and cost_estimator channels on /api/booking', async () => {
    process.env.SMTP_HOST = 'smtp.gmail.com';
    process.env.SMTP_PORT = '465';
    process.env.SMTP_USER = 'ashokiitbombay@gmail.com';
    process.env.SMTP_PASS = 'test-app-pass';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '112233445566778';
    process.env.WHATSAPP_API_TOKEN = 'test-wa-token';

    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string | URL, init?: RequestInit) => {
        const parsed = init?.body ? JSON.parse(String(init.body)) : {};
        return new Response(
          JSON.stringify({ messages: [{ id: `wamid.${parsed.to}` }] }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      })
    );

    const sysRes = await submitBooking(
      new NextRequest('http://localhost:3000/api/booking', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.9.1' },
        body: JSON.stringify({
          name: 'JAGDISH BHATT',
          phone: '9769312962',
          email: 'jagd@example.com',
          service: 'MRI Brain Plain',
          location: 'Henotic Kharghar Center',
          date: new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10),
          time: '04:00 PM',
          price: 4500,
          channel: 'booking_system',
          source: '/booking-system',
        }),
      })
    );
    expect(sysRes.status).toBe(200);
    const sysJson = await sysRes.json();
    expect(sysJson.success).toBe(true);
    expect(sysJson.alerts.adminEmail.status).toBe('sent');
    expect(sysJson.alerts.adminWhatsApp.status).toBe('sent');

    const estRes = await submitBooking(
      new NextRequest('http://localhost:3000/api/booking', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.9.2' },
        body: JSON.stringify({
          name: 'Meera Joshi',
          phone: '9820011223',
          service: 'MRI Brain, CBC Test',
          price: 4200,
          collectionType: 'Free Home Sample Collection',
          channel: 'cost_estimator',
          source: '/pricing',
        }),
      })
    );
    expect(estRes.status).toBe(200);

    const leads = getStoredLeads();
    expect(leads).toHaveLength(2);
    expect(leads.some((l) => l.channel === 'booking_system' && l.alertStatus?.adminEmail === 'sent')).toBe(true);
    expect(leads.some((l) => l.channel === 'cost_estimator' && l.alertStatus?.adminWhatsApp === 'sent')).toBe(true);
  });

  it('dispatches Gmail SMTP & WhatsApp alerts once on verified Razorpay payment (/verify & /webhook) without duplicate alerts on replay', async () => {
    process.env.RAZORPAY_KEY_SECRET = 'rzp-test-secret';
    process.env.RAZORPAY_WEBHOOK_SECRET = 'rzp-wh-secret';
    process.env.SMTP_HOST = 'smtp.gmail.com';
    process.env.SMTP_PORT = '465';
    process.env.SMTP_USER = 'ashokiitbombay@gmail.com';
    process.env.SMTP_PASS = 'test-app-pass';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '112233445566778';
    process.env.WHATSAPP_API_TOKEN = 'test-wa-token';

    const mockFetch = vi.fn(async (_url: string | URL, init?: RequestInit) => {
      const parsed = init?.body ? JSON.parse(String(init.body)) : {};
      return new Response(
        JSON.stringify({ messages: [{ id: `wamid.${parsed.to}` }] }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    });
    vi.stubGlobal('fetch', mockFetch);

    // 1. Verify endpoint payment alert + lead creation
    const orderId = 'order_pay_alert_1';
    const paymentId = 'pay_pay_alert_1';
    const sig = crypto.createHmac('sha256', 'rzp-test-secret').update(`${orderId}|${paymentId}`).digest('hex');

    const verifyRes = await verifyPayment(
      new NextRequest('http://localhost:3000/api/payment/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.9.3' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: sig,
          amount: 4500,
          serviceSlug: 'mri-scan',
          patientName: 'Ananya Deshmukh',
          patientPhone: '9820012345',
          patientEmail: 'ananya@example.com',
        }),
      })
    );
    expect(verifyRes.status).toBe(200);
    expect(sendMailMock).toHaveBeenCalledTimes(2); // Admin + Patient
    expect(mockFetch).toHaveBeenCalledTimes(2); // Admin WA + Patient WA

    // Replay of /verify should not fire duplicate emails or WhatsApp messages
    const verifyReplay = await verifyPayment(
      new NextRequest('http://localhost:3000/api/payment/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.9.4' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: sig,
          amount: 4500,
          serviceSlug: 'mri-scan',
          patientName: 'Ananya Deshmukh',
          patientPhone: '9820012345',
        }),
      })
    );
    expect(verifyReplay.status).toBe(200);
    expect(sendMailMock).toHaveBeenCalledTimes(2);
    expect(mockFetch).toHaveBeenCalledTimes(2);

    // 2. Webhook capture for a separate order -> dispatches alerts, and webhook retry skips duplicates
    const whBody = JSON.stringify({
      event: 'payment.captured',
      payload: {
        payment: {
          entity: {
            id: 'pay_wh_2',
            order_id: 'order_wh_2',
            amount: 350000,
            currency: 'INR',
            email: 'rohit@example.com',
            notes: {
              service: 'ct-brain',
              patient_name: 'Rohit Nair',
              patient_phone: '9819911223',
            },
          },
        },
      },
    });
    const whSig = crypto.createHmac('sha256', 'rzp-wh-secret').update(whBody).digest('hex');

    const whRes = await razorpayWebhook(
      new NextRequest('http://localhost:3000/api/payment/webhook', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-razorpay-signature': whSig, 'x-forwarded-for': '10.9.9.5' },
        body: whBody,
      })
    );
    expect(whRes.status).toBe(200);
    expect(sendMailMock).toHaveBeenCalledTimes(4);
    expect(mockFetch).toHaveBeenCalledTimes(4);

    // Replay same webhook -> duplicate, no extra alerts
    const whReplay = await razorpayWebhook(
      new NextRequest('http://localhost:3000/api/payment/webhook', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-razorpay-signature': whSig, 'x-forwarded-for': '10.9.9.6' },
        body: whBody,
      })
    );
    expect(whReplay.status).toBe(200);
    expect((await whReplay.json()).duplicate).toBe(true);
    expect(sendMailMock).toHaveBeenCalledTimes(4);

    const leads = getStoredLeads();
    expect(leads).toHaveLength(2);
    expect(leads.every((l) => l.channel === 'razorpay_checkout')).toBe(true);
  });

  it('POST /api/reminders/send resolves WHATSAPP_PHONE_NUMBER_ID endpoint when WHATSAPP_API_URL is unset', async () => {
    process.env.REMINDERS_API_KEY = 'rem-secret-test';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '555666777888999';
    process.env.WHATSAPP_API_TOKEN = 'rem-wa-token';

    const createRes = await createReminder(
      new NextRequest('http://localhost:3000/api/reminders', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': 'rem-secret-test', 'x-forwarded-for': '10.9.9.7' },
        body: JSON.stringify({
          patientName: 'Suresh Pawar',
          patientPhone: '09820012345',
          serviceName: 'Whole Body MRI',
          appointmentDate: '2026-12-10',
          appointmentTime: '11:00 AM',
          location: 'Kharghar',
        }),
      })
    );
    expect(createRes.status).toBe(201);
    const { reminder } = await createRes.json();

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ messages: [{ id: 'wamid.rem1' }] }), { status: 200 })
    );
    vi.stubGlobal('fetch', mockFetch);

    const sendRes = await sendReminder(
      new NextRequest('http://localhost:3000/api/reminders/send', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': 'rem-secret-test', 'x-forwarded-for': '10.9.9.8' },
        body: JSON.stringify({ reminderId: reminder.id, channel: 'whatsapp' }),
      })
    );
    expect(sendRes.status).toBe(200);
    const json = await sendRes.json();
    expect(json.dispatched).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch.mock.calls[0][0]).toBe('https://graph.facebook.com/v21.0/555666777888999/messages');
    const sentBody = JSON.parse(String(mockFetch.mock.calls[0][1]?.body));
    expect(sentBody.to).toBe('919820012345');
  });

  it('strips spaces in Gmail App Passwords, flags placeholder passwords, and falls back from port 465 to 587', async () => {
    // 1. Placeholder password must be flagged unconfigured / simulated
    process.env.SMTP_HOST = 'smtp.gmail.com';
    process.env.SMTP_PORT = '465';
    process.env.SMTP_USER = 'ashokiitbombay@gmail.com';
    process.env.SMTP_PASS = '<YOUR_16_CHAR_GMAIL_APP_PASSWORD>';

    expect(getAlertConfigurationHealth().smtpConfigured).toBe(false);
    const simRes = await sendBookingAlerts({
      appointmentId: 'HN-PLACEHOLDER',
      name: 'Riya Patil',
      phone: '9820012345',
      service: 'Allergy Test',
    });
    expect(simRes.adminEmail.status).toBe('simulated');
    expect(sendMailMock).not.toHaveBeenCalled();

    // 2. Spaces in Gmail 16-char App Password must be stripped cleanly
    process.env.SMTP_PASS = 'abcd efgh ijkl mnop';
    await sendBookingAlerts({
      appointmentId: 'HN-SPACES',
      name: 'Riya Patil',
      phone: '9820012345',
      service: 'Allergy Test',
    });
    expect(createTransportMock).toHaveBeenCalledWith(
      expect.objectContaining({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: 'ashokiitbombay@gmail.com', pass: 'abcdefghijklmnop' },
      })
    );

    // 3. Port 465 ECONNECTION automatically retries on port 587 (secure: false, requireTLS: true)
    sendMailMock.mockClear();
    createTransportMock.mockClear();
    const connErr = Object.assign(new Error('connect ETIMEDOUT 142.250.4.108:465'), { code: 'ETIMEDOUT' });
    sendMailMock
      .mockRejectedValueOnce(connErr)
      .mockResolvedValueOnce({ messageId: 'smtp-fallback-587' });

    const fallbackRes = await sendBookingAlerts({
      appointmentId: 'HN-PORTFB',
      name: 'Kiran Joshi',
      phone: '9820012345',
      service: 'Allergy Blood Test',
    });
    expect(fallbackRes.adminEmail.status).toBe('sent');
    expect(fallbackRes.adminEmail.messageId).toBe('smtp-fallback-587');
    expect(createTransportMock).toHaveBeenNthCalledWith(1, expect.objectContaining({ port: 465, secure: true }));
    expect(createTransportMock).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({ port: 587, secure: false, requireTLS: true })
    );
  });

  it('accepts today IST YYYY-MM-DD dates in validateBooking without UTC midnight skew', () => {
    const todayIst = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    const res = validateBooking({
      name: 'Anita Sharma',
      phone: '08879327184',
      service: 'Comprehensive Allergy Test',
      date: todayIst,
    });
    expect(res.success).toBe(true);
    expect(res.data?.date).toBe(todayIst);
  });

  it('formats HTML time input 24h HH:MM strings cleanly into 12h AM/PM display strings', () => {
    expect(formatPreferredTime12h('09:30')).toBe('09:30 AM');
    expect(formatPreferredTime12h('14:15')).toBe('02:15 PM');
    expect(formatPreferredTime12h('00:05')).toBe('12:05 AM');
    expect(formatPreferredTime12h('12:00')).toBe('12:00 PM');
    expect(formatPreferredTime12h('')).toBe('');
    expect(formatPreferredTime12h('10:30 AM')).toBe('10:30 AM');
  });

  it('flags placeholder WhatsApp credentials as unconfigured, auto-discovers WABA Phone Number ID with caching, supports hello_world, and adds Meta error hints', async () => {
    // 1. Placeholder WhatsApp env values must never be treated as live config
    process.env.WHATSAPP_PHONE_NUMBER_ID = '<YOUR_PHONE_NUMBER_ID>';
    process.env.WHATSAPP_API_TOKEN = 'YOUR_META_TOKEN';
    const placeholderHealth = getAlertConfigurationHealth();
    expect(placeholderHealth.whatsappConfigured).toBe(false);
    expect(placeholderHealth.missingVars).toContain('WHATSAPP_API_TOKEN (placeholder not replaced)');
    expect(placeholderHealth.missingVars).toContain('WHATSAPP_PHONE_NUMBER_ID (placeholder not replaced)');

    // 2. WABA auto-discovery + hello_world 0-parameter template + 10-min cache reuse
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;
    process.env.WHATSAPP_BUSINESS_ACCOUNT_ID = '2259362567974667';
    process.env.WHATSAPP_API_TOKEN = 'meta-live-token';
    process.env.WHATSAPP_ADMIN_TEMPLATE_NAME = 'hello_world';

    const mockFetch = vi.fn().mockImplementation(async (url: string, _init?: RequestInit) => {
      if (url.includes('/phone_numbers')) {
        return new Response(JSON.stringify({ data: [{ id: '999888777666555', display_phone_number: '+1 555 019 9999' }] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ messages: [{ id: 'wamid.discovered1' }] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });
    vi.stubGlobal('fetch', mockFetch);

    const first = await sendBookingAlerts({
      appointmentId: 'HN-WABA1',
      name: 'Meera Nair',
      phone: '9820012345',
      service: 'Allergy Test',
      skipPatientNotifications: true,
    });
    expect(first.adminWhatsApp.status).toBe('sent');
    expect(first.adminWhatsApp.messageId).toBe('wamid.discovered1');
    expect(mockFetch).toHaveBeenCalledTimes(2); // 1 GET /phone_numbers + 1 POST /messages
    expect(mockFetch.mock.calls[0][0]).toBe(
      'https://graph.facebook.com/v21.0/2259362567974667/phone_numbers?fields=id,display_phone_number'
    );
    expect(mockFetch.mock.calls[1][0]).toBe('https://graph.facebook.com/v21.0/999888777666555/messages');
    const helloBody = JSON.parse(String(mockFetch.mock.calls[1][1]?.body));
    expect(helloBody.template.name).toBe('hello_world');
    expect(helloBody.template.language.code).toBe('en_US');
    expect(helloBody.template.components).toBeUndefined();

    // Second send reuses cached phoneNumberId without calling /phone_numbers again
    mockFetch.mockClear();
    const second = await sendBookingAlerts({
      appointmentId: 'HN-WABA2',
      name: 'Meera Nair',
      phone: '9820012345',
      service: 'Allergy Test',
      skipPatientNotifications: true,
    });
    expect(second.adminWhatsApp.status).toBe('sent');
    expect(mockFetch).toHaveBeenCalledTimes(1);

    // 3. Actionable hints on Meta 131030 and 131047 rejections
    delete process.env.WHATSAPP_ADMIN_TEMPLATE_NAME;
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: { code: 131030, message: 'Recipient phone number not in allowed list' } }), {
        status: 400,
      })
    );
    const err131030 = await sendBookingAlerts({
      appointmentId: 'HN-ERR1',
      name: 'Sonal Jain',
      phone: '9820012345',
      service: 'Allergy Test',
      skipPatientNotifications: true,
    });
    expect(err131030.adminWhatsApp.status).toBe('failed');
    expect(err131030.adminWhatsApp.reason).toContain('allowed recipient list');

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: { code: 131047, message: 'Re-engagement message' } }), {
        status: 400,
      })
    );
    const err131047 = await sendBookingAlerts({
      appointmentId: 'HN-ERR2',
      name: 'Sonal Jain',
      phone: '9820012345',
      service: 'Allergy Test',
      skipPatientNotifications: true,
    });
    expect(err131047.adminWhatsApp.status).toBe('failed');
    expect(err131047.adminWhatsApp.reason).toContain('WHATSAPP_ADMIN_TEMPLATE_NAME');
  });

  it('sends 3 sanitized body parameters matching approved booking_confirmation template when WHATSAPP_ADMIN_TEMPLATE_NAME=booking_confirmation', async () => {
    process.env.WHATSAPP_PHONE_NUMBER_ID = '1547994531712020';
    process.env.WHATSAPP_API_TOKEN = 'meta-live-token';
    process.env.WHATSAPP_ADMIN_TEMPLATE_NAME = 'booking_confirmation';
    process.env.WHATSAPP_TEMPLATE_LANG = 'en';

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ messages: [{ id: 'wamid.bc123' }] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );
    vi.stubGlobal('fetch', mockFetch);

    const res = await sendBookingAlerts({
      appointmentId: 'HN-BC001',
      name: 'Rohan\nDeshmukh',
      phone: '08879327184',
      service: 'Allergy\tTest Cost',
      location: 'Kharghar',
      date: '2026-12-05',
      time: '11:30 AM',
      skipPatientNotifications: true,
    });

    expect(res.adminWhatsApp.status).toBe('sent');
    expect(res.adminWhatsApp.messageId).toBe('wamid.bc123');
    expect(mockFetch).toHaveBeenCalledTimes(1);
    const body = JSON.parse(String(mockFetch.mock.calls[0][1]?.body));
    expect(body.template.name).toBe('booking_confirmation');
    expect(body.template.language.code).toBe('en');
    const params = body.template.components[0].parameters;
    expect(params).toHaveLength(3);
    expect(params[0].text).toBe('Admin — Rohan Deshmukh (+91 8879327184)');
    expect(params[1].text).toBe('Allergy Test Cost (Kharghar)');
    expect(params[2].text).toBe('2026-12-05 11:30 AM | Ref HN-BC001');
  });

  it('supports 4-param and 5-param custom production admin_booking_alert WhatsApp templates', async () => {
    process.env.WHATSAPP_PHONE_NUMBER_ID = '1547994531712020';
    process.env.WHATSAPP_API_TOKEN = 'meta-live-token';
    process.env.WHATSAPP_ADMIN_TEMPLATE_NAME = 'admin_booking_alert';
    process.env.WHATSAPP_TEMPLATE_LANG = 'en';

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ messages: [{ id: 'wamid.admin4' }] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );
    vi.stubGlobal('fetch', mockFetch);

    // 1. Default 4-param admin template
    const res4 = await sendBookingAlerts({
      appointmentId: 'HN-ADM4',
      name: 'Neha Kulkarni',
      phone: '9820012345',
      service: 'DEXA Bone Scan',
      location: 'Kharghar',
      date: '2026-12-06',
      time: '09:30 AM',
      skipPatientNotifications: true,
    });
    expect(res4.adminWhatsApp.status).toBe('sent');
    const body4 = JSON.parse(String(mockFetch.mock.calls[0][1]?.body));
    expect(body4.template.components[0].parameters).toEqual([
      { type: 'text', text: 'Neha Kulkarni' },
      { type: 'text', text: 'DEXA Bone Scan' },
      { type: 'text', text: '9820012345' },
      { type: 'text', text: 'Kharghar · 2026-12-06 09:30 AM | Ref HN-ADM4' },
    ]);

    // 2. 5-param override for full structured admin template
    process.env.WHATSAPP_ADMIN_TEMPLATE_PARAMS = '5';
    mockFetch.mockClear();
    const res5 = await sendBookingAlerts({
      appointmentId: 'HN-ADM5',
      name: 'Neha Kulkarni',
      phone: '08879327184',
      service: 'Allergy Screening Test',
      location: 'Panvel',
      date: '2026-12-06',
      time: '04:15 PM',
      skipPatientNotifications: true,
    });
    expect(res5.adminWhatsApp.status).toBe('sent');
    const body5 = JSON.parse(String(mockFetch.mock.calls[0][1]?.body));
    expect(body5.template.components[0].parameters).toEqual([
      { type: 'text', text: 'HN-ADM5' },
      { type: 'text', text: 'Neha Kulkarni' },
      { type: 'text', text: '+91 8879327184' },
      { type: 'text', text: 'Allergy Screening Test' },
      { type: 'text', text: 'Panvel · 2026-12-06 04:15 PM' },
    ]);
  });

  it('allows Google Ads, DoubleClick & GTM conversion endpoints in next.config.js Content-Security-Policy while preserving scoped tool CSP', async () => {
    const mod = await import('../next.config');
    const nextConfig = (mod.default || mod) as {
      headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>>;
    };
    const headerRules = await nextConfig.headers();
    const globalRule = headerRules.find((r) => r.source === '/(.*)');
    const toolRule = headerRules.find((r) => r.source === '/seo-image-optimizer/:path*');
    const globalCsp = globalRule?.headers.find((h) => h.key === 'Content-Security-Policy')?.value || '';
    const toolCsp = toolRule?.headers.find((h) => h.key === 'Content-Security-Policy')?.value || '';

    expect(globalCsp).toContain('https://www.googleadservices.com');
    expect(globalCsp).toContain('https://googleads.g.doubleclick.net');
    expect(globalCsp).toContain('https://*.doubleclick.net');
    expect(globalCsp).toContain('https://www.google.com');
    expect(globalCsp).toContain("media-src 'self' data: https://cdn.henoticdiagnostics.com");
    expect(globalCsp).toContain('https://ep2.adtrafficquality.google');
    expect(globalCsp).toContain('https://static.cloudflareinsights.com');
    expect(globalCsp).toContain('https://cloudflareinsights.com');
    expect(globalCsp).toContain('https://c.bing.com');
    expect(globalCsp).toContain("object-src 'none'");
    expect(globalCsp).toContain("frame-ancestors 'none'");
    expect(toolCsp).toContain("worker-src 'self' blob:");
    expect(toolCsp).toContain('https://staticimgly.com');
  });
});
