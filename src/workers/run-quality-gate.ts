/**
 * PM2 background worker: `run-quality-gate`.
 * Thin runner calling `evaluatePublishedPageQuality` from `src/lib/pseo/quality-gate.ts`
 * under a PostgreSQL advisory lock (with atomic lockfile fallback), and batching
 * `/api/revalidate` tag payloads in chunks of 100.
 *
 *   - Default mode: `report-only` (writes verdicts to `data/page-status.json`; live pages stay `published`).
 *   - `--enforce`: flips `mode` to `enforce` (`draft` -> 404, `removed` -> 410).
 *   - `--dry-run`: prints summary only without touching disk or calling `/api/revalidate`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { listAllPages } from '@/lib/queries/published-pages';
import { evaluatePublishedPageQuality, QUALITY_GATE_VERSION } from '@/lib/pseo/quality-gate';
import { listPartners } from '@/lib/pseo/partner-coverage';
import {
  getPageStatusFilePath,
  readPageStatusFile,
  type PageStatusEntry,
  type PageStatusFile,
} from '@/lib/pseo/route-action-cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { postRevalidateTagsBatched, withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';

export const QUALITY_GATE_LOCK_NAME = 'henotic:worker:run-quality-gate';

async function notifyRevalidate(affectedTags: string[]): Promise<void> {
  const siteUrl = (process.env.INTERNAL_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '');
  const secret = process.env.REVALIDATION_SECRET;
  if (!siteUrl || !secret) return;
  try {
    const res = await postRevalidateTagsBatched(affectedTags, {
      siteUrl,
      secret,
      chunkSize: 100,
    });
    console.log(
      `[run-quality-gate] Revalidated ${res.totalTags} tag(s) across ${res.batchesSent} batch(es): ${res.statuses.join(',')}`,
    );
  } catch (err) {
    console.warn('[run-quality-gate] Revalidate webhook failed:', err);
  }
}

export async function runQualityGate(options: { dryRun?: boolean; enforce?: boolean } = {}) {
  const dryRun = options.dryRun ?? process.argv.includes('--dry-run');
  const enforce = options.enforce ?? process.argv.includes('--enforce');
  const mode: PageStatusFile['mode'] = enforce ? 'enforce' : 'report-only';

  return withWorkerAdvisoryLock(QUALITY_GATE_LOCK_NAME, async () => {
    const existing = readPageStatusFile();
    const pages = listAllPages();
    const partnerPins = new Set(listPartners().map((p) => p.pincode).filter(Boolean));
    const verdicts: Record<string, PageStatusEntry> = {};
    const removedSet = new Set<string>(existing.removed);
    const failedRuleCounts: Record<string, number> = {};
    const byCategory: Record<string, { pass: number; fail: number; total: number }> = {};
    const unmappedPinMap = new Map<
      string,
      { pincode: string; region: string; sampleLocalities: Set<string>; failedRoutes: number }
    >();
    const affectedTags = new Set<string>(['sitemaps', 'route-status', 'published-pages']);
    const nowIso = new Date().toISOString();
    let passed = 0;
    let failed = 0;
    let demotedToRemoved = 0;

    for (const record of pages) {
      const prev = existing.pages[record.path];
      const v = evaluatePublishedPageQuality(record);
      const catStat = byCategory[record.category] ?? { pass: 0, fail: 0, total: 0 };
      catStat.total++;
      if (v.pass) {
        passed++;
        catStat.pass++;
        if (prev && prev.status !== 'published' && record.service) {
          affectedTags.add(CACHE_TAGS.service(record.service));
        }
      } else {
        failed++;
        catStat.fail++;
        for (const r of v.failedRules) {
          failedRuleCounts[r] = (failedRuleCounts[r] ?? 0) + 1;
        }
        if (v.failedRules.includes('active-partner') && record.pincode) {
          const pins = record.pincode.match(/\b\d{6}\b/g) ?? [];
          if (pins.length > 0 && !pins.some((pin) => partnerPins.has(pin))) {
            const primaryPin = pins[0];
            if (primaryPin) {
              const entry = unmappedPinMap.get(primaryPin) ?? {
                pincode: primaryPin,
                region: record.region || 'unknown',
                sampleLocalities: new Set<string>(),
                failedRoutes: 0,
              };
              if (record.location && entry.sampleLocalities.size < 5) {
                entry.sampleLocalities.add(record.location);
              }
              entry.failedRoutes++;
              unmappedPinMap.set(primaryPin, entry);
            }
          }
        }
        if (record.service && (!prev || prev.status !== v.status)) {
          affectedTags.add(CACHE_TAGS.service(record.service));
        }
        if (prev?.wasEverPublished) {
          demotedToRemoved++;
          if (enforce) removedSet.add(record.path);
          verdicts[v.path] = {
            status: 'removed',
            wasEverPublished: true,
            removalReason: 'quality_gate_failed',
            failedRules: v.failedRules,
            lastQualityCheckAt: nowIso,
          };
        } else {
          verdicts[v.path] = {
            status: v.status,
            wasEverPublished: false,
            failedRules: v.failedRules,
            lastQualityCheckAt: nowIso,
          };
        }
      }
      byCategory[record.category] = catStat;
    }

    const topUnmappedPincodes = [...unmappedPinMap.values()]
      .sort((a, b) => b.failedRoutes - a.failedRoutes)
      .slice(0, 25)
      .map((entry) => ({
        pincode: entry.pincode,
        region: entry.region,
        failedRoutes: entry.failedRoutes,
        sampleLocalities: [...entry.sampleLocalities],
      }));

    const summary = {
      mode,
      dryRun,
      gateVersion: QUALITY_GATE_VERSION,
      enforceModeReady: failed === 0,
      totalEvaluated: pages.length,
      passed,
      failed,
      demotedToRemoved,
      preservedRemovedCount: existing.removed.length,
      affectedTagCount: affectedTags.size,
      unmappedPinCount: unmappedPinMap.size,
      failedRuleCounts,
    };
    console.log(JSON.stringify(summary, null, 2));

    if (dryRun) {
      console.log('[run-quality-gate] Dry run complete — no file written.');
      return summary;
    }

    // Keep proxy.ts's page-status.json lean (< 2 KB) in report-only mode while storing
    // full verdict diagnostics in quality-gate-report.json.
    const nextFile: PageStatusFile = {
      mode,
      generatedAt: nowIso,
      pages: enforce ? verdicts : {},
      removed: [...removedSet],
    };

    const outPath = getPageStatusFilePath();
    const outDir = path.dirname(outPath);
    fs.mkdirSync(/*turbopackIgnore: true*/ outDir, { recursive: true });
    fs.writeFileSync(/*turbopackIgnore: true*/ outPath, JSON.stringify(nextFile, null, 2), 'utf8');
    console.log(`[run-quality-gate] Wrote ${outPath} (mode=${mode})`);

    const reportPath = path.join(outDir, 'quality-gate-report.json');
    const reportPayload = {
      generatedAt: nowIso,
      ...summary,
      partnerCoverageGapSummary: {
        unmappedPinCount: unmappedPinMap.size,
        byCategory,
        topUnmappedPincodes,
      },
      failedPathsCount: Object.keys(verdicts).length,
      sampleFailedPaths: Object.entries(verdicts)
        .slice(0, 100)
        .map(([p, entry]) => ({ path: p, status: entry.status, failedRules: entry.failedRules })),
    };
    fs.writeFileSync(/*turbopackIgnore: true*/ reportPath, JSON.stringify(reportPayload, null, 2), 'utf8');
    console.log(`[run-quality-gate] Wrote ${reportPath}`);

    await notifyRevalidate([...affectedTags]);
    return summary;
  });
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  runQualityGate()
    .then((outcome) => {
      if (!outcome.acquired) {
        console.log('[run-quality-gate] Skipped — another run holds the advisory lock.');
      }
      process.exit(0);
    })
    .catch((err) => {
      console.error('[run-quality-gate] Fatal error:', err);
      process.exit(1);
    });
}
