/**
 * Zero-bloat Sentry envelope reporter (client + server) — avoids shipping @sentry/nextjs.
 * Activated strictly when a valid, non-placeholder DSN is configured.
 * Sends minimal diagnostic metadata only (never cookies, tokens, or patient PII).
 */
import { parseSentryDsn } from '@/lib/config/integrations';

export interface SentryCaptureContext {
  runtime?: 'browser' | 'server';
  route?: string;
  digest?: string;
  source?: string;
  tags?: Record<string, string>;
}

const MAX_CLIENT_EVENTS_PER_SESSION = 10;
let clientEventCount = 0;

function generateEventId(): string {
  const g = globalThis as { crypto?: { randomUUID?: () => string } };
  if (typeof g.crypto?.randomUUID === 'function') {
    return g.crypto.randomUUID().replace(/-/g, '');
  }
  const bytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function normalizeError(error: unknown): { type: string; value: string; stack?: string } {
  if (error instanceof Error) {
    return {
      type: error.name || 'Error',
      value: (error.message || 'Unhandled error').slice(0, 1000),
      stack: error.stack ? error.stack.slice(0, 4000) : undefined,
    };
  }
  if (typeof error === 'string') {
    return { type: 'Error', value: error.slice(0, 1000) };
  }
  try {
    return { type: 'NonError', value: JSON.stringify(error).slice(0, 1000) };
  } catch {
    return { type: 'NonError', value: String(error).slice(0, 1000) };
  }
}

export function buildSentryEnvelope(
  error: unknown,
  context: SentryCaptureContext = {}
): string {
  const eventId = generateEventId();
  const normalized = normalizeError(error);
  const runtime = context.runtime ?? (typeof window === 'undefined' ? 'server' : 'browser');
  const sentAt = new Date().toISOString();

  const tags: Record<string, string> = {
    runtime,
    ...(context.source ? { source: context.source } : {}),
    ...(context.digest ? { digest: context.digest } : {}),
    ...(context.tags || {}),
  };

  const eventPayload: Record<string, unknown> = {
    event_id: eventId,
    timestamp: Math.floor(Date.now() / 1000),
    platform: runtime === 'browser' ? 'javascript' : 'node',
    level: 'error',
    environment: process.env.NODE_ENV || 'production',
    release: process.env.NEXT_PUBLIC_APP_VERSION || 'henotic-diagnostics@2.0.0',
    exception: {
      values: [
        {
          type: normalized.type,
          value: normalized.value,
        },
      ],
    },
    tags,
    extra: normalized.stack ? { stack: normalized.stack } : undefined,
    request: context.route ? { url: context.route } : undefined,
  };

  const envelopeHeader = JSON.stringify({ event_id: eventId, sent_at: sentAt });
  const itemHeader = JSON.stringify({ type: 'event', content_type: 'application/json' });
  const itemBody = JSON.stringify(eventPayload);

  return `${envelopeHeader}\n${itemHeader}\n${itemBody}`;
}

export function captureClientException(
  error: unknown,
  context: Omit<SentryCaptureContext, 'runtime'> = {}
): boolean {
  if (typeof window === 'undefined') return false;
  const parsed = parseSentryDsn(process.env.NEXT_PUBLIC_SENTRY_DSN);
  if (!parsed) return false;
  if (clientEventCount >= MAX_CLIENT_EVENTS_PER_SESSION) return false;

  clientEventCount++;
  const route = context.route || window.location.pathname;
  const envelope = buildSentryEnvelope(error, { ...context, runtime: 'browser', route });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const sent = navigator.sendBeacon(
        parsed.envelopeUrl,
        new Blob([envelope], { type: 'text/plain;charset=UTF-8' })
      );
      if (sent) return true;
    }

    void fetch(parsed.envelopeUrl, {
      method: 'POST',
      body: envelope,
      keepalive: true,
      mode: 'cors',
    }).catch(() => {});
    return true;
  } catch {
    return false;
  }
}

export async function captureServerException(
  error: unknown,
  context: Omit<SentryCaptureContext, 'runtime'> = {}
): Promise<boolean> {
  const parsed = parseSentryDsn(process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN);
  if (!parsed) return false;

  const envelope = buildSentryEnvelope(error, { ...context, runtime: 'server' });

  try {
    const res = await fetch(parsed.envelopeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-sentry-envelope' },
      body: envelope,
      signal: AbortSignal.timeout(3000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
