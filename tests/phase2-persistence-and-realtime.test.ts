import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  OPS_SCHEMA_STATEMENTS,
  ensureOpsSchema,
  resetPostgresPoolForTests,
  setPostgresPoolForTests,
  type PostgresQueryRunner,
} from '@/lib/db/postgres';
import {
  REDIS_CHANNELS,
  hasNativeRedisPubSub,
  resetRedisClientForTests,
  setRedisSubscriberForTests,
  subscribeRedisChannel,
  type RedisSubscriberLike,
} from '@/lib/cache/redis';
import {
  getAllMergedLeadsAsync,
  getLeadByIdAsync,
  getPaymentByIdAsync,
  getStoredInquiriesAsync,
  getStoredPaymentsAsync,
  readPrescriptionFile,
  recordInquiry,
  recordLead,
  recordPayment,
  updateLeadRecord,
  verifyPaymentRecord,
} from '@/lib/leads/lead-service';
import { readStaffAuditLogsAsync, recordStaffAuditLogAsync } from '@/lib/leads/audit-log';
import {
  decryptPrescriptionBuffer,
  deletePrescriptionFromGcs,
  downloadPrescriptionFromGcs,
  encryptPrescriptionBuffer,
  generateGcsSignedReadUrl,
  inspectPrescriptionBuffer,
  isEncryptedPrescriptionEnvelope,
  readPrescriptionDecryptedAsync,
  resetGcsTokenCacheForTests,
  savePrescriptionEncryptedAsync,
  uploadPrescriptionToGcs,
  type GcsPrescriptionConfig,
} from '@/lib/leads/prescription-storage';
import { runPurgeExpiredPrescriptions } from '@/workers/purge-expired-prescriptions';
import { GET as streamLeadsRoute } from '@/app/api/leads/stream/route';

