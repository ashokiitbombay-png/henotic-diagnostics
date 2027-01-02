import fs from 'node:fs';
import path from 'node:path';
import { readPageStatusFile, type PageStatusFile } from '@/lib/pseo/route-action-cache';

const STALE_THRESHOLD_HOURS = 36;

export interface SafeEnforcementDecision {
  allowed: boolean;
  reason?: string;
}

export interface PseoOpsSnapshot {
  dataDir: string;
  qualityGate: {
    mode: PageStatusFile['mode'];
    generatedAt: string | null;
    ageHours: number | null;
    stale: boolean;
    totalEvaluated: number;
    publishedCount: number;
    draftCount: number;
    removedCount: number;
    failedRuleCounts: Record<string, number>;
    sampleFailedPaths: Array<{ path: string; status: string; failedRules: string[] }>;
  };
  coverage: {
    generatedAt: string | null;
    ageHours: number | null;
    stale: boolean;
    coverageSource: string | null;
    categories: number;
    totalRoutes: number;
    newDrafts: number;
    churnedToRemoved: number;
    byLevel: Record<string, number>;
  } | null;
  partnerExpiry: {
    scannedAt: string | null;
    expiringSoonCount: number;
    expiredCount: number;
  } | null;
  enforcementReadiness: {
    readyToEnforce: boolean;
    blockingReasons: string[];
  };
}

/** Resolves the operational data directory (`LEAD_DATA_DIR` or `./data`). */
export function resolveOpsDataDir(): string {
  const configured = (process.env.LEAD_DATA_DIR || '').trim();
  return configured ? path.resolve(configured) : path.join(process.cwd(), 'data');
}

function readJsonSafe<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch {
    return null;
  }
}

function computeAgeHours(isoOrNull?: string | null): number | null {
  if (!isoOrNull) return null;
  const ms = new Date(isoOrNull).getTime();
  if (!Number.isFinite(ms)) return null;
  return Math.max(0, Math.round(((Date.now() - ms) / 3600_000) * 10) / 10);
}

/**
 * Safety interlock preventing accidental `--enforce` demotion of live routes to 404
 * when draft failures exist and the operator did not explicitly confirm.
 */
export function evaluateSafeEnforcementGate(params: {
  enforce: boolean;
  draftCount: number;
  allowDraftDemotions?: boolean;
}): SafeEnforcementDecision {
  if (params.enforce && params.draftCount > 0 && !params.allowDraftDemotions) {
    return {
      allowed: false,
      reason: `Blocked: ${params.draftCount} draft route(s) would be demoted to 404. Resolve failures first or pass allowDraftDemotions: true.`,
    };
  }
  return { allowed: true };
}

/**
 * Builds an operational snapshot of pSEO quality-gate verdicts, route coverage,
 * partner expiry scans, and enforcement readiness.
 */
export function readPseoOpsSnapshot(dataDirOverride?: string): PseoOpsSnapshot {
  const dataDir = dataDirOverride ? path.resolve(dataDirOverride) : resolveOpsDataDir();

  const statusFile: PageStatusFile = dataDirOverride
    ? (readJsonSafe<PageStatusFile>(path.join(dataDir, 'page-status.json')) ?? {
        mode: 'report-only',
        pages: {},
        removed: [],
      })
    : readPageStatusFile();

  const pagesMap = statusFile.pages || {};
  const entries = Object.entries(pagesMap);
  let publishedCount = 0;
  let draftCount = 0;
  const failedRuleCounts: Record<string, number> = {};
  const sampleFailedPaths: Array<{ path: string; status: string; failedRules: string[] }> = [];

  for (const [routePath, entry] of entries) {
    if (entry.status === 'published') publishedCount += 1;
    else if (entry.status === 'draft') draftCount += 1;

    if (Array.isArray(entry.failedRules) && entry.failedRules.length > 0) {
      for (const rule of entry.failedRules) {
        failedRuleCounts[rule] = (failedRuleCounts[rule] || 0) + 1;
      }
      if (sampleFailedPaths.length < 20) {
        sampleFailedPaths.push({
          path: routePath,
          status: entry.status,
          failedRules: entry.failedRules,
        });
      }
    }
  }

  const qgAgeHours = computeAgeHours(statusFile.generatedAt);
  const qgStale = qgAgeHours === null ? true : qgAgeHours > STALE_THRESHOLD_HOURS;

  const rawCoverage = readJsonSafe<{
    generatedAt?: string;
    coverageSource?: string;
    categories?: number;
    totalRoutes?: number;
    newDrafts?: number;
    churnedToRemoved?: number;
    byLevel?: Record<string, number>;
  }>(path.join(dataDir, 'coverage-snapshot.json'));

  const coverage = rawCoverage
    ? (() => {
        const ageHours = computeAgeHours(rawCoverage.generatedAt);
        return {
          generatedAt: rawCoverage.generatedAt ?? null,
          ageHours,
          stale: ageHours === null ? true : ageHours > STALE_THRESHOLD_HOURS,
          coverageSource: rawCoverage.coverageSource ?? null,
          categories: Number(rawCoverage.categories || 0),
          totalRoutes: Number(rawCoverage.totalRoutes || 0),
          newDrafts: Number(rawCoverage.newDrafts || 0),
          churnedToRemoved: Number(rawCoverage.churnedToRemoved || 0),
          byLevel: rawCoverage.byLevel || {},
        };
      })()
    : null;

  const rawExpiry = readJsonSafe<{
    scannedAt?: string;
    expiringSoonCount?: number;
    expiredCount?: number;
    expiringSoon?: unknown[];
    expired?: unknown[];
  }>(path.join(dataDir, 'partner-expiry-report.json'));

  const partnerExpiry = rawExpiry
    ? {
        scannedAt: rawExpiry.scannedAt ?? null,
        expiringSoonCount:
          typeof rawExpiry.expiringSoonCount === 'number'
            ? rawExpiry.expiringSoonCount
            : Array.isArray(rawExpiry.expiringSoon)
              ? rawExpiry.expiringSoon.length
              : 0,
        expiredCount:
          typeof rawExpiry.expiredCount === 'number'
            ? rawExpiry.expiredCount
            : Array.isArray(rawExpiry.expired)
              ? rawExpiry.expired.length
              : 0,
      }
    : null;

  const blockingReasons: string[] = [];
  if (entries.length === 0) {
    blockingReasons.push('Quality-gate has not been executed yet.');
  }
  if (draftCount > 0) {
    blockingReasons.push(`${draftCount} route(s) currently fail quality-gate checks.`);
  }
  if (qgStale && entries.length > 0) {
    blockingReasons.push(`Quality-gate snapshot is stale (${qgAgeHours}h old).`);
  }

  return {
    dataDir,
    qualityGate: {
      mode: statusFile.mode === 'enforce' ? 'enforce' : 'report-only',
      generatedAt: statusFile.generatedAt ?? null,
      ageHours: qgAgeHours,
      stale: qgStale,
      totalEvaluated: entries.length,
      publishedCount,
      draftCount,
      removedCount: Array.isArray(statusFile.removed) ? statusFile.removed.length : 0,
      failedRuleCounts,
      sampleFailedPaths,
    },
    coverage,
    partnerExpiry,
    enforcementReadiness: {
      readyToEnforce: blockingReasons.length === 0,
      blockingReasons,
    },
  };
}
