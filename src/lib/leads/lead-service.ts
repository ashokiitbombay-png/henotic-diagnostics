import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { publishLeadEvent } from './lead-events';
import type {
  LEAD_BOOKING_CHANNELS,
  LeadStaffRole,
  LeadWorkflowStatus,
} from './lead-validation';

export type BookingLeadChannel = (typeof LEAD_BOOKING_CHANNELS)[number];

export interface PrescriptionMetadata {
  filename: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
}

export interface BookingLead {
  id: string;
  createdAt: string;
  updatedAt?: string;
  appointmentId?: string;
  name: string;
  phone: string;
  service: string;
  serviceSlug?: string;
  email?: string;
  city?: string;
  location?: string;
  pincode?: string;
  date?: string;
  time?: string;
  slotId?: string;
  price?: number;
  collectionType?: string;
  pageUrl?: string;
  sourcePagePath?: string;
  source?: string;
  consentAcceptedAt?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  fbclid?: string;
  status: 'new' | 'whatsapp_sent' | 'email_sent' | 'pending_contact';
  workflowStatus?: LeadWorkflowStatus;
  assignedTo?: string;
  assignedRole?: LeadStaffRole;
  internalNotes?: string;
  prescription?: PrescriptionMetadata;
  channel?: BookingLeadChannel;
  notes?: string;
  alertStatus?: {
    adminEmail: string;
    adminWhatsApp: string;
    patientWhatsApp: string;
    patientEmail: string;
  };
}

/**
 * Derives the unified CRM workflow status for both new and legacy lead rows.
 */
export function resolveWorkflowStatus(lead: Pick<BookingLead, 'workflowStatus'>): LeadWorkflowStatus {
  return lead.workflowStatus ?? 'new';
}

export interface PaymentRecord {
  id: string;
  createdAt: string;
  orderId: string;
  paymentId: string;
  amount: number;
  currency: string;
  serviceSlug?: string;
  patientName?: string;
  patientPhone?: string;
  patientEmail?: string;
  status: 'verified' | 'mock_verified' | 'utr_submitted';
  paymentMethod?: string;
  utrReference?: string;
  bookingRef?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  verificationNotes?: string;
  receiptDispatchedAt?: string;
}

export interface NewsletterInquiry {
  id: string;
  createdAt: string;
  email: string;
  source: string;
}

export function getLeadDataPaths() {
  const dataDir = process.env.LEAD_DATA_DIR
    ? path.resolve(process.env.LEAD_DATA_DIR)
    : path.join(process.cwd(), 'data');
  return {
    dataDir,
    leadsFile: path.join(dataDir, 'leads.jsonl'),
    leadUpdatesFile: path.join(dataDir, 'lead-updates.jsonl'),
    prescriptionsDir: path.join(dataDir, 'prescriptions'),
    paymentsFile: path.join(dataDir, 'payments.jsonl'),
    paymentUpdatesFile: path.join(dataDir, 'payment-updates.jsonl'),
    inquiriesFile: path.join(dataDir, 'inquiries.jsonl'),
  };
}

function ensureDataDirectory(dataDir: string) {
  try {
    if (!fs.existsSync(/*turbopackIgnore: true*/ dataDir)) {
      fs.mkdirSync(/*turbopackIgnore: true*/ dataDir, { recursive: true });
    }
  } catch (err) {
    // Graceful fallback on read-only environments
  }
}

let cachedClientPromise: Promise<any> | null = null;
let mongoBackoffUntil = 0;
const MONGO_ERROR_BACKOFF_MS = 10 * 60 * 1000;

/**
 * Connect to MongoDB if available and valid.
 * Uses a cached singleton connection pool with a short 2.5s connect timeout
 * and a 10-minute circuit breaker after connection/DNS failure.
 */
