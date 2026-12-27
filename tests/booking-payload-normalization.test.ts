import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { validateLeadSubmission, LEAD_BOOKING_CHANNELS } from '@/lib/leads/lead-validation';
import { POST as postBooking } from '@/app/api/booking/route';
import { POST as postLeadsSubmit } from '@/app/api/leads/submit/route';

const ROOT = process.cwd();
let tmpDir = '';
let prevLeadDir: string | undefined;

beforeAll(() => {
  prevLeadDir = process.env.LEAD_DATA_DIR;
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-norm-'));
  process.env.LEAD_DATA_DIR = tmpDir;
});

afterAll(() => {
  if (prevLeadDir === undefined) delete process.env.LEAD_DATA_DIR;
  else process.env.LEAD_DATA_DIR = prevLeadDir;
  if (tmpDir && fs.existsSync(tmpDir)) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

describe('Booking Payload Normalization & Zero Raw Zod Errors', () => {
  it('never emits Zod raw "Invalid input: expected string, received undefined" on empty or nullish payloads', () => {
    const cases: Array<{ payload: Record<string, unknown>; expectedError: string }> = [
      { payload: {}, expectedError: 'Patient name is required.' },
      { payload: { name: null, phone: undefined, service: undefined }, expectedError: 'Patient name is required.' },
      { payload: { name: 'smoke test' }, expectedError: 'Mobile number is required.' },
      { payload: { name: 'smoke test', phone: '8597999143' }, expectedError: 'Please select a diagnostic test or scan.' },
      {
        payload: { name: 'smoke test', phone: '8597999143', service: null },
        expectedError: 'Please select a diagnostic test or scan.',
      },
      {
        payload: { name: 123 as unknown as string, phone: 9876543210 as unknown as string, service: {} as unknown as string },
        expectedError: 'Please select a diagnostic test or scan.',
      },
    ];

    for (const { payload, expectedError } of cases) {
      const res = validateLeadSubmission(payload);
      expect(res.success).toBe(false);
      const messages = Object.values(res.errors || {});
      expect(messages.length).toBeGreaterThan(0);
      for (const msg of messages) {
        expect(msg).not.toMatch(/Invalid input/i);
        expect(msg).not.toMatch(/expected string/i);
        expect(msg).not.toMatch(/received undefined/i);
      }
      expect(messages).toContain(expectedError);
    }
  });

  it('accepts the exact screenshot Ultrasound payload and all legacy silo alias keys', () => {
    const ultrasound = validateLeadSubmission({
      patientName: 'smoke test',
      phone: '8597999143',
      service: 'Ultrasound Scan',
      serviceSlug: 'ultrasound-scan',
      location: 'Karjat',
      pincode: '',
      preferredDate: undefined,
      preferredSlot: '09:30 PM',
      collectionMode: 'center',
      channel: 'ultrasound_modal',
      sourceUrl: 'http://localhost:3001/services/ultrasound-sonography/ultrasound-scan/raigad/karjat',
    });

    expect(ultrasound.success).toBe(true);
    expect(ultrasound.data).toMatchObject({
      name: 'smoke test',
      phone: '8597999143',
      service: 'Ultrasound Scan',
      location: 'Karjat',
      time: '09:30 PM',
      collectionType: 'Center Visit',
      channel: 'ultrasound_modal',
      pageUrl: 'http://localhost:3001/services/ultrasound-sonography/ultrasound-scan/raigad/karjat',
    });

    const aliases = [
      {
        patientName: 'Diagnostic Patient',
        phone: '9876543210',
        testName: 'Diagnostic Center',
        preferredTime: '08:00 AM',
        collectionMode: 'home',
        channel: 'diagnostic_silo_modal',
        expectedCollection: 'Home Sample Collection',
      },
      {
        patientName: 'Doppler Patient',
        phone: '9876543210',
        testName: '[URGENT DVT] Color Doppler',
        preferredTime: '10:30 AM',
        collectionMode: 'center',
        channel: 'doppler_silo_modal',
        expectedCollection: 'Center Visit',
      },
      {
        patientName: 'Pathology Patient',
        phone: '9876543210',
        testName: 'CBC Test',
        preferredTime: '07:30 AM',
        collectionMode: 'home',
        channel: 'pathology_silo_modal',
        expectedCollection: 'Home Sample Collection',
      },
      {
        patientName: 'Priya Sharma',
        phone: '9876543210',
        serviceName: 'Follicular Study',
        preferredSlot: '09:30 AM',
        collectionMode: 'center',
        channel: 'womens_fertility_modal',
        expectedCollection: 'Center Visit',
      },
      {
        name: 'Amit Patel',
        phone: '9876543210',
        service: 'HRCT Chest',
        preferredSlot: '11:00 AM',
        channel: 'ct_silo_modal',
      },
    ];

    for (const { expectedCollection, ...body } of aliases) {
      const result = validateLeadSubmission(body);
      expect(result.success, body.channel).toBe(true);
      expect(result.data?.channel).toBe(body.channel);
      expect(LEAD_BOOKING_CHANNELS).toContain(result.data?.channel);
      if (expectedCollection) {
        expect(result.data?.collectionType).toBe(expectedCollection);
      }
    }
  });

  it('POST /api/booking and POST /api/leads/submit return clean 400s on empty bodies and succeed on Ultrasound screenshot input', async () => {
    const emptyBookingRes = await postBooking(
      new Request('http://127.0.0.1:3001/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '198.51.100.1' },
        body: JSON.stringify({}),
      }),
    );
    expect(emptyBookingRes.status).toBe(400);
    const emptyBookingJson = await emptyBookingRes.json();
    expect(emptyBookingJson.error).toBe('Mobile number is required.');
    expect(emptyBookingJson.error).not.toMatch(/Invalid input|expected string/i);

    const emptyLeadRes = await postLeadsSubmit(
      new Request('http://127.0.0.1:3001/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '198.51.100.2' },
        body: JSON.stringify({ name: 'smoke test', phone: '8597999143' }),
      }),
    );
    expect(emptyLeadRes.status).toBe(400);
    const emptyLeadJson = await emptyLeadRes.json();
    expect(emptyLeadJson.error).toBe('Please select a diagnostic test or scan.');
    expect(emptyLeadJson.error).not.toMatch(/Invalid input|expected string/i);

    const okRes = await postBooking(
      new Request('http://127.0.0.1:3001/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '198.51.100.3' },
        body: JSON.stringify({
          name: 'smoke test',
          phone: '8597999143',
          service: 'Ultrasound Scan',
          serviceSlug: 'ultrasound-scan',
          location: 'Karjat',
          time: '09:30 PM',
          collectionType: 'Center Visit',
          channel: 'ultrasound_modal',
        }),
      }),
    );
    expect(okRes.status).toBe(200);
    const okJson = await okRes.json();
    expect(okJson.success).toBe(true);
    expect(okJson.appointmentId).toMatch(/^HN-/);
  });

  it('registers all 9 silo channels and ensures no booking modal sends legacy patientName/testName/serviceName keys', () => {
    const expectedChannels = [
      'ultrasound_modal',
      'diagnostic_silo_modal',
      'doppler_silo_modal',
      'pathology_silo_modal',
      'womens_fertility_modal',
      'ct_silo_modal',
      'mri_silo_modal',
      'pet_ct_silo_modal',
      'breast_imaging_modal',
      'pregnancy_silo_modal',
    ];
    for (const ch of expectedChannels) {
      expect(LEAD_BOOKING_CHANNELS as readonly string[]).toContain(ch);
    }

    const modalFiles = [
      'src/components/ultrasound-scan/UltrasoundBookingModal.tsx',
      'src/components/diagnostic-center/DiagnosticBookingModal.tsx',
      'src/components/doppler-scan/DopplerBookingModal.tsx',
      'src/components/pathology-test/PathologyBookingModal.tsx',
      'src/components/womens-fertility/FertilityBookingModal.tsx',
      'src/components/ct-scans/CtInteractiveSuite.tsx',
      'src/components/pet-ct-scans/PetCtInteractiveSuite.tsx',
    ];
    for (const rel of modalFiles) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      const jsonBodies = src.match(/JSON\.stringify\(\{[\s\S]*?\}\)/g) || [];
      expect(jsonBodies.length, `${rel} should contain JSON.stringify booking body`).toBeGreaterThan(0);
      for (const body of jsonBodies) {
        expect(body, `${rel} should not send patientName:`).not.toMatch(/(?:^|[,{\s])patientName\s*:/);
        expect(body, `${rel} should not send testName:`).not.toMatch(/(?:^|[,{\s])testName\s*:/);
        expect(body, `${rel} should not send serviceName key`).not.toMatch(/(?:^|[,{\n\r])\s*serviceName\s*[,:}]/);
        expect(body, `${rel} should not send preferredDate:`).not.toMatch(/(?:^|[,{\s])preferredDate\s*:/);
        expect(body, `${rel} should not send preferredSlot:`).not.toMatch(/(?:^|[,{\s])preferredSlot\s*:/);
        expect(body, `${rel} should not send preferredTime:`).not.toMatch(/(?:^|[,{\s])preferredTime\s*:/);
        expect(body, `${rel} should not send collectionMode:`).not.toMatch(/(?:^|[,{\s])collectionMode\s*:/);
      }
    }
  });
});
