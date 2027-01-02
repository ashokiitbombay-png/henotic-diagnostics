/**
 * Unified Redis-backed + in-memory L1 LRU cache for:
 *   1. `PublishedPages` lifecycle status (`draft` | `published` | `removed`)
 *   2. Pre-stream 301/308 (`SlugRedirects`) and 410 (`removed` `PublishedPages`) decisions
 *      executed in `src/proxy.ts`
 *   3. Cross-worker PM2 cache-flush synchronization via Redis Pub/Sub (`henotic:cache:flush`)
 *      and monotonic flush epoch (`henotic:cache:flush:epoch`).
 *
 * Replaces the previously split `page-status-store.ts` and `lib/cache/route-status.ts` modules.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  REDIS_CHANNELS,
  getRedis,
  getRedisCacheFlushEpoch,
  publishRedisChannel,
} from '@/lib/cache/redis';
import {
  LEGACY_REGION_TO_MACRO,
  NO_LOCATION_SERVICES,
} from '@/config/taxonomy/generic-categories';
import {
  MUMBAI_SUB_MACRO_REGIONS,
  getCanonicalMacroRegionForLocation,
} from '@/lib/pseo/locations-index';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/indexing-policy';
import { isSiloCategory, isSiloLocationEnabled } from '@/lib/pseo/urls';
import { locationPairExists, macroRegionExists, resolveServiceTemplate } from '@/lib/pseo/engine';

export type PageStatus = 'draft' | 'published' | 'removed';

export interface PageStatusEntry {
  status: PageStatus;
  wasEverPublished?: boolean;
  removalReason?: string;
  minVerifiedPriceINR?: number;
  contentHash?: string;
  lastQualityCheckAt?: string;
  failedRules?: string[];
}

export interface PageStatusFile {
  mode: 'report-only' | 'enforce';
  generatedAt?: string;
  enforcedCategories?: string[];
  pages: Record<string, PageStatusEntry>;
  removed: string[];
}

export type RouteAction =
  | { action: 'pass' }
  | { action: '410' }
  | { action: '301'; destination: string }
  | { action: '308'; destination: string };

interface RedirectRecord {
  source?: string;
  destination?: string;
  fromPath?: string;
  toPath?: string;
  statusCode?: number | string;
  isActive?: boolean;
}

interface RedirectEntry {
  destination: string;
  statusCode: 301 | 308;
}

const EMPTY_STATUS_FILE: PageStatusFile = { mode: 'report-only', pages: {}, removed: [] };
const MAX_LRU_ENTRIES = 5_000;
const STATUS_TTL_MS = 30_000;
const REDIRECT_TTL_MS = 60_000;
const REDIS_SYNC_THROTTLE_MS = 5_000;

const lru = new Map<string, { at: number; value: RouteAction }>();
let redirectsMemo: { at: number; filePath: string; mtimeMs: number; size: number; map: Map<string, RedirectEntry> } | null = null;
let pageStatusMemo: { at: number; filePath: string; mtimeMs: number; size: number; file: PageStatusFile; removed: Set<string> } | null = null;
let lastSeenRedisEpoch: number | null = null;
let lastRedisSyncAttemptAt = 0;
let redisSyncInFlight: Promise<boolean> | null = null;

function normalisePath(raw: string): string {
  const clean = raw.split('?')[0].toLowerCase();
  return clean.length > 1 ? clean.replace(/\/+$/, '') : clean;
}

export function getPageStatusFilePath(): string {
  return (
    process.env.PAGE_STATUS_FILE ||
    path.join(process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data'), 'page-status.json')
  );
}

export function getSlugRedirectsFilePath(): string {
  return (
    process.env.SLUG_REDIRECTS_FILE ||
    path.join(process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data'), 'slug-redirects.json')
  );
}

function loadPageStatus(): { file: PageStatusFile; removed: Set<string> } {
  const now = Date.now();
  const filePath = getPageStatusFilePath();
  if (pageStatusMemo && pageStatusMemo.filePath === filePath && now - pageStatusMemo.at < STATUS_TTL_MS) {
    return pageStatusMemo;
  }

  let mtimeMs = -1;
  let size = -1;
  try {
    const st = fs.statSync(/*turbopackIgnore: true*/ filePath);
    mtimeMs = st.mtimeMs;
    size = st.size;
    if (
      pageStatusMemo &&
      pageStatusMemo.filePath === filePath &&
      pageStatusMemo.mtimeMs === mtimeMs &&
      pageStatusMemo.size === size
    ) {
      pageStatusMemo.at = now;
      return pageStatusMemo;
    }
  } catch {
    pageStatusMemo = { at: now, filePath, mtimeMs: -1, size: -1, file: EMPTY_STATUS_FILE, removed: new Set() };
    return pageStatusMemo;
  }

  let file = EMPTY_STATUS_FILE;
  try {
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PageStatusFile>;
    file = {
      mode: parsed.mode === 'enforce' ? 'enforce' : 'report-only',
      generatedAt: parsed.generatedAt,
      ...(Array.isArray(parsed.enforcedCategories)
        ? {
            enforcedCategories: [
              ...new Set(
                parsed.enforcedCategories
                  .map((c) => String(c || '').trim().toLowerCase())
                  .filter(Boolean),
              ),
            ],
          }
        : {}),
      pages: parsed.pages ?? {},
      removed: Array.isArray(parsed.removed) ? parsed.removed : [],
    };
  } catch {
    file = EMPTY_STATUS_FILE;
  }

  const removed = new Set(file.removed.map(normalisePath));
  if (file.mode === 'enforce') {
    for (const [p, entry] of Object.entries(file.pages)) {
      if (entry.status === 'removed') removed.add(normalisePath(p));
    }
  }

  pageStatusMemo = { at: now, filePath, mtimeMs, size, file, removed };
  return pageStatusMemo;
}

