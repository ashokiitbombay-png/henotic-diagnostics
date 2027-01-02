import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { timingSafeCompare } from '@/lib/webhook/security';
import { normalizeIndianPhone } from '@/lib/auth/otp';
import { getAllMergedLeads, getAllMergedLeadsAsync, getLeadDataPaths } from '@/lib/leads/lead-service';
import {
  computeBiomarkerTrends,
  listPatientReportsAsync,
  type BiomarkerTrendSeries,
} from '@/lib/reports/lims-reports';
import { escapeHtml } from '@/lib/notifications/booking-alerts';

export const REPORT_SESSION_COOKIE = 'henotic_report_session';
export const REPORT_SESSION_TTL_SECONDS = 30 * 60; // 30 minutes
export const REPORT_DESK_WHATSAPP_PHONE = '918879327184';
export const REPORT_DESK_HELPLINE_DISPLAY = '088793 27184';

const DEV_FALLBACK_REPORT_SECRET = 'henotic_dev_report_session_secret';
const SAFE_REPORT_ID_RE = /^[a-zA-Z0-9_-]{3,80}$/;

export interface PatientReportItem {
  id: string;
  testName: string;
  date: string;
  status: 'Ready' | 'Processing';
  doctor: string;
  location: string;
  hasFile: boolean;
  downloadUrl: string;
  whatsappUrl: string;
}

export interface ReportSessionResult {
  valid: boolean;
  phone?: string;
}

function getReportSessionSecret(): string {
  return (
    process.env.REPORT_SESSION_SECRET ||
    process.env.PAYLOAD_SECRET ||
    process.env.ADMIN_EXPORT_TOKEN ||
    (process.env.NODE_ENV !== 'production' ? DEV_FALLBACK_REPORT_SECRET : '')
  );
}

function signEncodedPayload(encoded: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
}

function extractCookieValue(cookieHeader: string, cookieName: string): string {
  if (!cookieHeader) return '';
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = part.slice(0, eqIdx).trim();
    if (name === cookieName) {
      const rawVal = part.slice(eqIdx + 1).trim();
      try {
        return decodeURIComponent(rawVal);
      } catch {
        return rawVal;
      }
    }
  }
  return '';
}

export function isValidReportId(id: string): boolean {
  return SAFE_REPORT_ID_RE.test((id || '').trim());
}

/**
 * Masks the middle digits of a 10-digit Indian mobile number for privacy-safe display.
 */
export function maskIndianMobile(phone10: string): string {
  const normalized = normalizeIndianPhone(phone10) || phone10.replace(/\D/g, '').slice(-10);
  if (normalized.length !== 10) return '+91 **********';
  return `+91 ${normalized.slice(0, 2)}****${normalized.slice(-4)}`;
}

/**
 * Creates a short-lived HMAC-SHA256 signed session cookie bound to the verified 10-digit mobile.
 */
export function createReportSessionCookieValue(phone10: string): string | null {
  const normalized = normalizeIndianPhone(phone10);
  const secret = getReportSessionSecret();
  if (!normalized || !secret) return null;

  const payload = {
    p: normalized,
    e: Date.now() + REPORT_SESSION_TTL_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signEncodedPayload(encoded, secret);
  return `${encoded}.${sig}`;
}

/**
 * Verifies a signed `henotic_report_session` cookie value.
 */
export function verifyReportSessionCookieValue(rawCookieValue: string): ReportSessionResult {
  const value = (rawCookieValue || '').trim();
  if (!value) return { valid: false };

  const dotIdx = value.indexOf('.');
  if (dotIdx <= 0 || dotIdx === value.length - 1) return { valid: false };

  const encoded = value.slice(0, dotIdx);
  const sig = value.slice(dotIdx + 1);
  const secret = getReportSessionSecret();
  if (!encoded || !sig || !secret) return { valid: false };

  const expectedSig = signEncodedPayload(encoded, secret);
  if (!timingSafeCompare(sig, expectedSig)) return { valid: false };

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      p?: unknown;
      e?: unknown;
    };
    if (typeof parsed.p !== 'string' || !normalizeIndianPhone(parsed.p)) {
      return { valid: false };
    }
    if (typeof parsed.e !== 'number' || Date.now() >= parsed.e) {
      return { valid: false };
    }
    return { valid: true, phone: parsed.p };
  } catch {
    return { valid: false };
  }
}

export function extractReportSessionFromRequest(request: Request): ReportSessionResult {
  const cookieHeader = request.headers.get('cookie') || '';
  const raw = extractCookieValue(cookieHeader, REPORT_SESSION_COOKIE);
  if (!raw) return { valid: false };
  return verifyReportSessionCookieValue(raw);
}

/**
 * Builds a pre-filled WhatsApp Report Desk request link (`088793 27184`).
 */
