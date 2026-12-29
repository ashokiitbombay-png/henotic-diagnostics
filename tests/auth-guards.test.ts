import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { GET as getAdminLeads } from '@/app/api/admin/leads/route';
import { POST as verifyAdminPayment } from '@/app/api/admin/payments/verify/route';
import { GET as exportCsv } from '@/app/api/leads/export-csv/route';
import { GET as getPrescription } from '@/app/api/leads/prescriptions/[filename]/route';
import { POST as verifyOtp } from '@/app/api/reports/verify-otp/route';
import { GET as downloadReport } from '@/app/api/reports/download/route';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';

describe('Auth Guards (401 unauthenticated vs 403 wrong role)', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'guard_admin_token_111';
  const COORD_TOKEN = 'guard_coord_token_222';
  const PHLEB_TOKEN = 'guard_phleb_token_333';
  let tempDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-auth-guards-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.COORDINATOR_TOKEN = COORD_TOKEN;
    process.env.PHLEBOTOMY_DISPATCH_TOKEN = PHLEB_TOKEN;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    if (tempDir && fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('returns 401 unauth, 403 for coordinator/phlebotomy, and 200 for admin on /api/admin/leads', async () => {
    const unauth = await getAdminLeads(new NextRequest('http://localhost:3000/api/admin/leads'));
    expect(unauth.status).toBe(401);

    const coord = await getAdminLeads(
      new NextRequest('http://localhost:3000/api/admin/leads', {
        headers: { 'x-admin-token': COORD_TOKEN },
      }),
    );
    expect(coord.status).toBe(403);

    const phleb = await getAdminLeads(
      new NextRequest('http://localhost:3000/api/admin/leads', {
        headers: { 'x-admin-token': PHLEB_TOKEN },
      }),
    );
    expect(phleb.status).toBe(403);

    const admin = await getAdminLeads(
      new NextRequest('http://localhost:3000/api/admin/leads', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(admin.status).toBe(200);
  });

  it('returns 401 unauth, 403 for phlebotomy_dispatch, and 200 for coordinator/admin on /api/leads/export-csv', async () => {
    const unauth = await exportCsv(new NextRequest('http://localhost:3000/api/leads/export-csv'));
    expect(unauth.status).toBe(401);

    const phleb = await exportCsv(
      new NextRequest('http://localhost:3000/api/leads/export-csv', {
        headers: { 'x-admin-token': PHLEB_TOKEN },
      }),
    );
    expect(phleb.status).toBe(403);

    const coord = await exportCsv(
      new NextRequest('http://localhost:3000/api/leads/export-csv', {
        headers: { 'x-admin-token': COORD_TOKEN },
      }),
    );
    expect(coord.status).toBe(200);

    const admin = await exportCsv(
      new NextRequest('http://localhost:3000/api/leads/export-csv', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(admin.status).toBe(200);
  });

  it('returns 401 on unauthenticated prescription download requests', async () => {
    const res = await getPrescription(
      new NextRequest('http://localhost:3000/api/leads/prescriptions/00000000-0000-0000-0000-000000000000.pdf'),
      { params: Promise.resolve({ filename: '00000000-0000-0000-0000-000000000000.pdf' }) },
    );
    expect(res.status).toBe(401);
  });

  it('rejects malformed OTP phone verification requests on /api/reports/verify-otp', async () => {
    const res = await verifyOtp(
      new Request('http://localhost:3000/api/reports/verify-otp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.1' },
        body: JSON.stringify({ phone: '123', action: 'send' }),
      }),
    );
    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.status).toBeLessThan(500);
  });

  it('returns 401 unauth, 403 for coordinator, and 404 past guard for admin on /api/admin/payments/verify', async () => {
    const unauth = await verifyAdminPayment(
      new NextRequest('http://localhost:3000/api/admin/payments/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: 'pay_missing' }),
      }),
    );
    expect(unauth.status).toBe(401);

    const coord = await verifyAdminPayment(
      new NextRequest('http://localhost:3000/api/admin/payments/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-token': COORD_TOKEN },
        body: JSON.stringify({ id: 'pay_missing' }),
      }),
    );
    expect(coord.status).toBe(403);

    const admin = await verifyAdminPayment(
      new NextRequest('http://localhost:3000/api/admin/payments/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-token': ADMIN_TOKEN },
        body: JSON.stringify({ id: 'pay_missing' }),
      }),
    );
    expect(admin.status).toBe(404);
  });

  it('returns 401 on unauthenticated or forged cookie requests to /api/reports/download', async () => {
    const unauth = await downloadReport(
      new NextRequest('http://localhost:3000/api/reports/download?id=HNT-TEST-01'),
    );
    expect(unauth.status).toBe(401);

    const forged = await downloadReport(
      new NextRequest('http://localhost:3000/api/reports/download?id=HNT-TEST-01', {
        headers: { cookie: 'henotic_report_session=ZmFrZQ.badsignature' },
      }),
    );
    expect(forged.status).toBe(401);
  });
});
