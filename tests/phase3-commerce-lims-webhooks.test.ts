import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  buildPaymentReceiptUrl,
  createPaymentReceiptToken,
  generateGstInvoicePdfBuffer,
  numberToIndianWords,
  verifyPaymentReceiptToken,
} from '@/lib/commerce/gst-invoice-pdf';
import { reconcilePaymentWithLead } from '@/lib/commerce/reconcile-payment';
import { recordLead, recordPayment, getLeadByIdAsync } from '@/lib/leads/lead-service';
import {
  computeBiomarkerTrends,
  readPatientReportPdfAsync,
  savePatientReportAsync,
} from '@/lib/reports/lims-reports';
import {
  REPORT_SESSION_COOKIE,
  createReportSessionCookieValue,
} from '@/lib/reports/report-session';
import {
  clearInMemoryOtpStoreForTests,
  issueAndSendWhatsAppOtp,
  verifyStoredWhatsAppOtp,
} from '@/lib/auth/whatsapp-otp';
import {
  dispatchSignedWebhook,
  listWebhookDeliveriesAsync,
  processWebhookRetryQueue,
  replayDeadLetterWebhook,
  signOutboundWebhookPayload,
  verifyOutboundWebhookSignature,
} from '@/lib/webhook/outbound-dispatcher';
import { GET as receiptRoute } from '@/app/api/payment/receipt/route';
import { GET as downloadReportRoute } from '@/app/api/reports/download/route';
import { POST as verifyOtpRoute } from '@/app/api/reports/verify-otp/route';
import { GET as adminWebhooksGet, POST as adminWebhooksPost } from '@/app/api/admin/webhooks/route';
import { resetPostgresPoolForTests } from '@/lib/db/postgres';
import { resetRedisClientForTests } from '@/lib/cache/redis';

