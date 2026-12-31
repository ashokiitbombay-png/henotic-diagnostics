import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  validateLeadSubmission,
  validatePrescriptionFile,
  MAX_PRESCRIPTION_BYTES,
} from '@/lib/leads/lead-validation';
import {
  getAllMergedLeads,
  savePrescriptionFile,
  readPrescriptionFile,
} from '@/lib/leads/lead-service';
import { escapeCsvCell } from '@/lib/leads/lead-metrics';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import { POST as submitLead } from '@/app/api/leads/submit/route';
import { GET as getLeadStats } from '@/app/api/leads/stats/route';
import { GET as getLeadByIdRoute, PATCH as patchLeadRoute } from '@/app/api/leads/[id]/route';
import { GET as exportCsvRoute } from '@/app/api/leads/export-csv/route';
import { GET as getPrescriptionRoute } from '@/app/api/leads/prescriptions/[filename]/route';
import { GET as streamLeadsRoute } from '@/app/api/leads/stream/route';
import { GET as getHealthRoute } from '@/app/api/health/route';
import { GET as getAdminLeadsRoute } from '@/app/api/admin/leads/route';
import { GET as getRemindersRoute } from '@/app/api/reminders/route';
import { POST as postBookingRoute } from '@/app/api/booking/route';
import { subscribeLeadEvents } from '@/lib/leads/lead-events';
import {
  GET as getSessionRoute,
  POST as postSessionRoute,
  DELETE as deleteSessionRoute,
} from '@/app/api/leads/session/route';
import { LEAD_SESSION_COOKIE } from '@/lib/leads/lead-auth';
import {
  BookingLeads,
  canReadBookingLeads,
  canUpdateBookingLeads,
  canDeleteBookingLeads,
} from '@/collections/BookingLeads';
import {
  Prescriptions,
  canAccessPrescriptions,
  canDeletePrescription,
} from '@/collections/Prescriptions';