function createInMemoryOpsDb(): PostgresQueryRunner & {
  leads: Map<string, Record<string, unknown>>;
  payments: Map<string, Record<string, unknown>>;
  inquiries: Map<string, Record<string, unknown>>;
  audits: Map<string, Record<string, unknown>>;
  prescriptions: Map<string, Record<string, unknown>>;
  executedStatements: string[];
} {
  const leads = new Map<string, Record<string, unknown>>();
  const payments = new Map<string, Record<string, unknown>>();
  const inquiries = new Map<string, Record<string, unknown>>();
  const audits = new Map<string, Record<string, unknown>>();
  const prescriptions = new Map<string, Record<string, unknown>>();
  const executedStatements: string[] = [];

  return {
    leads,
    payments,
    inquiries,
    audits,
    prescriptions,
    executedStatements,
    async query<T = Record<string, unknown>>(sql: string, params: unknown[] = []) {
      const normalized = sql.replace(/\s+/g, ' ').trim();
      executedStatements.push(normalized);

      if (normalized.startsWith('CREATE TABLE') || normalized.startsWith('CREATE INDEX')) {
        return { rows: [] as T[], rowCount: 0 };
      }
      if (normalized.startsWith('SELECT 1')) {
        return { rows: [{ ok: 1 }] as T[], rowCount: 1 };
      }

      if (normalized.startsWith('INSERT INTO ops_leads')) {
        const id = String(params[0]);
        leads.set(id, {
          id,
          workflow_status: params[10],
          payload: JSON.parse(String(params[19])),
          created_at: String(params[20]),
          updated_at: String(params[21]),
        });
        return { rows: [] as T[], rowCount: 1 };
      }
      if (normalized.startsWith('SELECT payload FROM ops_leads WHERE id = $1')) {
        const row = leads.get(String(params[0]));
        return { rows: (row ? [{ payload: row.payload }] : []) as T[], rowCount: row ? 1 : 0 };
      }
      if (normalized.startsWith('SELECT payload FROM ops_leads')) {
        const rows = Array.from(leads.values())
          .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
          .map((r) => ({ payload: r.payload }));
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalized.startsWith('INSERT INTO ops_payments')) {
        const id = String(params[0]);
        payments.set(id, {
          id,
          order_id: params[1],
          payment_id: params[2],
          utr_reference: params[3],
          payload: JSON.parse(String(params[12])),
          created_at: String(params[13]),
        });
        return { rows: [] as T[], rowCount: 1 };
      }
      if (normalized.startsWith('SELECT payload FROM ops_payments WHERE id = $1')) {
        const key = String(params[0]);
        const found = Array.from(payments.values()).find(
          (r) => r.id === key || r.order_id === key || r.payment_id === key || r.utr_reference === key,
        );
        return { rows: (found ? [{ payload: found.payload }] : []) as T[], rowCount: found ? 1 : 0 };
      }
      if (normalized.startsWith('SELECT payload FROM ops_payments')) {
        const rows = Array.from(payments.values())
          .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
          .map((r) => ({ payload: r.payload }));
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalized.startsWith('INSERT INTO ops_inquiries')) {
        const id = String(params[0]);
        inquiries.set(id, {
          id,
          email: params[1],
          source: params[2],
          created_at: String(params[3]),
        });
        return { rows: [] as T[], rowCount: 1 };
      }
      if (normalized.startsWith('SELECT id, email, source, created_at FROM ops_inquiries')) {
        const rows = Array.from(inquiries.values()).sort((a, b) =>
          String(b.created_at).localeCompare(String(a.created_at)),
        );
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalized.startsWith('INSERT INTO ops_staff_audit_logs')) {
        const id = String(params[0]);
        audits.set(id, {
          id,
          actor_id: params[1],
          actor_role: params[2],
          action: params[3],
          target_collection: params[4],
          target_id: params[5],
          ip_hash: params[6],
          created_at: String(params[7]),
        });
        return { rows: [] as T[], rowCount: 1 };
      }
      if (normalized.includes('FROM ops_staff_audit_logs')) {
        const rows = Array.from(audits.values()).sort((a, b) =>
          String(b.created_at).localeCompare(String(a.created_at)),
        );
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalized.startsWith('INSERT INTO ops_prescriptions')) {
        const filename = String(params[0]);
        prescriptions.set(filename, {
          filename,
          original_name: params[1],
          mime_type: params[2],
          size_bytes: params[3],
          sha256: params[4],
          storage_backend: params[5],
          gcs_object_path: params[6],
          retention_expires_at: String(params[7]),
          created_at: String(params[8]),
          purged_at: null,
        });
        return { rows: [] as T[], rowCount: 1 };
      }
      if (normalized.startsWith('SELECT storage_backend, gcs_object_path, purged_at FROM ops_prescriptions')) {
        const row = prescriptions.get(String(params[0]));
        return { rows: (row ? [row] : []) as T[], rowCount: row ? 1 : 0 };
      }
      if (normalized.startsWith('SELECT filename, gcs_object_path FROM ops_prescriptions')) {
        const cutoff = String(params[0]);
        const rows = Array.from(prescriptions.values()).filter(
          (r) => !r.purged_at && String(r.retention_expires_at) <= cutoff,
        );
        return { rows: rows as T[], rowCount: rows.length };
      }
      if (normalized.startsWith('UPDATE ops_prescriptions SET purged_at')) {
        const row = prescriptions.get(String(params[0]));
        if (row) row.purged_at = String(params[1]);
        return { rows: [] as T[], rowCount: row ? 1 : 0 };
      }

      return { rows: [] as T[], rowCount: 0 };
    },
  };
}

function createMockSubscriber(): RedisSubscriberLike & {
  emit: (event: 'message' | 'ready' | 'error', ...args: unknown[]) => void;
  subscribedChannels: string[];
} {
  const listeners = new Map<string, Array<(...args: unknown[]) => void>>();
  const subscribedChannels: string[] = [];
  return {
    subscribedChannels,
    async subscribe(channel: string) {
      subscribedChannels.push(channel);
      return 1;
    },
    async unsubscribe() {
      return 1;
    },
    on(event, listener) {
      const list = listeners.get(event) ?? [];
      list.push(listener);
      listeners.set(event, list);
      return this;
    },
    emit(event, ...args) {
      for (const fn of listeners.get(event) ?? []) {
        fn(...args);
      }
    },
  };
}

