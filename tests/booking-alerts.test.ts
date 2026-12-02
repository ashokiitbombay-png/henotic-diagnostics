import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';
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
  sendBookingAlerts,
  toWhatsAppE164,
} from '@/lib/notifications/booking-alerts';
import { POST as submitBooking } from '@/app/api/booking/route';
import { GET as getAlertsHealth, POST as postAlertsTest } from '@/app/api/admin/alerts/test/route';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import { getStoredLeads } from '@/lib/leads/lead-service';

describe('Booking Alerts Engine, /api/booking & /api/admin/alerts/test', () => {
  const originalEnv = { ...process.env };
  let tempDataDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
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
    delete process.env.WHATSAPP_API_TOKEN;
    delete process.env.WHATSAPP_ACCESS_TOKEN;
    delete process.env.WHATSAPP_ADMIN_PHONE;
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

    const fetchCalls: Array<{ url: string; body: any }> = [];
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
});