function loadSlugRedirects(): Map<string, RedirectEntry> {
  const now = Date.now();
  const filePath = getSlugRedirectsFilePath();
  if (redirectsMemo && redirectsMemo.filePath === filePath && now - redirectsMemo.at < REDIRECT_TTL_MS) {
    return redirectsMemo.map;
  }

  let mtimeMs = -1;
  let size = -1;
  try {
    const st = fs.statSync(/*turbopackIgnore: true*/ filePath);
    mtimeMs = st.mtimeMs;
    size = st.size;
    if (
      redirectsMemo &&
      redirectsMemo.filePath === filePath &&
      redirectsMemo.mtimeMs === mtimeMs &&
      redirectsMemo.size === size
    ) {
      redirectsMemo.at = now;
      return redirectsMemo.map;
    }
  } catch {
    const empty = new Map<string, RedirectEntry>();
    redirectsMemo = { at: now, filePath, mtimeMs: -1, size: -1, map: empty };
    return empty;
  }

  const map = new Map<string, RedirectEntry>();
  try {
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf8');
    const parsed = JSON.parse(raw) as RedirectRecord[] | Record<string, string>;
    if (Array.isArray(parsed)) {
      for (const row of parsed) {
        const src = row?.fromPath || row?.source;
        const dst = row?.toPath || row?.destination;
        if (!src || !dst || row.isActive === false) continue;
        const statusCode: 301 | 308 = Number(row.statusCode) === 308 ? 308 : 301;
        map.set(normalisePath(src), { destination: dst, statusCode });
      }
    } else if (parsed && typeof parsed === 'object') {
      for (const [source, destination] of Object.entries(parsed)) {
        if (source && typeof destination === 'string') {
          map.set(normalisePath(source), { destination, statusCode: 301 });
        }
      }
    }
  } catch {
    // Missing file is normal before the Payload mirror is populated.
  }

  redirectsMemo = { at: now, filePath, mtimeMs, size, map };
  return map;
}

function lruGet(key: string): RouteAction | undefined {
  const hit = lru.get(key);
  if (!hit) return undefined;
  if (Date.now() - hit.at >= REDIRECT_TTL_MS) {
    lru.delete(key);
    return undefined;
  }
  lru.delete(key);
  lru.set(key, hit);
  return hit.value;
}

