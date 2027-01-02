import crypto from 'crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getRedis } from '@/lib/cache/redis';
import { ensureOpsSchema, getPostgresPool, isPostgresConfigured } from '@/lib/db/postgres';

export type WebVitalName = 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB';
export type WebVitalRating = 'good' | 'needs-improvement' | 'poor';
export type WebVitalDeviceType = 'mobile' | 'desktop' | 'unknown';

export const WEB_VITAL_NAMES: readonly WebVitalName[] = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'];

export const CWV_THRESHOLDS: Record<WebVitalName, { good: number; poor: number }> = {
  LCP: { good: 2500, poor: 4000 },
  INP: { good: 200, poor: 500 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
};

export interface WebVitalSampleInput {
  name: WebVitalName;
  value: number;
  pathname: string;
  deviceType?: WebVitalDeviceType;
  navigationType?: string;
  connectionType?: string;
}

export interface WebVitalSample {
  id: string;
  name: WebVitalName;
  value: number;
  rating: WebVitalRating;
  routeGroup: string;
  pathname: string;
  deviceType: WebVitalDeviceType;
  navigationType?: string;
  connectionType?: string;
  createdAt: string;
}

export interface WebVitalMetricStats {
  count: number;
  p50: number;
  p75: number;
  p95: number;
  p75Rating: WebVitalRating | null;
  goodPct: number;
  needsImprovementPct: number;
  poorPct: number;
}

export interface RouteVitalSummary {
  routeGroup: string;
  samples: number;
  p75Lcp: number | null;
  p75Inp: number | null;
  p75Cls: number | null;
  p75Ttfb: number | null;
}

export interface WebVitalsSummary {
  totalSamples: number;
  windowHours: number;
  metrics: Record<WebVitalName, WebVitalMetricStats>;
  deviceBreakdown: Record<WebVitalDeviceType, number>;
  slowestRoutes: RouteVitalSummary[];
  recentPoorSamples: WebVitalSample[];
}

const REDIS_VITALS_KEY = 'henotic:rum:vitals';
const MAX_SAMPLES_BUFFER = 500;
const REDIS_VITALS_TTL_SECONDS = 24 * 60 * 60;

const _memoryVitals: WebVitalSample[] = [];

function getVitalsFilePath(): string {
  const baseDir = (process.env.LEAD_DATA_DIR || '').trim() || path.join(process.cwd(), 'data');
  return path.join(baseDir, 'web-vitals.jsonl');
}

/** Classifies a metric value against Google's official Core Web Vitals thresholds. */
export function rateWebVital(name: WebVitalName, value: number): WebVitalRating {
  const threshold = CWV_THRESHOLDS[name];
  if (value <= threshold.good) return 'good';
  if (value <= threshold.poor) return 'needs-improvement';
  return 'poor';
}

/**
 * Collapses high-cardinality pSEO/locality URLs into canonical route-group templates
 * so p75 dashboards stay readable across 20,890+ routes.
 */
export function normalizeRouteGroup(rawPath: string): string {
  const clean = (rawPath || '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) return '/';

  if (parts[0] === 'services') {
    if (parts[1] === 'cardiology' && parts[2] === 'interventional-cardiology') {
      if (parts.length >= 6) return '/services/cardiology/interventional-cardiology/[procedure]/[region]/[location]';
      if (parts.length === 5) return '/services/cardiology/interventional-cardiology/[procedure]/[region]';
      if (parts.length === 4) return '/services/cardiology/interventional-cardiology/[procedure]';
      return '/services/cardiology/interventional-cardiology';
    }
    if (parts[1] === 'liver-health' && parts[2] === 'liver-fibrosis-assessment') {
      if (parts.length >= 6) return '/services/liver-health/liver-fibrosis-assessment/[service]/[region]/[location]';
      if (parts.length === 5) return '/services/liver-health/liver-fibrosis-assessment/[service]/[region]';
      if (parts.length === 4) return '/services/liver-health/liver-fibrosis-assessment/[service]';
      return '/services/liver-health/liver-fibrosis-assessment';
    }
    if (parts.length >= 5) return '/services/[category]/[service]/[region]/[location]';
    if (parts.length === 4) return '/services/[category]/[service]/[region]';
    if (parts.length === 3) return '/services/[category]/[service]';
    if (parts.length === 2) return '/services/[category]';
    return '/services';
  }

  const singleDynamicMap: Record<string, string> = {
    city: '/city/[city]',
    partners: '/partners/[partner]',
    conditions: '/conditions/[condition]',
    compare: '/compare/[slug]',
    guides: '/guides/[guideSlug]',
    blog: '/blog/[slug]',
    doctors: '/doctors/[slug]',
    gmc: '/gmc/[product]',
    locations: '/locations/[region]',
  };

  if (parts.length >= 2 && singleDynamicMap[parts[0]]) {
    return singleDynamicMap[parts[0]];
  }

  return clean.slice(0, 120);
}

/** Computes nearest-rank percentile on a sorted numeric array. */
export function computePercentile(sortedValues: number[], percentile: number): number {
  if (sortedValues.length === 0) return 0;
  const rank = Math.ceil((percentile / 100) * sortedValues.length) - 1;
  const idx = Math.max(0, Math.min(sortedValues.length - 1, rank));
  return sortedValues[idx];
}

function roundMetric(name: WebVitalName, value: number): number {
  return name === 'CLS' ? Math.round(value * 1000) / 1000 : Math.round(value);
}

function appendJsonlSamples(samples: WebVitalSample[]): void {
  try {
    const filePath = getVitalsFilePath();
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    const lines = samples.map((s) => JSON.stringify(s)).join('\n') + '\n';
    fs.appendFileSync(filePath, lines, 'utf8');
  } catch {
    // Non-fatal fallback
  }
}

/**
 * Persists validated Web Vitals RUM samples safely across memory, Redis, PostgreSQL,
 * and JSONL fallback (when PostgreSQL is unconfigured).
 */
export async function recordWebVitalSamplesAsync(
  inputs: WebVitalSampleInput[],
): Promise<WebVitalSample[]> {
  if (!inputs.length) return [];

  const nowIso = new Date().toISOString();
  const samples: WebVitalSample[] = inputs.map((item) => {
    const safePath = (item.pathname || '/').split('?')[0].split('#')[0].slice(0, 220) || '/';
    const safeValue = roundMetric(item.name, item.value);
    return {
      id: `cwv_${crypto.randomUUID()}`,
      name: item.name,
      value: safeValue,
      rating: rateWebVital(item.name, safeValue),
      routeGroup: normalizeRouteGroup(safePath),
      pathname: safePath,
      deviceType: item.deviceType ?? 'unknown',
      navigationType: item.navigationType ? String(item.navigationType).slice(0, 48) : undefined,
      connectionType: item.connectionType ? String(item.connectionType).slice(0, 32) : undefined,
      createdAt: nowIso,
    };
  });

  for (let i = samples.length - 1; i >= 0; i -= 1) {
    _memoryVitals.unshift(samples[i]);
  }
  if (_memoryVitals.length > MAX_SAMPLES_BUFFER) {
    _memoryVitals.length = MAX_SAMPLES_BUFFER;
  }

  const redis = getRedis();
  if (redis) {
    try {
      await redis.lpush(REDIS_VITALS_KEY, ...samples.map((s) => JSON.stringify(s)));
      await redis.ltrim(REDIS_VITALS_KEY, 0, MAX_SAMPLES_BUFFER - 1);
      await redis.expire(REDIS_VITALS_KEY, REDIS_VITALS_TTL_SECONDS);
    } catch {
      // Non-fatal
    }
  }

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        for (const s of samples) {
          await pool.query(
            `INSERT INTO ops_web_vitals (id, metric_name, value, rating, route_group, pathname, device_type, navigation_type, connection_type, created_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
             ON CONFLICT (id) DO NOTHING`,
            [
              s.id,
              s.name,
              s.value,
              s.rating,
              s.routeGroup,
              s.pathname,
              s.deviceType,
              s.navigationType ?? null,
              s.connectionType ?? null,
              s.createdAt,
            ],
          );
        }
      }
    } catch {
      appendJsonlSamples(samples);
    }
  } else {
    appendJsonlSamples(samples);
  }

  return samples;
}