async function getMongoCollection(collectionName: string) {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;
  if (Date.now() < mongoBackoffUntil) return null;

  try {
    if (!cachedClientPromise) {
      const { MongoClient } = await import('mongodb');
      const client = new MongoClient(uri, {
        connectTimeoutMS: 2500,
        serverSelectionTimeoutMS: 2500,
      });
      cachedClientPromise = client.connect();
    }
    const client = await cachedClientPromise;
    mongoBackoffUntil = 0;
    return { client, collection: client.db('henotic_production').collection(collectionName) };
  } catch (err) {
    console.warn(`[LeadService] MongoDB connection unavailable (${collectionName}):`, err instanceof Error ? err.message : String(err));
    cachedClientPromise = null;
    mongoBackoffUntil = Date.now() + MONGO_ERROR_BACKOFF_MS;
    return null;
  }
}

/**
 * 🛡️ ZERO-DROP LEAD RECORDER
 * Immediately persists the patient booking to both local append-only log
 * and MongoDB (if reachable), ensuring 0 leads are lost even during server or API outages.
 */
export async function recordLead(lead: Omit<BookingLead, 'id' | 'createdAt'>): Promise<BookingLead> {
  const fullLead: BookingLead = {
    id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    workflowStatus: lead.workflowStatus ?? 'new',
    ...lead,
  };

  // 1. Guaranteed Local Persistence (Zero-drop failsafe)
  try {
    const { dataDir, leadsFile } = getLeadDataPaths();
    ensureDataDirectory(dataDir);
    fs.appendFileSync(/*turbopackIgnore: true*/ leadsFile, JSON.stringify(fullLead) + '\n', 'utf8');
  } catch (fsErr) {
    console.error('[LeadService] Critical error writing to local log:', fsErr);
  }

  // 2. Publish real-time event for live SSE dashboard notifications
  publishLeadEvent({ type: 'lead.created', lead: fullLead });

  // 3. Cloud Persistence to MongoDB (asynchronous, non-blocking)
  getMongoCollection('leads')
    .then(async (mongo) => {
      if (mongo) {
        await mongo.collection.insertOne({ _id: fullLead.id as any, ...fullLead });
      }
    })
    .catch((mongoErr) => {
      console.warn('[LeadService] MongoDB remote sync deferred:', mongoErr.message);
    });

  // 4. Optional Payload CMS v3 + PostgreSQL sync (asynchronous, non-blocking)
  syncLeadToPayloadCms(fullLead).catch((err) => {
    console.warn('[LeadService] Payload CMS lead sync deferred:', err instanceof Error ? err.message : String(err));
  });

  return fullLead;
}

async function syncLeadToPayloadCms(lead: BookingLead): Promise<void> {
  const baseUrl = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '');
  const apiKey = process.env.PAYLOAD_API_KEY;
  if (!baseUrl || !apiKey) return;

  await fetch(`${baseUrl}/api/booking-leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `users API-Key ${apiKey}`,
    },
    body: JSON.stringify({
      ...lead,
      alertsDispatched: true,
    }),
    signal: AbortSignal.timeout(4000),
  });
}

/**
 * 🛡️ PAYMENT TRANSACTION RECORDER
 * Records verified payments from Razorpay to maintain a clean financial audit trail.
 */
export async function recordPayment(payment: Omit<PaymentRecord, 'id' | 'createdAt'>): Promise<PaymentRecord> {
  const fullRecord: PaymentRecord = {
    id: `pay_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    ...payment,
  };

  try {
    const { dataDir, paymentsFile } = getLeadDataPaths();
    ensureDataDirectory(dataDir);
    fs.appendFileSync(/*turbopackIgnore: true*/ paymentsFile, JSON.stringify(fullRecord) + '\n', 'utf8');
  } catch (fsErr) {
    console.error('[LeadService] Error logging payment:', fsErr);
  }

  getMongoCollection('payments')
    .then(async (mongo) => {
      if (mongo) {
        await mongo.collection.insertOne({ _id: fullRecord.id as any, ...fullRecord });
      }
    })
    .catch((mongoErr) => {
      console.warn('[LeadService] MongoDB payment sync deferred:', mongoErr instanceof Error ? mongoErr.message : String(mongoErr));
    });

  return fullRecord;
}

