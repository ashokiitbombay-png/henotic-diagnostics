/**
 * PM2 background worker: `run-quality-gate`.
 * Thin runner calling `evaluatePublishedPageQuality` from `src/lib/pseo/quality-gate.ts`
 * under a PostgreSQL advisory lock (with atomic lockfile fallback), and batching
 * `/api/revalidate` tag payloads in chunks of 100.
 *
 *   - Default mode: `report-only` (writes verdicts to `data/page-status.json`; live pages stay `published`).
 *   - `--source=auto|payload|static`: hydrates verified partners / partner-services from Payload CMS.
 *   - `--write-snapshot`: saves hydrated Payload overlay to `data/verified-partner-coverage.json`.
 *   - `--enforce`: flips `mode` to `enforce` (`draft` -> 404, `removed` -> 410). Safety interlock
 *     blocks accidental enforcement when `failed > 0` unless `--allow-draft-demotions` is passed.
 *   - `--dry-run`: prints summary only without touching disk or calling `/api/revalidate`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { listAllPages } from '@/lib/queries/published-pages';
import { evaluatePublishedPageQuality, QUALITY_GATE_VERSION } from '@/lib/pseo/quality-gate';
import { listAllConfirmedPincodes } from '@/lib/pseo/partner-coverage';
import {
  hydratePartnerCoverageFromPayload,
  type PartnerCoverageSource,
} from '@/lib/pseo/payload-partners';
import {
  getPageStatusFilePath,
  readPageStatusFile,
  type PageStatusEntry,
  type PageStatusFile,
} from '@/lib/pseo/route-action-cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { postRevalidateTagsBatched, withWorkerAdvisoryLock } from '@/lib/pseo/worker-lock';

export const QUALITY_GATE_LOCK_NAME = 'henotic:worker:run-quality-gate';

function parseSourceFlag(argv: readonly string[]): PartnerCoverageSource {
  const flag = argv.find((a) => a.startsWith('--source='));
  const val = flag ? flag.slice('--source='.length).trim().toLowerCase() : 'auto';
  if (val === 'payload' || val === 'static' || val === 'auto') return val;
  throw new Error(`Invalid --source value "${val}". Expected auto, payload, or static.`);
}

function parseEnforceCategoriesFlag(argv: readonly string[]): string[] {
  const flag = argv.find((a) => a.startsWith('--enforce-categories='));
  if (!flag) return [];
  const raw = flag.slice('--enforce-categories='.length);
  return [
    ...new Set(
      raw
        .split(',')
        .map((c) => c.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];
}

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

export async function runQualityGate(
  options: {
    dryRun?: boolean;
    enforce?: boolean;
    enforceCategories?: string[];
    source?: PartnerCoverageSource;
    writeSnapshot?: boolean;
    allowDraftDemotions?: boolean;
  } = {},
) {
  const dryRun = options.dryRun ?? process.argv.includes('--dry-run');
  const enforce = options.enforce ?? process.argv.includes('--enforce');
  const enforceCategories = [
    ...new Set(
      (options.enforceCategories ?? parseEnforceCategoriesFlag(process.argv))
        .map((c) => c.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];
  const scopedEnforceSet = new Set(enforceCategories);
  const source = options.source ?? parseSourceFlag(process.argv);
  const writeSnapshot = options.writeSnapshot ?? process.argv.includes('--write-snapshot');
  const allowDraftDemotions =
    options.allowDraftDemotions ?? process.argv.includes('--allow-draft-demotions');
  const mode: PageStatusFile['mode'] = enforce ? 'enforce' : 'report-only';

  return withWorkerAdvisoryLock(QUALITY_GATE_LOCK_NAME, async () => {
    const hydration = await hydratePartnerCoverageFromPayload({ source, writeSnapshot });
    const existing = readPageStatusFile();
    const pages = listAllPages();
    const partnerPins = listAllConfirmedPincodes();
    const verdicts: Record<string, PageStatusEntry> = {};
    const scopedVerdicts: Record<string, PageStatusEntry> = {};
    const removedSet = new Set<string>(existing.removed);
    const failedRuleCounts: Record<string, number> = {};
    const byCategory: Record<string, { pass: number; fail: number; total: number }> = {};
    const unmappedPinMap = new Map<
      string,
      { pincode: string; region: string; sampleLocalities: Set<string>; failedRoutes: number }
    >();
    const modalityGapPinMap = new Map<
      string,
      { pincode: string; region: string; missingCategories: Set<string>; failedRoutes: number }
    >();
    const affectedTags = new Set<string>(['sitemaps', 'route-status', 'published-pages']);
    const nowIso = new Date().toISOString();
    let passed = 0;
    let failed = 0;
    let scopedFailedCount = 0;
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
          if (pins.length > 0) {
            const primaryPin = pins[0];
            if (!pins.some((pin) => partnerPins.has(pin))) {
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
            } else if (primaryPin) {
              const gapEntry = modalityGapPinMap.get(primaryPin) ?? {
                pincode: primaryPin,
                region: record.region || 'unknown',
                missingCategories: new Set<string>(),
                failedRoutes: 0,
              };
              gapEntry.missingCategories.add(record.category);
              gapEntry.failedRoutes++;
              modalityGapPinMap.set(primaryPin, gapEntry);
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
        if (scopedEnforceSet.has(record.category.toLowerCase())) {
          scopedFailedCount++;
          scopedVerdicts[v.path] = verdicts[v.path];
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

    const topModalityGapPincodes = [...modalityGapPinMap.values()]
      .sort((a, b) => b.failedRoutes - a.failedRoutes)
      .slice(0, 25)
      .map((entry) => ({
        pincode: entry.pincode,
        region: entry.region,
        failedRoutes: entry.failedRoutes,
        missingCategories: [...entry.missingCategories].sort(),
      }));

    const summary = {
      mode,
      enforcedCategories: [...scopedEnforceSet],
      dryRun,
      gateVersion: QUALITY_GATE_VERSION,
      coverageSource: hydration.source,
      coverageStats: hydration.stats,
      enforceModeReady: failed === 0,
      totalEvaluated: pages.length,
      passed,
      failed,
      demotedToRemoved,
      preservedRemovedCount: existing.removed.length,
      affectedTagCount: affectedTags.size,
      unmappedPinCount: unmappedPinMap.size,
      modalityGapPinCount: modalityGapPinMap.size,
      failedRuleCounts,
    };
    console.log(JSON.stringify(summary, null, 2));

    if (enforce && failed > 0 && !allowDraftDemotions) {
      throw new Error(
        `Refusing to enable --enforce while ${failed} route(s) fail quality gate ` +
          `(${unmappedPinMap.size} unmapped PINs, ${modalityGapPinMap.size} modality-gap PINs). ` +
          `Onboard verified coverage in Payload CMS first, or explicitly pass ` +
          `--enforce --allow-draft-demotions after business sign-off.`,
      );
    }

    if (!enforce && scopedEnforceSet.size > 0 && scopedFailedCount > 0 && !allowDraftDemotions) {
      throw new Error(
        `Refusing to enable --enforce-categories=${[...scopedEnforceSet].join(',')} while ` +
          `${scopedFailedCount} scoped route(s) fail quality gate. Resolve coverage gaps first ` +
          `or explicitly pass --allow-draft-demotions after business sign-off.`,
      );
    }

    if (dryRun) {
      console.log('[run-quality-gate] Dry run complete — no file written.');
      return summary;
    }

    // Keep proxy.ts's page-status.json lean (< 2 KB) in pure report-only mode while storing
    // scoped or full verdict entries when enforcement is active.
    const nextFile: PageStatusFile = {
      mode,
      generatedAt: nowIso,
      ...(scopedEnforceSet.size > 0 ? { enforcedCategories: [...scopedEnforceSet] } : {}),
      pages: enforce ? verdicts : scopedEnforceSet.size > 0 ? scopedVerdicts : {},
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
        modalityGapPinCount: modalityGapPinMap.size,
        byCategory,
        topUnmappedPincodes,
        topModalityGapPincodes,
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