async function readRecentSamples(windowHours: number, limit: number): Promise<WebVitalSample[]> {
  const cutoffMs = Date.now() - windowHours * 3600_000;

  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      if (pool) {
        await ensureOpsSchema(pool);
        const res = await pool.query<{
          id: string;
          metric_name: WebVitalName;
          value: number;
          rating: WebVitalRating;
          route_group: string;
          pathname: string;
          device_type: WebVitalDeviceType;
          navigation_type: string | null;
          connection_type: string | null;
          created_at: string | Date;
        }>(
          `SELECT id, metric_name, value, rating, route_group, pathname, device_type, navigation_type, connection_type, created_at
           FROM ops_web_vitals
           WHERE created_at >= $1
           ORDER BY created_at DESC
           LIMIT $2`,
          [new Date(cutoffMs).toISOString(), limit],
        );
        return res.rows.map((r) => ({
          id: r.id,
          name: r.metric_name,
          value: Number(r.value),
          rating: r.rating,
          routeGroup: r.route_group,
          pathname: r.pathname,
          deviceType: r.device_type || 'unknown',
          navigationType: r.navigation_type ?? undefined,
          connectionType: r.connection_type ?? undefined,
          createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
        }));
      }
    } catch {
      // Fall through to Redis / JSONL / memory
    }
  }

  const redis = getRedis();
  if (redis) {
    try {
      const rawRows = await redis.lrange<WebVitalSample | string>(REDIS_VITALS_KEY, 0, limit - 1);
      if (rawRows.length > 0) {
        const parsed: WebVitalSample[] = [];
        for (const row of rawRows) {
          const item =
            typeof row === 'string'
              ? (() => {
                  try {
                    return JSON.parse(row) as WebVitalSample;
                  } catch {
                    return null;
                  }
                })()
              : row;
          if (item && new Date(item.createdAt).getTime() >= cutoffMs) {
            parsed.push(item);
          }
        }
        if (parsed.length > 0) return parsed;
      }
    } catch {
      // Fall through to JSONL / memory
    }
  }

  try {
    const filePath = getVitalsFilePath();
    if (fs.existsSync(filePath)) {
      const lines = fs
        .readFileSync(filePath, 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const out: WebVitalSample[] = [];
      for (let i = lines.length - 1; i >= 0 && out.length < limit; i -= 1) {
        try {
          const sample = JSON.parse(lines[i]) as WebVitalSample;
          if (new Date(sample.createdAt).getTime() >= cutoffMs) {
            out.push(sample);
          }
        } catch {
          // skip corrupt line
        }
      }
      if (out.length > 0) return out;
    }
  } catch {
    // Fall through to memory
  }

  return _memoryVitals
    .filter((s) => new Date(s.createdAt).getTime() >= cutoffMs)
    .slice(0, limit);
}