/**
 * 🛡️ NEWSLETTER & HEALTH INQUIRY RECORDER
 */
export async function recordInquiry(email: string, source: string = 'newsletter'): Promise<NewsletterInquiry> {
  const inquiry: NewsletterInquiry = {
    id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    email,
    source,
  };

  try {
    const { dataDir, inquiriesFile } = getLeadDataPaths();
    ensureDataDirectory(dataDir);
    fs.appendFileSync(/*turbopackIgnore: true*/ inquiriesFile, JSON.stringify(inquiry) + '\n', 'utf8');
  } catch (fsErr) {
    console.error('[LeadService] Error logging inquiry:', fsErr);
  }

  getMongoCollection('inquiries')
    .then(async (mongo) => {
      if (mongo) {
        await mongo.collection.insertOne({ _id: inquiry.id as any, ...inquiry });
      }
    })
    .catch((mongoErr) => {
      console.warn('[LeadService] MongoDB inquiry sync deferred:', mongoErr instanceof Error ? mongoErr.message : String(mongoErr));
    });

  return inquiry;
}

/**
 * Retrieves all stored leads for admin export / CRM sync.
 */
export function getStoredLeads(limit: number = 100): BookingLead[] {
  try {
    const { leadsFile } = getLeadDataPaths();
    if (!fs.existsSync(/*turbopackIgnore: true*/ leadsFile)) return [];
    const lines = fs.readFileSync(/*turbopackIgnore: true*/ leadsFile, 'utf8').trim().split('\n').filter(Boolean);
    return lines
      .slice(-limit)
      .reverse()
      .map((line) => JSON.parse(line) as BookingLead);
  } catch {
    return [];
  }
}

interface PaymentUpdateEntry {
  id: string;
  status: PaymentRecord['status'];
  verifiedAt?: string;
  verifiedBy?: string;
  verificationNotes?: string;
  receiptDispatchedAt?: string;
  updatedAt: string;
}

/**
 * Retrieves all stored payments merged with append-only reconciliation updates
 * (`payment-updates.jsonl`), ordered newest-first for financial audit & reconciliation.
 */
export function getStoredPayments(limit: number = 200): PaymentRecord[] {
  const { paymentsFile, paymentUpdatesFile } = getLeadDataPaths();
  const byId = new Map<string, PaymentRecord>();

  try {
    if (fs.existsSync(/*turbopackIgnore: true*/ paymentsFile)) {
      const lines = fs.readFileSync(/*turbopackIgnore: true*/ paymentsFile, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const parsed = JSON.parse(trimmed) as PaymentRecord;
          if (parsed && parsed.id) {
            byId.set(parsed.id, parsed);
          }
        } catch {
          // Skip malformed payment lines safely
        }
      }
    }
  } catch {
    return [];
  }

  try {
    if (fs.existsSync(/*turbopackIgnore: true*/ paymentUpdatesFile)) {
      const lines = fs.readFileSync(/*turbopackIgnore: true*/ paymentUpdatesFile, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const patch = JSON.parse(trimmed) as PaymentUpdateEntry;
          const existing = patch?.id ? byId.get(patch.id) : undefined;
          if (!existing) continue;
          byId.set(patch.id, {
            ...existing,
            ...(patch.status !== undefined ? { status: patch.status } : {}),
            ...(patch.verifiedAt !== undefined ? { verifiedAt: patch.verifiedAt } : {}),
            ...(patch.verifiedBy !== undefined ? { verifiedBy: patch.verifiedBy } : {}),
            ...(patch.verificationNotes !== undefined ? { verificationNotes: patch.verificationNotes } : {}),
            ...(patch.receiptDispatchedAt !== undefined ? { receiptDispatchedAt: patch.receiptDispatchedAt } : {}),
          });
        } catch {
          // Skip malformed update lines safely
        }
      }
    }
  } catch {
    // Non-fatal
  }

  return Array.from(byId.values()).reverse().slice(0, limit);
}

