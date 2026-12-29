import { revalidateTag } from 'next/cache';
import { getRedis } from '@/lib/cache/redis';
import { wpCacheInvalidate, wpCachePurgeByPrefix } from '@/lib/cache/wp-cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { EdgePurgeResult, purgeNginxAndEdgeCache, resolvePathsForContent } from '@/lib/cache/nginx-purge';
import { broadcastRouteCacheFlush } from '@/lib/pseo/route-action-cache';

// ── Constants ────────────────────────────────────────────────────────────

/** Deduplication window: collect slugs for this many seconds before flushing */
const DEBOUNCE_SECONDS = 5;

/** If more than this many unique slugs in a batch, do a full purge instead */
const FULL_PURGE_THRESHOLD = 50;

/** Redis key prefixes for the queue sets */
const QUEUE_KEY = (type: string) => `revalidate:queue:${type}`;
const LOCK_KEY = (type: string) => `revalidate:lock:${type}`;

// ── Enqueue ──────────────────────────────────────────────────────────────

/**
 * Add a slug to the deduplication queue.
 *
 * How it works:
 * 1. SADD the slug to a Redis Set (natural dedup — sets only store unique values)
 * 2. If this is the first slug (set was just created), set a TTL on the key
 *    as a safety net and return `shouldFlush: true` so the caller knows
 *    to schedule a flush.
 *
 * @param type  Content type ('service', 'post', 'page', 'condition')
 * @param slug  The content slug to queue for revalidation
 * @returns { queued: boolean, shouldFlush: boolean, queueSize: number }
 */
export async function enqueueRevalidation(
  type: string,
  slug: string
): Promise<{ queued: boolean; shouldFlush: boolean; queueSize: number }> {
  const redis = getRedis();

  if (!redis) {
    // No Redis → process immediately (no queuing)
    return { queued: false, shouldFlush: false, queueSize: 0 };
  }

  const key = QUEUE_KEY(type);

  try {
    // SADD returns the number of NEW elements added (0 if slug already in set)
    const added = await redis.sadd(key, slug);
    const size = await redis.scard(key);

    // Set a safety TTL on the queue key (auto-expire if flush never happens)
    if (added > 0 && size === 1) {
      // First slug in a new batch — set TTL and signal flush needed
      await redis.expire(key, DEBOUNCE_SECONDS + 10); // 10s safety margin
      return { queued: true, shouldFlush: true, queueSize: 1 };
    }

    return { queued: true, shouldFlush: false, queueSize: size };
  } catch (err) {
    console.warn(`[Queue] Failed to enqueue ${type}/${slug}:`, err);
    return { queued: false, shouldFlush: false, queueSize: 0 };
  }
}

// ── Flush & Process ──────────────────────────────────────────────────────

/**
 * Atomically read and clear the deduplication queue, then batch-process
 * all queued slugs using tag-based revalidation.
 *
 * KEY ARCHITECTURE DECISION:
 * Instead of calling revalidatePath for each path (O(n × regions × locations)),
 * we use revalidateTag which invalidates ALL pages that fetched data with
 * that tag — a single O(1) call per slug, regardless of how many PSEO
 * pages (service/region/location combinations) exist.
 *
 * Uses a Redis lock to prevent concurrent flushes from racing.
 *
 * @param type  Content type ('service', 'post', 'page', 'condition')
 * @returns Summary of what was processed
 */
