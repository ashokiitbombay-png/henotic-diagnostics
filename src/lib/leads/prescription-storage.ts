import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ensureOpsSchema, getPostgresPool } from '@/lib/db/postgres';
import type { PrescriptionMetadata } from './lead-service';

export const PRESCRIPTION_ENVELOPE_MAGIC = Buffer.from('HENOTIC_RX_V1\0', 'ascii'); // 14 bytes
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const HEADER_LENGTH = PRESCRIPTION_ENVELOPE_MAGIC.length + IV_LENGTH + AUTH_TAG_LENGTH;
const MAX_PRESCRIPTION_BYTES = 10 * 1024 * 1024;
const DEV_FALLBACK_RX_SECRET = 'henotic-dev-prescription-aes-key-v1';
const SAFE_PRESCRIPTION_NAME_RE = /^[a-f0-9-]{16,64}\.(jpg|png|webp|pdf)$/i;
const PDF_ACTIVE_CONTENT_RE = /(?:\/JavaScript|\/JS\b|\/Launch\b|\/OpenAction\b)/i;
const GCS_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GCS_SCOPE = 'https://www.googleapis.com/auth/devstorage.read_write';

export type PrescriptionStorageBackend = 'gcs-encrypted' | 'local-encrypted';

export interface GcsServiceAccountCredentials {
  client_email: string;
  private_key: string;
  project_id?: string;
}

export interface GcsPrescriptionConfig {
  bucket: string;
  credentials: GcsServiceAccountCredentials;
}

export interface PrescriptionInspectionResult {
  valid: boolean;
  error?: string;
}

interface CachedAccessToken {
  token: string;
  expiresAtMs: number;
  clientEmail: string;
}

let _cachedGcsToken: CachedAccessToken | null = null;

function resolveDataDir(): string {
  return process.env.LEAD_DATA_DIR
    ? path.resolve(process.env.LEAD_DATA_DIR)
    : path.join(process.cwd(), 'data');
}

function resolvePrescriptionsDir(): string {
  return path.join(resolveDataDir(), 'prescriptions');
}

function ensureDir(dir: string): void {
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
  }
}

function isPlaceholderValue(val: string): boolean {
  return /^(?:<.*>|your[-_]|paste[-_]|change[-_]me|placeholder)/i.test(val.trim());
}

function deriveEncryptionKey(secretOverride?: string): Buffer {
  const secret = (
    secretOverride ||
    process.env.PRESCRIPTION_ENCRYPTION_KEY ||
    process.env.PAYLOAD_SECRET ||
    (process.env.NODE_ENV !== 'production' ? DEV_FALLBACK_RX_SECRET : '')
  ).trim();
  if (!secret) {
    throw new Error('PRESCRIPTION_ENCRYPTION_KEY (or PAYLOAD_SECRET) is required in production.');
  }
  return crypto.createHash('sha256').update(secret).digest();
}

export function getPrescriptionRetentionDays(): number {
  const raw = Number(process.env.PRESCRIPTION_RETENTION_DAYS || '90');
  if (!Number.isFinite(raw) || raw < 1) return 90;
  return Math.floor(raw);
}

/**
 * Validates file size, magic bytes for jpg/png/webp/pdf, and rejects active PDF scripts.
 */
