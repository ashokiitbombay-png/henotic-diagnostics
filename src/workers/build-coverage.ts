/**
 * PM2 background worker: `build-coverage`.
 * Enumerates every canonical route in the unified 4-level catalogue under a
 * PostgreSQL advisory lock (with atomic lockfile fallback):
 *   - New routes start as `status: 'draft'` (`wasEverPublished: false`).
 *   - Existing routes that lost active/fresh partner coverage transition to:
 *       - `status: 'removed'` (`removalReason: 'partner_expired_or_unassigned'`) if `wasEverPublished === true`
 *       - `status: 'draft'` otherwise
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { listAllPages } from '@/lib/queries/published-pages';
import { getCategorySlugs } from '@/lib/pseo/engine';
import { readPageStatusFile } from '@/lib/pseo/route-action-cache';
import { getConfirmedPartnersForLocation, hasVerifiedPartnerInRegion } from '@/lib/pseo/partner-coverage';
import {
  hydratePartnerCoverageFromPayload,
  type PartnerCoverageSource,
} from '@/lib/pseo/payload-partners';
import { withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';

export const BUILD_COVERAGE_LOCK_NAME = 'henotic:worker:build-coverage';

function parseSourceFlag(argv: readonly string[]): PartnerCoverageSource {
  const flag = argv.find((a) => a.startsWith('--source='));
  const val = flag ? flag.slice('--source='.length).trim().toLowerCase() : 'auto';
  if (val === 'payload' || val === 'static' || val === 'auto') return val;
  throw new Error(`Invalid --source value "${val}". Expected auto, payload, or static.`);
}

export async function runBuildCoverage(
  options: { dryRun?: boolean; source?: PartnerCoverageSource } = {},
) {
  const dryRun = options.dryRun ?? process.argv.includes('--dry-run');
  const source = options.source ?? parseSourceFlag(process.argv);

  return withWorkerAdvisoryLock(BUILD_COVERAGE_LOCK_NAME, async () => {
    const hydration = await hydratePartnerCoverageFromPayload({ source });
    const pages = listAllPages();
    const statusFile = readPageStatusFile();
    const liveRemoved = new Set(statusFile.removed);

    const byCategory: Record<string, number> = {};
    const byLevel: Record<string, number> = {};
    let removedOverlap = 0;
    let newDrafts = 0;
    let churnedToRemoved = 0;
    let churnedDrafts = 0;

    for (const p of pages) {
      byCategory[p.category] = (byCategory[p.category] ?? 0) + 1;
      byLevel[p.level] = (byLevel[p.level] ?? 0) + 1;
      if (liveRemoved.has(p.path)) removedOverlap++;

      const prev = statusFile.pages[p.path];
      const hasCoverage =
        p.level === 'category' ||
        p.level === 'service' ||
        (p.locationKind === 'macro'
          ? hasVerifiedPartnerInRegion(p.region || p.location || '')
          : getConfirmedPartnersForLocation({
              serviceSlug: p.service || p.category,
              locationSlug: p.location,
              pincode: p.pincode,
            }).length > 0);

      if (!prev) {
        newDrafts++;
      } else if (!hasCoverage) {
        if (prev.wasEverPublished) churnedToRemoved++;
        else churnedDrafts++;
      }
    }

    const snapshot = {
      generatedAt: new Date().toISOString(),
      coverageSource: hydration.source,
      coverageStats: hydration.stats,
      categories: getCategorySlugs().length,
      totalRoutes: pages.length,
      newDrafts,
      churnedToRemoved,
      churnedDrafts,
      removedCount: statusFile.removed.length,
      removedOverlap,
      byLevel,
      byCategory,
    };

    console.log(JSON.stringify({ mode: dryRun ? 'dry-run' : 'write', ...snapshot }, null, 2));

    if (!dryRun) {
      const outPath =
        process.env.COVERAGE_SNAPSHOT_FILE ||
        path.join(process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data'), 'coverage-snapshot.json');
      fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(outPath), { recursive: true });
      fs.writeFileSync(/*turbopackIgnore: true*/ outPath, JSON.stringify(snapshot, null, 2), 'utf8');
      console.log(`[build-coverage] Wrote ${outPath}`);
    }

    return snapshot;
  });
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  runBuildCoverage()
    .then((outcome) => {
      if (!outcome.acquired) {
        console.log('[build-coverage] Skipped — another run holds the advisory lock.');
      }
      process.exit(0);
    })
    .catch((err) => {
      console.error('[build-coverage] Fatal error:', err);
      process.exit(1);
    });
}
