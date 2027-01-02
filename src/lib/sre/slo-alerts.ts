import os from 'node:os';
import { getRedis } from '@/lib/cache/redis';
import { isValidHttpWebhookUrl } from '@/lib/config/integrations';
import { signOutboundWebhookPayload } from '@/lib/webhook/outbound-dispatcher';
import type { SreResilienceSnapshot, SreTelemetrySummary } from './resilience';

const DEFAULT_COOLDOWN_MS = 15 * 60_000;
const REDIS_ALERT_COOLDOWN_KEY = 'henotic:sre:last-slo-alert-at';

let _lastAlertSentAtMs = 0;

export interface SreSloDispatchResult {
  dispatched: boolean;
  reason: 'healthy' | 'webhook_unconfigured' | 'cooldown_active' | 'sent' | 'http_error' | 'network_error';
  httpStatus?: number;
  status?: SreResilienceSnapshot['slo']['status'];
  alertCodes?: string[];
  error?: string;
}

export interface SreSloWebhookPayload {
  event: 'sre.slo_alert';
  status: SreResilienceSnapshot['slo']['status'];
  alertCodes: string[];
  alerts: SreResilienceSnapshot['slo']['alerts'];
  telemetry: SreTelemetrySummary;
  host: string;
  timestamp: string;
}

/** Builds a structured, privacy-safe webhook payload for SRE SLO alerts. */
export function buildSreSloWebhookPayload(
  snapshot: SreResilienceSnapshot,
  host = os.hostname(),
): SreSloWebhookPayload {
  return {
    event: 'sre.slo_alert',
    status: snapshot.slo.status,
    alertCodes: snapshot.slo.alerts.map((a) => a.code),
    alerts: snapshot.slo.alerts,
    telemetry: snapshot.telemetry,
    host,
    timestamp: new Date().toISOString(),
  };
}

async function readLastAlertSentAtMs(): Promise<number> {
  const redis = getRedis();
  if (redis) {
    try {
      const raw = await redis.get<number | string>(REDIS_ALERT_COOLDOWN_KEY);
      const parsed = raw !== null && raw !== undefined ? Number(raw) : 0;
      if (Number.isFinite(parsed) && parsed > _lastAlertSentAtMs) {
        return parsed;
      }
    } catch {
      // Fall back to in-memory timestamp
    }
  }
  return _lastAlertSentAtMs;
}

async function persistLastAlertSentAtMs(sentAtMs: number, cooldownMs: number): Promise<void> {
  _lastAlertSentAtMs = sentAtMs;
  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(REDIS_ALERT_COOLDOWN_KEY, String(sentAtMs), {
        ex: Math.max(60, Math.ceil(cooldownMs / 1000)),
      });
    } catch {
      // Non-fatal fallback to in-memory cooldown
    }
  }
}

/**
 * Dispatches an HMAC-SHA256 signed webhook alert when SRE SLO status reports alerts,
 * enforcing a cooldown window unless `opts.force` is true.
 */
export async function dispatchSreSloAlertIfNeededAsync(
  snapshot: SreResilienceSnapshot,
  opts?: {
    force?: boolean;
    cooldownMs?: number;
    fetchImpl?: typeof fetch;
    webhookUrl?: string;
    signingSecret?: string;
    host?: string;
  },
): Promise<SreSloDispatchResult> {
  const alertCodes = snapshot.slo.alerts.map((a) => a.code);
  if (alertCodes.length === 0) {
    return {
      dispatched: false,
      reason: 'healthy',
      status: snapshot.slo.status,
      alertCodes,
    };
  }

  const targetUrl = (opts?.webhookUrl ?? process.env.SRE_ALERT_WEBHOOK_URL ?? '').trim();
  if (!isValidHttpWebhookUrl(targetUrl)) {
    return {
      dispatched: false,
      reason: 'webhook_unconfigured',
      status: snapshot.slo.status,
      alertCodes,
    };
  }

  const cooldownMs = Math.max(1000, opts?.cooldownMs ?? DEFAULT_COOLDOWN_MS);
  const nowMs = Date.now();
  if (!opts?.force) {
    const lastSentAtMs = await readLastAlertSentAtMs();
    if (lastSentAtMs > 0 && nowMs - lastSentAtMs < cooldownMs) {
      return {
        dispatched: false,
        reason: 'cooldown_active',
        status: snapshot.slo.status,
        alertCodes,
      };
    }
  }

  const payload = buildSreSloWebhookPayload(snapshot, opts?.host);
  const rawBody = JSON.stringify(payload);
  const timestamp = String(Math.floor(nowMs / 1000));
  const signingSecret = (
    opts?.signingSecret ??
    process.env.OUTBOUND_WEBHOOK_SECRET ??
    process.env.WEBHOOK_SIGNING_SECRET ??
    ''
  ).trim();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Henotic-Timestamp': timestamp,
  };
  if (signingSecret) {
    headers['X-Henotic-Signature'] = signOutboundWebhookPayload(timestamp, rawBody, signingSecret);
  }

  const fetchImpl = opts?.fetchImpl ?? fetch;
  try {
    const res = await fetchImpl(targetUrl, {
      method: 'POST',
      headers,
      body: rawBody,
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return {
        dispatched: false,
        reason: 'http_error',
        httpStatus: res.status,
        status: snapshot.slo.status,
        alertCodes,
        error: `Webhook endpoint responded with HTTP ${res.status}`,
      };
    }

    await persistLastAlertSentAtMs(nowMs, cooldownMs);
    return {
      dispatched: true,
      reason: 'sent',
      httpStatus: res.status,
      status: snapshot.slo.status,
      alertCodes,
    };
  } catch (err) {
    return {
      dispatched: false,
      reason: 'network_error',
      status: snapshot.slo.status,
      alertCodes,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

/** Resets the in-memory SLO alert cooldown state (for unit tests). */
export function resetSreAlertCooldownForTests(): void {
  _lastAlertSentAtMs = 0;
}