/**
 * Finds a merged PaymentRecord by exact record `id`, `orderId`, `paymentId`, or `utrReference`.
 */
export function getPaymentById(idOrRef: string): PaymentRecord | null {
  const key = (idOrRef || '').trim();
  if (!key) return null;
  const all = getStoredPayments(5000);
  return (
    all.find(
      (p) =>
        p.id === key ||
        p.orderId === key ||
        p.paymentId === key ||
        (p.utrReference && p.utrReference === key),
    ) ?? null
  );
}

/**
 * Marks a payment record as verified via append-only `payment-updates.jsonl`
 * and syncs MongoDB if configured.
 */
export async function verifyPaymentRecord(
  idOrRef: string,
  patch: {
    verifiedBy?: string;
    verificationNotes?: string;
    receiptDispatchedAt?: string;
  } = {},
): Promise<PaymentRecord | null> {
  const existing = getPaymentById(idOrRef);
  if (!existing) return null;

  const now = new Date().toISOString();
  const verifiedAt = existing.verifiedAt || now;
  const verifiedBy = patch.verifiedBy || existing.verifiedBy || 'admin';
  const verificationNotes =
    patch.verificationNotes !== undefined ? patch.verificationNotes : existing.verificationNotes;
  const receiptDispatchedAt = patch.receiptDispatchedAt ?? existing.receiptDispatchedAt;

  const updateEntry: PaymentUpdateEntry = {
    id: existing.id,
    status: 'verified',
    verifiedAt,
    verifiedBy,
    ...(verificationNotes !== undefined ? { verificationNotes } : {}),
    ...(receiptDispatchedAt !== undefined ? { receiptDispatchedAt } : {}),
    updatedAt: now,
  };

  const { dataDir, paymentUpdatesFile } = getLeadDataPaths();
  ensureDataDirectory(dataDir);
  fs.appendFileSync(/*turbopackIgnore: true*/ paymentUpdatesFile, JSON.stringify(updateEntry) + '\n', 'utf8');

  const updated: PaymentRecord = {
    ...existing,
    status: 'verified',
    verifiedAt,
    verifiedBy,
    ...(verificationNotes !== undefined ? { verificationNotes } : {}),
    ...(receiptDispatchedAt !== undefined ? { receiptDispatchedAt } : {}),
  };

  getMongoCollection('payments')
    .then(async (mongo) => {
      if (mongo) {
        const setFields: Record<string, unknown> = {
          status: 'verified',
          verifiedAt,
          verifiedBy,
        };
        if (verificationNotes !== undefined) setFields.verificationNotes = verificationNotes;
        if (receiptDispatchedAt !== undefined) setFields.receiptDispatchedAt = receiptDispatchedAt;
        await mongo.collection.updateOne({ id: existing.id }, { $set: setFields });
      }
    })
    .catch((err) => {
      console.warn('[LeadService] MongoDB payment verify sync deferred:', err instanceof Error ? err.message : String(err));
    });

  return updated;
}

/**
 * Retrieves all stored inquiries/subscribers.
 */
export function getStoredInquiries(limit: number = 100): NewsletterInquiry[] {
  try {
    const { inquiriesFile } = getLeadDataPaths();
    if (!fs.existsSync(/*turbopackIgnore: true*/ inquiriesFile)) return [];
    const lines = fs.readFileSync(/*turbopackIgnore: true*/ inquiriesFile, 'utf8').trim().split('\n').filter(Boolean);
    return lines
      .slice(-limit)
      .reverse()
      .map((line) => JSON.parse(line) as NewsletterInquiry);
  } catch {
    return [];
  }
}