function lruSet(key: string, value: RouteAction): void {
  if (lru.size >= MAX_LRU_ENTRIES) {
    const oldestKey = lru.keys().next().value;
    if (oldestKey !== undefined) lru.delete(oldestKey);
  }
  lru.set(key, { at: Date.now(), value });
}

function triggerBackgroundRedisSync(): void {
  const now = Date.now();
  if (now - lastRedisSyncAttemptAt < REDIS_SYNC_THROTTLE_MS || redisSyncInFlight) return;
  if (!getRedis()) return;
  lastRedisSyncAttemptAt = now;
  redisSyncInFlight = syncRouteCacheFlushFromRedis()
    .catch(() => false)
    .finally(() => {
      redisSyncInFlight = null;
    });
}

/**
 * Checks Redis flush epoch and invalidates local L1 LRU + status/redirect memos
 * if another PM2 worker published a newer `henotic:cache:flush` broadcast.
 */
export async function syncRouteCacheFlushFromRedis(): Promise<boolean> {
  const epoch = await getRedisCacheFlushEpoch();
  if (epoch === null) return false;
  if (lastSeenRedisEpoch === null) {
    lastSeenRedisEpoch = epoch;
    return false;
  }
  if (epoch > lastSeenRedisEpoch) {
    lastSeenRedisEpoch = epoch;
    flushRouteActionCache();
    return true;
  }
  return false;
}

/** Flushes only the in-memory `PublishedPages` status memo. */
export function flushPageStatusCache(): void {
  pageStatusMemo = null;
}

/** Flushes the local L1 LRU cache, redirect snapshot, and page-status memo. */
export function flushRouteActionCache(): void {
  lru.clear();
  redirectsMemo = null;
  pageStatusMemo = null;
}

/** Unified alias preserved for `/api/revalidate` and test callers. */
export function flushRouteStatusCaches(): void {
  flushRouteActionCache();
}

/**
 * Flushes local L1 cache AND broadcasts a cross-worker cache invalidation event
 * on Redis Pub/Sub channel `henotic:cache:flush` so every PM2 web worker clears
 * its local L1 LRU `route-action-cache` simultaneously.
 */
export async function broadcastRouteCacheFlush(meta: {
  reason?: string;
  paths?: string[];
  tags?: string[];
} = {}): Promise<{ flushedLocal: true; publishedRedis: boolean; epoch?: number }> {
  flushRouteActionCache();
  const res = await publishRedisChannel(REDIS_CHANNELS.CACHE_FLUSH, {
    type: 'cache.flush',
    reason: meta.reason ?? 'revalidate',
    paths: meta.paths?.slice(0, 100),
    tags: meta.tags?.slice(0, 100),
    timestamp: new Date().toISOString(),
  });
  if (typeof res.epoch === 'number') {
    lastSeenRedisEpoch = res.epoch;
  }
  return {
    flushedLocal: true,
    publishedRedis: res.published,
    ...(res.epoch !== undefined ? { epoch: res.epoch } : {}),
  };
}

/** Resets cross-worker epoch tracking (primarily for unit tests). */
export function resetRouteCacheEpochForTests(): void {
  lastSeenRedisEpoch = null;
  lastRedisSyncAttemptAt = 0;
  redisSyncInFlight = null;
}

export function getPageStatusMode(): PageStatusFile['mode'] {
  triggerBackgroundRedisSync();
  return loadPageStatus().file.mode;
}

/**
 * Effective status for a path. Unknown paths default to `published` (the config
 * catalogue decides existence; this store only demotes).
 */
export function getEffectiveStatus(pathname: string): PageStatus {
  triggerBackgroundRedisSync();
  const p = normalisePath(pathname);
  const { file, removed } = loadPageStatus();
  if (removed.has(p)) return 'removed';
  if (file.mode === 'enforce') {
    const entry = file.pages[p];
    if (entry?.status === 'draft') return 'draft';
  } else if (file.enforcedCategories && file.enforcedCategories.length > 0) {
    const segs = p.split('/').filter(Boolean);
    const categorySeg = segs[0] === 'services' ? segs[1] : '';
    if (categorySeg && file.enforcedCategories.includes(categorySeg)) {
      const entry = file.pages[p];
      if (entry?.status === 'draft') return 'draft';
    }
  }
  return 'published';
}

