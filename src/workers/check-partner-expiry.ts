/**
 * PM2 background worker: `check-partner-expiry`.
 * Scans active partner / PartnerServices verifications aged 75–89 days (15-day warning
 * window before the 90-day quality-gate auto-unpublish / `410` threshold) under an
 * advisory lock, writes `data/partner-expiry-report.json`, and optionally dispatches
 * `PARTNER_EXPIRY_ALERT_WEBHOOK_URL`.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  scanExpiringPartnerVerifications,
  writePartnerExpiryReport,
} from '@/lib/pseo/partner-expiry';
import { withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';

export const PARTNER_EXPIRY_LOCK_NAME = 'henotic:worker:check-partner-expiry';

export async function runPartnerExpiryCheck(options: { dryRun?: boolean; now?: Date } = {}) {
  const dryRun = options.dryRun ?? process.argv.includes('--dry-run');

  return withWorkerAdvisoryLock(PARTNER_EXPIRY_LOCK_NAME, async () => {
    const report = scanExpiringPartnerVerifications(undefined, options.now);

    console.log(
      JSON.stringify(
        {
          mode: dryRun ? 'dry-run' : 'write',
          scannedAt: report.scannedAt,
          totalActivePartners: report.totalActivePartners,
          healthyCount: report.healthyCount,
          expiringSoonCount: report.expiringSoon.length,
          expiredCount: report.expired.length,
          warningWindowDays: report.warningWindowDays,
        },
        null,
        2,
      ),
    );

    if (!dryRun) {
      const outPath = writePartnerExpiryReport(report);
      console.log(`[check-partner-expiry] Wrote ${outPath}`);

      const webhookUrl = (process.env.PARTNER_EXPIRY_ALERT_WEBHOOK_URL || '').trim();
      if (webhookUrl && (report.expiringSoon.length > 0 || report.expired.length > 0)) {
        try {
          const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ event: 'partner_verification.expiring', ...report }),
            signal: AbortSignal.timeout(5000),
          });
          console.log(`[check-partner-expiry] Alert webhook responded ${res.status}`);
        } catch (err) {
          console.warn(
            '[check-partner-expiry] Alert webhook failed:',
            err instanceof Error ? err.message : String(err),
          );
        }
      }
    }

    return report;
  });
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  runPartnerExpiryCheck()
    .then((outcome) => {
      if (!outcome.acquired) {
        console.log('[check-partner-expiry] Skipped — another run holds the advisory lock.');
      }
      process.exit(0);
    })
    .catch((err) => {
      console.error('[check-partner-expiry] Fatal error:', err);
      process.exit(1);
    });
}