export function buildReportDeskWhatsAppUrl(params: {
  phone?: string;
  labId?: string;
  testName?: string;
  patientName?: string;
}): string {
  const lines = [
    '*REPORT DELIVERY REQUEST — HENOTIC DIAGNOSTICS*',
    '────────────────────',
    params.phone ? `Registered Mobile: +91 ${params.phone.replace(/\D/g, '').slice(-10)}` : null,
    params.labId?.trim() ? `Lab / Booking ID: ${params.labId.trim()}` : null,
    params.testName?.trim() ? `Test / Scan Name: ${params.testName.trim()}` : null,
    params.patientName?.trim() ? `Patient Name: ${params.patientName.trim()}` : null,
    '────────────────────',
    'Please share my signed PDF diagnostic report on WhatsApp.',
  ].filter(Boolean);

  return `https://api.whatsapp.com/send?phone=${REPORT_DESK_WHATSAPP_PHONE}&text=${encodeURIComponent(lines.join('\n'))}`;
}

export function getPrivateReportsDir(): string {
  return path.join(getLeadDataPaths().dataDir, 'reports');
}

/**
 * Reads a privately stored PDF report from `${LEAD_DATA_DIR}/reports/<reportId>.pdf`
 * with strict ID and path-traversal validation.
 */
export function readPrivateReportFile(
  reportId: string,
): { buffer: Buffer; filename: string; contentType: string } | null {
  const cleanId = (reportId || '').trim();
  if (!isValidReportId(cleanId)) return null;

  const reportsDir = getPrivateReportsDir();
  const resolvedDir = path.resolve(/*turbopackIgnore: true*/ reportsDir);
  const resolvedPath = path.resolve(/*turbopackIgnore: true*/ reportsDir, `${cleanId}.pdf`);

  if (!resolvedPath.startsWith(resolvedDir + path.sep)) return null;
  if (!fs.existsSync(/*turbopackIgnore: true*/ resolvedPath)) return null;

  return {
    buffer: fs.readFileSync(/*turbopackIgnore: true*/ resolvedPath),
    filename: `Henotic-Report-${cleanId}.pdf`,
    contentType: 'application/pdf',
  };
}

function mapLeadsToPatientReports(
  normalizedPhone: string,
  leads: ReturnType<typeof getAllMergedLeads>,
): PatientReportItem[] {
  const matched = leads.filter((lead) => normalizeIndianPhone(lead.phone) === normalizedPhone);

  return matched.map((lead) => {
    const hasFile = Boolean(readPrivateReportFile(lead.id));
    const isCompleted =
      lead.workflowStatus === 'completed' ||
      (lead as unknown as { status?: string }).status === 'completed';
    const status: 'Ready' | 'Processing' = isCompleted || hasFile ? 'Ready' : 'Processing';
    const testName = lead.service || 'Diagnostic Investigation';
    const location = lead.location || 'Henotic Diagnostics Flagship Center, Kharghar';
    const whatsappUrl = buildReportDeskWhatsAppUrl({
      phone: normalizedPhone,
      labId: lead.appointmentId || lead.id,
      testName,
      patientName: lead.name,
    });

    return {
      id: lead.id,
      testName,
      date: lead.createdAt,
      status,
      doctor: 'Henotic Clinical Board (NABL / MD)',
      location,
      hasFile,
      downloadUrl: `/api/reports/download?id=${encodeURIComponent(lead.id)}`,
      whatsappUrl,
    };
  });
}

/**
 * Looks up diagnostic reports strictly linked to the verified 10-digit patient mobile.
 * Never returns records belonging to any other phone number.
 */
export function findReportsForPatientPhone(phone10: string): PatientReportItem[] {
  const normalized = normalizeIndianPhone(phone10);
  if (!normalized) return [];

  return mapLeadsToPatientReports(normalized, getAllMergedLeads());
}

/** PostgreSQL-first async lookup merging LIMS uploaded reports with linked leads. */
export async function findReportsForPatientPhoneAsync(phone10: string): Promise<PatientReportItem[]> {
  const bundle = await getPatientPortalBundleAsync(phone10);
  return bundle.reports;
}

/** Returns merged reports and chronological biomarker trend series for a verified patient mobile. */
export async function getPatientPortalBundleAsync(phone10: string): Promise<{
  reports: PatientReportItem[];
  biomarkerTrends: BiomarkerTrendSeries[];
}> {
  const normalized = normalizeIndianPhone(phone10);
  if (!normalized) return { reports: [], biomarkerTrends: [] };

  const [limsReports, leads] = await Promise.all([
    listPatientReportsAsync({ patientPhone: normalized, limit: 200 }),
    getAllMergedLeadsAsync(),
  ]);

  const linkedLeadIds = new Set<string>();
  const merged: PatientReportItem[] = limsReports.map((r) => {
    if (r.leadId) linkedLeadIds.add(r.leadId);
    const hasFile = Boolean(r.pdfFilename || readPrivateReportFile(r.id));
    return {
      id: r.id,
      testName: r.testName,
      date: r.reportDate,
      status: hasFile || r.status === 'Ready' ? 'Ready' : 'Processing',
      doctor: r.doctorName,
      location: r.location,
      hasFile,
      downloadUrl: `/api/reports/download?id=${encodeURIComponent(r.id)}`,
      whatsappUrl: buildReportDeskWhatsAppUrl({
        phone: normalized,
        labId: r.labId,
        testName: r.testName,
        patientName: r.patientName,
      }),
    };
  });

  const leadItems = mapLeadsToPatientReports(
    normalized,
    leads.filter((l) => !linkedLeadIds.has(l.id)),
  );
  const reports = [...merged, ...leadItems].sort(
    (a, b) => Date.parse(b.date) - Date.parse(a.date),
  );

  return {
    reports,
    biomarkerTrends: computeBiomarkerTrends(limsReports),
  };
}

