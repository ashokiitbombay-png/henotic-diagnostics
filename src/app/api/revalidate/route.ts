import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getClientIP } from '@/lib/rate-limit';
import { timingSafeCompare } from '@/lib/webhook/security';
import { revalidateRateLimit } from '@/lib/webhook/rate-limiter';
import { wpCacheInvalidate, wpCachePurgeByPrefix } from '@/lib/cache/wp-cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { deleteFailsafeData, clearFailsafeData } from '@/lib/wordpress/failsafeStore';
import { purgeNginxAndEdgeCache, resolvePathsForContent } from '@/lib/cache/nginx-purge';
import { broadcastRouteCacheFlush } from '@/lib/pseo/route-action-cache';

/**
 * Purges Redis cache keys written by `src/lib/payload/client.ts`
 * (`wp:payload:<collection>:*` and `wp:payload:globals:<globalSlug>`).
 */
async function purgePayloadSiloCache(
  collections: string[],
  globalSlug?: string,
): Promise<number> {
  let deleted = 0;
  for (const collection of collections) {
    deleted += await wpCachePurgeByPrefix(`payload:${collection}`);
  }
  if (globalSlug) {
    const ok = await wpCacheInvalidate('payload:globals', globalSlug);
    if (ok) deleted += 1;
  }
  return deleted;
}

/**
 * Enhanced ISR Revalidation API
 * 
 * Supports five modes:
 * 
 * 1. Single path:      POST { secret, path: "/services/mri-scan" }
 * 2. Service cascade:  POST { secret, service: "mri-scan", action?: "trash"|"delete" }
 *    → Invalidates Redis key + revalidateTag for service + deletes from failsafe if trashed
 * 3. Full purge:       POST { secret, purge: true }
 *    → Purges all Redis service keys + failsafe cache + revalidates all content tags
 * 4. Blog revalidate:  POST { secret, post: "understanding-mri", action?: "trash"|"delete" }
 *    → Invalidates single blog post Redis key + tag
 * 5. Tag revalidate:   POST { secret, tag: "wp:service:mri-scan" }
 *    → Directly revalidates a specific cache tag
 */