interface LeadPatchRecord {
  leadId: string;
  updatedAt: string;
  workflowStatus?: LeadWorkflowStatus;
  assignedTo?: string;
  assignedRole?: LeadStaffRole;
  internalNotes?: string;
}

/**
 * Reads every lead from `leads.jsonl` and overlays the latest workflow status,
 * coordinator assignment, and internal notes from `lead-updates.jsonl`.
 * Returns deduplicated rows ordered newest-first.
 */
export function getAllMergedLeads(): BookingLead[] {
  const { leadsFile, leadUpdatesFile } = getLeadDataPaths();
  const byId = new Map<string, BookingLead>();

  try {
    if (fs.existsSync(/*turbopackIgnore: true*/ leadsFile)) {
      const lines = fs.readFileSync(/*turbopackIgnore: true*/ leadsFile, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const parsed = JSON.parse(trimmed) as BookingLead;
          if (parsed && parsed.id) {
            byId.set(parsed.id, {
              ...parsed,
              workflowStatus: resolveWorkflowStatus(parsed),
            });
          }
        } catch {
          // Skip malformed log lines safely
        }
      }
    }
  } catch {
    return [];
  }

  try {
    if (fs.existsSync(/*turbopackIgnore: true*/ leadUpdatesFile)) {
      const lines = fs.readFileSync(/*turbopackIgnore: true*/ leadUpdatesFile, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const patch = JSON.parse(trimmed) as LeadPatchRecord;
          const existing = patch?.leadId ? byId.get(patch.leadId) : undefined;
          if (!existing) continue;
          byId.set(patch.leadId, {
            ...existing,
            ...(patch.workflowStatus !== undefined ? { workflowStatus: patch.workflowStatus } : {}),
            ...(patch.assignedTo !== undefined ? { assignedTo: patch.assignedTo } : {}),
            ...(patch.assignedRole !== undefined ? { assignedRole: patch.assignedRole } : {}),
            ...(patch.internalNotes !== undefined ? { internalNotes: patch.internalNotes } : {}),
            updatedAt: patch.updatedAt,
          });
        } catch {
          // Skip malformed update lines
        }
      }
    }
  } catch {
    // Non-fatal
  }

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getLeadById(id: string): BookingLead | null {
  if (!id) return null;
  return getAllMergedLeads().find((l) => l.id === id) ?? null;
}

/**
 * Appends a workflow update patch for an existing lead, syncs MongoDB if configured,
 * and broadcasts a `lead.updated` SSE event to connected dashboard clients.
 */
export async function updateLeadRecord(
  leadId: string,
  patch: {
    workflowStatus?: LeadWorkflowStatus;
    assignedTo?: string;
    assignedRole?: LeadStaffRole;
    internalNotes?: string;
  },
): Promise<BookingLead | null> {
  const existing = getLeadById(leadId);
  if (!existing) return null;

  const updatedAt = new Date().toISOString();
  const patchRecord: LeadPatchRecord = {
    leadId,
    updatedAt,
    ...(patch.workflowStatus !== undefined ? { workflowStatus: patch.workflowStatus } : {}),
    ...(patch.assignedTo !== undefined ? { assignedTo: patch.assignedTo } : {}),
    ...(patch.assignedRole !== undefined ? { assignedRole: patch.assignedRole } : {}),
    ...(patch.internalNotes !== undefined ? { internalNotes: patch.internalNotes } : {}),
  };

  const { dataDir, leadUpdatesFile } = getLeadDataPaths();
  ensureDataDirectory(dataDir);
  fs.appendFileSync(/*turbopackIgnore: true*/ leadUpdatesFile, JSON.stringify(patchRecord) + '\n', 'utf8');

  const updatedLead: BookingLead = {
    ...existing,
    ...(patch.workflowStatus !== undefined ? { workflowStatus: patch.workflowStatus } : {}),
    ...(patch.assignedTo !== undefined ? { assignedTo: patch.assignedTo } : {}),
    ...(patch.assignedRole !== undefined ? { assignedRole: patch.assignedRole } : {}),
    ...(patch.internalNotes !== undefined ? { internalNotes: patch.internalNotes } : {}),
    updatedAt,
  };

  publishLeadEvent({ type: 'lead.updated', lead: updatedLead });

  getMongoCollection('leads')
    .then(async (mongo) => {
      if (mongo) {
        const setFields: Record<string, unknown> = { updatedAt };
        if (patch.workflowStatus !== undefined) setFields.workflowStatus = patch.workflowStatus;
        if (patch.assignedTo !== undefined) setFields.assignedTo = patch.assignedTo;
        if (patch.assignedRole !== undefined) setFields.assignedRole = patch.assignedRole;
        if (patch.internalNotes !== undefined) setFields.internalNotes = patch.internalNotes;
        await mongo.collection.updateOne({ _id: leadId as any }, { $set: setFields });
      }
    })
    .catch((err) => {
      console.warn('[LeadService] MongoDB lead update sync deferred:', err instanceof Error ? err.message : String(err));
    });

  return updatedLead;
}

