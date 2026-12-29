import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { POST as verifyOtp } from '@/app/api/reports/verify-otp/route';
import { GET as downloadReport } from '@/app/api/reports/download/route';
import { recordLead } from '@/lib/leads/lead-service';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import { getPrivateReportsDir, REPORT_SESSION_COOKIE } from '@/lib/reports/report-session';

describe('Patient Reports Portal (OTP Session + Private Download + Privacy Guards)', () => {
  const originalEnv = { ...process.env };
  let tempDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-reports-test-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.OTP_PROVIDER = 'mock';
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.MONGODB_URI;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    resetRateLimitMemoryStore();
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('issues HttpOnly signed cookie, isolates patient reports, streams private PDFs & delivery slips, and blocks cross-patient access', async () => {
    const leadA = await recordLead({
      name: 'Patient Alpha',
      phone: '9820111222',
      service: 'NT Scan',
      location: 'Kharghar',
      status: 'completed',
      workflowStatus: 'completed',
    });
    const leadB = await recordLead({
      name: 'Patient Beta',
      phone: '9820333444',
      service: 'MRI Brain',
      location: 'Vashi',
      status: 'new',
      workflowStatus: 'new',
    });

    const otpRes = await verifyOtp(
      new NextRequest('http://localhost:3000/api/reports/verify-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.7.0.1' },
        body: JSON.stringify({ phone: '9820111222', otp: '123456' }),
      }),
    );
    expect(otpRes.status).toBe(200);

    const otpJson = await otpRes.json();
    expect(otpJson.verified).toBe(true);
    expect(otpJson.phone).toBe('9820111222');
    expect(otpJson.whatsappDeskUrl).toMatch(/^https:\/\/api\.whatsapp\.com\/send\?phone=918879327184&text=/);
    expect(Array.isArray(otpJson.reports)).toBe(true);
    expect(otpJson.reports).toHaveLength(1);
    expect(otpJson.reports[0].id).toBe(leadA.id);
    expect(otpJson.reports[0].status).toBe('Ready');
    expect(otpJson.reports[0].downloadUrl).toBe(`/api/reports/download?id=${encodeURIComponent(leadA.id)}`);

    const setCookieHeader = otpRes.headers.get('set-cookie') || '';
    expect(setCookieHeader).toContain(`${REPORT_SESSION_COOKIE}=`);
    expect(setCookieHeader.toLowerCase()).toContain('httponly');
    const cookiePair = setCookieHeader.split(';')[0];

    // 1. Own report without stored PDF -> Official HTML delivery slip with strict private headers
    const slipRes = await downloadReport(
      new NextRequest(`http://localhost:3000/api/reports/download?id=${encodeURIComponent(leadA.id)}`, {
        headers: { cookie: cookiePair },
      }),
    );
    expect(slipRes.status).toBe(200);
    expect(slipRes.headers.get('content-type')).toContain('text/html');
    expect(slipRes.headers.get('cache-control')).toBe('private, no-store');
    expect(slipRes.headers.get('x-content-type-options')).toBe('nosniff');
    const slipHtml = await slipRes.text();
    expect(slipHtml).toContain(leadA.id);
    expect(slipHtml).toContain('+91 98****1222');

    // 2. Own report WITH stored PDF -> streams exact private PDF bytes
    const reportsDir = getPrivateReportsDir();
    fs.mkdirSync(reportsDir, { recursive: true });
    const pdfPayload = Buffer.from('%PDF-1.4\n%Henotic signed test report\n');
    fs.writeFileSync(path.join(reportsDir, `${leadA.id}.pdf`), pdfPayload);

    const pdfRes = await downloadReport(
      new NextRequest(`http://localhost:3000/api/reports/download?id=${encodeURIComponent(leadA.id)}`, {
        headers: { cookie: cookiePair },
      }),
    );
    expect(pdfRes.status).toBe(200);
    expect(pdfRes.headers.get('content-type')).toBe('application/pdf');
    expect(pdfRes.headers.get('cache-control')).toBe('private, no-store');
    expect(pdfRes.headers.get('x-content-type-options')).toBe('nosniff');
    const downloadedBytes = Buffer.from(await pdfRes.arrayBuffer());
    expect(downloadedBytes.equals(pdfPayload)).toBe(true);

    // 3. Cross-patient report ID must be forbidden (403)
    const crossRes = await downloadReport(
      new NextRequest(`http://localhost:3000/api/reports/download?id=${encodeURIComponent(leadB.id)}`, {
        headers: { cookie: cookiePair },
      }),
    );
    expect(crossRes.status).toBe(403);

    // 4. Path traversal ID must be rejected (400)
    const travRes = await downloadReport(
      new NextRequest('http://localhost:3000/api/reports/download?id=../../etc/passwd', {
        headers: { cookie: cookiePair },
      }),
    );
    expect(travRes.status).toBe(400);
  });
});