describe('Phase 3 — GST PDF Receipts, LIMS Reports, WhatsApp OTP & Webhook Retry Queue', () => {
  let tmpDir: string;
  const origEnv = {
    LEAD_DATA_DIR: process.env.LEAD_DATA_DIR,
    ADMIN_EXPORT_TOKEN: process.env.ADMIN_EXPORT_TOKEN,
    WEBHOOK_SIGNING_SECRET: process.env.WEBHOOK_SIGNING_SECRET,
    WHATSAPP_API_TOKEN: process.env.WHATSAPP_API_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID,
    WHATSAPP_GRAPH_VERSION: process.env.WHATSAPP_GRAPH_VERSION,
    WHATSAPP_OTP_TEMPLATE_NAME: process.env.WHATSAPP_OTP_TEMPLATE_NAME,
    WHATSAPP_OTP_TEMPLATE_LANG: process.env.WHATSAPP_OTP_TEMPLATE_LANG,
    WHATSAPP_OTP_TEMPLATE_HAS_COPY_BUTTON: process.env.WHATSAPP_OTP_TEMPLATE_HAS_COPY_BUTTON,
    OTP_PROVIDER: process.env.OTP_PROVIDER,
    REPORT_SESSION_SECRET: process.env.REPORT_SESSION_SECRET,
  };

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase3-'));
    process.env.LEAD_DATA_DIR = tmpDir;
    process.env.ADMIN_EXPORT_TOKEN = 'test_phase3_admin_token';
    process.env.WEBHOOK_SIGNING_SECRET = 'test_phase3_webhook_secret';
    resetPostgresPoolForTests();
    resetRedisClientForTests();
    clearInMemoryOtpStoreForTests();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(tmpDir, { recursive: true, force: true });
    for (const [k, v] of Object.entries(origEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    resetPostgresPoolForTests();
    resetRedisClientForTests();
    clearInMemoryOtpStoreForTests();
  });

  it('defines ops_patient_reports and ops_webhook_deliveries cleanly in 007-commerce-lims-webhooks.sql', () => {
    const ddl = fs.readFileSync(
      path.join(process.cwd(), 'deploy/gcp-vm/sql/007-commerce-lims-webhooks.sql'),
      'utf8',
    );
    expect(ddl).toContain('CREATE TABLE IF NOT EXISTS ops_patient_reports');
    expect(ddl).toContain('CREATE TABLE IF NOT EXISTS ops_webhook_deliveries');
  });

  it('generates valid GST-compliant PDF 1.4 receipts, enforces receipt auth, and reconciles existing leads', async () => {
    expect(numberToIndianWords(6500)).toBe('Rupees Six Thousand Five Hundred Only');
    expect(numberToIndianWords(125430)).toBe(
      'Rupees One Lakh Twenty Five Thousand Four Hundred Thirty Only',
    );

    const lead = await recordLead({
      appointmentId: 'HN-REC-1001',
      name: 'Amit Kulkarni',
      phone: '9820123456',
      service: '3T MRI Brain',
      serviceSlug: 'mri-brain',
      price: 6500,
      status: 'new',
    });

    const payment = await recordPayment({
      orderId: 'order_p3_001',
      paymentId: 'pay_p3_001',
      bookingRef: 'HN-REC-1001',
      amount: 6500,
      currency: 'INR',
      serviceSlug: 'mri-brain',
      patientName: 'Amit Kulkarni',
      patientPhone: '9820123456',
      status: 'verified',
    });

    const pdf = generateGstInvoicePdfBuffer(payment);
    const pdfText = pdf.toString('latin1');
    expect(pdfText.startsWith('%PDF-1.4\n')).toBe(true);
    expect(pdfText).toContain('HENOTIC DIAGNOSTICS');
    expect(pdfText).toContain('999312');
    expect(pdfText).toContain('Rupees Six Thousand Five Hundred Only');
    expect(pdfText).toContain('xref\n');
    expect(pdfText.trim().endsWith('%%EOF')).toBe(true);

    const token = createPaymentReceiptToken(payment.id);
    expect(verifyPaymentReceiptToken(payment.id, token)).toBe(true);
    expect(verifyPaymentReceiptToken(payment.id, 'badtoken')).toBe(false);

    // Unauthorized without token or admin header
    const unauthRes = await receiptRoute(
      new NextRequest(`http://localhost:3000/api/payment/receipt?id=${payment.id}`),
    );
    expect(unauthRes.status).toBe(401);

    // Authorized via signed URL token
    const signedUrl = buildPaymentReceiptUrl(payment.id);
    const tokenRes = await receiptRoute(new NextRequest(`http://localhost:3000${signedUrl}`));
    expect(tokenRes.status).toBe(200);
    expect(tokenRes.headers.get('content-type')).toBe('application/pdf');
    expect(Buffer.from(await tokenRes.arrayBuffer()).subarray(0, 5).toString('ascii')).toBe('%PDF-');

    // Authorized via admin token
    const adminRes = await receiptRoute(
      new NextRequest(`http://localhost:3000/api/payment/receipt?id=${payment.id}`, {
        headers: { 'x-admin-token': 'test_phase3_admin_token' },
      }),
    );
    expect(adminRes.status).toBe(200);

    // Lead reconciliation promotes existing booking lead to confirmed
    const rec = await reconcilePaymentWithLead(payment);
    expect(rec.action).toBe('linked_existing');
    expect(rec.matchedLeadId).toBe(lead.id);
    expect((await getLeadByIdAsync(lead.id))?.workflowStatus).toBe('confirmed');
  });

  it('stores encrypted LIMS reports, rejects malicious PDFs, serves inline preview safely, and computes biomarker trends', async () => {
    await expect(
      savePatientReportAsync({
        labId: 'HN-BAD-1',
        patientPhone: '9876543210',
        testName: 'Bad PDF',
        pdfBuffer: Buffer.from('%PDF-1.4\n/JavaScript (alert(1))'),
      }),
    ).rejects.toThrow(/active scripts/i);

    const pdfA = Buffer.from('%PDF-1.4\nReport A\n');
    const pdfB = Buffer.from('%PDF-1.4\nReport B\n');

    const r1 = await savePatientReportAsync({
      labId: 'HN-LAB-101',
      patientPhone: '9876543210',
      patientName: 'Priya Nair',
      testName: 'HbA1c Test (Jan)',
      reportDate: '2026-10-01T10:00:00Z',
      pdfBuffer: pdfA,
      biomarkers: [{ code: 'HBA1C', name: 'HbA1c', value: 6.4, unit: '%', refLow: 4.0, refHigh: 5.7 }],
    });
    const r2 = await savePatientReportAsync({
      labId: 'HN-LAB-202',
      patientPhone: '9876543210',
      patientName: 'Priya Nair',
      testName: 'HbA1c Test (Dec)',
      reportDate: '2026-12-15T10:00:00Z',
      pdfBuffer: pdfB,
      biomarkers: [{ code: 'HBA1C', name: 'HbA1c', value: 5.6, unit: '%', refLow: 4.0, refHigh: 5.7 }],
    });

    const rawOnDisk = fs.readFileSync(path.join(tmpDir, 'reports', `${r1.id}.pdf`));
    expect(rawOnDisk.includes(pdfA)).toBe(false);
    expect((await readPatientReportPdfAsync(r1.id))?.buffer.equals(pdfA)).toBe(true);

    // Inline preview for matching patient session
    const cookieVal = createReportSessionCookieValue('9876543210')!;
    const inlineRes = await downloadReportRoute(
      new NextRequest(`http://localhost:3000/api/reports/download?id=${r1.id}&inline=1`, {
        headers: { cookie: `${REPORT_SESSION_COOKIE}=${cookieVal}` },
      }),
    );
    expect(inlineRes.status).toBe(200);
    expect(inlineRes.headers.get('content-disposition')).toContain('inline;');

    // Cross-patient access strictly forbidden (403)
    const otherCookie = createReportSessionCookieValue('9999988888')!;
    const forbidRes = await downloadReportRoute(
      new NextRequest(`http://localhost:3000/api/reports/download?id=${r1.id}`, {
        headers: { cookie: `${REPORT_SESSION_COOKIE}=${otherCookie}` },
      }),
    );
    expect(forbidRes.status).toBe(403);

    const trends = computeBiomarkerTrends([r2, r1]);
    expect(trends).toHaveLength(1);
    expect(trends[0].code).toBe('HBA1C');
    expect(trends[0].latestValue).toBe(5.6);
    expect(trends[0].latestFlag).toBe('normal');
    expect(trends[0].delta).toBe(-0.8);
    expect(trends[0].direction).toBe('down');
    expect(trends[0].points[0].flag).toBe('high');
  });

  it('issues and verifies single-use WhatsApp Cloud API OTP codes', async () => {
    process.env.WHATSAPP_API_TOKEN = 'test_live_wa_token_123456';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '123456789012345';

    const mockFetch = vi.fn(async () => new Response(JSON.stringify({ messages: [{ id: 'wamid.1' }] }), { status: 200 })) as unknown as typeof fetch;
    const issued = await issueAndSendWhatsAppOtp('9876543210', { fetchImpl: mockFetch });
    expect(issued.sent).toBe(true);
    expect(issued.code).toMatch(/^\d{6}$/);

    expect(await verifyStoredWhatsAppOtp('9876543210', '000000')).toBe(false);
    expect(await verifyStoredWhatsAppOtp('9876543210', issued.code!)).toBe(true);
    // Single-use: second verification fails
    expect(await verifyStoredWhatsAppOtp('9876543210', issued.code!)).toBe(false);
  });

  it('sends Meta template payload using WHATSAPP_GRAPH_VERSION and normalizes OTP_PROVIDER in verify-otp', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    process.env.REPORT_SESSION_SECRET = 'test_phase3_report_session_secret';
    process.env.WHATSAPP_API_TOKEN = 'test_live_wa_token_template_123';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '123456789012345';
    process.env.WHATSAPP_GRAPH_VERSION = 'v22.0';
    process.env.WHATSAPP_OTP_TEMPLATE_NAME = 'henotic_report_otp';
    process.env.WHATSAPP_OTP_TEMPLATE_LANG = 'en_US';
    process.env.WHATSAPP_OTP_TEMPLATE_HAS_COPY_BUTTON = 'true';

    const mockFetch = vi.fn(async () =>
      new Response(JSON.stringify({ messages: [{ id: 'wamid.tpl.1' }] }), { status: 200 }),
    ) as unknown as typeof fetch;

    const issued = await issueAndSendWhatsAppOtp('9876501234', { fetchImpl: mockFetch });
    expect(issued.sent).toBe(true);
    expect(issued.code).toBeUndefined();

    const [url, init] = (mockFetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toBe('https://graph.facebook.com/v22.0/123456789012345/messages');
    const body = JSON.parse(String(init.body));
    const otpCode = body.template.components[0].parameters[0].text;
    expect(otpCode).toMatch(/^\d{6}$/);
    expect(body).toEqual({
      messaging_product: 'whatsapp',
      to: '919876501234',
      type: 'template',
      template: {
        name: 'henotic_report_otp',
        language: { code: 'en_US' },
        components: [
          { type: 'body', parameters: [{ type: 'text', text: otpCode }] },
          {
            type: 'button',
            sub_type: 'url',
            index: '0',
            parameters: [{ type: 'text', text: otpCode }],
          },
        ],
      },
    });

    // Production verify-otp accepts mixed-case / padded OTP_PROVIDER=' WhatsApp '
    process.env.OTP_PROVIDER = ' WhatsApp ';
    const verifyRes = await verifyOtpRoute(
      new NextRequest('http://localhost:3000/api/reports/verify-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.33.0.7' },
        body: JSON.stringify({ phone: '9876501234', otp: otpCode }),
      }),
    );
    expect(verifyRes.status).toBe(200);
    expect((await verifyRes.json()).verified).toBe(true);
  });

  it('signs outbound webhooks, retries 5xx failures with backoff, promotes dead-letters, and replays via admin API', async () => {
    const raw = JSON.stringify({ hello: 'world' });
    const ts = '2027-01-01T00:00:00.000Z';
    const sig = signOutboundWebhookPayload(ts, raw, 'test_phase3_webhook_secret');
    expect(sig.startsWith('sha256=')).toBe(true);
    expect(verifyOutboundWebhookSignature(ts, raw, sig, 'test_phase3_webhook_secret')).toBe(true);
    expect(verifyOutboundWebhookSignature(ts, raw, sig, 'wrong_secret')).toBe(false);

    const failFetch = vi.fn(async () => new Response('upstream error', { status: 503 })) as unknown as typeof fetch;
    const okFetch = vi.fn(async () => new Response('ok', { status: 200 })) as unknown as typeof fetch;

    const first = await dispatchSignedWebhook({
      eventType: 'booking_lead.created',
      targetUrl: 'https://crm.henoticdiagnostics.com/webhook',
      payload: { event: 'booking_lead.created', appointmentId: 'HN-WH-1' },
      maxAttempts: 2,
      fetchImpl: failFetch,
      now: new Date('2027-01-01T10:00:00Z'),
    });
    expect(first.delivered).toBe(false);
    expect(first.delivery?.status).toBe('retrying');
    expect(first.delivery?.attemptCount).toBe(1);

    // Due retry fails again -> maxAttempts reached -> dead_letter
    const retryRes = await processWebhookRetryQueue({
      now: new Date('2027-01-01T10:05:00Z'),
      fetchImpl: failFetch,
    });
    expect(retryRes.processed).toBe(1);
    expect(retryRes.deadLetter).toBe(1);

    // Admin list reflects 1 dead-letter delivery
    const adminListRes = await adminWebhooksGet(
      new NextRequest('http://localhost:3000/api/admin/webhooks', {
        headers: { 'x-admin-token': 'test_phase3_admin_token' },
      }),
    );
    expect(adminListRes.status).toBe(200);
    const adminListData = await adminListRes.json();
    expect(adminListData.summary.deadLetter).toBe(1);

    // Replay recovers delivery to delivered
    const replayed = await replayDeadLetterWebhook(first.delivery!.id, {
      fetchImpl: okFetch,
      now: new Date('2027-01-01T10:10:00Z'),
    });
    expect(replayed?.status).toBe('delivered');
    expect((await listWebhookDeliveriesAsync()).summary.delivered).toBe(1);

    // Admin POST validation works
    const badPost = await adminWebhooksPost(
      new NextRequest('http://localhost:3000/api/admin/webhooks', {
        method: 'POST',
        headers: { 'x-admin-token': 'test_phase3_admin_token', 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'unknown' }),
      }),
    );
    expect(badPost.status).toBe(400);
  });
});
