import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ensureOpsSchema, getPostgresPool } from '@/lib/db/postgres';
import { isValidHttpWebhookUrl } from '@/lib/config/integrations';
import { getLeadDataPaths } from '@/lib/leads/lead-service';
import { timingSafeCompare } from '@/lib/webhook/security';

export type OutboundWebhookStatus = 'pending' | 'retrying' | 'delivered' | 'dead_letter';

export interface OutboundWebhookDelivery {
  id: string;
  eventType: string;
  targetUrl: string;
  payload: Record<string, unknown>;
  status: OutboundWebhookStatus;
  attemptCount: number;
  maxAttempts: number;
  nextAttemptAt: string | null;
  lastHttpStatus: number | null;
  lastError: string | null;
  deliveredAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WebhookQueueSummary {
  total: number;
  delivered: number;
  retrying: number;
  pending: number;
  deadLetter: number;
}

export const WEBHOOK_BACKOFF_SCHEDULE_MS = [
  30_000, // 30s
  120_000, // 2m
  600_000, // 10m
  1_800_000, // 30m
  7_200_000, // 2h
] as const;

function getWebhookDeliveriesFile(): string {
  return path.join(getLeadDataPaths().dataDir, 'webhook-deliveries.jsonl');
}

function getSigningSecret(): string {
  return (process.env.WEBHOOK_SIGNING_SECRET || process.env.PAYLOAD_WEBHOOK_SECRET || '').trim();
}

/** Signs `${timestamp}.${rawBody}` using HMAC-SHA256 (`sha256=<hex>`). */
export function signOutboundWebhookPayload(
  timestamp: string,
  rawBody: string,
  secret: string,
): string {
  const mac = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');
  return `sha256=${mac}`;
}

/** Verifies an outbound webhook `X-Henotic-Signature` header safely. */
export function verifyOutboundWebhookSignature(
  timestamp: string,
  rawBody: string,
  signatureHeader: string,
  secret: string,
): boolean {
  if (!timestamp || !signatureHeader || !secret) return false;
  const expected = signOutboundWebhookPayload(timestamp, rawBody, secret);
  return timingSafeCompare(expected, signatureHeader.trim());
}

function mapDbRowToDelivery(row: Record<string, unknown>): OutboundWebhookDelivery {
  const payloadObj =
    typeof row.payload === 'string'
      ? (() => {
          try {
            return JSON.parse(row.payload) as Record<string, unknown>;
          } catch {
            return {};
          }
        })()
      : ((row.payload as Record<string, unknown>) || {});
  const toIsoOrNull = (v: unknown) =>
    v === null || v === undefined ? null : v instanceof Date ? v.toISOString() : String(v);

  return {
    id: String(row.id),
    eventType: String(row.event_type),
    targetUrl: String(row.target_url),
    payload: payloadObj,
    status: (row.status as OutboundWebhookStatus) || 'pending',
    attemptCount: Number(row.attempt_count ?? 0),
    maxAttempts: Number(row.max_attempts ?? 5),
    nextAttemptAt: toIsoOrNull(row.next_attempt_at),
    lastHttpStatus:
      row.last_http_status === null || row.last_http_status === undefined
        ? null
        : Number(row.last_http_status),
    lastError: row.last_error === null || row.last_error === undefined ? null : String(row.last_error),
    deliveredAt: toIsoOrNull(row.delivered_at),
    createdAt: toIsoOrNull(row.created_at) || new Date().toISOString(),
    updatedAt: toIsoOrNull(row.updated_at) || new Date().toISOString(),
  };
}

function appendDeliveryJsonl(record: OutboundWebhookDelivery): void {
  try {
    const file = getWebhookDeliveriesFile();
    fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true });
    fs.appendFileSync(/*turbopackIgnore: true*/ file, JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    console.warn(
      '[OutboundWebhook] Failed to append JSONL log:',
      err instanceof Error ? err.message : String(err),
    );
  }
}

