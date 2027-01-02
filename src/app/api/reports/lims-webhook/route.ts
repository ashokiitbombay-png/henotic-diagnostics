import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isConfiguredSecret } from '@/lib/config/integrations';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';
import { getClientIP, rateLimitDistributed } from '@/lib/rate-limit';
import { savePatientReportAsync } from '@/lib/reports/lims-reports';
import { recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import { verifyOutboundWebhookSignature } from '@/lib/webhook/outbound-dispatcher';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_REPLAY_WINDOW_SECONDS = 300;
const MAX_PDF_BASE64_LENGTH = 14_500_000; // <= ~10 MB decoded PDF

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store',
};

const limsPayloadSchema = z.object({
  id: z.string().trim().min(3).max(80).optional(),
  labId: z.string().trim().min(1).max(64),
  leadId: z.string().trim().min(1).max(80).optional(),
  patientPhone: z.string().trim().min(10).max(20),
  patientName: z.string().trim().min(1).max(120).optional(),
  testName: z.string().trim().min(1).max(140),
  category: z.string().trim().min(1).max(80).optional(),
  doctorName: z.string().trim().min(1).max(120).optional(),
  location: z.string().trim().min(1).max(160).optional(),
  reportDate: z.string().trim().min(4).max(64).optional(),
  status: z.enum(['Ready', 'Processing']).optional(),
  biomarkers: z.array(z.unknown()).max(100).optional(),
  pdfBase64: z.string().max(MAX_PDF_BASE64_LENGTH).optional(),
});

function parseTimestampMs(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^\d{10,13}$/.test(trimmed)) {
    const num = Number(trimmed);
    if (!Number.isFinite(num)) return null;
    return trimmed.length <= 10 ? num * 1000 : num;
  }
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? null : parsed;
}

/**
 * POST /api/reports/lims-webhook
 * Zero-trust HMAC-SHA256 authenticated ingestion endpoint for automated LIMS/LIS report pushes.
 */
export async function POST(request: NextRequest) {
  const secret = (process.env.LIMS_WEBHOOK_SECRET || '').trim();
  if (!isConfiguredSecret(secret)) {
    return NextResponse.json(
      { success: false, error: 'LIMS webhook secret is not configured.' },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  const ip = getClientIP(request);
  const limiter = await rateLimitDistributed(`lims-webhook:${ip}`, 60, 60_000);
  if (!limiter.success) {
    void recordSecurityEvent({
      eventType: 'rate_limit_exceeded',
      ip,
      route: '/api/reports/lims-webhook',
      detail: { scope: 'lims_webhook' },
    });
    return NextResponse.json(
      { success: false, error: 'Too many LIMS webhook requests.' },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          'Retry-After': String(Math.max(1, Math.ceil((limiter.resetTime - Date.now()) / 1000))),
        },
      },
    );
  }

  const timestamp = (request.headers.get('x-henotic-lims-timestamp') || '').trim();
  const signature = (request.headers.get('x-henotic-lims-signature') || '').trim();
  const rawBody = await request.text();

  const tsMs = parseTimestampMs(timestamp);
  const withinReplayWindow =
    tsMs !== null && Math.abs(Date.now() - tsMs) <= MAX_REPLAY_WINDOW_SECONDS * 1000;

  if (
    !withinReplayWindow ||
    !signature ||
    !verifyOutboundWebhookSignature(timestamp, rawBody, signature, secret)
  ) {
    void recordSecurityEvent({
      eventType: 'auth_failure',
      ip,
      route: '/api/reports/lims-webhook',
      detail: {
        reason: !timestamp
          ? 'missing_timestamp'
          : !withinReplayWindow
            ? 'expired_timestamp'
            : !signature
              ? 'missing_signature'
              : 'invalid_signature',
      },
    });
    return NextResponse.json(
      { success: false, error: 'Invalid or expired LIMS webhook signature.' },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload.' },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const parsed = limsPayloadSchema.safeParse(jsonBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: 'Invalid LIMS report payload.',
        issues: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
      },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  let pdfBuffer: Buffer | undefined;
  if (parsed.data.pdfBase64 !== undefined) {
    const cleanB64 = parsed.data.pdfBase64
      .replace(/^data:application\/pdf;base64,/i, '')
      .replace(/\s+/g, '');
    if (!cleanB64) {
      return NextResponse.json(
        { success: false, error: 'pdfBase64 must contain base64-encoded PDF bytes.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
    pdfBuffer = Buffer.from(cleanB64, 'base64');
    if (pdfBuffer.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Decoded PDF payload is empty.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
  }

  try {
    const report = await savePatientReportAsync({
      id: parsed.data.id,
      labId: parsed.data.labId,
      leadId: parsed.data.leadId,
      patientPhone: parsed.data.patientPhone,
      patientName: parsed.data.patientName,
      testName: parsed.data.testName,
      category: parsed.data.category,
      doctorName: parsed.data.doctorName,
      location: parsed.data.location,
      reportDate: parsed.data.reportDate,
      status: parsed.data.status,
      biomarkers: parsed.data.biomarkers,
      uploadedBy: 'lims_webhook',
      pdfBuffer,
    });

    await recordStaffAuditLogAsync({
      request,
      actorRole: 'admin',
      actorId: 'system:lims_webhook',
      action: 'ingest_lims_report',
      targetCollection: 'ops-patient-reports',
      targetId: report.id,
    });

    return NextResponse.json(
      {
        success: true,
        report: {
          id: report.id,
          labId: report.labId,
          ...(report.leadId ? { leadId: report.leadId } : {}),
          testName: report.testName,
          status: report.status,
          ...(report.storageBackend ? { storageBackend: report.storageBackend } : {}),
          ...(report.sha256 ? { sha256: report.sha256 } : {}),
          biomarkerCount: report.biomarkers.length,
          reportDate: report.reportDate,
        },
      },
      { status: 201, headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to ingest LIMS report.',
      },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }
}