describe('Phase 2 — PostgreSQL Persistence, Native Redis Pub/Sub & Encrypted Prescriptions', () => {
  let tmpDir: string;
  const origLeadDataDir = process.env.LEAD_DATA_DIR;
  const origAdminToken = process.env.ADMIN_EXPORT_TOKEN;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase2-'));
    process.env.LEAD_DATA_DIR = tmpDir;
    process.env.ADMIN_EXPORT_TOKEN = 'test_phase2_admin_token';
    resetPostgresPoolForTests();
    resetRedisClientForTests();
    resetGcsTokenCacheForTests();
  });

  afterEach(() => {
    resetPostgresPoolForTests();
    resetRedisClientForTests();
    resetGcsTokenCacheForTests();
    fs.rmSync(tmpDir, { recursive: true, force: true });
    if (origLeadDataDir === undefined) delete process.env.LEAD_DATA_DIR;
    else process.env.LEAD_DATA_DIR = origLeadDataDir;
    if (origAdminToken === undefined) delete process.env.ADMIN_EXPORT_TOKEN;
    else process.env.ADMIN_EXPORT_TOKEN = origAdminToken;
  });

  it('defines all 5 ops_* tables cleanly in 006-ops-persistence.sql without colliding with Payload tables', () => {
    const ddl = fs.readFileSync(
      path.join(process.cwd(), 'deploy/gcp-vm/sql/006-ops-persistence.sql'),
      'utf8',
    );
    for (const table of [
      'ops_leads',
      'ops_payments',
      'ops_inquiries',
      'ops_staff_audit_logs',
      'ops_prescriptions',
    ]) {
      expect(ddl).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
    expect(ddl).not.toMatch(/CREATE TABLE IF NOT EXISTS (booking_leads|staff_audit_logs|partners)\b/);
    expect(OPS_SCHEMA_STATEMENTS.length).toBeGreaterThanOrEqual(18);
  });

  it('persists and reads leads, payments, inquiries, and audit logs via PostgreSQL', async () => {
    const db = createInMemoryOpsDb();
    setPostgresPoolForTests(db);

    expect(await ensureOpsSchema()).toBe(true);

    const lead = await recordLead({
      name: 'Riya Deshmukh',
      phone: '9876543210',
      service: '3T MRI Brain',
      city: 'Navi Mumbai',
      pincode: '410210',
      status: 'new',
    });
    expect(db.leads.has(lead.id)).toBe(true);

    // Delete local JSONL to prove reads come from PostgreSQL
    fs.rmSync(path.join(tmpDir, 'leads.jsonl'), { force: true });
    const foundLead = await getLeadByIdAsync(lead.id);
    expect(foundLead?.name).toBe('Riya Deshmukh');

    const updated = await updateLeadRecord(lead.id, {
      workflowStatus: 'confirmed',
      assignedTo: 'Desk Coordinator',
    });
    expect(updated?.workflowStatus).toBe('confirmed');
    expect((await getAllMergedLeadsAsync())[0]?.workflowStatus).toBe('confirmed');

    const pay = await recordPayment({
      orderId: 'ORD-P2-1',
      paymentId: 'UTR1234567890',
      utrReference: 'UTR1234567890',
      amount: 6500,
      currency: 'INR',
      status: 'utr_submitted',
    });
    expect((await getStoredPaymentsAsync(10))[0]?.id).toBe(pay.id);
    fs.rmSync(path.join(tmpDir, 'payments.jsonl'), { force: true });
    const verified = await verifyPaymentRecord('UTR1234567890', { verifiedBy: 'admin' });
    expect(verified?.status).toBe('verified');
    expect((await getPaymentByIdAsync('ORD-P2-1'))?.status).toBe('verified');

    await recordInquiry('patient@example.com', 'footer');
    fs.rmSync(path.join(tmpDir, 'inquiries.jsonl'), { force: true });
    expect((await getStoredInquiriesAsync(10))[0]?.email).toBe('patient@example.com');

    await recordStaffAuditLogAsync({
      actorRole: 'admin',
      action: 'view_patient_lead',
      targetCollection: 'booking-leads',
      targetId: lead.id,
      ip: '127.0.0.1',
    });
    fs.rmSync(path.join(tmpDir, 'staff-audit-logs.jsonl'), { force: true });
    expect((await readStaffAuditLogsAsync(10))[0]?.targetId).toBe(lead.id);
  });

  it('falls back cleanly to JSONL when PostgreSQL is unconfigured', async () => {
    setPostgresPoolForTests(null);
    const lead = await recordLead({
      name: 'Fallback Patient',
      phone: '9820012345',
      service: 'Liver FibroScan',
      status: 'new',
    });
    expect((await getLeadByIdAsync(lead.id))?.name).toBe('Fallback Patient');
    expect((await getAllMergedLeadsAsync())[0]?.id).toBe(lead.id);
  });

  it('pushes cross-worker lead events over native Redis Pub/Sub in /api/leads/stream', async () => {
    const mockSub = createMockSubscriber();
    setRedisSubscriberForTests(mockSub);
    expect(hasNativeRedisPubSub()).toBe(true);

    const receivedDirect: string[] = [];
    const unsub = subscribeRedisChannel(REDIS_CHANNELS.LEADS_LIVE, (msg) => receivedDirect.push(msg));
    expect(mockSub.subscribedChannels).toContain(REDIS_CHANNELS.LEADS_LIVE);
    mockSub.emit('message', REDIS_CHANNELS.LEADS_LIVE, '{"hello":"pubsub"}');
    expect(receivedDirect).toEqual(['{"hello":"pubsub"}']);
    unsub();

    const controller = new AbortController();
    const req = new NextRequest('http://localhost:3000/api/leads/stream?token=test_phase2_admin_token', {
      signal: controller.signal,
    });
    const res = await streamLeadsRoute(req);
    expect(res.status).toBe(200);

    const reader = res.body!.getReader();
    const decoder = new TextDecoder();

    const firstChunk = await reader.read();
    const firstText = decoder.decode(firstChunk.value);
    expect(firstText).toContain('event: connected');
    expect(firstText).toContain('"transport":"redis-native-pubsub+local"');

    // Emit cross-worker message with future/current timestamp
    mockSub.emit(
      'message',
      REDIS_CHANNELS.LEADS_LIVE,
      JSON.stringify({
        type: 'lead.created',
        eventId: 'evt-native-pubsub-1',
        timestamp: new Date().toISOString(),
        _publishedAt: Date.now() + 50,
        lead: {
          id: 'lead_cross_worker_1',
          name: 'Cross Worker Patient',
          phone: '9876500001',
          service: 'PET-CT Scan',
          status: 'new',
          createdAt: new Date().toISOString(),
        },
      }),
    );

    const secondChunk = await reader.read();
    const secondText = decoder.decode(secondChunk.value);
    expect(secondText).toContain('event: lead.created');
    expect(secondText).toContain('lead_cross_worker_1');

    controller.abort();
    await reader.cancel().catch(() => undefined);
  });

  it('encrypts/decrypts prescriptions with AES-256-GCM, detects tampering, validates magic bytes, and passes legacy plaintext', () => {
    const pdfBytes = Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\n');
    expect(inspectPrescriptionBuffer(pdfBytes, 'pdf').valid).toBe(true);
    expect(inspectPrescriptionBuffer(Buffer.from('not a pdf'), 'pdf').valid).toBe(false);
    expect(
      inspectPrescriptionBuffer(Buffer.from('%PDF-1.4\n/JavaScript (alert(1))'), 'pdf').valid,
    ).toBe(false);
    expect(inspectPrescriptionBuffer(Buffer.from([0xff, 0xd8, 0xff, 0xe0]), 'jpg').valid).toBe(true);
    expect(
      inspectPrescriptionBuffer(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), 'png')
        .valid,
    ).toBe(true);

    const encrypted = encryptPrescriptionBuffer(pdfBytes, 'unit-test-secret');
    expect(isEncryptedPrescriptionEnvelope(encrypted)).toBe(true);
    expect(encrypted.includes(pdfBytes)).toBe(false);
    expect(decryptPrescriptionBuffer(encrypted, 'unit-test-secret').equals(pdfBytes)).toBe(true);

    // Tamper 1 byte of ciphertext/tag — GCM must throw
    const tampered = Buffer.from(encrypted);
    tampered[tampered.length - 1] ^= 0xff;
    expect(() => decryptPrescriptionBuffer(tampered, 'unit-test-secret')).toThrow();

    // Legacy plaintext passes through cleanly
    expect(decryptPrescriptionBuffer(pdfBytes, 'unit-test-secret').equals(pdfBytes)).toBe(true);
  });

  it('uploads/downloads/deletes encrypted prescriptions via pure-Node GCS, signs V4 URLs, and purges expired records', async () => {
    const { privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
      publicKeyEncoding: { type: 'spki', format: 'pem' },
    });

    const gcsConfig: GcsPrescriptionConfig = {
      bucket: 'henotic-private-rx-test',
      credentials: {
        client_email: 'rx-sa@singlesitecom.iam.gserviceaccount.com',
        private_key: privateKey,
      },
    };

    const signedUrl = generateGcsSignedReadUrl(
      gcsConfig.bucket,
      'prescriptions/sample.pdf.enc',
      gcsConfig.credentials,
      300,
      new Date('2027-01-01T00:00:00Z'),
    );
    expect(signedUrl).toContain('https://storage.googleapis.com/henotic-private-rx-test/prescriptions/sample.pdf.enc');
    expect(signedUrl).toContain('X-Goog-Algorithm=GOOG4-RSA-SHA256');
    expect(signedUrl).toContain('X-Goog-Expires=300');
    expect(signedUrl).toMatch(/X-Goog-Signature=[a-f0-9]+/);

    const objectStore = new Map<string, Buffer>();
    const mockFetch = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
      const u = String(url);
      if (u.startsWith('https://oauth2.googleapis.com/token')) {
        return new Response(JSON.stringify({ access_token: 'mock-gcs-token', expires_in: 3600 }), {
          status: 200,
        });
      }
      if (init?.method === 'POST' && u.includes('upload/storage/v1/b/')) {
        const name = new URL(u).searchParams.get('name')!;
        objectStore.set(name, Buffer.from(init.body as Uint8Array));
        return new Response(JSON.stringify({ name }), { status: 200 });
      }
      if (init?.method === 'GET' && u.includes('/storage/v1/b/')) {
        const rawName = u.split('/o/')[1].split('?')[0];
        const name = decodeURIComponent(rawName);
        const buf = objectStore.get(name);
        return buf ? new Response(new Uint8Array(buf), { status: 200 }) : new Response('', { status: 404 });
      }
      if (init?.method === 'DELETE' && u.includes('/storage/v1/b/')) {
        const rawName = u.split('/o/')[1].split('?')[0];
        const name = decodeURIComponent(rawName);
        const existed = objectStore.delete(name);
        return new Response(null, { status: existed ? 204 : 404 });
      }
      return new Response('', { status: 500 });
    }) as unknown as typeof fetch;

    const db = createInMemoryOpsDb();
    setPostgresPoolForTests(db);

    const plaintext = Buffer.from('%PDF-1.4\nPatient Rx\n');
    const saved = await savePrescriptionEncryptedAsync(plaintext, 'rx.pdf', 'application/pdf', 'pdf', {
      gcsConfig,
      fetchImpl: mockFetch,
    });
    expect(saved.storageBackend).toBe('gcs-encrypted');
    expect(saved.gcsObjectPath).toBe(`prescriptions/${saved.filename}.enc`);
    expect(objectStore.has(saved.gcsObjectPath!)).toBe(true);
    expect(isEncryptedPrescriptionEnvelope(objectStore.get(saved.gcsObjectPath!)!)).toBe(true);

    // Sync local reader decrypts transparently
    expect(readPrescriptionFile(saved.filename)?.buffer.equals(plaintext)).toBe(true);

    // Remove local file to force GCS encrypted fetch + decrypt
    fs.unlinkSync(path.join(tmpDir, 'prescriptions', saved.filename));
    const fromGcs = await readPrescriptionDecryptedAsync(saved.filename, {
      gcsConfig,
      fetchImpl: mockFetch,
    });
    expect(fromGcs?.storageBackend).toBe('gcs-encrypted');
    expect(fromGcs?.buffer.equals(plaintext)).toBe(true);

    // Direct helper roundtrip check
    const rawDirect = await downloadPrescriptionFromGcs(gcsConfig, saved.gcsObjectPath!, mockFetch);
    expect(rawDirect && isEncryptedPrescriptionEnvelope(rawDirect)).toBe(true);

    // Mark expired & verify dry-run + apply purge
    const row = db.prescriptions.get(saved.filename)!;
    row.retention_expires_at = new Date(Date.now() - 86_400_000).toISOString();

    const dry = await runPurgeExpiredPrescriptions({ apply: false, gcsConfig, fetchImpl: mockFetch });
    expect(dry.dbExpiredCount).toBe(1);
    expect(dry.gcsDeletedCount).toBe(0);

    const applied = await runPurgeExpiredPrescriptions({ apply: true, gcsConfig, fetchImpl: mockFetch });
    expect(applied.gcsDeletedCount).toBe(1);
    expect(applied.dbMarkedPurgedCount).toBe(1);
    expect(objectStore.size).toBe(0);
    expect(await readPrescriptionDecryptedAsync(saved.filename, { gcsConfig, fetchImpl: mockFetch })).toBeNull();

    // Direct upload/delete sanity
    await uploadPrescriptionToGcs(gcsConfig, 'prescriptions/extra.enc', encryptPrescriptionBuffer(plaintext), mockFetch);
    expect(await deletePrescriptionFromGcs(gcsConfig, 'prescriptions/extra.enc', mockFetch)).toBe(true);
  });
});