/**
 * Computes p50/p75/p95 CWV summaries, device breakdown, slowest route groups,
 * and recent poor samples for `/api/admin/vitals`.
 */
export async function getWebVitalsSummaryAsync(opts?: {
  windowHours?: number;
  limit?: number;
}): Promise<WebVitalsSummary> {
  const windowHours = Math.max(1, Math.min(720, opts?.windowHours ?? 24));
  const limit = Math.max(10, Math.min(2000, opts?.limit ?? 500));
  const samples = await readRecentSamples(windowHours, limit);

  const metrics = {} as Record<WebVitalName, WebVitalMetricStats>;
  for (const name of WEB_VITAL_NAMES) {
    const bucket = samples.filter((s) => s.name === name);
    const values = bucket.map((s) => s.value).sort((a, b) => a - b);
    const count = bucket.length;
    if (count === 0) {
      metrics[name] = {
        count: 0,
        p50: 0,
        p75: 0,
        p95: 0,
        p75Rating: null,
        goodPct: 0,
        needsImprovementPct: 0,
        poorPct: 0,
      };
      continue;
    }
    const p75 = roundMetric(name, computePercentile(values, 75));
    const goodCount = bucket.filter((s) => s.rating === 'good').length;
    const niCount = bucket.filter((s) => s.rating === 'needs-improvement').length;
    const poorCount = bucket.filter((s) => s.rating === 'poor').length;
    metrics[name] = {
      count,
      p50: roundMetric(name, computePercentile(values, 50)),
      p75,
      p95: roundMetric(name, computePercentile(values, 95)),
      p75Rating: rateWebVital(name, p75),
      goodPct: Math.round((goodCount / count) * 100),
      needsImprovementPct: Math.round((niCount / count) * 100),
      poorPct: Math.round((poorCount / count) * 100),
    };
  }

  const deviceBreakdown: Record<WebVitalDeviceType, number> = {
    mobile: 0,
    desktop: 0,
    unknown: 0,
  };
  const routeBuckets = new Map<string, WebVitalSample[]>();
  for (const s of samples) {
    deviceBreakdown[s.deviceType] = (deviceBreakdown[s.deviceType] || 0) + 1;
    const list = routeBuckets.get(s.routeGroup) ?? [];
    list.push(s);
    routeBuckets.set(s.routeGroup, list);
  }

  const slowestRoutes: RouteVitalSummary[] = [];
  for (const [routeGroup, items] of routeBuckets.entries()) {
    const p75For = (name: WebVitalName): number | null => {
      const vals = items
        .filter((i) => i.name === name)
        .map((i) => i.value)
        .sort((a, b) => a - b);
      if (vals.length === 0) return null;
      return roundMetric(name, computePercentile(vals, 75));
    };
    slowestRoutes.push({
      routeGroup,
      samples: items.length,
      p75Lcp: p75For('LCP'),
      p75Inp: p75For('INP'),
      p75Cls: p75For('CLS'),
      p75Ttfb: p75For('TTFB'),
    });
  }

  slowestRoutes.sort((a, b) => {
    const aScore = a.p75Lcp ?? a.p75Ttfb ?? 0;
    const bScore = b.p75Lcp ?? b.p75Ttfb ?? 0;
    return bScore - aScore;
  });

  const recentPoorSamples = samples.filter((s) => s.rating === 'poor').slice(0, 20);

  return {
    totalSamples: samples.length,
    windowHours,
    metrics,
    deviceBreakdown,
    slowestRoutes: slowestRoutes.slice(0, 10),
    recentPoorSamples,
  };
}

/** Clears the in-memory Web Vitals buffer (for unit tests). */
export function resetWebVitalsStoreForTests(): void {
  _memoryVitals.length = 0;
}