/**
 * Renders a privacy-safe, printable Official Report Delivery Slip HTML document
 * when a signed lab PDF is still being uploaded to the private reports store.
 */
export function buildReportDeliverySlipHtml(
  report: PatientReportItem,
  patientPhone: string,
  patientName?: string,
): string {
  const maskedPhone = maskIndianMobile(patientPhone);
  const safeId = escapeHtml(report.id);
  const safeTest = escapeHtml(report.testName);
  const safeStatus = escapeHtml(report.status);
  const safeLocation = escapeHtml(report.location);
  const safeDoctor = escapeHtml(report.doctor);
  const safePatientName = escapeHtml(patientName || 'Verified Patient');
  const safeWaUrl = escapeHtml(report.whatsappUrl);
  const formattedDate = new Date(report.date).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const issuedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Henotic Diagnostics — Report Delivery Slip (${safeId})</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f1f5f9; color: #0f172a; margin: 0; padding: 24px; }
    .card { max-width: 680px; margin: 0 auto; background: #fff; border-radius: 16px; border: 1px solid #cbd5e1; overflow: hidden; box-shadow: 0 10px 30px rgba(15,23,42,0.08); }
    .header { background: linear-gradient(135deg, #1e3a8a, #6d28d9); color: #fff; padding: 24px 28px; }
    .badge { display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 999px; margin-bottom: 10px; }
    h1 { margin: 0; font-size: 22px; }
    .sub { margin: 6px 0 0; font-size: 13px; opacity: 0.9; }
    .body { padding: 24px 28px; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 16px 0 22px; }
    .cell { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; }
    .label { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; }
    .val { font-size: 14px; font-weight: 700; color: #0f172a; margin-top: 4px; word-break: break-word; }
    .note { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; border-radius: 12px; padding: 14px 16px; font-size: 13px; line-height: 1.5; }
    .cta { display: inline-block; margin-top: 18px; background: #059669; color: #fff; text-decoration: none; font-weight: 800; font-size: 14px; padding: 12px 18px; border-radius: 10px; }
    .footer { border-top: 1px solid #e2e8f0; padding: 16px 28px; font-size: 12px; color: #64748b; background: #f8fafc; }
    @media print { body { background: #fff; padding: 0; } .card { box-shadow: none; } .cta { display: none; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="badge">Henotic Diagnostics &bull; NABL &amp; ISO Accredited</div>
      <h1>Official Report Delivery Slip</h1>
      <p class="sub">Patient Verification &amp; Digital Report Dispatch Summary</p>
    </div>
    <div class="body">
      <div class="grid">
        <div class="cell"><div class="label">Report / Lab ID</div><div class="val">${safeId}</div></div>
        <div class="cell"><div class="label">Status</div><div class="val">${safeStatus}</div></div>
        <div class="cell"><div class="label">Test / Investigation</div><div class="val">${safeTest}</div></div>
        <div class="cell"><div class="label">Patient Name</div><div class="val">${safePatientName}</div></div>
        <div class="cell"><div class="label">Verified Mobile</div><div class="val">${escapeHtml(maskedPhone)}</div></div>
        <div class="cell"><div class="label">Booking Date (IST)</div><div class="val">${escapeHtml(formattedDate)}</div></div>
        <div class="cell"><div class="label">Center / Hub</div><div class="val">${safeLocation}</div></div>
        <div class="cell"><div class="label">Clinical Board</div><div class="val">${safeDoctor}</div></div>
      </div>
      <div class="note">
        <strong>Instant Signed PDF Delivery:</strong> Your mobile number has been verified. If the signed PDF attachment is still synchronizing from the laboratory LIS, our 24/7 Report Desk dispatches it directly on WhatsApp within 5–10 minutes.
      </div>
      <a class="cta" href="${safeWaUrl}" target="_blank" rel="noopener noreferrer">Request Signed PDF on WhatsApp</a>
    </div>
    <div class="footer">
      Generated at ${escapeHtml(issuedAt)} IST &bull; 24/7 Report Desk: ${REPORT_DESK_HELPLINE_DISPLAY} &bull; Henotic Diagnostics, Kharghar, Navi Mumbai 410210
    </div>
  </div>
</body>
</html>`;
}