function readDeliveriesFromJsonl(): OutboundWebhookDelivery[] {
  const file = getWebhookDeliveriesFile();
  if (!fs.existsSync(/*turbopackIgnore: true*/ file)) return [];
  const byId = new Map<string, OutboundWebhookDelivery>();
  const lines = fs.readFileSync(/*turbopackIgnore: true*/ file, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed) as OutboundWebhookDelivery;
      if (parsed?.id) byId.set(parsed.id, parsed);
    } catch {
      // Skip malformed line
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

async function persistDelivery(record: OutboundWebhookDelivery): Promise<void> {
  appendDeliveryJsonl(record);

  const pool = getPostgresPool();
  if (!pool) return;
  try {
    await ensureOpsSchema(pool);
    await pool.query(
      `INSERT INTO ops_webhook_deliveries (
        id, event_type, target_url, payload, status, attempt_count, max_attempts,
        next_attempt_at, last_http_status, last_error, delivered_at, created_at, updated_at
      ) VALUES ($1,$2,$3,$4::jsonb,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      ON CONFLICT (id) DO UPDATE SET
        status = EXCLUDED.status,
        attempt_count = EXCLUDED.attempt_count,
        next_attempt_at = EXCLUDED.next_attempt_at,
        last_http_status = EXCLUDED.last_http_status,
        last_error = EXCLUDED.last_error,
        delivered_at = EXCLUDED.delivered_at,
        updated_at = EXCLUDED.updated_at`,
      [
        record.id,
        record.eventType,
        record.targetUrl,
        JSON.stringify(record.payload),
        record.status,
        record.attemptCount,
        record.maxAttempts,
        record.nextAttemptAt,
        record.lastHttpStatus,
        record.lastError,
        record.deliveredAt,
        record.createdAt,
        record.updatedAt,
      ],
    );
  } catch (err) {
    console.warn(
      '[OutboundWebhook] PostgreSQL persist deferred:',
      err instanceof Error ? err.message : String(err),
    );
  }
}

async function executeAttempt(
  record: OutboundWebhookDelivery,
  fetchImpl: typeof fetch = fetch,
  nowDate: Date = new Date(),
): Promise<OutboundWebhookDelivery> {
  const rawBody = JSON.stringify(record.payload);
  const timestamp = nowDate.toISOString();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Henotic-Event': record.eventType,
    'X-Henotic-Delivery-Id': record.id,
    'X-Henotic-Timestamp': timestamp,
  };
  const secret = getSigningSecret();
  if (secret) {
    headers['X-Henotic-Signature'] = signOutboundWebhookPayload(timestamp, rawBody, secret);
  }

  const nextAttemptCount = record.attemptCount + 1;
  let httpStatus: number | null = null;
  let errorMessage: string | null = null;
  let ok = false;

  try {
    const res = await fetchImpl(record.targetUrl, {
      method: 'POST',
      headers,
      body: rawBody,
      signal: AbortSignal.timeout(5000),
    });
    httpStatus = res.status;
    ok = res.ok;
    if (!res.ok) {
      errorMessage = `HTTP ${res.status}`;
    }
  } catch (err) {
    errorMessage = err instanceof Error ? err.message : String(err);
  }

  const updatedAt = nowDate.toISOString();
  let status: OutboundWebhookStatus;
  let nextAttemptAt: string | null = null;
  let deliveredAt: string | null = null;

  if (ok) {
    status = 'delivered';
    deliveredAt = updatedAt;
  } else {
    const isPermanent4xx =
      httpStatus !== null && httpStatus >= 400 && httpStatus < 500 && httpStatus !== 408 && httpStatus !== 429;
    if (isPermanent4xx || nextAttemptCount >= record.maxAttempts) {
      status = 'dead_letter';
    } else {
      status = 'retrying';
      const delayIdx = Math.min(nextAttemptCount - 1, WEBHOOK_BACKOFF_SCHEDULE_MS.length - 1);
      nextAttemptAt = new Date(nowDate.getTime() + WEBHOOK_BACKOFF_SCHEDULE_MS[delayIdx]).toISOString();
    }
  }

  const updated: OutboundWebhookDelivery = {
    ...record,
    status,
    attemptCount: nextAttemptCount,
    nextAttemptAt,
    lastHttpStatus: httpStatus,
    lastError: errorMessage ? errorMessage.slice(0, 400) : null,
    deliveredAt,
    updatedAt,
  };

  await persistDelivery(updated);
  return updated;
}

/**
 * Dispatches a signed outbound webhook and durably tracks retries / dead-letter state.
 */