export function isRemovedPath(pathname: string): boolean {
  triggerBackgroundRedisSync();
  return loadPageStatus().removed.has(normalisePath(pathname));
}

export function readPageStatusFile(): PageStatusFile {
  return loadPageStatus().file;
}

const MACRO_REGION_ALIAS_MAP: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const LOCALITY_SLUG_ALIAS_MAP: Record<string, string> = {
  'mira-bhayandar': 'mira-road',
  'bhiwandi-town': 'bhiwandi',
  'thane-city': 'thane-west',
  'navi-mumbai-east': 'vashi',
};

/**
 * Resolves legacy 4-segment locality URLs and L4/L5 region aliases to their canonical
 * 5-segment Practo/Justdial URLs in a single pre-stream HTTP 301 hop.
 * Returns `null` for canonical paths, unknown paths, or mismatched (region, location) pairs (so 404 fires).
 */
function resolveCanonicalServiceRedirect(normalizedPath: string): RouteAction | null {
  if (!normalizedPath.startsWith('/services/')) return null;
  const segs = normalizedPath.split('/').filter(Boolean);

  // Handle 6-segment legacy Interventional Cardiology mumbai-suburban locality URLs
  if (
    segs.length === 6 &&
    segs[1] === 'cardiology' &&
    segs[2] === 'interventional-cardiology' &&
    segs[4] === 'mumbai-suburban' &&
    segs[5] !== 'opengraph-image'
  ) {
    const destLoc = LOCALITY_SLUG_ALIAS_MAP[segs[5]] ?? segs[5];
    const canonicalMacro = getCanonicalMacroRegionForLocation(destLoc);
    if (
      canonicalMacro &&
      (canonicalMacro === 'thane' ||
        MUMBAI_SUB_MACRO_REGIONS.has(canonicalMacro) ||
        (segs[5] === 'navi-mumbai-east' && destLoc === 'vashi'))
    ) {
      return {
        action: '301',
        destination: `/services/cardiology/interventional-cardiology/${segs[3]}/${canonicalMacro}/${destLoc}`,
      };
    }
    return null;
  }

  // Handle 6-segment Liver & FibroScan® locality aliases (e.g. /mumbai/andheri -> /western-suburbs-mumbai/andheri)
  if (
    segs.length === 6 &&
    segs[1] === 'liver-health' &&
    segs[2] === 'liver-fibrosis-assessment' &&
    (segs[4] === 'mumbai' || segs[4] === 'mumbai-suburban') &&
    segs[5] !== 'opengraph-image'
  ) {
    const destLoc = LOCALITY_SLUG_ALIAS_MAP[segs[5]] ?? segs[5];
    const canonicalMacro = getCanonicalMacroRegionForLocation(destLoc);
    const serviceAliasMap: Record<string, string> = {
      fibroscan: 'liver-fibroscan',
      'fibroscan-test': 'liver-fibroscan',
      'hepatic-elastography': 'liver-elastography',
    };
    const destSvc = serviceAliasMap[segs[3]] ?? segs[3];
    if (
      canonicalMacro &&
      ((segs[4] === 'mumbai' && MUMBAI_SUB_MACRO_REGIONS.has(canonicalMacro)) ||
        (segs[4] === 'mumbai-suburban' &&
          (canonicalMacro === 'thane' ||
            MUMBAI_SUB_MACRO_REGIONS.has(canonicalMacro) ||
            (segs[5] === 'navi-mumbai-east' && destLoc === 'vashi'))))
    ) {
      return {
        action: '301',
        destination: `/services/liver-health/liver-fibrosis-assessment/${destSvc}/${canonicalMacro}/${destLoc}`,
      };
    }
    return null;
  }

  if (segs.length !== 4 && segs.length !== 5) return null;
  const last = segs[segs.length - 1];
  if (last === 'opengraph-image') return null;

  const [, category, service, seg4, seg5] = segs;
  const template = resolveServiceTemplate(category, service);
  if (!template) return null;

  const ownsLocations =
    template === 'silo' ? isSiloLocationEnabled(category, service) : !NO_LOCATION_SERVICES.has(service);
  if (!ownsLocations) return null;

  // Case A: 4 segments -> /services/{category}/{service}/{seg4}
  if (segs.length === 4) {
    if (macroRegionExists(category, service, seg4)) return null;
    const macroAlias = MACRO_REGION_ALIAS_MAP[seg4];
    if (macroAlias && macroRegionExists(category, service, macroAlias)) {
      return { action: '301', destination: `/services/${category}/${service}/${macroAlias}` };
    }
    const destLoc = LOCALITY_SLUG_ALIAS_MAP[seg4] ?? seg4;
    const canonicalMacro = getCanonicalMacroRegionForLocation(destLoc);
    if (canonicalMacro && locationPairExists(category, service, canonicalMacro, destLoc)) {
      return {
        action: '301',
        destination: `/services/${category}/${service}/${canonicalMacro}/${destLoc}`,
      };
    }
    return null;
  }

  // Case B: 5 segments -> /services/{category}/{service}/{seg4}/{seg5}
  if (locationPairExists(category, service, seg4, seg5)) return null;

  if (seg4 === 'pune' && seg5 === 'pune-city') {
    return { action: '301', destination: `/services/${category}/${service}/pune` };
  }

  const destLoc = LOCALITY_SLUG_ALIAS_MAP[seg5] ?? seg5;
  const canonicalMacro = getCanonicalMacroRegionForLocation(destLoc);
  if (!canonicalMacro || !locationPairExists(category, service, canonicalMacro, destLoc)) return null;

  const seg4Macro = LEGACY_REGION_TO_MACRO[seg4] ?? seg4;
  const isLegitAlias =
    seg4Macro === canonicalMacro ||
    (seg4 === 'mumbai' && MUMBAI_SUB_MACRO_REGIONS.has(canonicalMacro)) ||
    (seg4 === 'mumbai-suburban' && (canonicalMacro === 'thane' || MUMBAI_SUB_MACRO_REGIONS.has(canonicalMacro))) ||
    (seg4 === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(destLoc)) ||
    (seg4 === 'mumbai-suburban' && seg5 === 'navi-mumbai-east' && destLoc === 'vashi') ||
    (seg4 === 'western-suburbs' && seg5 === 'mira-bhayandar' && destLoc === 'mira-road') ||
    (seg4 === 'mumbai-suburban' && seg5 === 'mira-bhayandar' && destLoc === 'mira-road');

  // Guard non-silo generic categories without duplicate redirect loop
  if (!isLegitAlias) return null;
  if (isSiloCategory(category) || template === 'generic') {
    return {
      action: '301',
      destination: `/services/${category}/${service}/${canonicalMacro}/${destLoc}`,
    };
  }
  return null;
}

/** Resolves a request pathname to pass / 301 / 308 / 410 via short-TTL L1 LRU. */
export function resolveRouteAction(pathname: string): RouteAction {
  triggerBackgroundRedisSync();
  const key = normalisePath(pathname);
  const cached = lruGet(key);
  if (cached) return cached;

  let result: RouteAction = { action: 'pass' };
  if (isRemovedPath(key)) {
    result = { action: '410' };
  } else {
    const entry = loadSlugRedirects().get(key);
    if (entry && normalisePath(entry.destination) !== key) {
      result =
        entry.statusCode === 308
          ? { action: '308', destination: entry.destination }
          : { action: '301', destination: entry.destination };
    } else {
      const canonicalRedirect = resolveCanonicalServiceRedirect(key);
      if (canonicalRedirect) result = canonicalRedirect;
    }
  }

  lruSet(key, result);
  return result;
}

/** Alias matching Phase 1 Master Execution Prompt naming contract. */
export const lookupRouteAction = resolveRouteAction;
