import { NextRequest, NextResponse } from 'next/server';
import { getClientIP, rateLimitDistributed } from '@/lib/rate-limit';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function stripQuery(raw: unknown): string | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const trimmed = raw.trim();
  try {
    const parsed = new URL(trimmed);
    return `${parsed.origin}${parsed.pathname}`.slice(0, 300);
  } catch {
    return trimmed.split('?')[0].slice(0, 300);
  }
}

function extractPath(raw: unknown): string | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const trimmed = raw.trim();
  try {
    return new URL(trimmed).pathname.slice(0, 180);
  } catch {
    return trimmed.split('?')[0].slice(0, 180);
  }
}

function normalizeViolation(body: Record<string, unknown>) {
  const documentUri = stripQuery(body['document-uri'] ?? body.documentURL);
  const blockedUri = stripQuery(body['blocked-uri'] ?? body.blockedURL);
  const sourceFile = stripQuery(body['source-file'] ?? body.sourceFile);
  const violatedDirective = String(
    body['violated-directive'] ?? body.effectiveDirective ?? '',
  ).slice(0, 120);
  const effectiveDirective = String(
    body['effective-directive'] ?? body.effectiveDirective ?? violatedDirective,
  ).slice(0, 120);
  const rawLine = body['line-number'] ?? body.lineNumber;
  const lineNumber =
    typeof rawLine === 'number' && Number.isFinite(rawLine) ? rawLine : undefined;
  const rawDisposition = body.disposition;
  const disposition =
    typeof rawDisposition === 'string' && rawDisposition.trim()
      ? rawDisposition.trim().slice(0, 24)
      : undefined;
  const rawStatusCode = body['status-code'] ?? body.statusCode;
  const statusCode =
    typeof rawStatusCode === 'number' && Number.isFinite(rawStatusCode)
      ? Math.trunc(rawStatusCode)
      : undefined;

  return {
    route: extractPath(body['document-uri'] ?? body.documentURL),
    detail: {
      documentUri,
      violatedDirective,
      effectiveDirective,
      blockedUri,
      sourceFile,
      ...(lineNumber !== undefined ? { lineNumber } : {}),
      ...(disposition !== undefined ? { disposition } : {}),
      ...(statusCode !== undefined ? { statusCode } : {}),
    },
  };
}

/**
 * Ingests browser Content-Security-Policy violation reports in both legacy
 * `application/csp-report` (`{ "csp-report": { ... } }`) and Reporting API v1
 * `application/reports+json` (`[{ type: "csp-violation", body: { ... } }]`) formats.
 *
 * Always responds `204 No Content` silently to avoid amplifying report loops.
 */
export async function POST(request: NextRequest) {
  const noStore204 = () =>
    new NextResponse(null, {
      status: 204,
      headers: { 'Cache-Control': 'no-store' },
    });

  const ip = getClientIP(request);
  const limiter = await rateLimitDistributed(`csp-report:${ip}`, 30, 60_000);
  if (!limiter.success) {
    return noStore204();
  }

  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== 'object') {
    return noStore204();
  }

  const reports: Array<Record<string, unknown>> = [];
  if (Array.isArray(payload)) {
    for (const item of payload.slice(0, 5)) {
      if (
        item &&
        typeof item === 'object' &&
        (item as { type?: unknown }).type === 'csp-violation' &&
        (item as { body?: unknown }).body &&
        typeof (item as { body?: unknown }).body === 'object'
      ) {
        reports.push((item as { body: Record<string, unknown> }).body);
      }
    }
  } else if (
    'csp-report' in payload &&
    (payload as { 'csp-report'?: unknown })['csp-report'] &&
    typeof (payload as { 'csp-report'?: unknown })['csp-report'] === 'object'
  ) {
    reports.push((payload as { 'csp-report': Record<string, unknown> })['csp-report']);
  } else if ('effectiveDirective' in payload || 'violated-directive' in payload) {
    reports.push(payload as Record<string, unknown>);
  }

  for (const report of reports.slice(0, 5)) {
    const normalized = normalizeViolation(report);
    await recordSecurityEvent({
      eventType: 'csp_violation',
      severity: 'info',
      ip,
      route: normalized.route,
      detail: normalized.detail,
    });
  }

  return noStore204();
}
