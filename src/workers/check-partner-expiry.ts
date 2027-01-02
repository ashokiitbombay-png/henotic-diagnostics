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
import {
  hydratePartnerCoverageFromPayload,
  type PartnerCoverageSource,
} from '@/lib/pseo/payload-partners';
import { withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';
import { isValidHttpWebhookUrl } from '@/lib/config/integrations';
import { dispatchSignedWebhook } from '@/lib/webhook/outbound-dispatcher';

export const PARTNER_EXPIRY_LOCK_NAME = 'henotic:worker:check-partner-expiry';

function parseSourceFlag(argv: readonly string[]): PartnerCoverageSource {
  const flag = argv.find((a) => a.startsWith('--source='));
  const val = flag ? flag.slice('--source='.length).trim().toLowerCase() : 'auto';
  if (val === 'payload' || val === 'static' || val === 'auto') return val;
  throw new Error(`Invalid --source value "${val}". Expected auto, payload, or static.`);
}

export async function runPartnerExpiryCheck(
  options: { dryRun?: boolean; now?: Date; source?: PartnerCoverageSource } = {},
) {
  const dryRun = options.dryRun ?? process.argv.includes('--dry-run');
  const source = options.source ?? parseSourceFlag(process.argv);

  return withWorkerAdvisoryLock(PARTNER_EXPIRY_LOCK_NAME, async () => {
    const hydration = await hydratePartnerCoverageFromPayload({ source });
    const report = scanExpiringPartnerVerifications(undefined, options.now);

    console.log(
      JSON.stringify(
        {
          mode: dryRun ? 'dry-run' : 'write',
          coverageSource: hydration.source,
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
      if (isValidHttpWebhookUrl(webhookUrl) && (report.expiringSoon.length > 0 || report.expired.length > 0)) {
        try {
          const outcome = await dispatchSignedWebhook({
            eventType: 'partner_verification.expiring',
            targetUrl: webhookUrl,
            payload: { event: 'partner_verification.expiring', ...report },
          });
          console.log(
            `[check-partner-expiry] Alert webhook status=${outcome.delivery?.status ?? 'skipped'} http=${outcome.delivery?.lastHttpStatus ?? 'n/a'}`,
          );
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