export async function POST(request: NextRequest) {
  try {
    // Rate limit: Redis-backed distributed limiter (30 req/min)
    const ip = getClientIP(request);
    const rateLimitResult = await revalidateRateLimit(ip);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { message: 'Rate limit exceeded for revalidation requests.' },
        { status: 429, headers: { 'Retry-After': String(rateLimitResult.resetSeconds) } }
      );
    }

    const body = await request.json();
    const { secret, path, service, post, page, purge, tag, tags, action, clearFailsafe, geneticSilo, geneticTestSlug, allergySilo, allergyTestSlug, niptSilo, niptTestSlug, dexaSilo, dexaScanSlug, liquidBiopsySilo, liquidBiopsySlug, healthCheckupSilo, healthCheckupSlug, ultrasoundSilo, ultrasoundSlug, pregnancySilo, pregnancySlug, dopplerSilo, dopplerSlug, diagnosticSilo, diagnosticSlug, pathologySilo, pathologySlug, breastSilo, breastSlug, fertilitySilo, fertilitySlug, mriSilo, mriSlug, petCtSilo, petCtSlug, locationSlug } = body;

    // Security: Timing-safe secret verification (header `x-revalidate-secret` OR JSON `body.secret`)
    const headerSecret = request.headers.get('x-revalidate-secret') || '';
    const candidateSecret = headerSecret || (typeof secret === 'string' ? secret : '');
    const expectedSecret = process.env.REVALIDATION_SECRET;
    if (!expectedSecret || !candidateSecret || !timingSafeCompare(candidateSecret, expectedSecret)) {
      return NextResponse.json({ message: 'Invalid secret token' }, { status: 401 });
    }

    const isDeleteAction = action === 'trash' || action === 'delete' || clearFailsafe === true;

    // ── Mode 1: Full Purge ─────────────────────────────────────────────
    if (purge === true) {
      const deletedServices = await wpCachePurgeByPrefix('service');
      const deletedPosts = await wpCachePurgeByPrefix('post');
      const deletedPages = await wpCachePurgeByPrefix('page');
      const deletedPostLists = await wpCachePurgeByPrefix('posts');
      const deletedPayload = await wpCachePurgeByPrefix('payload');

      // Purge all mirrored failsafe items on disk and memory
      const failsafeCleared = clearFailsafeData();

      // Tag-based purge — covers ALL PSEO & Payload silo pages without enumerating paths
      for (const cacheTag of Object.values(CACHE_TAGS)) {
        if (typeof cacheTag === 'string') {
          revalidateTag(cacheTag, 'max');
        }
      }

      // Also revalidate layout paths for safety
      revalidatePath('/services', 'layout');
      revalidatePath('/blog', 'layout');

      const cacheFlushBroadcast = await broadcastRouteCacheFlush({ reason: 'full-purge' });
      const edgePurge = await purgeNginxAndEdgeCache([], { purgeAll: true });

      return NextResponse.json({
        revalidated: true,
        mode: 'full-purge',
        failsafeCleared,
        cacheFlushBroadcast,
        edgePurge,
        redis: {
          services: deletedServices,
          posts: deletedPosts,
          pages: deletedPages,
          postLists: deletedPostLists,
          payload: deletedPayload,
        },
        now: Date.now()
      });
    }

    // ── Mode 2: Service Cascade (Tag-Based) ───────────────────────────
    if (service) {
      await wpCacheInvalidate('service', service);

      let failsafeEvicted = false;
      if (isDeleteAction) {
        failsafeEvicted = deleteFailsafeData(service);
      }

      // Single tag call invalidates ALL pages using this service data:
      // /services/[slug] + /services/[slug]/[region] + /services/[slug]/[region]/[location]
      revalidateTag(CACHE_TAGS.service(service), 'max');
      revalidatePath(`/services/${service}`, 'page');

      const edgePurge = await purgeNginxAndEdgeCache(resolvePathsForContent('service', service));

      return NextResponse.json({
        revalidated: true,
        mode: 'service-tag-cascade',
        service,
        action: action || 'update',
        failsafeEvicted,
        edgePurge,
        tag: CACHE_TAGS.service(service),
        message: 'All PSEO pages (service + region + location) invalidated via tag',
        redisPurged: true,
        now: Date.now()
      });
    }

    // ── Mode 3: Blog Post ──────────────────────────────────────────────
    if (post) {
      await wpCacheInvalidate('post', post);
      await wpCachePurgeByPrefix('posts');

      let failsafeEvicted = false;
      if (isDeleteAction) {
        failsafeEvicted = deleteFailsafeData(post);
      }

      revalidateTag(CACHE_TAGS.post(post), 'max');
      revalidateTag(CACHE_TAGS.postsList, 'max');
      revalidatePath(`/blog/${post}`, 'page');

      const edgePurge = await purgeNginxAndEdgeCache(resolvePathsForContent('post', post));

      return NextResponse.json({
        revalidated: true,
        mode: 'blog-post-tag',
        post,
        action: action || 'update',
        failsafeEvicted,
        edgePurge,
        tag: CACHE_TAGS.post(post),
        now: Date.now()
      });
    }

    // ── Mode 4: Specific Page ──────────────────────────────────────────
    if (page) {
      const pageUri = page.startsWith('/') ? page : `/${page}`;
      await wpCacheInvalidate('page', pageUri);

      let failsafeEvicted = false;
      if (isDeleteAction) {
        failsafeEvicted = deleteFailsafeData(pageUri) || deleteFailsafeData(page);
      }

      revalidateTag(CACHE_TAGS.page(pageUri), 'max');
      revalidatePath(pageUri, 'page');

      const edgePurge = await purgeNginxAndEdgeCache(resolvePathsForContent('page', pageUri));

      return NextResponse.json({
        revalidated: true,
        mode: 'page-revalidate',
        page: pageUri,
        action: action || 'update',
        failsafeEvicted,
        edgePurge,
        tag: CACHE_TAGS.page(pageUri),
        now: Date.now()
      });
    }

    // ── Mode 5: Direct Tag(s) Revalidation (incl. worker route-status flush) ──
    if (Array.isArray(tags) && tags.length > 0) {
      const cleanTags = tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0);
      let routeStatusFlushed = false;
      let sitemapsRevalidated = false;
      for (const t of cleanTags) {
        if (t === 'route-status' || t === 'published-pages') {
          routeStatusFlushed = true;
        }
        if (t === 'sitemaps') {
          sitemapsRevalidated = true;
        }
        revalidateTag(t, 'max');
      }
      const cacheFlushBroadcast =
        routeStatusFlushed || sitemapsRevalidated
          ? await broadcastRouteCacheFlush({ reason: 'direct-tags', tags: cleanTags })
          : null;
      if (routeStatusFlushed || sitemapsRevalidated) {
        revalidatePath('/sitemap.xml', 'page');
      }
      if (routeStatusFlushed) {
        revalidatePath('/services', 'layout');
        revalidatePath('/llms-full.txt', 'page');
        revalidatePath('/llms.txt', 'page');
      }
      return NextResponse.json({
        revalidated: true,
        mode: 'direct-tags',
        tags: cleanTags,
        routeStatusFlushed,
        sitemapsRevalidated,
        cacheFlushBroadcast,
        now: Date.now()
      });
    }

    if (tag) {
      const routeStatusFlushed = tag === 'route-status' || tag === 'published-pages';
      const sitemapsRevalidated = tag === 'sitemaps';
      const cacheFlushBroadcast =
        routeStatusFlushed || sitemapsRevalidated
          ? await broadcastRouteCacheFlush({ reason: 'direct-tag', tags: [tag] })
          : null;
      if (routeStatusFlushed) {
        revalidatePath('/services', 'layout');
        revalidatePath('/llms-full.txt', 'page');
        revalidatePath('/llms.txt', 'page');
      }
      if (routeStatusFlushed || sitemapsRevalidated) {
        revalidatePath('/sitemap.xml', 'page');
      }
      revalidateTag(tag, 'max');
      return NextResponse.json({
        revalidated: true,
        mode: 'direct-tag',
        tag,
        routeStatusFlushed,
        sitemapsRevalidated,
        cacheFlushBroadcast,
        now: Date.now()
      });
    }

    // ── Mode 6: Single Path (original behavior) ────────────────────────
    if (path) {
      revalidatePath(path, 'page');
      const edgePurge = await purgeNginxAndEdgeCache([path]);
      return NextResponse.json({ revalidated: true, mode: 'single-path', path, edgePurge, now: Date.now() });
    }

    // ── Mode 7: Genetic Testing & WES 4-Level Silo Cascade ─────────────
    if (geneticSilo === true || geneticTestSlug || (locationSlug && !allergySilo && !allergyTestSlug && !niptSilo && !niptTestSlug && !dexaSilo && !dexaScanSlug && !liquidBiopsySilo && !liquidBiopsySlug && !healthCheckupSilo && !healthCheckupSlug && !ultrasoundSilo && !ultrasoundSlug && !pregnancySilo && !pregnancySlug && !dopplerSilo && !dopplerSlug && !diagnosticSilo && !diagnosticSlug && !pathologySilo && !pathologySlug && !breastSilo && !breastSlug && !fertilitySilo && !fertilitySlug && !mriSilo && !mriSlug && !petCtSilo && !petCtSlug)) {
      const targetPaths: string[] = ['/services/genetic-testing'];
      await purgePayloadSiloCache(['wes-pages', 'wes-panels', 'genetic-services'], 'wes-trust');
      revalidateTag(CACHE_TAGS.wesTests, 'max');
      revalidateTag(CACHE_TAGS.geneticSilo, 'max');

      if (geneticTestSlug) {
        revalidateTag(CACHE_TAGS.service(geneticTestSlug), 'max');
        targetPaths.push(`/services/genetic-testing/${geneticTestSlug}`);
        targetPaths.push(`/services/${geneticTestSlug}`);
      }
      if (geneticTestSlug && locationSlug) {
        const locPath = `/services/genetic-testing/${geneticTestSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/genetic-testing', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'genetic-silo-cascade',
        geneticTestSlug: geneticTestSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 8: Allergy Testing & Specific IgE 4-Level Silo Cascade ────
    if (allergySilo === true || allergyTestSlug) {
      const targetPaths: string[] = ['/services/allergy-testing'];
      await purgePayloadSiloCache(['allergy-pages', 'allergy-panels'], 'allergy-trust');
      revalidateTag(CACHE_TAGS.allergyTests, 'max');
      revalidateTag(CACHE_TAGS.allergySilo, 'max');

      if (allergyTestSlug) {
        revalidateTag(CACHE_TAGS.service(allergyTestSlug), 'max');
        targetPaths.push(`/services/allergy-testing/${allergyTestSlug}`);
      }
      if (allergyTestSlug && locationSlug) {
        const locPath = `/services/allergy-testing/${allergyTestSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/allergy-testing', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'allergy-silo-cascade',
        allergyTestSlug: allergyTestSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 9: NIPT & Prenatal Genetic Screening 4-Level Silo Cascade ─
    if (niptSilo === true || niptTestSlug) {
      const targetPaths: string[] = ['/services/prenatal-testing'];
      await purgePayloadSiloCache(['nipt-pages', 'nipt-panels'], 'nipt-trust');
      revalidateTag(CACHE_TAGS.niptTests, 'max');
      revalidateTag(CACHE_TAGS.niptSilo, 'max');

      if (niptTestSlug) {
        revalidateTag(CACHE_TAGS.service(niptTestSlug), 'max');
        targetPaths.push(`/services/prenatal-testing/${niptTestSlug}`);
      }
      if (niptTestSlug && locationSlug) {
        const locPath = `/services/prenatal-testing/${niptTestSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/prenatal-testing', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'nipt-silo-cascade',
        niptTestSlug: niptTestSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 10: Bone Health & DEXA Scan 4-Level Silo Cascade ──────────
    if (dexaSilo === true || dexaScanSlug) {
      const targetPaths: string[] = ['/services/bone-health'];
      await purgePayloadSiloCache(['dexa-pages', 'dexa-panels'], 'dexa-trust');
      revalidateTag(CACHE_TAGS.dexaScans, 'max');
      revalidateTag(CACHE_TAGS.dexaSilo, 'max');

      if (dexaScanSlug) {
        revalidateTag(CACHE_TAGS.service(dexaScanSlug), 'max');
        targetPaths.push(`/services/bone-health/${dexaScanSlug}`);
      }
      if (dexaScanSlug && locationSlug) {
        const locPath = `/services/bone-health/${dexaScanSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/bone-health', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'dexa-silo-cascade',
        dexaScanSlug: dexaScanSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 11: Liquid Biopsy NGS 4-Level Silo Cascade ───────────────
    if (liquidBiopsySilo === true || liquidBiopsySlug) {
      const targetPaths: string[] = ['/services/liquid-biopsy'];
      await purgePayloadSiloCache(['liquid-biopsy-pages', 'liquid-biopsy-panels'], 'liquid-biopsy-trust');
      revalidateTag(CACHE_TAGS.liquidBiopsy, 'max');
      revalidateTag(CACHE_TAGS.liquidBiopsySilo, 'max');

      if (liquidBiopsySlug) {
        revalidateTag(CACHE_TAGS.service(liquidBiopsySlug), 'max');
        targetPaths.push(`/services/liquid-biopsy/${liquidBiopsySlug}`);
      }
      if (liquidBiopsySlug && locationSlug) {
        const locPath = `/services/liquid-biopsy/${liquidBiopsySlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/liquid-biopsy', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'liquid-biopsy-silo-cascade',
        liquidBiopsySlug: liquidBiopsySlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 12: Health Checkups 4-Level Silo Cascade ─────────────────
    if (healthCheckupSilo === true || healthCheckupSlug) {
      const targetPaths: string[] = ['/services/health-checkups'];
      await purgePayloadSiloCache(['health-checkup-pages', 'health-packages'], 'health-checkup-trust');
      revalidateTag(CACHE_TAGS.healthPackages, 'max');
      revalidateTag(CACHE_TAGS.healthCheckupSilo, 'max');

      if (healthCheckupSlug) {
        revalidateTag(CACHE_TAGS.service(healthCheckupSlug), 'max');
        targetPaths.push(`/services/health-checkups/${healthCheckupSlug}`);
      }
      if (healthCheckupSlug && locationSlug) {
        const locPath = `/services/health-checkups/${healthCheckupSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/health-checkups', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'health-checkup-silo-cascade',
        healthCheckupSlug: healthCheckupSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 13: Ultrasound & Sonography 4-Level Silo Cascade ─────────
    if (ultrasoundSilo === true || ultrasoundSlug) {
      const targetPaths: string[] = ['/services/ultrasound-sonography'];
      await purgePayloadSiloCache(['ultrasound-pages', 'ultrasound-panels'], 'ultrasound-trust');
      revalidateTag(CACHE_TAGS.ultrasoundScans, 'max');
      revalidateTag(CACHE_TAGS.ultrasoundSilo, 'max');

      if (ultrasoundSlug) {
        revalidateTag(CACHE_TAGS.service(ultrasoundSlug), 'max');
        targetPaths.push(`/services/ultrasound-sonography/${ultrasoundSlug}`);
      }
      if (ultrasoundSlug && locationSlug) {
        const locPath = `/services/ultrasound-sonography/${ultrasoundSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/ultrasound-sonography', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'ultrasound-silo-cascade',
        ultrasoundSlug: ultrasoundSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 14: Pregnancy & Fetal Medicine 4-Level Silo Cascade ──────
    if (pregnancySilo === true || pregnancySlug) {
      const targetPaths: string[] = ['/services/pregnancy-fetal-medicine'];
      await purgePayloadSiloCache(['pregnancy-pages', 'pregnancy-panels'], 'pregnancy-trust');
      revalidateTag(CACHE_TAGS.pregnancyScans, 'max');
      revalidateTag(CACHE_TAGS.pregnancySilo, 'max');

      if (pregnancySlug) {
        revalidateTag(CACHE_TAGS.service(pregnancySlug), 'max');
        targetPaths.push(`/services/pregnancy-fetal-medicine/${pregnancySlug}`);
      }
      if (pregnancySlug && locationSlug) {
        const locPath = `/services/pregnancy-fetal-medicine/${pregnancySlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/pregnancy-fetal-medicine', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'pregnancy-silo-cascade',
        pregnancySlug: pregnancySlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 16: Diagnostic Services 4-Level Silo Cascade ──────────────
    if (diagnosticSilo === true || diagnosticSlug) {
      const targetPaths: string[] = ['/services/diagnostic-services'];
      await purgePayloadSiloCache(['diagnostic-pages', 'diagnostic-panels'], 'diagnostic-trust');
      revalidateTag(CACHE_TAGS.diagnosticServices, 'max');
      revalidateTag(CACHE_TAGS.diagnosticSilo, 'max');

      if (diagnosticSlug) {
        revalidateTag(CACHE_TAGS.service(diagnosticSlug), 'max');
        targetPaths.push(`/services/diagnostic-services/${diagnosticSlug}`);
      }
      if (diagnosticSlug && locationSlug) {
        const locPath = `/services/diagnostic-services/${diagnosticSlug}/${locationSlug}`;
        revalidatePath(locPath);
        targetPaths.push(locPath);
      }
      revalidatePath('/services/diagnostic-services', 'layout');
      await purgeNginxAndEdgeCache(targetPaths);

      return NextResponse.json({
        revalidated: true,
        mode: 'diagnostic-silo-cascade',
        diagnosticSlug: diagnosticSlug || null,
        locationSlug: locationSlug || null,
        purgedPaths: targetPaths,
        timestamp: Date.now(),
      });
    }

    // ── Mode 15: Doppler Studies 4-Level Silo Cascade ─────────────────
    if (dopplerSilo === true || dopplerSlug) {
      const targetPaths: string[] = ['/services/doppler-studies'];
      await purgePayloadSiloCache(['doppler-pages', 'doppler-panels'], 'doppler-trust');
      revalidateTag(CACHE_TAGS.dopplerScans, 'max');
      revalidateTag(CACHE_TAGS.dopplerSilo, 'max');

      if (dopplerSlug) {
        revalidateTag(CACHE_TAGS.service(dopplerSlug), 'max');
        targetPaths.push(`/services/doppler-studies/${dopplerSlug}`);
      }
      if (dopplerSlug && locationSlug) {
        const locPath = `/services/doppler-studies/${dopplerSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/doppler-studies', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'doppler-silo-cascade',
        dopplerSlug: dopplerSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 17: Pathology & Lab Tests 4-Level Silo Cascade ───────────
    if (pathologySilo === true || pathologySlug) {
      const targetPaths: string[] = ['/services/pathology-lab-tests'];
      await purgePayloadSiloCache(['pathology-pages', 'pathology-panels'], 'pathology-trust');
      revalidateTag(CACHE_TAGS.pathologyTests, 'max');
      revalidateTag(CACHE_TAGS.pathologySilo, 'max');

      if (pathologySlug) {
        revalidateTag(CACHE_TAGS.service(pathologySlug), 'max');
        targetPaths.push(`/services/pathology-lab-tests/${pathologySlug}`);
      }
      if (pathologySlug && locationSlug) {
        const locPath = `/services/pathology-lab-tests/${pathologySlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/pathology-lab-tests', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'pathology-silo-cascade',
        pathologySlug: pathologySlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 18: Breast Imaging & 3D Mammography 4-Level Silo Cascade ──
    if (breastSilo === true || breastSlug) {
      const targetPaths: string[] = ['/services/breast-imaging'];
      await purgePayloadSiloCache(['breast-pages', 'breast-packages'], 'breast-trust');
      revalidateTag(CACHE_TAGS.breastImaging, 'max');
      revalidateTag(CACHE_TAGS.breastSilo, 'max');

      if (breastSlug) {
        revalidateTag(CACHE_TAGS.service(breastSlug), 'max');
        targetPaths.push(`/services/breast-imaging/${breastSlug}`);
      }
      if (breastSlug && locationSlug) {
        const locPath = `/services/breast-imaging/${breastSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/breast-imaging', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'breast-silo-cascade',
        breastSlug: breastSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 19: Women's Health & Fertility Services 4-Level Silo Cascade ──
    if (fertilitySilo === true || fertilitySlug) {
      const targetPaths: string[] = ['/services/womens-fertility'];
      await purgePayloadSiloCache(['fertility-pages', 'fertility-packages'], 'fertility-trust');
      revalidateTag(CACHE_TAGS.fertilityServices, 'max');
      revalidateTag(CACHE_TAGS.fertilitySilo, 'max');

      if (fertilitySlug) {
        revalidateTag(CACHE_TAGS.service(fertilitySlug), 'max');
        targetPaths.push(`/services/womens-fertility/${fertilitySlug}`);
      }
      if (fertilitySlug && locationSlug) {
        const locPath = `/services/womens-fertility/${fertilitySlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/womens-fertility', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'fertility-silo-cascade',
        fertilitySlug: fertilitySlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 20: MRI Services 4-Level Silo Cascade ─────────────────────
    if (mriSilo === true || mriSlug) {
      const targetPaths: string[] = ['/services/mri-services'];
      await purgePayloadSiloCache(['mri-pages', 'mri-scans'], 'mri-trust');
      revalidateTag(CACHE_TAGS.mriPages, 'max');
      revalidateTag(CACHE_TAGS.mriTrust, 'max');
      revalidateTag(CACHE_TAGS.mriSilo, 'max');

      if (mriSlug) {
        revalidateTag(CACHE_TAGS.mriPage(mriSlug), 'max');
        revalidateTag(CACHE_TAGS.service(mriSlug), 'max');
        targetPaths.push(`/services/mri-services/${mriSlug}`);
      }
      if (mriSlug && locationSlug) {
        const locPath = `/services/mri-services/${mriSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/mri-services', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'mri-silo-cascade',
        mriSlug: mriSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── Mode 21: PET CT & Nuclear Medicine 5-Level Silo Cascade ─────────
    if (petCtSilo === true || petCtSlug) {
      const targetPaths: string[] = ['/services/pet-ct-scans'];
      await purgePayloadSiloCache(['pet-ct-pages', 'pet-ct-scans'], 'pet-ct-trust');
      revalidateTag(CACHE_TAGS.petCtScans, 'max');
      revalidateTag(CACHE_TAGS.petCtSilo, 'max');

      if (petCtSlug) {
        revalidateTag(CACHE_TAGS.service(petCtSlug), 'max');
        targetPaths.push(`/services/pet-ct-scans/${petCtSlug}`);
      }
      if (petCtSlug && locationSlug) {
        const locPath = `/services/pet-ct-scans/${petCtSlug}/${locationSlug}`;
        targetPaths.push(locPath);
        revalidatePath(locPath, 'page');
      } else {
        revalidatePath('/services/pet-ct-scans', 'layout');
      }

      const edgePurge = await purgeNginxAndEdgeCache(targetPaths);
      return NextResponse.json({
        revalidated: true,
        mode: 'pet-ct-silo-cascade',
        petCtSlug: petCtSlug || null,
        locationSlug: locationSlug || null,
        paths: targetPaths,
        edgePurge,
        now: Date.now(),
      });
    }

    // ── No Valid Target Provided ───────────────────────────────────────
    return NextResponse.json({
      message: 'Bad Request: Missing revalidation target. Specify service, post, page, path, tag, or purge: true.',
    }, { status: 400 });

  } catch (error) {
    console.error('Revalidation Error:', error);
    return NextResponse.json({ message: 'Error processing revalidation request' }, { status: 500 });
  }
}
