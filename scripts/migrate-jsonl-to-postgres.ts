/**
 * Idempotent JSONL → PostgreSQL (`ops_*` tables) migration script.
 * Backfills leads, payments, newsletter inquiries, staff audit logs, and
 * existing local prescription file metadata without touching Payload CMS tables.
 *
 * SAFE BY DEFAULT: runs as DRY RUN. Pass `--apply` to write to PostgreSQL.
 *
 * Usage:
 *   npm run db:migrate-ops          # dry run
 *   npm run db:migrate-ops -- --apply
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ensureOpsSchema, getPostgresPool } from '../src/lib/db/postgres';
import {
  getAllMergedLeads,
  getLeadDataPaths,
  getStoredInquiries,
  getStoredPayments,
  upsertInquiryToPostgres,
  upsertLeadToPostgres,
  upsertPaymentToPostgres,
} from '../src/lib/leads/lead-service';
import {
  insertStaffAuditLogToPostgres,
  readStaffAuditLogs,
} from '../src/lib/leads/audit-log';
import { getPrescriptionRetentionDays } from '../src/lib/leads/prescription-storage';

const APPLY = process.argv.includes('--apply');

function getMimeType(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.pdf') return 'application/pdf';
  return 'application/octet-stream';
}

async function main() {
  const { dataDir, prescriptionsDir } = getLeadDataPaths();
  const leads = getAllMergedLeads();
  const payments = getStoredPayments(100_000);
  const inquiries = getStoredInquiries(100_000);
  const auditLogs = readStaffAuditLogs(100_000);
  const rxFiles = fs.existsSync(prescriptionsDir)
    ? fs.readdirSync(prescriptionsDir, { withFileTypes: true }).filter((e) => e.isFile())
    : [];

  console.log(
    `Migration source: ${dataDir}  mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`,
  );
  console.log(
    JSON.stringify(
      {
        leadsFound: leads.length,
        paymentsFound: payments.length,
        inquiriesFound: inquiries.length,
        auditLogsFound: auditLogs.length,
        prescriptionsFound: rxFiles.length,
      },
      null,
      2,
    ),
  );

  if (!APPLY) {
    console.log('Dry run complete. Re-run with --apply to migrate into PostgreSQL ops_* tables.');
    return;
  }

  const pool = getPostgresPool();
  if (!pool) {
    console.error('✖ DATABASE_URL is not configured for PostgreSQL. Aborting.');
    process.exit(1);
  }

  await ensureOpsSchema(pool);

  let leadsMigrated = 0;
  for (const lead of leads) {
    if (await upsertLeadToPostgres(lead)) leadsMigrated++;
  }

  let paymentsMigrated = 0;
  for (const payment of payments) {
    if (await upsertPaymentToPostgres(payment)) paymentsMigrated++;
  }

  let inquiriesMigrated = 0;
  for (const inquiry of inquiries) {
    if (await upsertInquiryToPostgres(inquiry)) inquiriesMigrated++;
  }

  let auditMigrated = 0;
  for (const entry of auditLogs) {
    if (await insertStaffAuditLogToPostgres(entry)) auditMigrated++;
  }

  let rxMigrated = 0;
  const retentionMs = getPrescriptionRetentionDays() * 86_400_000;
  for (const entry of rxFiles) {
    const fullPath = path.join(prescriptionsDir, entry.name);
    const buf = fs.readFileSync(fullPath);
    const st = fs.statSync(fullPath);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    const createdAt = new Date(st.mtimeMs);
    const expiresAt = new Date(st.mtimeMs + retentionMs);
    const encrypted = buf.subarray(0, 14).toString('ascii') === 'HENOTIC_RX_V1\0';
    await pool.query(
      `INSERT INTO ops_prescriptions (
        filename, original_name, mime_type, size_bytes, sha256,
        storage_backend, gcs_object_path, encrypted, retention_expires_at, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,NULL,$7,$8,$9)
      ON CONFLICT (filename) DO NOTHING`,
      [
        entry.name,
        entry.name,
        getMimeType(entry.name),
        buf.length,
        sha256,
        encrypted ? 'local-encrypted' : 'legacy-plaintext',
        encrypted,
        expiresAt.toISOString(),
        createdAt.toISOString(),
      ],
    );
    rxMigrated++;
  }

  const countRows = await Promise.all([
    pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM ops_leads'),
    pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM ops_payments'),
    pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM ops_inquiries'),
    pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM ops_staff_audit_logs'),
    pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM ops_prescriptions'),
  ]);

  console.log(
    JSON.stringify(
      {
        migrated: {
          leads: leadsMigrated,
          payments: paymentsMigrated,
          inquiries: inquiriesMigrated,
          auditLogs: auditMigrated,
          prescriptions: rxMigrated,
        },
        postgresTotals: {
          ops_leads: Number(countRows[0].rows[0]?.count ?? 0),
          ops_payments: Number(countRows[1].rows[0]?.count ?? 0),
          ops_inquiries: Number(countRows[2].rows[0]?.count ?? 0),
          ops_staff_audit_logs: Number(countRows[3].rows[0]?.count ?? 0),
          ops_prescriptions: Number(countRows[4].rows[0]?.count ?? 0),
        },
      },
      null,
      2,
    ),
  );

  if (typeof pool.end === 'function') {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
