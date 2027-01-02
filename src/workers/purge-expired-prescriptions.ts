/**
 * Nightly DPDP retention purge worker: `purge-expired-prescriptions`.
 * Deletes expired encrypted prescription files (`retention_expires_at <= NOW()` in
 * `ops_prescriptions` or local files older than `PRESCRIPTION_RETENTION_DAYS`, default 90d)
 * from private GCS and local disk, marking `purged_at = NOW()` in PostgreSQL.
 *
 * SAFE BY DEFAULT: runs as dry-run unless `--apply` is passed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ensureOpsSchema, getPostgresPool } from '@/lib/db/postgres';
import { getLeadDataPaths } from '@/lib/leads/lead-service';
import {
  deletePrescriptionFromGcs,
  getPrescriptionRetentionDays,
  resolveGcsPrescriptionConfig,
  type GcsPrescriptionConfig,
} from '@/lib/leads/prescription-storage';
import { withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';

export const PURGE_PRESCRIPTIONS_LOCK_NAME = 'henotic:worker:purge-expired-prescriptions';

export interface PurgeExpiredPrescriptionsSummary {
  mode: 'dry-run' | 'apply';
  retentionDays: number;
  cutoffIso: string;
  dbExpiredCount: number;
  localExpiredCount: number;
  gcsDeletedCount: number;
  localDeletedCount: number;
  dbMarkedPurgedCount: number;
  errors: string[];
}

export async function runPurgeExpiredPrescriptions(
  options: {
    apply?: boolean;
    now?: Date;
    retentionDays?: number;
    gcsConfig?: GcsPrescriptionConfig | null;
    fetchImpl?: typeof fetch;
  } = {},
): Promise<PurgeExpiredPrescriptionsSummary> {
  const apply = options.apply ?? process.argv.includes('--apply');
  const retentionDays = options.retentionDays ?? getPrescriptionRetentionDays();
  const now = options.now ?? new Date();
  const cutoffMs = now.getTime() - retentionDays * 86_400_000;
  const cutoffIso = new Date(cutoffMs).toISOString();
  const gcsConfig = options.gcsConfig !== undefined ? options.gcsConfig : resolveGcsPrescriptionConfig();
  const { prescriptionsDir } = getLeadDataPaths();

  const summary: PurgeExpiredPrescriptionsSummary = {
    mode: apply ? 'apply' : 'dry-run',
    retentionDays,
    cutoffIso,
    dbExpiredCount: 0,
    localExpiredCount: 0,
    gcsDeletedCount: 0,
    localDeletedCount: 0,
    dbMarkedPurgedCount: 0,
    errors: [],
  };

  const handledFilenames = new Set<string>();

  // 1. Expired rows tracked in PostgreSQL `ops_prescriptions`
  const pool = getPostgresPool();
  if (pool) {
    await ensureOpsSchema(pool);
    const res = await pool.query<{
      filename: string;
      gcs_object_path: string | null;
    }>(
      `SELECT filename, gcs_object_path
       FROM ops_prescriptions
       WHERE purged_at IS NULL
         AND retention_expires_at IS NOT NULL
         AND retention_expires_at <= $1`,
      [now.toISOString()],
    );

    summary.dbExpiredCount = res.rows.length;
    for (const row of res.rows) {
      handledFilenames.add(row.filename);
      if (!apply) continue;

      try {
        if (row.gcs_object_path && gcsConfig) {
          const deleted = await deletePrescriptionFromGcs(
            gcsConfig,
            row.gcs_object_path,
            options.fetchImpl,
          );
          if (deleted) summary.gcsDeletedCount++;
        }

        const localPath = path.join(/*turbopackIgnore: true*/ prescriptionsDir, path.basename(row.filename));
        if (fs.existsSync(/*turbopackIgnore: true*/ localPath)) {
          fs.unlinkSync(/*turbopackIgnore: true*/ localPath);
          summary.localDeletedCount++;
        }

        await pool.query(
          `UPDATE ops_prescriptions SET purged_at = $2 WHERE filename = $1`,
          [row.filename, now.toISOString()],
        );
        summary.dbMarkedPurgedCount++;
      } catch (err) {
        summary.errors.push(
          `${row.filename}: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }
  }

  // 2. Orphan local files older than retention window (not yet purged above)
  if (fs.existsSync(/*turbopackIgnore: true*/ prescriptionsDir)) {
    for (const entry of fs.readdirSync(/*turbopackIgnore: true*/ prescriptionsDir, { withFileTypes: true })) {
      if (!entry.isFile() || handledFilenames.has(entry.name)) continue;
      const fullPath = path.join(/*turbopackIgnore: true*/ prescriptionsDir, entry.name);
      try {
        const st = fs.statSync(/*turbopackIgnore: true*/ fullPath);
        if (st.mtimeMs <= cutoffMs) {
          summary.localExpiredCount++;
          if (apply) {
            fs.unlinkSync(/*turbopackIgnore: true*/ fullPath);
            summary.localDeletedCount++;
          }
        }
      } catch (err) {
        summary.errors.push(
          `${entry.name}: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }
  }

  console.log(JSON.stringify(summary, null, 2));
  return summary;
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  withWorkerAdvisoryLock(PURGE_PRESCRIPTIONS_LOCK_NAME, () => runPurgeExpiredPrescriptions())
    .then((outcome) => {
      if (!outcome.acquired) {
        console.log('[purge-expired-prescriptions] Skipped — another run holds the advisory lock.');
      }
      process.exit(0);
    })
    .catch((err) => {
      console.error('[purge-expired-prescriptions] Fatal error:', err);
      process.exit(1);
    });
}