describe('Patient Booking & Lead Generation Analytics Dashboard', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'test_admin_secret_token_001';
  const COORD_TOKEN = 'test_coord_secret_token_002';
  const PHLEB_TOKEN = 'test_phleb_secret_token_003';
  let tempDataDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-leads-dash-test-'));
    process.env.LEAD_DATA_DIR = tempDataDir;
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.COORDINATOR_TOKEN = COORD_TOKEN;
    process.env.PHLEBOTOMY_DISPATCH_TOKEN = PHLEB_TOKEN;
    delete process.env.MONGODB_URI;
    delete process.env.PAYLOAD_CMS_URL;
    delete process.env.PAYLOAD_API_KEY;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.WHATSAPP_API_URL;
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;
    delete process.env.WHATSAPP_API_TOKEN;
    delete process.env.CRM_LEAD_WEBHOOK_URL;
    delete process.env.WHATSAPP_WEBHOOK_URL;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    if (tempDataDir && fs.existsSync(tempDataDir)) {
      fs.rmSync(tempDataDir, { recursive: true, force: true });
    }
  });

  describe('Zod validation & prescription security', () => {
    it('validates Indian mobile numbers, PIN codes, and UTM attribution', () => {
      const ok = validateLeadSubmission({
        name: 'Aarav Kulkarni',
        phone: '+91 98201-23456',
        email: 'aarav@example.com',
        service: 'Whole Exome Sequencing',
        city: 'Kharghar',
        pincode: '410210',
        utm_source: 'google',
        utm_medium: 'cpc',
        utm_campaign: 'wes_navi_mumbai',
      });
      expect(ok.success).toBe(true);
      expect(ok.isHoneypotTriggered).toBe(false);
      expect(ok.data?.phone).toBe('9820123456');
      expect(ok.data?.pincode).toBe('410210');
      expect(ok.data?.utmSource).toBe('google');
      expect(ok.data?.utmMedium).toBe('cpc');
      expect(ok.data?.utmCampaign).toBe('wes_navi_mumbai');
    });

    it('rejects invalid mobile numbers and invalid PIN codes', () => {
      const badPhone = validateLeadSubmission({
        name: 'Test Patient',
        phone: '12345',
        service: 'CBC Test',
      });
      expect(badPhone.success).toBe(false);
      expect(badPhone.errors?.phone).toBeDefined();

      const badPin = validateLeadSubmission({
        name: 'Test Patient',
        phone: '9876543210',
        service: 'CBC Test',
        pincode: '01234',
      });
      expect(badPin.success).toBe(false);
      expect(badPin.errors?.pincode).toBeDefined();
    });

    it('flags non-empty honeypot fields silently', () => {
      const trap = validateLeadSubmission({
        name: 'Spam Bot',
        phone: '9876543210',
        service: 'DEXA Scan',
        website: 'https://spam.example',
      });
      expect(trap.success).toBe(true);
      expect(trap.isHoneypotTriggered).toBe(true);
    });

    it('validates prescription MIME types and 10 MB cap', () => {
      expect(validatePrescriptionFile({ name: 'rx.jpg', type: 'image/jpeg', size: 1024 }).valid).toBe(true);
      expect(validatePrescriptionFile({ name: 'rx.png', type: 'image/png', size: 2048 }).valid).toBe(true);
      expect(validatePrescriptionFile({ name: 'rx.webp', type: 'image/webp', size: 2048 }).valid).toBe(true);
      expect(validatePrescriptionFile({ name: 'rx.pdf', type: 'application/pdf', size: 4096 }).valid).toBe(true);

      expect(validatePrescriptionFile({ name: 'bad.exe', type: 'application/x-msdownload', size: 512 }).valid).toBe(false);
      expect(validatePrescriptionFile({ name: 'empty.pdf', type: 'application/pdf', size: 0 }).valid).toBe(false);
      expect(
        validatePrescriptionFile({ name: 'huge.pdf', type: 'application/pdf', size: MAX_PRESCRIPTION_BYTES + 1 }).valid,
      ).toBe(false);
    });

    it('saves/reads prescriptions privately and blocks path traversal', () => {
      const payload = Buffer.from('%PDF-1.4 sample prescription');
      const saved = savePrescriptionFile(payload, '../../evil.pdf', 'application/pdf', 'pdf');
      expect(saved.originalName).toBe('evil.pdf');
      expect(saved.filename).toMatch(/^[a-f0-9-]{16,64}\.pdf$/i);

      const loaded = readPrescriptionFile(saved.filename);
      expect(loaded?.buffer.equals(payload)).toBe(true);
      expect(loaded?.mimeType).toBe('application/pdf');

      expect(readPrescriptionFile('../leads.jsonl')).toBeNull();
      expect(readPrescriptionFile('..\\..\\package.json')).toBeNull();
      expect(readPrescriptionFile('not-a-valid-name.txt')).toBeNull();
    });
  });

  describe('Lead capture, analytics, workflow PATCH, CSV export, Rx & SSE routes', () => {
    it('accepts JSON submission (201), silent honeypot (200), and rejects bad phone (400)', async () => {
      const validReq = new Request('http://localhost:3000/api/leads/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.0.0.1' },
        body: JSON.stringify({
          name: 'Priya Deshmukh',
          phone: '9820011223',
          service: 'Whole Exome Sequencing',
          serviceSlug: 'whole-exome-sequencing',
          city: 'Kharghar',
          pincode: '410210',
          price: 18500,
          utmSource: 'google',
          utmCampaign: 'wes_campaign',
          pageUrl: 'https://www.henoticdiagnostics.com/services/genetic-testing/whole-exome-sequencing/kharghar',
        }),
      });
      const res = await submitLead(validReq);
      expect(res.status).toBe(201);
      const data = await res.json();
      expect(data.success).toBe(true);
      expect(data.appointmentId).toMatch(/^HN-/);
      expect(data.workflowStatus).toBe('new');

      const honeypotReq = new Request('http://localhost:3000/api/leads/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.0.0.2' },
        body: JSON.stringify({
          name: 'Bot User',
          phone: '9820011224',
          service: 'Allergy Test',
          website: 'http://bot.example',
        }),
      });
      const hpRes = await submitLead(honeypotReq);
      expect(hpRes.status).toBe(200);
      const hpData = await hpRes.json();
      expect(hpData.appointmentId).toBe('HN-OK');
      expect(getAllMergedLeads()).toHaveLength(1);

      const badReq = new Request('http://localhost:3000/api/leads/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.0.0.3' },
        body: JSON.stringify({
          name: 'Bad Phone',
          phone: '123',
          service: 'NIPT Test',
        }),
      });
      const badRes = await submitLead(badReq);
      expect(badRes.status).toBe(400);
    });

    it('accepts multipart/form-data submission with prescription and serves it only to auth staff', async () => {
      const fd = new FormData();
      fd.set('name', 'Rohan Joshi');
      fd.set('phone', '9811122233');
      fd.set('service', 'Liquid Biopsy NGS');
      fd.set('city', 'Bandra');
      fd.set('pincode', '400050');
      fd.set('price', '24000');
      const rxBytes = Buffer.from('%PDF-1.4 fake-rx-content');
      fd.set('prescription', new File([rxBytes], 'doctor-note.pdf', { type: 'application/pdf' }));

      const submitReq = new Request('http://localhost:3000/api/leads/submit', {
        method: 'POST',
        headers: { 'x-forwarded-for': '10.0.0.4' },
        body: fd,
      });
      const submitRes = await submitLead(submitReq);
      expect(submitRes.status).toBe(201);
      const submitJson = await submitRes.json();
      expect(submitJson.prescriptionUploaded).toBe(true);

      const stored = getAllMergedLeads()[0];
      const rxFilename = stored.prescription?.filename || '';
      expect(rxFilename).toMatch(/\.pdf$/);

      // Unauthenticated fetch must fail
      const unauthRx = await getPrescriptionRoute(
        new NextRequest(`http://localhost:3000/api/leads/prescriptions/${rxFilename}`),
        { params: Promise.resolve({ filename: rxFilename }) },
      );
      expect(unauthRx.status).toBe(401);

      // Authenticated fetch via ?token= works with nosniff + private, no-store
      const authRx = await getPrescriptionRoute(
        new NextRequest(
          `http://localhost:3000/api/leads/prescriptions/${rxFilename}?token=${COORD_TOKEN}`,
        ),
        { params: Promise.resolve({ filename: rxFilename }) },
      );
      expect(authRx.status).toBe(200);
      expect(authRx.headers.get('content-type')).toBe('application/pdf');
      expect(authRx.headers.get('x-content-type-options')).toBe('nosniff');
      expect(authRx.headers.get('cache-control')).toContain('no-store');

      // Traversal filename returns 404
      const traversalRx = await getPrescriptionRoute(
        new NextRequest(`http://localhost:3000/api/leads/prescriptions/..%2Fleads.jsonl`, {
          headers: { 'x-admin-token': ADMIN_TOKEN },
        }),
        { params: Promise.resolve({ filename: '../leads.jsonl' }) },
      );
      expect(traversalRx.status).toBe(404);
    });

    it('returns 401 unauth and accurate KPI/funnel/topTests/topCities when authorized', async () => {
      // Seed 2 leads (one formula-like name to verify CSV neutralization too)
      await submitLead(
        new Request('http://localhost:3000/api/leads/submit', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.0.1.1' },
          body: JSON.stringify({
            name: '=CMD("calc")',
            phone: '9820101010',
            service: 'Whole Exome Sequencing',
            city: 'Kharghar',
            price: 18500,
            utmSource: 'google',
          }),
        }),
      );
      const secondRes = await submitLead(
        new Request('http://localhost:3000/api/leads/submit', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.0.1.2' },
          body: JSON.stringify({
            name: 'Sneha Patil',
            phone: '9820202020',
            service: 'DEXA Bone Scan',
            city: 'Pune',
            price: 2500,
            utmSource: 'meta',
          }),
        }),
      );
      const secondJson = await secondRes.json();

      // Unauth stats -> 401
      const unauthStats = await getLeadStats(new NextRequest('http://localhost:3000/api/leads/stats'));
      expect(unauthStats.status).toBe(401);

      // Update second lead -> confirmed
      const patchRes = await patchLeadRoute(
        new NextRequest(`http://localhost:3000/api/leads/${secondJson.id}`, {
          method: 'PATCH',
          headers: {
            'content-type': 'application/json',
            'x-admin-token': PHLEB_TOKEN,
          },
          body: JSON.stringify({
            workflowStatus: 'confirmed',
            assignedTo: 'Nurse Anita',
            assignedRole: 'phlebotomy_dispatch',
            internalNotes: 'Home slot locked for 8 AM',
          }),
        }),
        { params: Promise.resolve({ id: secondJson.id }) },
      );
      expect(patchRes.status).toBe(200);
      const patchData = await patchRes.json();
      expect(patchData.lead.workflowStatus).toBe('confirmed');
      expect(patchData.lead.assignedTo).toBe('Nurse Anita');

      // Verify GET by id reflects merged update
      const getOneRes = await getLeadByIdRoute(
        new NextRequest(`http://localhost:3000/api/leads/${secondJson.id}`, {
          headers: { Authorization: `Bearer ${ADMIN_TOKEN}` },
        }),
        { params: Promise.resolve({ id: secondJson.id }) },
      );
      expect(getOneRes.status).toBe(200);
      const getOneJson = await getOneRes.json();
      expect(getOneJson.lead.internalNotes).toBe('Home slot locked for 8 AM');

      // Empty PATCH -> 400; unknown id -> 404
      const emptyPatch = await patchLeadRoute(
        new NextRequest(`http://localhost:3000/api/leads/${secondJson.id}`, {
          method: 'PATCH',
          headers: { 'content-type': 'application/json', 'x-admin-token': ADMIN_TOKEN },
          body: JSON.stringify({}),
        }),
        { params: Promise.resolve({ id: secondJson.id }) },
      );
      expect(emptyPatch.status).toBe(400);

      const missingPatch = await patchLeadRoute(
        new NextRequest('http://localhost:3000/api/leads/lead_does_not_exist', {
          method: 'PATCH',
          headers: { 'content-type': 'application/json', 'x-admin-token': ADMIN_TOKEN },
          body: JSON.stringify({ workflowStatus: 'contacted' }),
        }),
        { params: Promise.resolve({ id: 'lead_does_not_exist' }) },
      );
      expect(missingPatch.status).toBe(404);

      // Authorized stats check
      const statsRes = await getLeadStats(
        new NextRequest('http://localhost:3000/api/leads/stats?range=30d', {
          headers: { 'x-admin-token': ADMIN_TOKEN },
        }),
      );
      expect(statsRes.status).toBe(200);
      const stats = await statsRes.json();
      expect(stats.viewerRole).toBe('admin');
      expect(stats.summary.totalInRange).toBe(2);
      expect(stats.summary.todayCount).toBe(2);
      expect(stats.summary.unreadNewCount).toBe(1);
      expect(stats.summary.confirmedCount).toBe(1);
      expect(stats.summary.conversionRatePct).toBe(50);
      expect(stats.summary.totalEstimatedRevenueInr).toBe(21000);
      expect(stats.topTests).toHaveLength(2);
      expect(stats.topCities.map((c: { city: string }) => c.city).sort()).toEqual(['Kharghar', 'Pune']);

      // Filtered CSV export + formula injection neutralization
      const unauthCsv = await exportCsvRoute(
        new NextRequest('http://localhost:3000/api/leads/export-csv'),
      );
      expect(unauthCsv.status).toBe(401);

      const csvRes = await exportCsvRoute(
        new NextRequest('http://localhost:3000/api/leads/export-csv?city=Kharghar', {
          headers: { 'x-admin-token': COORD_TOKEN },
        }),
      );
      expect(csvRes.status).toBe(200);
      expect(csvRes.headers.get('content-type')).toContain('text/csv');
      const csvText = await csvRes.text();
      expect(csvText).toContain('Whole Exome Sequencing');
      expect(csvText).not.toContain('DEXA Bone Scan');
      expect(csvText).toContain(`"'=CMD(""calc"")"`);
      expect(escapeCsvCell('+919876543210')).toBe("'+919876543210");
    });

    it('streams SSE connected snapshot with X-Accel-Buffering: no and rejects unauth', async () => {
      const unauthSse = await streamLeadsRoute(
        new NextRequest('http://localhost:3000/api/leads/stream'),
      );
      expect(unauthSse.status).toBe(401);

      const controller = new AbortController();
      const req = new NextRequest(`http://localhost:3000/api/leads/stream?token=${ADMIN_TOKEN}`, {
        signal: controller.signal,
      });
      const sseRes = await streamLeadsRoute(req);
      expect(sseRes.status).toBe(200);
      expect(sseRes.headers.get('content-type')).toContain('text/event-stream');
      expect(sseRes.headers.get('x-accel-buffering')).toBe('no');

      const reader = sseRes.body?.getReader();
      expect(reader).toBeDefined();
      const chunk = await reader!.read();
      const text = new TextDecoder().decode(chunk.value);
      expect(text).toContain('event: connected');
      expect(text).toContain('"role":"admin"');

      controller.abort();
      await reader!.cancel().catch(() => undefined);
    });
  });

  describe('Payload CMS v3 collection RBAC configs', () => {
    it('enforces staff-only read/update and admin-only delete on BookingLeads & PrescriptionUploads', () => {
      expect(BookingLeads.slug).toBe('booking-leads');
      expect(BookingLeads.access.create()).toBe(true);
      expect(canReadBookingLeads({ req: { user: null } })).toBe(false);
      expect(canReadBookingLeads({ req: { user: { role: 'patient' } } })).toBe(false);
      expect(canReadBookingLeads({ req: { user: { role: 'front_desk_coordinator' } } })).toBe(true);
      expect(canUpdateBookingLeads({ req: { user: { roles: ['phlebotomy_dispatch'] } } })).toBe(true);
      expect(canDeleteBookingLeads({ req: { user: { role: 'front_desk_coordinator' } } })).toBe(false);
      expect(canDeleteBookingLeads({ req: { user: { role: 'admin' } } })).toBe(true);

      expect(Prescriptions.slug).toBe('prescriptions');
      expect(Prescriptions.upload.staticDir).toBe('data/prescriptions');
      expect(canAccessPrescriptions({ req: { user: null } })).toBe(false);
      expect(canAccessPrescriptions({ req: { user: { role: 'front_desk_coordinator' } } })).toBe(true);
      expect(canDeletePrescription({ req: { user: { role: 'phlebotomy_dispatch' } } })).toBe(false);
      expect(canDeletePrescription({ req: { user: { role: 'admin' } } })).toBe(true);
    });
  });

  describe('Signed HttpOnly cookie session auth (/api/leads/session)', () => {
    it('rejects invalid tokens (401), issues HttpOnly cookie for all 3 roles, authenticates stats/SSE/Rx via cookie, rejects tampering & rotation, and clears on DELETE', async () => {
      // Unauthenticated GET session -> authenticated: false
      const unauthSession = await getSessionRoute(
        new Request('http://localhost:3000/api/leads/session'),
      );
      expect(unauthSession.status).toBe(200);
      expect(await unauthSession.json()).toEqual({ authenticated: false });

      // Invalid token POST -> 401
      const badLogin = await postSessionRoute(
        new Request('http://localhost:3000/api/leads/session', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ token: 'wrong_token_value' }),
        }),
      );
      expect(badLogin.status).toBe(401);
      expect((await badLogin.json()).authenticated).toBe(false);

      // Valid tokens for all 3 roles issue HttpOnly cookies
      const roleCases: Array<[string, string]> = [
        [ADMIN_TOKEN, 'admin'],
        [COORD_TOKEN, 'front_desk_coordinator'],
        [PHLEB_TOKEN, 'phlebotomy_dispatch'],
      ];
      let adminCookiePair = '';
      for (const [tok, expectedRole] of roleCases) {
        const loginRes = await postSessionRoute(
          new Request('http://localhost:3000/api/leads/session', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ token: tok }),
          }),
        );
        expect(loginRes.status).toBe(200);
        const loginJson = await loginRes.json();
        expect(loginJson).toEqual({ authenticated: true, role: expectedRole });

        const setCookie = loginRes.headers.get('set-cookie') || '';
        expect(setCookie).toContain(`${LEAD_SESSION_COOKIE}=`);
        expect(setCookie.toLowerCase()).toContain('httponly');

        if (expectedRole === 'admin') {
          adminCookiePair = setCookie.split(';')[0];
        }
      }

      // GET session with valid cookie returns authenticated: true
      const authedSession = await getSessionRoute(
        new Request('http://localhost:3000/api/leads/session', {
          headers: { cookie: adminCookiePair },
        }),
      );
      expect(await authedSession.json()).toEqual({ authenticated: true, role: 'admin' });

      // Cookie authenticates stats, prescription download, and SSE without x-admin-token or ?token=
      const statsRes = await getLeadStats(
        new NextRequest('http://localhost:3000/api/leads/stats?range=today', {
          headers: { cookie: adminCookiePair },
        }),
      );
      expect(statsRes.status).toBe(200);
      expect((await statsRes.json()).viewerRole).toBe('admin');

      const savedRx = savePrescriptionFile(
        Buffer.from('%PDF-1.4 cookie-rx'),
        'cookie-rx.pdf',
        'application/pdf',
        'pdf',
      );
      const rxRes = await getPrescriptionRoute(
        new NextRequest(`http://localhost:3000/api/leads/prescriptions/${savedRx.filename}`, {
          headers: { cookie: adminCookiePair },
        }),
        { params: Promise.resolve({ filename: savedRx.filename }) },
      );
      expect(rxRes.status).toBe(200);

      const controller = new AbortController();
      const sseRes = await streamLeadsRoute(
        new NextRequest('http://localhost:3000/api/leads/stream', {
          headers: { cookie: adminCookiePair },
          signal: controller.signal,
        }),
      );
      expect(sseRes.status).toBe(200);
      const reader = sseRes.body?.getReader();
      const firstChunk = await reader!.read();
      expect(new TextDecoder().decode(firstChunk.value)).toContain('event: connected');
      controller.abort();
      await reader!.cancel().catch(() => undefined);

      // Tampered cookie -> 401
      const tamperedRes = await getLeadStats(
        new NextRequest('http://localhost:3000/api/leads/stats', {
          headers: { cookie: `${adminCookiePair}tampered` },
        }),
      );
      expect(tamperedRes.status).toBe(401);

      // Rotating ADMIN_EXPORT_TOKEN immediately invalidates previously issued cookie
      process.env.ADMIN_EXPORT_TOKEN = 'rotated_new_admin_token_999';
      const rotatedRes = await getLeadStats(
        new NextRequest('http://localhost:3000/api/leads/stats', {
          headers: { cookie: adminCookiePair },
        }),
      );
      expect(rotatedRes.status).toBe(401);

      // DELETE clears cookie (Max-Age=0)
      const logoutRes = await deleteSessionRoute();
      expect(logoutRes.status).toBe(200);
      const logoutCookie = logoutRes.headers.get('set-cookie') || '';
      expect(logoutCookie).toContain(`${LEAD_SESSION_COOKIE}=`);
      expect(logoutCookie.toLowerCase()).toContain('max-age=0');
    });

    it('authorizes /api/health?deep=1, /api/admin/leads, and /api/reminders via admin cookie only', async () => {
      process.env.REMINDERS_API_KEY = 'test_reminders_secret_key_004';

      const adminLogin = await postSessionRoute(
        new Request('http://localhost:3000/api/leads/session', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ token: ADMIN_TOKEN }),
        }),
      );
      expect(adminLogin.status).toBe(200);
      const adminCookie = (adminLogin.headers.get('set-cookie') || '').split(';')[0];

      const coordLogin = await postSessionRoute(
        new Request('http://localhost:3000/api/leads/session', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ token: COORD_TOKEN }),
        }),
      );
      expect(coordLogin.status).toBe(200);
      const coordCookie = (coordLogin.headers.get('set-cookie') || '').split(';')[0];

      // Admin HttpOnly cookie unlocks all unified operations endpoints
      const healthAdmin = await getHealthRoute(
        new NextRequest('http://localhost:3000/api/health?deep=1', {
          headers: { cookie: adminCookie },
        }),
      );
      expect(healthAdmin.status).toBe(200);

      const leadsAdmin = await getAdminLeadsRoute(
        new NextRequest('http://localhost:3000/api/admin/leads?type=leads', {
          headers: { cookie: adminCookie },
        }),
      );
      expect(leadsAdmin.status).toBe(200);

      const csvAdmin = await getAdminLeadsRoute(
        new NextRequest('http://localhost:3000/api/admin/leads?type=leads&format=csv', {
          headers: { cookie: adminCookie },
        }),
      );
      expect(csvAdmin.status).toBe(200);
      expect(csvAdmin.headers.get('content-type')).toContain('text/csv');

      const remindersAdmin = await getRemindersRoute(
        new NextRequest('http://localhost:3000/api/reminders', {
          headers: { cookie: adminCookie },
        }),
      );
      expect(remindersAdmin.status).toBe(200);

      // Coordinator cookie must be denied on all three admin-only endpoints
      const healthCoord = await getHealthRoute(
        new NextRequest('http://localhost:3000/api/health?deep=1', {
          headers: { cookie: coordCookie },
        }),
      );
      expect(healthCoord.status).toBe(401);

      const leadsCoord = await getAdminLeadsRoute(
        new NextRequest('http://localhost:3000/api/admin/leads?type=leads', {
          headers: { cookie: coordCookie },
        }),
      );
      expect(leadsCoord.status).toBe(403);

      const remindersCoord = await getRemindersRoute(
        new NextRequest('http://localhost:3000/api/reminders', {
          headers: { cookie: coordCookie },
        }),
      );
      expect(remindersCoord.status).toBe(401);
    });
  });

  describe('Booking SSE propagation & 6-silo inline booking form wiring', () => {
    it('publishes lead.created event when POST /api/booking succeeds', async () => {
      const received: Array<{ type: string; phone?: string }> = [];
      const unsubscribe = subscribeLeadEvents((evt) => {
        received.push({ type: evt.type, phone: evt.lead?.phone });
      });

      try {
        const res = await postBookingRoute(
          new Request('http://localhost:3000/api/booking', {
            method: 'POST',
            headers: {
              'content-type': 'application/json',
              'x-forwarded-for': '203.0.113.55',
            },
            body: JSON.stringify({
              name: 'Meera Deshmukh',
              phone: '9876543210',
              service: 'Whole Exome Sequencing',
              location: 'Kharghar',
              channel: 'booking_form',
            }),
          }),
        );
        expect(res.status).toBe(200);
        const createdEvt = received.find((e) => e.type === 'lead.created');
        expect(createdEvt).toBeDefined();
        expect(createdEvt?.phone).toContain('9876543210');
      } finally {
        unsubscribe();
      }
    });

    it('mounts PatientBookingForm across all six silo authority templates (with center mode for DEXA)', () => {
      const templates: Array<{ relPath: string; expectCenterMode?: boolean }> = [
        { relPath: 'src/components/health-checkup/HealthCheckupAuthorityPage.tsx' },
        { relPath: 'src/components/wes-test/WesAuthorityPage.tsx' },
        { relPath: 'src/components/allergy-test/AllergyAuthorityPage.tsx' },
        { relPath: 'src/components/nipt-test/NiptAuthorityPage.tsx' },
        { relPath: 'src/components/dexa-scan/DexaAuthorityPage.tsx', expectCenterMode: true },
        { relPath: 'src/components/liquid-biopsy/LiquidBiopsyAuthorityPage.tsx' },
      ];

      for (const tpl of templates) {
        const src = fs.readFileSync(path.join(process.cwd(), tpl.relPath), 'utf8');
        expect(src, `${tpl.relPath} should import PatientBookingForm`).toMatch(
          /(?:import PatientBookingForm from '@\/components\/public\/PatientBookingForm'|const PatientBookingForm = dynamic\(\(\) => import\('@\/components\/public\/PatientBookingForm'\)\))/,
        );
        expect(src, `${tpl.relPath} should render <PatientBookingForm`).toContain(
          '<PatientBookingForm',
        );
        if (tpl.expectCenterMode) {
          expect(src, `${tpl.relPath} should enforce collectionMode="center"`).toContain(
            'collectionMode="center"',
          );
        }
      }
    });

    it('never persists raw ops tokens in sessionStorage inside /admin or LeadKpiSummaryBanner', () => {
      for (const relPath of [
        'src/app/admin/page.tsx',
        'src/components/admin/LeadKpiSummaryBanner.tsx',
      ]) {
        const src = fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');
        expect(src, `${relPath} must not write tokens to sessionStorage`).not.toContain(
          'sessionStorage.setItem',
        );
        expect(src, `${relPath} must use credentials: 'same-origin'`).toContain(
          "credentials: 'same-origin'",
        );
      }
    });

    it('completes multipart PatientBookingForm submit -> SSE event -> single admin cookie read/export', async () => {
      const received: Array<{ type: string; name?: string; service?: string }> = [];
      const unsubscribe = subscribeLeadEvents((evt) => {
        received.push({ type: evt.type, name: evt.lead?.name, service: evt.lead?.service });
      });

      try {
        // Minimal valid 1x1 PNG bytes (magic header 89 50 4E 47 0D 0A 1A 0A)
        const pngBytes = Buffer.from(
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
          'base64',
        );
        const formData = new FormData();
        formData.set('name', 'Rohan Kulkarni');
        formData.set('phone', '9820445566');
        formData.set('service', 'Full Body Checkup');
        formData.set('serviceSlug', 'full-body-checkup');
        formData.set('city', 'Kharghar');
        formData.set('pincode', '410210');
        formData.set('channel', 'patient_booking_form');
        formData.set('utm_source', 'google');
        formData.set('utm_campaign', 'phase2_test');
        formData.set(
          'prescription',
          new File([pngBytes], 'rx-sample.png', { type: 'image/png' }),
        );

        const submitRes = await submitLead(
          new NextRequest('http://localhost:3000/api/leads/submit', {
            method: 'POST',
            headers: { 'x-forwarded-for': '203.0.113.88' },
            body: formData,
          }),
        );
        expect(submitRes.status).toBe(201);
        const submitJson = await submitRes.json();
        expect(submitJson.success).toBe(true);
        expect(received.some((e) => e.type === 'lead.created' && e.name === 'Rohan Kulkarni')).toBe(
          true,
        );

        // Single admin cookie login
        const loginRes = await postSessionRoute(
          new Request('http://localhost:3000/api/leads/session', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ token: ADMIN_TOKEN }),
          }),
        );
        expect(loginRes.status).toBe(200);
        const adminCookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];

        // Read from both /api/leads/stats and /api/admin/leads using ONLY the cookie
        const statsRes = await getLeadStats(
          new NextRequest('http://localhost:3000/api/leads/stats?range=today', {
            headers: { cookie: adminCookie },
          }),
        );
        expect(statsRes.status).toBe(200);
        const statsJson = await statsRes.json();
        expect(
          (statsJson.leads as Array<{ name: string }>).some((l) => l.name === 'Rohan Kulkarni'),
        ).toBe(true);

        const adminLeadsRes = await getAdminLeadsRoute(
          new NextRequest('http://localhost:3000/api/admin/leads?type=leads', {
            headers: { cookie: adminCookie },
          }),
        );
        expect(adminLeadsRes.status).toBe(200);
        const adminLeadsJson = await adminLeadsRes.json();
        expect(
          (adminLeadsJson.leads as Array<{ name: string }>).some((l) => l.name === 'Rohan Kulkarni'),
        ).toBe(true);

        // Export CSV from both endpoints using ONLY the cookie
        const exportLeadsCsvRes = await exportCsvRoute(
          new NextRequest('http://localhost:3000/api/leads/export-csv?range=today', {
            headers: { cookie: adminCookie },
          }),
        );
        expect(exportLeadsCsvRes.status).toBe(200);
        expect(await exportLeadsCsvRes.text()).toContain('Rohan Kulkarni');

        const adminCsvRes = await getAdminLeadsRoute(
          new NextRequest('http://localhost:3000/api/admin/leads?type=leads&format=csv', {
            headers: { cookie: adminCookie },
          }),
        );
        expect(adminCsvRes.status).toBe(200);
        expect(await adminCsvRes.text()).toContain('Rohan Kulkarni');
      } finally {
        unsubscribe();
      }
    });
  });
});
