import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { normalizeIndianPhone } from '@/lib/auth/otp';
import { ensureOpsSchema, getPostgresPool } from '@/lib/db/postgres';
import { getLeadDataPaths, updateLeadRecord } from '@/lib/leads/lead-service';
import {
  decryptPrescriptionBuffer,
  downloadPrescriptionFromGcs,
  encryptPrescriptionBuffer,
  inspectPrescriptionBuffer,
  resolveGcsPrescriptionConfig,
  uploadPrescriptionToGcs,
  type GcsPrescriptionConfig,
} from '@/lib/leads/prescription-storage';

export type BiomarkerFlag = 'low' | 'normal' | 'high';

export interface BiomarkerReading {
  code: string;
  name: string;
  value: number;
  unit: string;
  refLow?: number;
  refHigh?: number;
  flag?: BiomarkerFlag;
}

export interface StoredPatientReport {
  id: string;
  labId: string;
  leadId?: string;
  patientPhone: string;
  patientName?: string;
  testName: string;
  category?: string;
  doctorName: string;
  location: string;
  reportDate: string;
  status: 'Ready' | 'Processing';
  pdfFilename?: string;
  storageBackend?: 'gcs-encrypted' | 'local-encrypted';
  gcsObjectPath?: string;
  sha256?: string;
  biomarkers: BiomarkerReading[];
  uploadedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BiomarkerTrendPoint {
  date: string;
  value: number;
  flag: BiomarkerFlag;
  reportId: string;
}

export interface BiomarkerTrendSeries {
  code: string;
  name: string;
  unit: string;
  refLow?: number;
  refHigh?: number;
  latestValue: number;
  latestFlag: BiomarkerFlag;
  delta: number | null;
  direction: 'up' | 'down' | 'stable';
  points: BiomarkerTrendPoint[];
}

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{3,80}$/;

function getReportsMetaFile(): string {
  return path.join(getLeadDataPaths().dataDir, 'patient-reports.jsonl');
}

function getPrivateReportsDir(): string {
  return path.join(getLeadDataPaths().dataDir, 'reports');
}

function ensureDir(dir: string): void {
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
  }
}

export function resolveBiomarkerFlag(reading: Pick<BiomarkerReading, 'value' | 'refLow' | 'refHigh' | 'flag'>): BiomarkerFlag {
  if (reading.flag === 'low' || reading.flag === 'normal' || reading.flag === 'high') {
    return reading.flag;
  }
  if (typeof reading.refLow === 'number' && Number.isFinite(reading.refLow) && reading.value < reading.refLow) {
    return 'low';
  }
  if (typeof reading.refHigh === 'number' && Number.isFinite(reading.refHigh) && reading.value > reading.refHigh) {
    return 'high';
  }
  return 'normal';
}

export function sanitizeBiomarkers(raw: unknown): BiomarkerReading[] {
  if (!Array.isArray(raw)) return [];
  const out: BiomarkerReading[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const code = String(rec.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 32);
    const name = String(rec.name || '').trim().slice(0, 80);
    const value = Number(rec.value);
    const unit = String(rec.unit || '').trim().slice(0, 24);
    if (!code || !name || !Number.isFinite(value)) continue;
    const refLow = rec.refLow !== undefined && rec.refLow !== '' && Number.isFinite(Number(rec.refLow))
      ? Number(rec.refLow)
      : undefined;
    const refHigh = rec.refHigh !== undefined && rec.refHigh !== '' && Number.isFinite(Number(rec.refHigh))
      ? Number(rec.refHigh)
      : undefined;
    const explicitFlag =
      rec.flag === 'low' || rec.flag === 'normal' || rec.flag === 'high' ? rec.flag : undefined;
    out.push({
      code,
      name,
      value,
      unit,
      ...(refLow !== undefined ? { refLow } : {}),
      ...(refHigh !== undefined ? { refHigh } : {}),
      flag: resolveBiomarkerFlag({ value, refLow, refHigh, flag: explicitFlag }),
    });
  }
  return out;
}

