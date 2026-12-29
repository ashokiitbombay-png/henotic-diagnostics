import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import {
  HENOTIC_PAYMENT_METHODS,
  buildPayOnlineUrl,
  buildUpiAppDeepLinks,
  buildUpiPaymentUri,
  isRazorpayConfigured,
  parseLeadingInrAmount,
} from '@/config/payment';
import { POST as confirmDirectPayment } from '@/app/api/payment/confirm-direct/route';
import { POST as verifyAdminPayment } from '@/app/api/admin/payments/verify/route';
import { GET as getAdminLeads } from '@/app/api/admin/leads/route';
import { getStoredLeads, getStoredPayments } from '@/lib/leads/lead-service';
import { readStaffAuditLogs } from '@/lib/leads/audit-log';

const ROOT = process.cwd();

describe('Online Payment Gateway (UPI, GPay, PhonePe, Paytm, ICICI NEFT/IMPS)', () => {
  let tmpDir: string;
  const origLeadDataDir = process.env.LEAD_DATA_DIR;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-pay-test-'));
    process.env.LEAD_DATA_DIR = tmpDir;
  });

  afterEach(() => {
    if (origLeadDataDir === undefined) {
      delete process.env.LEAD_DATA_DIR;
    } else {
      process.env.LEAD_DATA_DIR = origLeadDataDir;
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('stores exact verified merchant UPI/bank credentials and ships the official Paytm QR image', () => {
    expect(HENOTIC_PAYMENT_METHODS.merchantName).toBe('Henotic Healthcare');
    expect(HENOTIC_PAYMENT_METHODS.upi.vpa).toBe('ashokiitbombay@okicici');
    expect(HENOTIC_PAYMENT_METHODS.upi.mobileNumber).toBe('8879327184');
    expect(HENOTIC_PAYMENT_METHODS.bank.bankName).toBe('ICICI Bank');
    expect(HENOTIC_PAYMENT_METHODS.bank.branchName).toBe('Kharghar Branch');
    expect(HENOTIC_PAYMENT_METHODS.bank.accountNumber).toBe('103005001895');
    expect(HENOTIC_PAYMENT_METHODS.bank.neftIfsc).toBe('ICIC0001030');
    expect(HENOTIC_PAYMENT_METHODS.bank.impsIfsc).toBe('ICIC0001030');

    const qrDiskPath = path.join(
      ROOT,
      'public',
      HENOTIC_PAYMENT_METHODS.upi.paytmQrImagePath.replace(/^\//, ''),
    );
    expect(fs.existsSync(qrDiskPath)).toBe(true);
    expect(fs.statSync(qrDiskPath).size).toBeGreaterThan(10_000);
  });

  it('builds properly encoded UPI and app-specific deep links', () => {
    const uri = buildUpiPaymentUri({ amount: 5500, note: 'HSG Test', transactionRef: 'HN-1234' });
    expect(uri).toMatch(/^upi:\/\/pay\?/);
    expect(uri).toContain('pa=ashokiitbombay%40okicici');
    expect(uri).toContain('pn=Henotic%20Healthcare');
    expect(uri).toContain('am=5500.00');
    expect(uri).toContain('cu=INR');

    const links = buildUpiAppDeepLinks({ amount: 9500, note: 'SSG Test' });
    expect(links.generic).toMatch(/^upi:\/\/pay\?/);
    expect(links.gpay).toMatch(/^tez:\/\/upi\/pay\?/);
    expect(links.phonepe).toMatch(/^phonepe:\/\/pay\?/);
    expect(links.paytm).toMatch(/^paytmmp:\/\/pay\?/);
    expect(links.gpay).toContain('am=9500.00');
  });

  it('detects empty and placeholder Razorpay keys safely', () => {
    expect(isRazorpayConfigured('')).toBe(false);
    expect(isRazorpayConfigured('<YOUR_RAZORPAY_KEY_ID>')).toBe(false);
    expect(isRazorpayConfigured('YOUR_KEY')).toBe(false);
    expect(isRazorpayConfigured('rzp_live_abc123456789')).toBe(true);
  });

  it('builds pre-filled /pay-online URLs and parses leading INR amounts cleanly', () => {
    expect(parseLeadingInrAmount('₹5,500')).toBe(5500);
    expect(parseLeadingInrAmount('From ₹6,500')).toBe(6500);
    expect(parseLeadingInrAmount('₹2,499 – ₹3,999')).toBe(2499);
    expect(parseLeadingInrAmount('Call for quote')).toBeUndefined();
    expect(parseLeadingInrAmount('₹50')).toBeUndefined();

    expect(buildPayOnlineUrl({})).toBe('/pay-online');
    const url = buildPayOnlineUrl({
      amount: 5500,
      service: 'HSG Test',
      name: 'Priya Sharma',
      phone: '9820012345',
      ref: 'HN-1234',
      email: '   ',
    });
    expect(url).toContain('/pay-online?');
    expect(url).toContain('amount=5500');
    expect(url).toContain('service=HSG+Test');
    expect(url).toContain('ref=HN-1234');
    expect(url).not.toContain('email=');
  });

  it('POST /api/payment/confirm-direct validates inputs, records UTR payments + leads, and deduplicates replays', async () => {
    const badAmount = await confirmDirectPayment(
      new NextRequest('http://localhost:3000/api/payment/confirm-direct', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.8.0.1' },
        body: JSON.stringify({
          amount: 50,
          serviceName: 'HSG Test',
          patientName: 'Priya Sharma',
          patientPhone: '9820012345',
          paymentMode: 'gpay',
          utrReference: '436312345678',
        }),
      }),
    );
    expect(badAmount.status).toBe(400);

    const badPhone = await confirmDirectPayment(
      new NextRequest('http://localhost:3000/api/payment/confirm-direct', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.8.0.2' },
        body: JSON.stringify({
          amount: 5500,
          serviceName: 'HSG Test',
          patientName: 'Priya Sharma',
          patientPhone: '12345',
          paymentMode: 'gpay',
          utrReference: '436312345678',
        }),
      }),
    );
    expect(badPhone.status).toBe(400);

    const badUtr = await confirmDirectPayment(
      new NextRequest('http://localhost:3000/api/payment/confirm-direct', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.8.0.3' },
        body: JSON.stringify({
          amount: 5500,
          serviceName: 'HSG Test',
          patientName: 'Priya Sharma',
          patientPhone: '9820012345',
          paymentMode: 'gpay',
          utrReference: '123',
        }),
      }),
    );
    expect(badUtr.status).toBe(400);

    const validPayload = {
      amount: 5500,
      serviceName: 'HSG Test',
      serviceSlug: 'hsg-test',
      patientName: 'Priya Sharma',
      patientPhone: '9820012345',
      patientEmail: 'priya@example.com',
      bookingRef: 'HN-HSG01',
      paymentMode: 'gpay',
      utrReference: '436399887766',
      payerDetail: 'priya@okicici',
    };

    const okRes = await confirmDirectPayment(
      new NextRequest('http://localhost:3000/api/payment/confirm-direct', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.8.0.4' },
        body: JSON.stringify(validPayload),
      }),
    );
    expect(okRes.status).toBe(201);
    const json = await okRes.json();
    expect(json.success).toBe(true);
    expect(json.receiptId).toMatch(/^PAY-UPI-/);
    expect(json.status).toBe('utr_submitted');
    expect(json.amount).toBe(5500);
    expect(json.whatsappConfirmUrl).toMatch(/^https:\/\/api\.whatsapp\.com\/send\?phone=918879327184&text=/);

    const payments = getStoredPayments();
    expect(payments).toHaveLength(1);
    expect(payments[0].status).toBe('utr_submitted');
    expect(payments[0].paymentMethod).toBe('gpay');
    expect(payments[0].paymentId).toBe('436399887766');

    const leads = getStoredLeads();
    expect(leads).toHaveLength(1);
    expect(leads[0].channel).toBe('direct_upi_bank');
    expect(leads[0].appointmentId).toBe(json.receiptId);

    // Replay with same UTR must be deduplicated cleanly
    const replayRes = await confirmDirectPayment(
      new NextRequest('http://localhost:3000/api/payment/confirm-direct', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.8.0.5' },
        body: JSON.stringify(validPayload),
      }),
    );
    expect(replayRes.status).toBe(200);
    const replayJson = await replayRes.json();
    expect(replayJson.duplicate).toBe(true);
    expect(getStoredPayments()).toHaveLength(1);
  });

  it('reconciles UTR payments via POST /api/admin/payments/verify with audit log, CSV export & idempotency', async () => {
    const origAdminToken = process.env.ADMIN_EXPORT_TOKEN;
    process.env.ADMIN_EXPORT_TOKEN = 'pay_verify_admin_token_999';

    try {
      const submitRes = await confirmDirectPayment(
        new NextRequest('http://localhost:3000/api/payment/confirm-direct', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.0.1' },
          body: JSON.stringify({
            amount: 9500,
            serviceName: 'SSG Test',
            serviceSlug: 'ssg-test',
            patientName: 'Meera Nair',
            patientPhone: '9820055443',
            patientEmail: 'meera@example.com',
            bookingRef: 'HN-SSG99',
            paymentMode: 'imps',
            utrReference: 'IMPS9988776655',
          }),
        }),
      );
      expect(submitRes.status).toBe(201);

      const pending = getStoredPayments();
      expect(pending).toHaveLength(1);
      expect(pending[0].status).toBe('utr_submitted');
      expect(pending[0].patientEmail).toBe('meera@example.com');

      const verifyRes = await verifyAdminPayment(
        new NextRequest('http://localhost:3000/api/admin/payments/verify', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-admin-token': 'pay_verify_admin_token_999',
            'x-forwarded-for': '198.51.100.77',
          },
          body: JSON.stringify({
            id: pending[0].id,
            sendPatientReceipt: true,
            notes: 'ICICI statement ref matched',
          }),
        }),
      );
      expect(verifyRes.status).toBe(200);
      const verifyJson = await verifyRes.json();
      expect(verifyJson.success).toBe(true);
      expect(verifyJson.alreadyVerified).toBe(false);
      expect(verifyJson.payment.status).toBe('verified');
      expect(verifyJson.payment.verifiedBy).toBe('admin');
      expect(verifyJson.payment.verifiedAt).toBeTruthy();
      expect(verifyJson.payment.receiptDispatchedAt).toBeTruthy();
      expect(verifyJson.patientWhatsAppReceiptUrl).toContain(
        'https://api.whatsapp.com/send?phone=919820055443&text=',
      );
      expect(verifyJson.patientWhatsAppReceiptUrl).toContain('IMPS9988776655');

      const merged = getStoredPayments();
      expect(merged[0].status).toBe('verified');
      expect(merged[0].verifiedBy).toBe('admin');

      const logs = readStaffAuditLogs(10);
      expect(
        logs.some(
          (l) =>
            l.action === 'verify_payment_utr' &&
            l.targetCollection === 'payments' &&
            l.targetId === pending[0].id,
        ),
      ).toBe(true);

      const csvRes = await getAdminLeads(
        new NextRequest('http://localhost:3000/api/admin/leads?type=payments&format=csv', {
          headers: { 'x-admin-token': 'pay_verify_admin_token_999' },
        }),
      );
      expect(csvRes.status).toBe(200);
      const csvText = await csvRes.text();
      expect(csvText).toContain('VerifiedAt');
      expect(csvText).toContain('VerifiedBy');
      expect(csvText).toContain('verified');
      expect(csvText).toContain('meera@example.com');

      const replayVerifyRes = await verifyAdminPayment(
        new NextRequest('http://localhost:3000/api/admin/payments/verify', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-admin-token': 'pay_verify_admin_token_999',
          },
          body: JSON.stringify({ id: pending[0].id }),
        }),
      );
      expect(replayVerifyRes.status).toBe(200);
      const replayVerifyJson = await replayVerifyRes.json();
      expect(replayVerifyJson.alreadyVerified).toBe(true);

      const missingRes = await verifyAdminPayment(
        new NextRequest('http://localhost:3000/api/admin/payments/verify', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-admin-token': 'pay_verify_admin_token_999',
          },
          body: JSON.stringify({ id: 'pay_does_not_exist' }),
        }),
      );
      expect(missingRes.status).toBe(404);
    } finally {
      if (origAdminToken === undefined) delete process.env.ADMIN_EXPORT_TOKEN;
      else process.env.ADMIN_EXPORT_TOKEN = origAdminToken;
    }
  });
});