export function inspectPrescriptionBuffer(
  buffer: Buffer,
  extension: string,
): PrescriptionInspectionResult {
  if (!buffer || buffer.length === 0) {
    return { valid: false, error: 'Prescription file is empty.' };
  }
  if (buffer.length > MAX_PRESCRIPTION_BYTES) {
    return { valid: false, error: 'Prescription file exceeds the 10 MB limit.' };
  }

  const ext = extension.replace(/^\./, '').toLowerCase();
  if (ext === 'jpg' || ext === 'jpeg') {
    const ok = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    return ok ? { valid: true } : { valid: false, error: 'Invalid JPEG file signature.' };
  }
  if (ext === 'png') {
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const ok = buffer.length >= 8 && buffer.subarray(0, 8).equals(pngSig);
    return ok ? { valid: true } : { valid: false, error: 'Invalid PNG file signature.' };
  }
  if (ext === 'webp') {
    const ok =
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';
    return ok ? { valid: true } : { valid: false, error: 'Invalid WEBP file signature.' };
  }
  if (ext === 'pdf') {
    const ok = buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-';
    if (!ok) {
      return { valid: false, error: 'Invalid PDF file signature.' };
    }
    const pdfText = buffer.toString('latin1');
    if (PDF_ACTIVE_CONTENT_RE.test(pdfText)) {
      return {
        valid: false,
        error: 'PDF contains disallowed active scripts or auto-launch actions.',
      };
    }
    return { valid: true };
  }

  return { valid: false, error: 'Unsupported prescription file format.' };
}

/** Checks whether a buffer begins with the `HENOTIC_RX_V1\0` AES-256-GCM envelope header. */
export function isEncryptedPrescriptionEnvelope(buffer: Buffer): boolean {
  return (
    buffer.length >= HEADER_LENGTH &&
    buffer.subarray(0, PRESCRIPTION_ENVELOPE_MAGIC.length).equals(PRESCRIPTION_ENVELOPE_MAGIC)
  );
}

/** Encrypts raw prescription bytes with AES-256-GCM using a self-describing envelope. */
export function encryptPrescriptionBuffer(plaintext: Buffer, secretOverride?: string): Buffer {
  const key = deriveEncryptionKey(secretOverride);
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([PRESCRIPTION_ENVELOPE_MAGIC, iv, authTag, ciphertext]);
}

/**
 * Decrypts a `HENOTIC_RX_V1` AES-256-GCM envelope and verifies its auth tag.
 * Legacy plaintext files without the magic header are returned unchanged for backward compatibility.
 */
export function decryptPrescriptionBuffer(buffer: Buffer, secretOverride?: string): Buffer {
  if (!isEncryptedPrescriptionEnvelope(buffer)) {
    return buffer;
  }
  const key = deriveEncryptionKey(secretOverride);
  const ivStart = PRESCRIPTION_ENVELOPE_MAGIC.length;
  const tagStart = ivStart + IV_LENGTH;
  const iv = buffer.subarray(ivStart, tagStart);
  const authTag = buffer.subarray(tagStart, HEADER_LENGTH);
  const ciphertext = buffer.subarray(HEADER_LENGTH);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

function parseServiceAccountJson(raw: string): GcsServiceAccountCredentials | null {
  try {
    const parsed = JSON.parse(raw) as Partial<GcsServiceAccountCredentials>;
    if (
      typeof parsed.client_email === 'string' &&
      parsed.client_email.includes('@') &&
      typeof parsed.private_key === 'string' &&
      parsed.private_key.includes('PRIVATE KEY')
    ) {
      return {
        client_email: parsed.client_email,
        private_key: parsed.private_key.replace(/\\n/g, '\n'),
        project_id: typeof parsed.project_id === 'string' ? parsed.project_id : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function resolveGcsPrescriptionConfig(): GcsPrescriptionConfig | null {
  const bucket = (process.env.PRESCRIPTION_GCS_BUCKET || '').trim();
  if (!bucket || isPlaceholderValue(bucket)) return null;

  const inlineJson = (process.env.PRESCRIPTION_GCS_CREDENTIALS_JSON || '').trim();
  if (inlineJson && !isPlaceholderValue(inlineJson)) {
    const creds = parseServiceAccountJson(inlineJson);
    if (creds) return { bucket, credentials: creds };
  }

  const keyFileCandidates = [
    process.env.PRESCRIPTION_GCS_KEY_FILE,
    process.env.GCS_BACKUP_KEY_FILE,
    process.env.GOOGLE_APPLICATION_CREDENTIALS,
  ];
  for (const candidate of keyFileCandidates) {
    const trimmed = (candidate || '').trim();
    if (!trimmed || isPlaceholderValue(trimmed)) continue;
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ trimmed)) {
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ trimmed, 'utf8');
        const creds = parseServiceAccountJson(raw);
        if (creds) return { bucket, credentials: creds };
      }
    } catch {
      // Try next candidate
    }
  }

  return null;
}

export function getPrescriptionStorageBackend(): PrescriptionStorageBackend {
  return resolveGcsPrescriptionConfig() ? 'gcs-encrypted' : 'local-encrypted';
}

export function resetGcsTokenCacheForTests(): void {
  _cachedGcsToken = null;
}

function base64Url(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

async function fetchGcsAccessToken(
  credentials: GcsServiceAccountCredentials,
  fetchImpl: typeof fetch = fetch,
): Promise<string> {
  const nowMs = Date.now();
  if (
    _cachedGcsToken &&
    _cachedGcsToken.clientEmail === credentials.client_email &&
    _cachedGcsToken.expiresAtMs - 60_000 > nowMs
  ) {
    return _cachedGcsToken.token;
  }

  const iat = Math.floor(nowMs / 1000);
  const exp = iat + 3600;
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: credentials.client_email,
      scope: GCS_SCOPE,
      aud: GCS_TOKEN_URL,
      iat,
      exp,
    }),
  );
  const unsigned = `${header}.${claimSet}`;
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(unsigned)
    .sign(credentials.private_key, 'base64url');
  const assertion = `${unsigned}.${signature}`;

  const res = await fetchImpl(GCS_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`GCS OAuth token exchange failed: ${res.status}`);
  }
  const json = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!json.access_token) {
    throw new Error('GCS OAuth token response missing access_token');
  }
  _cachedGcsToken = {
    token: json.access_token,
    expiresAtMs: nowMs + Math.max(60, json.expires_in ?? 3600) * 1000,
    clientEmail: credentials.client_email,
  };
  return json.access_token;
}