function mapDbRowToReport(row: Record<string, unknown>): StoredPatientReport {
  const biomarkersRaw =
    typeof row.biomarkers === 'string'
      ? (() => {
          try {
            return JSON.parse(row.biomarkers);
          } catch {
            return [];
          }
        })()
      : row.biomarkers;

  const toIso = (v: unknown) => (v instanceof Date ? v.toISOString() : String(v || new Date().toISOString()));

  return {
    id: String(row.id),
    labId: String(row.lab_id),
    ...(row.lead_id ? { leadId: String(row.lead_id) } : {}),
    patientPhone: String(row.patient_phone),
    ...(row.patient_name ? { patientName: String(row.patient_name) } : {}),
    testName: String(row.test_name),
    ...(row.category ? { category: String(row.category) } : {}),
    doctorName: String(row.doctor_name || 'Henotic Clinical Board (NABL / MD)'),
    location: String(row.location || 'Henotic Diagnostics Flagship Center, Kharghar'),
    reportDate: toIso(row.report_date),
    status: row.status === 'Processing' ? 'Processing' : 'Ready',
    ...(row.pdf_filename ? { pdfFilename: String(row.pdf_filename) } : {}),
    ...(row.storage_backend === 'gcs-encrypted' || row.storage_backend === 'local-encrypted'
      ? { storageBackend: row.storage_backend }
      : {}),
    ...(row.gcs_object_path ? { gcsObjectPath: String(row.gcs_object_path) } : {}),
    ...(row.sha256 ? { sha256: String(row.sha256) } : {}),
    biomarkers: sanitizeBiomarkers(biomarkersRaw),
    ...(row.uploaded_by ? { uploadedBy: String(row.uploaded_by) } : {}),
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  };
}

function readReportsFromJsonl(): StoredPatientReport[] {
  const file = getReportsMetaFile();
  if (!fs.existsSync(/*turbopackIgnore: true*/ file)) return [];
  const byId = new Map<string, StoredPatientReport>();
  const lines = fs.readFileSync(/*turbopackIgnore: true*/ file, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed) as StoredPatientReport;
      if (parsed?.id) byId.set(parsed.id, parsed);
    } catch {
      // Skip malformed line
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => Date.parse(b.reportDate) - Date.parse(a.reportDate),
  );
}