export async function dispatchSignedWebhook(input: {
  eventType: string;
  targetUrl: string;
  payload: Record<string, unknown>;
  maxAttempts?: number;
  fetchImpl?: typeof fetch;
  now?: Date;
}): Promise<{ delivered: boolean; delivery: OutboundWebhookDelivery | null }> {
  const cleanUrl = (input.targetUrl || '').trim();
  if (!isValidHttpWebhookUrl(cleanUrl)) {
    return { delivered: false, delivery: null };
  }

  const now = input.now ?? new Date();
  const initial: OutboundWebhookDelivery = {
    id: `wh_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
    eventType: input.eventType,
    targetUrl: cleanUrl,
    payload: input.payload,
    status: 'pending',
    attemptCount: 0,
    maxAttempts: Math.max(1, Math.min(10, Math.floor(input.maxAttempts ?? 5))),
    nextAttemptAt: now.toISOString(),
    lastHttpStatus: null,
    lastError: null,
    deliveredAt: null,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };

  const result = await executeAttempt(initial, input.fetchImpl ?? fetch, now);
  return {
    delivered: result.status === 'delivered',
    delivery: result,
  };
}

export async function listWebhookDeliveriesAsync(
  options: { status?: OutboundWebhookStatus; limit?: number } = {},
): Promise<{ deliveries: OutboundWebhookDelivery[]; summary: WebhookQueueSummary }> {
  const safeLimit = Math.max(1, Math.min(500, Math.floor(options.limit ?? 100)));
  let all: OutboundWebhookDelivery[] = [];

  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      const res = await pool.query(
        `SELECT * FROM ops_webhook_deliveries ORDER BY created_at DESC LIMIT 500`,
      );
      all = res.rows.map(mapDbRowToDelivery);
    } catch (err) {
      console.warn(
        '[OutboundWebhook] PostgreSQL list failed; falling back to JSONL:',
        err instanceof Error ? err.message : String(err),
      );
      all = readDeliveriesFromJsonl();
    }
  } else {
    all = readDeliveriesFromJsonl();
  }

  const summary: WebhookQueueSummary = {
    total: all.length,
    delivered: 0,
    retrying: 0,
    pending: 0,
    deadLetter: 0,
  };
  for (const row of all) {
    if (row.status === 'delivered') summary.delivered++;
    else if (row.status === 'retrying') summary.retrying++;
    else if (row.status === 'pending') summary.pending++;
    else if (row.status === 'dead_letter') summary.deadLetter++;
  }

  const filtered = options.status ? all.filter((d) => d.status === options.status) : all;
  return { deliveries: filtered.slice(0, safeLimit), summary };
}

export async function processWebhookRetryQueue(
  options: { limit?: number; now?: Date; fetchImpl?: typeof fetch } = {},
): Promise<{ processed: number; delivered: number; retrying: number; deadLetter: number }> {
  const now = options.now ?? new Date();
  const limit = Math.max(1, Math.min(100, Math.floor(options.limit ?? 25)));
  const { deliveries } = await listWebhookDeliveriesAsync({ limit: 500 });

  const due = deliveries
    .filter((d) => {
      if (d.status !== 'pending' && d.status !== 'retrying') return false;
      if (!d.nextAttemptAt) return true;
      return Date.parse(d.nextAttemptAt) <= now.getTime();
    })
    .slice(0, limit);

  let delivered = 0;
  let retrying = 0;
  let deadLetter = 0;

  for (const item of due) {
    const updated = await executeAttempt(item, options.fetchImpl ?? fetch, now);
    if (updated.status === 'delivered') delivered++;
    else if (updated.status === 'retrying') retrying++;
    else if (updated.status === 'dead_letter') deadLetter++;
  }

  return {
    processed: due.length,
    delivered,
    retrying,
    deadLetter,
  };
}

export async function replayDeadLetterWebhook(
  deliveryId: string,
  options: { fetchImpl?: typeof fetch; now?: Date } = {},
): Promise<OutboundWebhookDelivery | null> {
  const cleanId = (deliveryId || '').trim();
  if (!cleanId) return null;

  const { deliveries } = await listWebhookDeliveriesAsync({ limit: 500 });
  const target = deliveries.find((d) => d.id === cleanId);
  if (!target) return null;

  const resetTarget: OutboundWebhookDelivery = {
    ...target,
    status: 'retrying',
    maxAttempts: Math.max(target.maxAttempts, target.attemptCount + 1),
  };
  return executeAttempt(resetTarget, options.fetchImpl ?? fetch, options.now ?? new Date());
}