export async function uploadPrescriptionToGcs(
  config: GcsPrescriptionConfig,
  objectPath: string,
  encryptedBuffer: Buffer,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const token = await fetchGcsAccessToken(config.credentials, fetchImpl);
  const url = `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(config.bucket)}/o?uploadType=media&name=${encodeURIComponent(objectPath)}`;
  const res = await fetchImpl(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/octet-stream',
      'Content-Length': String(encryptedBuffer.length),
    },
    body: new Uint8Array(encryptedBuffer),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(`GCS upload failed (${res.status}) for ${objectPath}`);
  }
}

export async function downloadPrescriptionFromGcs(
  config: GcsPrescriptionConfig,
  objectPath: string,
  fetchImpl: typeof fetch = fetch,
): Promise<Buffer | null> {
  const token = await fetchGcsAccessToken(config.credentials, fetchImpl);
  const url = `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(config.bucket)}/o/${encodeURIComponent(objectPath)}?alt=media`;
  const res = await fetchImpl(url, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(15_000),
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`GCS download failed (${res.status}) for ${objectPath}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

export async function deletePrescriptionFromGcs(
  config: GcsPrescriptionConfig,
  objectPath: string,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  const token = await fetchGcsAccessToken(config.credentials, fetchImpl);
  const url = `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(config.bucket)}/o/${encodeURIComponent(objectPath)}`;
  const res = await fetchImpl(url, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 404) return false;
  if (!res.ok) {
    throw new Error(`GCS delete failed (${res.status}) for ${objectPath}`);
  }
  return true;
}

function encodeRfc3986(value: string): string {
  return encodeURIComponent(value).replace(/[!'()*]/g, (ch) =>
    `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/**
 * Generates a GCS V4 Signed GET URL using pure Node `crypto` RSA-SHA256.
 */
export function generateGcsSignedReadUrl(
  bucket: string,
  objectPath: string,
  credentials: GcsServiceAccountCredentials,
  ttlSeconds = 300,
  nowDate: Date = new Date(),
): string {
  const expires = Math.max(60, Math.min(604_800, Math.floor(ttlSeconds)));
  const iso = nowDate.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = iso.slice(0, 8);
  const host = 'storage.googleapis.com';
  const cleanObject = objectPath.replace(/^\/+/, '');
  const canonicalUri = `/${encodeRfc3986(bucket)}/${cleanObject.split('/').map(encodeRfc3986).join('/')}`;
  const credentialScope = `${dateStamp}/auto/storage/goog4_request`;
  const credential = `${credentials.client_email}/${credentialScope}`;

  const queryParams: Array<[string, string]> = [
    ['X-Goog-Algorithm', 'GOOG4-RSA-SHA256'],
    ['X-Goog-Credential', credential],
    ['X-Goog-Date', iso],
    ['X-Goog-Expires', String(expires)],
    ['X-Goog-SignedHeaders', 'host'],
  ];
  const canonicalQuery = queryParams
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`)
    .join('&');

  const canonicalRequest = [
    'GET',
    canonicalUri,
    canonicalQuery,
    `host:${host}\n`,
    'host',
    'UNSIGNED-PAYLOAD',
  ].join('\n');

  const hashedRequest = crypto.createHash('sha256').update(canonicalRequest).digest('hex');
  const stringToSign = ['GOOG4-RSA-SHA256', iso, credentialScope, hashedRequest].join('\n');
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(stringToSign)
    .sign(credentials.private_key, 'hex');

  return `https://${host}${canonicalUri}?${canonicalQuery}&X-Goog-Signature=${signature}`;
}

function getMimeTypeForFilename(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.pdf') return 'application/pdf';
  return 'application/octet-stream';
}

export async function savePrescriptionEncryptedAsync(
  buffer: Buffer,
  originalName: string,
  mimeType: string,
  extension: string,
  options: {
    gcsConfig?: GcsPrescriptionConfig | null;
    fetchImpl?: typeof fetch;
  } = {},
): Promise<PrescriptionMetadata & { storageBackend: PrescriptionStorageBackend; sha256: string; gcsObjectPath?: string }> {
  const inspection = inspectPrescriptionBuffer(buffer, extension);
  if (!inspection.valid) {
    throw new Error(inspection.error || 'Invalid prescription attachment.');
  }

  const safeExt = extension.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'bin';
  const filename = `${crypto.randomUUID()}.${safeExt}`;
  const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
  const encrypted = encryptPrescriptionBuffer(buffer);
  const gcsConfig = options.gcsConfig !== undefined ? options.gcsConfig : resolveGcsPrescriptionConfig();

  let storageBackend: PrescriptionStorageBackend = 'local-encrypted';
  let gcsObjectPath: string | undefined;

  // 1. Always write encrypted envelope to local private store as immediate failsafe (mode 0600)
  const prescriptionsDir = resolvePrescriptionsDir();
  ensureDir(prescriptionsDir);
  const targetPath = path.join(/*turbopackIgnore: true*/ prescriptionsDir, filename);
  fs.writeFileSync(/*turbopackIgnore: true*/ targetPath, encrypted, { mode: 0o600 });

  // 2. Upload encrypted envelope to private GCS bucket when configured
  if (gcsConfig) {
    const objectPath = `prescriptions/${filename}.enc`;
    try {
      await uploadPrescriptionToGcs(gcsConfig, objectPath, encrypted, options.fetchImpl);
      storageBackend = 'gcs-encrypted';
      gcsObjectPath = objectPath;
    } catch (err) {
      console.warn(
        '[PrescriptionStorage] GCS upload deferred; encrypted local copy retained:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  // 3. Record metadata & DPDP retention window in PostgreSQL `ops_prescriptions`
  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      const now = new Date();
      const expiresAt = new Date(now.getTime() + getPrescriptionRetentionDays() * 86_400_000);
      await pool.query(
        `INSERT INTO ops_prescriptions (
          filename, original_name, mime_type, size_bytes, sha256,
          storage_backend, gcs_object_path, encrypted, retention_expires_at, created_at
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,TRUE,$8,$9)
        ON CONFLICT (filename) DO NOTHING`,
        [
          filename,
          path.basename(originalName || filename).slice(0, 160),
          mimeType,
          buffer.length,
          sha256,
          storageBackend,
          gcsObjectPath ?? null,
          expiresAt.toISOString(),
          now.toISOString(),
        ],
      );
    } catch (err) {
      console.warn(
        '[PrescriptionStorage] PostgreSQL metadata insert deferred:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  return {
    filename,
    originalName: path.basename(originalName || filename).slice(0, 160),
    mimeType,
    sizeBytes: buffer.length,
    storageBackend,
    sha256,
    ...(gcsObjectPath ? { gcsObjectPath } : {}),
  };
}

export async function readPrescriptionDecryptedAsync(
  filename: string,
  options: {
    gcsConfig?: GcsPrescriptionConfig | null;
    fetchImpl?: typeof fetch;
  } = {},
): Promise<{
  buffer: Buffer;
  mimeType: string;
  filename: string;
  storageBackend: PrescriptionStorageBackend | 'legacy-plaintext';
} | null> {
  if (!filename || !SAFE_PRESCRIPTION_NAME_RE.test(filename)) return null;

  let dbObjectPath: string | null = null;
  let dbBackend: string | null = null;
  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureOpsSchema(pool);
      const res = await pool.query<{
        storage_backend: string;
        gcs_object_path: string | null;
        purged_at: string | null;
      }>(
        `SELECT storage_backend, gcs_object_path, purged_at FROM ops_prescriptions WHERE filename = $1 LIMIT 1`,
        [filename],
      );
      const row = res.rows[0];
      if (row?.purged_at) return null;
      if (row) {
        dbBackend = row.storage_backend;
        dbObjectPath = row.gcs_object_path;
      }
    } catch (err) {
      console.warn(
        '[PrescriptionStorage] PostgreSQL lookup deferred:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  const gcsConfig = options.gcsConfig !== undefined ? options.gcsConfig : resolveGcsPrescriptionConfig();
  const prescriptionsDir = resolvePrescriptionsDir();
  const resolvedDir = path.resolve(/*turbopackIgnore: true*/ prescriptionsDir);
  const resolvedPath = path.resolve(/*turbopackIgnore: true*/ prescriptionsDir, filename);

  let rawBuffer: Buffer | null = null;
  let resolvedBackend: PrescriptionStorageBackend | 'legacy-plaintext' = 'local-encrypted';

  // Prefer GCS if object exists remotely and config is present
  if (gcsConfig && (dbBackend === 'gcs-encrypted' || !fs.existsSync(/*turbopackIgnore: true*/ resolvedPath))) {
    const objectPath = dbObjectPath || `prescriptions/${filename}.enc`;
    try {
      rawBuffer = await downloadPrescriptionFromGcs(gcsConfig, objectPath, options.fetchImpl);
      if (rawBuffer) {
        resolvedBackend = 'gcs-encrypted';
      }
    } catch (err) {
      console.warn(
        '[PrescriptionStorage] GCS download failed; checking local copy:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  if (!rawBuffer) {
    if (!resolvedPath.startsWith(resolvedDir + path.sep)) return null;
    if (!fs.existsSync(/*turbopackIgnore: true*/ resolvedPath)) return null;
    rawBuffer = fs.readFileSync(/*turbopackIgnore: true*/ resolvedPath);
    resolvedBackend = isEncryptedPrescriptionEnvelope(rawBuffer)
      ? 'local-encrypted'
      : 'legacy-plaintext';
  }

  const buffer = decryptPrescriptionBuffer(rawBuffer);
  return {
    buffer,
    mimeType: getMimeTypeForFilename(filename),
    filename,
    storageBackend: resolvedBackend,
  };
}