export async function savePatientReportAsync(
  input: {
    id?: string;
    labId: string;
    leadId?: string;
    patientPhone: string;
    patientName?: string;
    testName: string;
    category?: string;
    doctorName?: string;
    location?: string;
    reportDate?: string;
    status?: 'Ready' | 'Processing';
    biomarkers?: unknown;
    uploadedBy?: string;
    pdfBuffer?: Buffer;
  },
  options: {
    gcsConfig?: GcsPrescriptionConfig | null;
    fetchImpl?: typeof fetch;
  } = {},
): Promise<StoredPatientReport> {
  const cleanPhone = normalizeIndianPhone(input.patientPhone);
  if (!cleanPhone) {
    throw new Error('A valid 10-digit patient mobile number is required.');
  }
  const cleanLabId = input.labId.trim().slice(0, 64);
  if (!cleanLabId) {
    throw new Error('Lab ID is required.');
  }
  const cleanTestName = input.testName.trim().slice(0, 140);
  if (!cleanTestName) {
    throw new Error('Test name is required.');
  }

  const nowIso = new Date().toISOString();
  const safeId =
    input.id && SAFE_ID_RE.test(input.id.trim())
      ? input.id.trim()
      : `rpt_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const reportDateIso =
    input.reportDate && !Number.isNaN(Date.parse(input.reportDate))
      ? new Date(input.reportDate).toISOString()
      : nowIso;

  let pdfFilename: string | undefined;
  let storageBackend: 'gcs-encrypted' | 'local-encrypted' | undefined;
  let gcsObjectPath: string | undefined;
  let sha256: string | undefined;

  if (input.pdfBuffer) {
    const check = inspectPrescriptionBuffer(input.pdfBuffer, 'pdf');
    if (!check.valid) {
      throw new Error(check.error || 'Invalid PDF report file.');
    }
    sha256 = crypto.createHash('sha256').update(input.pdfBuffer).digest('hex');
    const encrypted = encryptPrescriptionBuffer(input.pdfBuffer);
    pdfFilename = `${safeId}.pdf`;
    storageBackend = 'local-encrypted';

    const reportsDir = getPrivateReportsDir();
    ensureDir(reportsDir);
    fs.writeFileSync(
      path.join(/*turbopackIgnore: true*/ reportsDir, pdfFilename),
      encrypted,
      { mode: 0o600 },
    );

    const gcsConfig = options.gcsConfig !== undefined ? options.gcsConfig : resolveGcsPrescriptionConfig();
    if (gcsConfig) {
      const objectPath = `reports/${safeId}.pdf.enc`;
      try {
        await uploadPrescriptionToGcs(gcsConfig, objectPath, encrypted, options.fetchImpl);
        storageBackend = 'gcs-encrypted';
        gcsObjectPath = objectPath;
      } catch (err) {
        console.warn(
          '[LimsReports] GCS upload deferred; encrypted local report retained:',
          err instanceof Error ? err.message : String(err),
        );
      }
    }
  }

  const record: StoredPatientReport = {
    id: safeId,
    labId: cleanLabId,
    ...(input.leadId?.trim() ? { leadId: input.leadId.trim() } : {}),
    patientPhone: cleanPhone,
    ...(input.patientName?.trim() ? { patientName: input.patientName.trim().slice(0, 120) } : {}),
    testName: cleanTestName,
    ...(input.category?.trim() ? { category: input.category.trim().slice(0, 80) } : {}),
    doctorName: input.doctorName?.trim() || 'Henotic Clinical Board (NABL / MD)',
    location: input.location?.trim() || 'Henotic Diagnostics Flagship Center, Kharghar',
    reportDate: reportDateIso,
    status: input.status ?? (pdfFilename ? 'Ready' : 'Processing'),
    ...(pdfFilename ? { pdfFilename } : {}),
    ...(storageBackend ? { storageBackend } : {}),
    ...(gcsObjectPath ? { gcsObjectPath } : {}),
    ...(sha256 ? { sha256 } : {}),
    biomarkers: sanitizeBiomarkers(input.biomarkers),
    ...(input.uploadedBy?.trim() ? { uploadedBy: input.uploadedBy.trim() } : {}),
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  // JSONL failsafe
  const metaFile = getReportsMetaFile();
  ensureDir(path.dirname(metaFile));
  fs.appendFileSync(/*turbopackIgnore: true*/ metaFile, JSON.stringify(record) + '\n', 'utf8');

  // PostgreSQL upsert
  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      await pool.query(
        `INSERT INTO ops_patient_reports (
          id, lab_id, lead_id, patient_phone, patient_name, test_name, category,
          doctor_name, location, report_date, status, pdf_filename, storage_backend,
          gcs_object_path, sha256, biomarkers, uploaded_by, created_at, updated_at
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17,$18,$19
        )
        ON CONFLICT (id) DO UPDATE SET
          lab_id = EXCLUDED.lab_id,
          lead_id = EXCLUDED.lead_id,
          patient_phone = EXCLUDED.patient_phone,
          patient_name = EXCLUDED.patient_name,
          test_name = EXCLUDED.test_name,
          category = EXCLUDED.category,
          doctor_name = EXCLUDED.doctor_name,
          location = EXCLUDED.location,
          report_date = EXCLUDED.report_date,
          status = EXCLUDED.status,
          pdf_filename = EXCLUDED.pdf_filename,
          storage_backend = EXCLUDED.storage_backend,
          gcs_object_path = EXCLUDED.gcs_object_path,
          sha256 = EXCLUDED.sha256,
          biomarkers = EXCLUDED.biomarkers,
          uploaded_by = EXCLUDED.uploaded_by,
          updated_at = EXCLUDED.updated_at`,
        [
          record.id,
          record.labId,
          record.leadId ?? null,
          record.patientPhone,
          record.patientName ?? null,
          record.testName,
          record.category ?? null,
          record.doctorName,
          record.location,
          record.reportDate,
          record.status,
          record.pdfFilename ?? null,
          record.storageBackend ?? null,
          record.gcsObjectPath ?? null,
          record.sha256 ?? null,
          JSON.stringify(record.biomarkers),
          record.uploadedBy ?? null,
          record.createdAt,
          record.updatedAt,
        ],
      );
    } catch (err) {
      console.warn(
        '[LimsReports] PostgreSQL report upsert deferred:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  // Promote linked lead to completed automatically
  if (record.leadId && record.status === 'Ready') {
    await updateLeadRecord(record.leadId, {
      workflowStatus: 'completed',
      internalNotes: `[LIMS Report Ready: ${record.labId} | ${record.testName}]`,
    }).catch(() => undefined);
  }

  return record;
}

export async function listPatientReportsAsync(
  options: { patientPhone?: string; limit?: number } = {},
): Promise<StoredPatientReport[]> {
  const safeLimit = Math.max(1, Math.min(500, Math.floor(options.limit ?? 100)));
  const cleanPhone = options.patientPhone ? normalizeIndianPhone(options.patientPhone) : '';

  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      const res = cleanPhone
        ? await pool.query(
            `SELECT * FROM ops_patient_reports WHERE patient_phone = $1 ORDER BY report_date DESC LIMIT $2`,
            [cleanPhone, safeLimit],
          )
        : await pool.query(
            `SELECT * FROM ops_patient_reports ORDER BY report_date DESC LIMIT $1`,
            [safeLimit],
          );
      return res.rows.map(mapDbRowToReport);
    } catch (err) {
      console.warn(
        '[LimsReports] PostgreSQL list failed; falling back to JSONL:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  let rows = readReportsFromJsonl();
  if (cleanPhone) {
    rows = rows.filter((r) => r.patientPhone === cleanPhone);
  }
  return rows.slice(0, safeLimit);
}

export async function getPatientReportByIdAsync(id: string): Promise<StoredPatientReport | null> {
  const cleanId = (id || '').trim();
  if (!SAFE_ID_RE.test(cleanId)) return null;

  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      const res = await pool.query(`SELECT * FROM ops_patient_reports WHERE id = $1 LIMIT 1`, [
        cleanId,
      ]);
      if (res.rows[0]) return mapDbRowToReport(res.rows[0]);
      return null;
    } catch (err) {
      console.warn(
        '[LimsReports] PostgreSQL lookup failed; falling back to JSONL:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  return readReportsFromJsonl().find((r) => r.id === cleanId) ?? null;
}

export async function readPatientReportPdfAsync(
  id: string,
  options: { gcsConfig?: GcsPrescriptionConfig | null; fetchImpl?: typeof fetch } = {},
): Promise<{ buffer: Buffer; filename: string; contentType: string } | null> {
  const cleanId = (id || '').trim();
  if (!SAFE_ID_RE.test(cleanId)) return null;

  const report = await getPatientReportByIdAsync(cleanId);
  const gcsConfig = options.gcsConfig !== undefined ? options.gcsConfig : resolveGcsPrescriptionConfig();
  const reportsDir = getPrivateReportsDir();
  const localFile = report?.pdfFilename || `${cleanId}.pdf`;
  const resolvedDir = path.resolve(/*turbopackIgnore: true*/ reportsDir);
  const resolvedPath = path.resolve(/*turbopackIgnore: true*/ reportsDir, path.basename(localFile));

  let rawBuffer: Buffer | null = null;

  if (gcsConfig && report?.gcsObjectPath) {
    try {
      rawBuffer = await downloadPrescriptionFromGcs(
        gcsConfig,
        report.gcsObjectPath,
        options.fetchImpl,
      );
    } catch (err) {
      console.warn(
        '[LimsReports] GCS download failed; checking local copy:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  if (!rawBuffer) {
    if (!resolvedPath.startsWith(resolvedDir + path.sep)) return null;
    if (!fs.existsSync(/*turbopackIgnore: true*/ resolvedPath)) return null;
    rawBuffer = fs.readFileSync(/*turbopackIgnore: true*/ resolvedPath);
  }

  const buffer = decryptPrescriptionBuffer(rawBuffer);
  return {
    buffer,
    filename: `Henotic-Report-${(report?.labId || cleanId).replace(/[^a-zA-Z0-9_-]/g, '')}.pdf`,
    contentType: 'application/pdf',
  };
}

/**
 * Aggregates numeric biomarkers across chronological patient reports for trend sparklines.
 */
export function computeBiomarkerTrends(reports: StoredPatientReport[]): BiomarkerTrendSeries[] {
  const grouped = new Map<
    string,
    {
      code: string;
      name: string;
      unit: string;
      refLow?: number;
      refHigh?: number;
      points: BiomarkerTrendPoint[];
    }
  >();

  const chronological = [...reports].sort(
    (a, b) => Date.parse(a.reportDate) - Date.parse(b.reportDate),
  );

  for (const report of chronological) {
    for (const bm of report.biomarkers || []) {
      const code = bm.code.toUpperCase();
      let bucket = grouped.get(code);
      if (!bucket) {
        bucket = {
          code,
          name: bm.name,
          unit: bm.unit,
          refLow: bm.refLow,
          refHigh: bm.refHigh,
          points: [],
        };
        grouped.set(code, bucket);
      } else {
        bucket.name = bm.name || bucket.name;
        bucket.unit = bm.unit || bucket.unit;
        if (bm.refLow !== undefined) bucket.refLow = bm.refLow;
        if (bm.refHigh !== undefined) bucket.refHigh = bm.refHigh;
      }
      bucket.points.push({
        date: report.reportDate,
        value: bm.value,
        flag: resolveBiomarkerFlag(bm),
        reportId: report.id,
      });
    }
  }

  const series: BiomarkerTrendSeries[] = [];
  for (const bucket of grouped.values()) {
    if (bucket.points.length === 0) continue;
    const latest = bucket.points[bucket.points.length - 1];
    const prev = bucket.points.length >= 2 ? bucket.points[bucket.points.length - 2] : null;
    const delta = prev ? Number((latest.value - prev.value).toFixed(2)) : null;
    const direction: BiomarkerTrendSeries['direction'] =
      delta === null || Math.abs(delta) < 0.001 ? 'stable' : delta > 0 ? 'up' : 'down';

    series.push({
      code: bucket.code,
      name: bucket.name,
      unit: bucket.unit,
      ...(bucket.refLow !== undefined ? { refLow: bucket.refLow } : {}),
      ...(bucket.refHigh !== undefined ? { refHigh: bucket.refHigh } : {}),
      latestValue: latest.value,
      latestFlag: latest.flag,
      delta,
      direction,
      points: bucket.points,
    });
  }

  return series.sort((a, b) => a.name.localeCompare(b.name));
}