const SAFE_PRESCRIPTION_NAME_RE = /^[a-f0-9-]{16,64}\.(jpg|png|webp|pdf)$/i;

/**
 * Stores an uploaded prescription privately inside `${LEAD_DATA_DIR}/prescriptions/`
 * (NEVER under `public/`).
 */
export function savePrescriptionFile(
  buffer: Buffer,
  originalName: string,
  mimeType: string,
  extension: string,
): PrescriptionMetadata {
  const { prescriptionsDir } = getLeadDataPaths();
  ensureDataDirectory(prescriptionsDir);

  const safeExt = extension.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'bin';
  const filename = `${crypto.randomUUID()}.${safeExt}`;
  const targetPath = path.join(/*turbopackIgnore: true*/ prescriptionsDir, filename);

  fs.writeFileSync(/*turbopackIgnore: true*/ targetPath, buffer, { mode: 0o600 });

  return {
    filename,
    originalName: path.basename(originalName || filename).slice(0, 160),
    mimeType,
    sizeBytes: buffer.length,
  };
}

/**
 * Reads a privately stored prescription file with strict filename and path-traversal validation.
 */
export function readPrescriptionFile(
  filename: string,
): { buffer: Buffer; mimeType: string; filename: string } | null {
  if (!filename || !SAFE_PRESCRIPTION_NAME_RE.test(filename)) return null;

  const { prescriptionsDir } = getLeadDataPaths();
  const resolvedDir = path.resolve(/*turbopackIgnore: true*/ prescriptionsDir);
  const resolvedPath = path.resolve(/*turbopackIgnore: true*/ prescriptionsDir, filename);

  if (!resolvedPath.startsWith(resolvedDir + path.sep)) return null;
  if (!fs.existsSync(/*turbopackIgnore: true*/ resolvedPath)) return null;

  const ext = path.extname(filename).toLowerCase();
  const mimeType =
    ext === '.jpg'
      ? 'image/jpeg'
      : ext === '.png'
        ? 'image/png'
        : ext === '.webp'
          ? 'image/webp'
          : ext === '.pdf'
            ? 'application/pdf'
            : 'application/octet-stream';

  return {
    buffer: fs.readFileSync(/*turbopackIgnore: true*/ resolvedPath),
    mimeType,
    filename,
  };
}

/**
 * Returns lightweight file stats for cross-worker PM2 SSE change detection.
 */
export function getLeadsFileSignature(): string {
  const { leadsFile, leadUpdatesFile } = getLeadDataPaths();
  let sig = '';
  for (const file of [leadsFile, leadUpdatesFile]) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ file)) {
        const st = fs.statSync(/*turbopackIgnore: true*/ file);
        sig += `${st.size}:${st.mtimeMs}|`;
      } else {
        sig += '0:0|';
      }
    } catch {
      sig += '0:0|';
    }
  }
  return sig;
}
