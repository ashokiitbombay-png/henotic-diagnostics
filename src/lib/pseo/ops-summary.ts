import fs from 'node:fs';
import path from 'node:path';
import { readPageStatusFile, type PageStatusFile } from '@/lib/pseo/route-action-cache';

const STALE_THRESHOLD_HOURS = 36;

export interface SafeEnforcementDecision {
  allowed: boolean;
  reason?: string;
}

export interface PseoCoverageGapsSnapshot {
  coverageSource: string | null;
  activePartners: number;
  uniqueConfirmedPins: number;
  partnersWithMultiPin: number;
  partnersWithServiceScopedPins: number;
  unmappedPinCount: number;
  modalityGapPinCount: number;
  byCategory: Record<string, { pass: number; fail: number; total: number }>;
  topUnmappedPincodes: Array<{
    pincode: string;
    region: string;
    failedRoutes: number;
    sampleLocalities: string[];
  }>;
  topModalityGapPincodes: Array<{
    pincode: string;
    region: string;
    failedRoutes: number;
    missingCategories: string[];
  }>;
}

export interface PseoOpsSnapshot {
  dataDir: string;
  qualityGate: {
    mode: PageStatusFile['mode'];
    enforcedCategories: string[];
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
  coverageGaps: PseoCoverageGapsSnapshot | null;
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
  enforceCategories?: string[];
  draftCount: number;
  byCategory?: Record<string, { pass: number; fail: number; total: number }>;
  allowDraftDemotions?: boolean;
}): SafeEnforcementDecision {
  if (params.enforce && params.draftCount > 0 && !params.allowDraftDemotions) {
    return {
      allowed: false,
      reason: `Blocked: ${params.draftCount} draft route(s) would be demoted to 404. Resolve failures first or pass allowDraftDemotions: true.`,
    };
  }
  if (!params.enforce && params.enforceCategories && params.enforceCategories.length > 0) {
    const scopedFailures = params.enforceCategories.reduce((sum, rawCat) => {
      const cat = rawCat.trim().toLowerCase();
      if (!cat) return sum;
      return sum + (params.byCategory?.[cat]?.fail ?? params.draftCount);
    }, 0);
    if (scopedFailures > 0 && !params.allowDraftDemotions) {
      return {
        allowed: false,
        reason: `Blocked: ${scopedFailures} scoped draft route(s) in [${params.enforceCategories.join(', ')}] would be demoted to 404. Resolve failures first or pass allowDraftDemotions: true.`,
      };
    }
  }
  return { allowed: true };
}

interface QualityGateReportSummaryFile {
  generatedAt?: string;
  mode?: PageStatusFile['mode'];
  enforcedCategories?: string[];
  coverageSource?: string;
  coverageStats?: {
    activePartners?: number;
    uniqueConfirmedPins?: number;
    partnersWithMultiPin?: number;
    partnersWithServiceScopedPins?: number;
  };
  totalEvaluated?: number;
  passed?: number;
  failed?: number;
  failedRuleCounts?: Record<string, number>;
  sampleFailedPaths?: Array<{ path: string; status: string; failedRules: string[] }>;
  partnerCoverageGapSummary?: {
    unmappedPinCount?: number;
    modalityGapPinCount?: number;
    byCategory?: Record<string, { pass: number; fail: number; total: number }>;
    topUnmappedPincodes?: PseoCoverageGapsSnapshot['topUnmappedPincodes'];
    topModalityGapPincodes?: PseoCoverageGapsSnapshot['topModalityGapPincodes'];
  };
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

  let totalEvaluated = entries.length;
  let generatedAt: string | null = statusFile.generatedAt ?? null;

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

  const report = readJsonSafe<QualityGateReportSummaryFile>(
    path.join(dataDir, 'quality-gate-report.json'),
  );

  // In report-only mode, run-quality-gate.ts writes lean `pages: {}` to page-status.json
  // and stores full counts and diagnostics in quality-gate-report.json.
  if (entries.length === 0) {
    if (report && typeof report.totalEvaluated === 'number' && report.totalEvaluated > 0) {
      totalEvaluated = report.totalEvaluated;
      publishedCount = Number(report.passed || 0);
      draftCount = Number(report.failed || 0);
      generatedAt = report.generatedAt ?? statusFile.generatedAt ?? null;
      if (report.failedRuleCounts && typeof report.failedRuleCounts === 'object') {
        for (const [rule, count] of Object.entries(report.failedRuleCounts)) {
          failedRuleCounts[rule] = Number(count || 0);
        }
      }
      if (Array.isArray(report.sampleFailedPaths)) {
        for (const sample of report.sampleFailedPaths.slice(0, 20)) {
          if (sample && typeof sample.path === 'string') {
            sampleFailedPaths.push({
              path: sample.path,
              status: typeof sample.status === 'string' ? sample.status : 'draft',
              failedRules: Array.isArray(sample.failedRules) ? sample.failedRules : [],
            });
          }
        }
      }
    }
  }

  const coverageGaps: PseoCoverageGapsSnapshot | null = report?.partnerCoverageGapSummary
    ? {
        coverageSource: report.coverageSource ?? null,
        activePartners: Number(report.coverageStats?.activePartners ?? 0),
        uniqueConfirmedPins: Number(report.coverageStats?.uniqueConfirmedPins ?? 0),
        partnersWithMultiPin: Number(report.coverageStats?.partnersWithMultiPin ?? 0),
        partnersWithServiceScopedPins: Number(
          report.coverageStats?.partnersWithServiceScopedPins ?? 0,
        ),
        unmappedPinCount: Number(report.partnerCoverageGapSummary.unmappedPinCount ?? 0),
        modalityGapPinCount: Number(report.partnerCoverageGapSummary.modalityGapPinCount ?? 0),
        byCategory: report.partnerCoverageGapSummary.byCategory ?? {},
        topUnmappedPincodes: Array.isArray(report.partnerCoverageGapSummary.topUnmappedPincodes)
          ? report.partnerCoverageGapSummary.topUnmappedPincodes
          : [],
        topModalityGapPincodes: Array.isArray(
          report.partnerCoverageGapSummary.topModalityGapPincodes,
        )
          ? report.partnerCoverageGapSummary.topModalityGapPincodes
          : [],
      }
    : null;

  const enforcedCategories = Array.isArray(statusFile.enforcedCategories)
    ? statusFile.enforcedCategories
    : Array.isArray(report?.enforcedCategories)
      ? report.enforcedCategories
      : [];

  const qgAgeHours = computeAgeHours(generatedAt);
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
  if (totalEvaluated === 0) {
    blockingReasons.push('Quality-gate has not been executed yet.');
  }
  if (draftCount > 0) {
    blockingReasons.push(`${draftCount} route(s) currently fail quality-gate checks.`);
  }
  if (qgStale && totalEvaluated > 0) {
    blockingReasons.push(`Quality-gate snapshot is stale (${qgAgeHours}h old).`);
  }

  return {
    dataDir,
    qualityGate: {
      mode: statusFile.mode === 'enforce' ? 'enforce' : 'report-only',
      enforcedCategories,
      generatedAt,
      ageHours: qgAgeHours,
      stale: qgStale,
      totalEvaluated,
      publishedCount,
      draftCount,
      removedCount: Array.isArray(statusFile.removed) ? statusFile.removed.length : 0,
      failedRuleCounts,
      sampleFailedPaths,
    },
    coverage,
    coverageGaps,
    partnerExpiry,
    enforcementReadiness: {
      readyToEnforce: blockingReasons.length === 0,
      blockingReasons,
    },
  };
}
