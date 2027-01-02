/**
 * Scheduled outbound webhook retry worker: `retry-webhooks`.
 * Re-attempts due `pending` / `retrying` signed webhook deliveries using exponential backoff.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { processWebhookRetryQueue } from '@/lib/webhook/outbound-dispatcher';
import { withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';

export const RETRY_WEBHOOKS_LOCK_NAME = 'henotic:worker:retry-webhooks';

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  withWorkerAdvisoryLock(RETRY_WEBHOOKS_LOCK_NAME, () => processWebhookRetryQueue())
    .then((outcome) => {
      if (!outcome.acquired) {
        console.log('[retry-webhooks] Skipped — another run holds the advisory lock.');
      } else {
        console.log(JSON.stringify(outcome.result, null, 2));
      }
      process.exit(0);
    })
    .catch((err) => {
      console.error('[retry-webhooks] Fatal error:', err);
      process.exit(1);
    });
}
