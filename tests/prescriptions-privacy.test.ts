import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Prescriptions } from '@/collections/Prescriptions';
import { savePrescriptionFile, readPrescriptionFile } from '@/lib/leads/lead-service';
import { GET as getPrescriptionRoute } from '@/app/api/leads/prescriptions/[filename]/route';

describe('Prescriptions Storage Privacy', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'rx_privacy_admin_token';
  let tempDir = '';

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-rx-privacy-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    if (tempDir && fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('stores prescriptions strictly outside public/', () => {
    expect(Prescriptions.slug).toBe('prescriptions');
    expect(Prescriptions.upload.staticDir).toBe('data/prescriptions');
    expect(Prescriptions.upload.staticDir.startsWith('public')).toBe(false);
    expect(fs.existsSync(path.join(process.cwd(), 'public', 'prescriptions'))).toBe(false);

    const saved = savePrescriptionFile(Buffer.from('%PDF-1.4 rx'), 'patient.pdf', 'application/pdf', 'pdf');
    expect(fs.existsSync(path.join(process.cwd(), 'public', saved.filename))).toBe(false);
    expect(fs.existsSync(path.join(tempDir, 'prescriptions', saved.filename))).toBe(true);
    expect(readPrescriptionFile(saved.filename)?.buffer.toString()).toBe('%PDF-1.4 rx');
  });

  it('blocks path traversal and enforces private no-store + nosniff headers', async () => {
    expect(readPrescriptionFile('../package.json')).toBeNull();
    expect(readPrescriptionFile('..\\package.json')).toBeNull();

    const saved = savePrescriptionFile(Buffer.from('%PDF-1.4 rx2'), 'rx2.pdf', 'application/pdf', 'pdf');

    const unauth = await getPrescriptionRoute(
      new NextRequest(`http://localhost:3000/api/leads/prescriptions/${saved.filename}`),
      { params: Promise.resolve({ filename: saved.filename }) },
    );
    expect(unauth.status).toBe(401);

    const authed = await getPrescriptionRoute(
      new NextRequest(`http://localhost:3000/api/leads/prescriptions/${saved.filename}`, {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
      { params: Promise.resolve({ filename: saved.filename }) },
    );
    expect(authed.status).toBe(200);
    expect(authed.headers.get('cache-control')).toContain('private');
    expect(authed.headers.get('cache-control')).toContain('no-store');
    expect(authed.headers.get('x-content-type-options')).toBe('nosniff');

    const traversal = await getPrescriptionRoute(
      new NextRequest('http://localhost:3000/api/leads/prescriptions/..%2Fpackage.json', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
      { params: Promise.resolve({ filename: '../package.json' }) },
    );
    expect(traversal.status).toBe(404);
  });
});