export async function flushAndProcess(type: string): Promise<{
  processed: number;
  slugs: string[];
  mode: 'tag-invalidate' | 'full-purge' | 'empty' | 'skipped';
  edgePurge?: EdgePurgeResult;
}> {
  const redis = getRedis();

  if (!redis) {
    return { processed: 0, slugs: [], mode: 'skipped' };
  }

  const lockKey = LOCK_KEY(type);
  const queueKey = QUEUE_KEY(type);

  // Acquire lock (SET NX EX) — prevents concurrent flushes
  const lockAcquired = await redis.set(lockKey, '1', { nx: true, ex: 30 });
  if (!lockAcquired) {
    console.log(`[Queue] Flush already in progress for ${type} — skipping`);
    return { processed: 0, slugs: [], mode: 'skipped' };
  }

  try {
    // Atomically read all members and delete the set
    const slugs = await redis.smembers(queueKey) as string[];
    await redis.del(queueKey);

    if (slugs.length === 0) {
      return { processed: 0, slugs: [], mode: 'empty' };
    }

    console.log(`🔄 [Queue] Flushing ${slugs.length} ${type} slug(s): [${slugs.slice(0, 10).join(', ')}${slugs.length > 10 ? '...' : ''}]`);

    // ── Smart Threshold Decision ─────────────────────────────────────
    if (type === 'service') {
      await wpCachePurgeByPrefix('payload:specialty-silo-services');
      if (slugs.length >= FULL_PURGE_THRESHOLD) {
        // Too many — full purge is cheaper than individual tag invalidations
        await wpCachePurgeByPrefix('service');
        revalidateTag(CACHE_TAGS.servicesList, 'max');
        const edgePurge = await purgeNginxAndEdgeCache([], { purgeAll: true });
        console.log(`✅ [Queue] Full service tag purge (${slugs.length} slugs exceeded threshold)`);
        return { processed: slugs.length, slugs, mode: 'full-purge', edgePurge };
      }

      // Per-service tag-based invalidation — O(1) per slug
      for (const slug of slugs) {
        await wpCacheInvalidate('service', slug);
        // This single call invalidates /services/[slug], /services/[slug]/[region],
        // AND /services/[slug]/[region]/[location] — all pages that used this tag
        revalidateTag(CACHE_TAGS.service(slug), 'max');
      }
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('service', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated ${slugs.length} service(s) — all PSEO pages included`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    const siloFlushMap: Record<
      string,
      {
        collections: string[];
        globalSlug: string;
        tags: string[];
        isPage?: boolean;
        extraPageTag?: (slug: string) => string;
      }
    > = {
      'health-packages': {
        collections: ['health-packages'],
        globalSlug: 'health-checkup-trust',
        tags: [CACHE_TAGS.healthPackages, CACHE_TAGS.healthCheckupSilo],
      },
      'health-checkup-page': {
        collections: ['health-checkup-pages'],
        globalSlug: 'health-checkup-trust',
        tags: [CACHE_TAGS.healthPackages, CACHE_TAGS.healthCheckupSilo],
        isPage: true,
      },
      'nipt-tests': {
        collections: ['nipt-panels'],
        globalSlug: 'nipt-trust',
        tags: [CACHE_TAGS.niptTests, CACHE_TAGS.niptSilo],
      },
      'nipt-page': {
        collections: ['nipt-pages'],
        globalSlug: 'nipt-trust',
        tags: [CACHE_TAGS.niptTests, CACHE_TAGS.niptSilo],
        isPage: true,
      },
      'dexa-scans': {
        collections: ['dexa-panels'],
        globalSlug: 'dexa-trust',
        tags: [CACHE_TAGS.dexaScans, CACHE_TAGS.dexaSilo],
      },
      'dexa-page': {
        collections: ['dexa-pages'],
        globalSlug: 'dexa-trust',
        tags: [CACHE_TAGS.dexaScans, CACHE_TAGS.dexaSilo],
        isPage: true,
      },
      'allergy-tests': {
        collections: ['allergy-panels'],
        globalSlug: 'allergy-trust',
        tags: [CACHE_TAGS.allergyTests, CACHE_TAGS.allergySilo],
      },
      'allergy-page': {
        collections: ['allergy-pages'],
        globalSlug: 'allergy-trust',
        tags: [CACHE_TAGS.allergyTests, CACHE_TAGS.allergySilo],
        isPage: true,
      },
      'liquid-biopsy': {
        collections: ['liquid-biopsy-panels'],
        globalSlug: 'liquid-biopsy-trust',
        tags: [CACHE_TAGS.liquidBiopsy, CACHE_TAGS.liquidBiopsySilo],
      },
      'liquid-biopsy-page': {
        collections: ['liquid-biopsy-pages'],
        globalSlug: 'liquid-biopsy-trust',
        tags: [CACHE_TAGS.liquidBiopsy, CACHE_TAGS.liquidBiopsySilo],
        isPage: true,
      },
      'wes-tests': {
        collections: ['wes-panels', 'medical-reviewers'],
        globalSlug: 'wes-trust',
        tags: [CACHE_TAGS.wesTests, CACHE_TAGS.geneticSilo],
      },
      'wes-page': {
        collections: ['wes-pages', 'genetic-services'],
        globalSlug: 'wes-trust',
        tags: [CACHE_TAGS.wesTests, CACHE_TAGS.geneticSilo],
        isPage: true,
      },
      'ultrasound-scans': {
        collections: ['ultrasound-panels'],
        globalSlug: 'ultrasound-trust',
        tags: [CACHE_TAGS.ultrasoundScans, CACHE_TAGS.ultrasoundSilo],
      },
      'ultrasound-page': {
        collections: ['ultrasound-pages'],
        globalSlug: 'ultrasound-trust',
        tags: [CACHE_TAGS.ultrasoundScans, CACHE_TAGS.ultrasoundSilo],
        isPage: true,
      },
      'pregnancy-scans': {
        collections: ['pregnancy-panels'],
        globalSlug: 'pregnancy-trust',
        tags: [CACHE_TAGS.pregnancyScans, CACHE_TAGS.pregnancySilo],
      },
      'pregnancy-page': {
        collections: ['pregnancy-pages'],
        globalSlug: 'pregnancy-trust',
        tags: [CACHE_TAGS.pregnancyScans, CACHE_TAGS.pregnancySilo],
        isPage: true,
      },
      'doppler-scans': {
        collections: ['doppler-panels'],
        globalSlug: 'doppler-trust',
        tags: [CACHE_TAGS.dopplerScans, CACHE_TAGS.dopplerSilo],
      },
      'doppler-page': {
        collections: ['doppler-pages'],
        globalSlug: 'doppler-trust',
        tags: [CACHE_TAGS.dopplerScans, CACHE_TAGS.dopplerSilo],
        isPage: true,
      },
      'diagnostic-services': {
        collections: ['diagnostic-panels'],
        globalSlug: 'diagnostic-trust',
        tags: [CACHE_TAGS.diagnosticServices, CACHE_TAGS.diagnosticSilo],
      },
      'diagnostic-page': {
        collections: ['diagnostic-pages'],
        globalSlug: 'diagnostic-trust',
        tags: [CACHE_TAGS.diagnosticServices, CACHE_TAGS.diagnosticSilo],
        isPage: true,
      },
      'pathology-tests': {
        collections: ['pathology-panels'],
        globalSlug: 'pathology-trust',
        tags: [CACHE_TAGS.pathologyTests, CACHE_TAGS.pathologySilo],
      },
      'pathology-page': {
        collections: ['pathology-pages'],
        globalSlug: 'pathology-trust',
        tags: [CACHE_TAGS.pathologyTests, CACHE_TAGS.pathologySilo],
        isPage: true,
      },
      'breast-imaging': {
        collections: ['breast-packages'],
        globalSlug: 'breast-trust',
        tags: [CACHE_TAGS.breastImaging, CACHE_TAGS.breastSilo],
      },
      'breast-page': {
        collections: ['breast-pages'],
        globalSlug: 'breast-trust',
        tags: [CACHE_TAGS.breastImaging, CACHE_TAGS.breastSilo],
        isPage: true,
      },
      'fertility-services': {
        collections: ['fertility-packages'],
        globalSlug: 'fertility-trust',
        tags: [CACHE_TAGS.fertilityServices, CACHE_TAGS.fertilitySilo],
      },
      'fertility-page': {
        collections: ['fertility-pages'],
        globalSlug: 'fertility-trust',
        tags: [CACHE_TAGS.fertilityServices, CACHE_TAGS.fertilitySilo],
        isPage: true,
      },
      'mri-services': {
        collections: ['mri-scans'],
        globalSlug: 'mri-trust',
        tags: [CACHE_TAGS.mriPages, CACHE_TAGS.mriTrust, CACHE_TAGS.mriSilo],
      },
      'mri-page': {
        collections: ['mri-pages'],
        globalSlug: 'mri-trust',
        tags: [CACHE_TAGS.mriPages, CACHE_TAGS.mriSilo],
        isPage: true,
        extraPageTag: (slug) => CACHE_TAGS.mriPage(slug),
      },
      'interventional-cardiology': {
        collections: ['interventional-cardiology-procedures'],
        globalSlug: 'interventional-cardiology-trust',
        tags: [
          CACHE_TAGS.interventionalCardiology,
          CACHE_TAGS.interventionalCardiologyTrust,
          CACHE_TAGS.interventionalCardiologySilo,
        ],
      },
      'interventional-cardiology-page': {
        collections: ['interventional-cardiology-pages'],
        globalSlug: 'interventional-cardiology-trust',
        tags: [CACHE_TAGS.interventionalCardiology, CACHE_TAGS.interventionalCardiologySilo],
        isPage: true,
        extraPageTag: (slug) => CACHE_TAGS.interventionalCardiologyPage(slug),
      },
      'liver-fibroscan': {
        collections: ['liver-fibroscan-panels'],
        globalSlug: 'liver-fibroscan-trust',
        tags: [
          CACHE_TAGS.liverFibroscan,
          CACHE_TAGS.liverFibroscanTrust,
          CACHE_TAGS.liverFibroscanSilo,
        ],
      },
      'liver-fibroscan-page': {
        collections: ['liver-fibroscan-pages'],
        globalSlug: 'liver-fibroscan-trust',
        tags: [CACHE_TAGS.liverFibroscan, CACHE_TAGS.liverFibroscanSilo],
        isPage: true,
        extraPageTag: (slug) => CACHE_TAGS.liverFibroscanPage(slug),
      },
    };

    const siloConfig = siloFlushMap[type];
    if (siloConfig) {
      for (const collection of siloConfig.collections) {
        await wpCachePurgeByPrefix(`payload:${collection}`);
      }
      await wpCacheInvalidate('payload:globals', siloConfig.globalSlug);
      if (siloConfig.isPage) {
        for (const slug of slugs) {
          if (siloConfig.extraPageTag) {
            revalidateTag(siloConfig.extraPageTag(slug), 'max');
          }
          revalidateTag(CACHE_TAGS.service(slug), 'max');
        }
      }
      for (const t of siloConfig.tags) {
        revalidateTag(t, 'max');
      }
      const edgePurge = await purgeNginxAndEdgeCache(
        siloConfig.isPage
          ? slugs.flatMap((slug) => resolvePathsForContent(type, slug))
          : resolvePathsForContent(type, '')
      );
      console.log(`✅ [Queue] Tag-invalidated ${type} (${slugs.length} slug(s)) + Payload Redis cache`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'specialty-silo-category') {
      await wpCachePurgeByPrefix('payload:specialty-silo-categories');
      revalidateTag(CACHE_TAGS.specialtySiloCategories, 'max');
      revalidateTag(CACHE_TAGS.specialtySiloSilo, 'max');
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('specialty-silo-category', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated specialty-silo-category (${slugs.length} slug(s))`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'specialty-silo-service') {
      await wpCachePurgeByPrefix('payload:specialty-silo-services');
      for (const slug of slugs) {
        revalidateTag(CACHE_TAGS.specialtySiloService(slug), 'max');
        revalidateTag(CACHE_TAGS.service(slug), 'max');
      }
      revalidateTag(CACHE_TAGS.specialtySiloServices, 'max');
      revalidateTag(CACHE_TAGS.specialtySiloSilo, 'max');
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('specialty-silo-service', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated specialty-silo-service (${slugs.length} slug(s))`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'specialty-silo-guide') {
      await wpCachePurgeByPrefix('payload:specialty-silo-guides');
      revalidateTag(CACHE_TAGS.specialtySiloGuides, 'max');
      revalidateTag(CACHE_TAGS.specialtySiloSilo, 'max');
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('specialty-silo-guide', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated specialty-silo-guide (${slugs.length} slug(s))`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'governance-partners') {
      await wpCachePurgeByPrefix('payload:partners');
      await wpCachePurgeByPrefix('payload:partner-services');
      revalidateTag(CACHE_TAGS.servicesList, 'max');
      revalidateTag(CACHE_TAGS.locationsList, 'max');
      await broadcastRouteCacheFlush({ reason: 'cms-governance-partners' });
      const edgePurge = await purgeNginxAndEdgeCache(['/locations', '/services', '/pricing']);
      console.log(`✅ [Queue] Tag-invalidated governance-partners (${slugs.length} item(s))`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'governance-routes') {
      await wpCachePurgeByPrefix('payload:slug-redirects');
      await wpCachePurgeByPrefix('payload:published-pages');
      revalidateTag('route-status', 'max');
      revalidateTag('sitemaps', 'max');
      await broadcastRouteCacheFlush({ reason: 'cms-governance-routes' });
      const edgePurge = await purgeNginxAndEdgeCache(['/sitemap.xml', '/sitemap']);
      console.log(`✅ [Queue] Tag-invalidated governance-routes (${slugs.length} item(s))`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'genetic-silo') {
      for (const slug of slugs) {
        revalidateTag(CACHE_TAGS.location(slug), 'max');
      }
      revalidateTag(CACHE_TAGS.geneticSilo, 'max');
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('genetic-silo', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated ${slugs.length} genetic silo location/region node(s)`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'post') {
      // Blog posts: purge list cache + invalidate each post tag
      await wpCachePurgeByPrefix('posts');
      for (const slug of slugs) {
        await wpCacheInvalidate('post', slug);
        revalidateTag(CACHE_TAGS.post(slug), 'max');
      }
      revalidateTag(CACHE_TAGS.postsList, 'max');
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('post', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated ${slugs.length} blog post(s)`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'page') {
      await wpCachePurgeByPrefix('payload:specialty-silo-categories');
      await wpCachePurgeByPrefix('payload:specialty-silo-guides');
      for (const slug of slugs) {
        await wpCacheInvalidate('page', `/${slug}`);
        revalidateTag(CACHE_TAGS.page(`/${slug}`), 'max');
      }
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('page', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated ${slugs.length} page(s)`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    if (type === 'condition') {
      for (const slug of slugs) {
        revalidateTag(CACHE_TAGS.condition(slug), 'max');
      }
      revalidateTag(CACHE_TAGS.conditionsList, 'max');
      const edgePurge = await purgeNginxAndEdgeCache(
        slugs.flatMap((slug) => resolvePathsForContent('condition', slug))
      );
      console.log(`✅ [Queue] Tag-invalidated ${slugs.length} condition(s)`);
      return { processed: slugs.length, slugs, mode: 'tag-invalidate', edgePurge };
    }

    return { processed: 0, slugs, mode: 'skipped' };
  } finally {
    // Always release lock
    await redis.del(lockKey).catch(() => {});
  }
}

/**
 * Get the debounce delay in milliseconds.
 * Exposed for use by the webhook handler to schedule the flush.
 */
export const FLUSH_DELAY_MS = DEBOUNCE_SECONDS * 1000;
