import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getClientIP } from '@/lib/rate-limit';
import { timingSafeCompare } from '@/lib/webhook/security';
import { revalidateRateLimit } from '@/lib/webhook/rate-limiter';
import { wpCacheInvalidate, wpCachePurgeByPrefix } from '@/lib/cache/wp-cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { deleteFailsafeData, clearFailsafeData } from '@/lib/wordpress/failsafeStore';
import { purgeNginxAndEdgeCache, resolvePathsForContent } from '@/lib/cache/nginx-purge';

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
    const { secret, path, service, post, page, purge, tag, action, clearFailsafe, geneticSilo, geneticTestSlug, locationSlug } = body;

    // Security: Timing-safe secret verification
    const expectedSecret = process.env.REVALIDATION_SECRET;
    if (!expectedSecret || !secret || !timingSafeCompare(secret, expectedSecret)) {
      return NextResponse.json({ message: 'Invalid secret token' }, { status: 401 });
    }

    const isDeleteAction = action === 'trash' || action === 'delete' || clearFailsafe === true;

    // ── Mode 1: Full Purge ─────────────────────────────────────────────
    if (purge === true) {
      const deletedServices = await wpCachePurgeByPrefix('service');
      const deletedPosts = await wpCachePurgeByPrefix('post');
      const deletedPages = await wpCachePurgeByPrefix('page');
      const deletedPostLists = await wpCachePurgeByPrefix('posts');

      // Purge all mirrored failsafe items on disk and memory
      const failsafeCleared = clearFailsafeData();

      // Tag-based purge — covers ALL PSEO pages without enumerating paths
      revalidateTag(CACHE_TAGS.servicesList, 'max');
      revalidateTag(CACHE_TAGS.postsList, 'max');
      revalidateTag(CACHE_TAGS.conditionsList, 'max');
      revalidateTag(CACHE_TAGS.siteConfig, 'max');

      // Also revalidate layout paths for safety
      revalidatePath('/services', 'layout');
      revalidatePath('/blog', 'layout');

      const edgePurge = await purgeNginxAndEdgeCache([], { purgeAll: true });

      return NextResponse.json({
        revalidated: true,
        mode: 'full-purge',
        failsafeCleared,
        edgePurge,
        redis: {
          services: deletedServices,
          posts: deletedPosts,
          pages: deletedPages,
          postLists: deletedPostLists,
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

    // ── Mode 5: Direct Tag Revalidation ────────────────────────────────
    if (tag) {
      revalidateTag(tag, 'max');
      return NextResponse.json({
        revalidated: true,
        mode: 'direct-tag',
        tag,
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
    if (geneticSilo === true || geneticTestSlug || locationSlug) {
      const targetPaths: string[] = ['/services/genetic-testing'];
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

    // ── No Valid Target Provided ───────────────────────────────────────
    return NextResponse.json({
      message: 'Bad Request: Missing revalidation target. Specify service, post, page, path, tag, or purge: true.',
    }, { status: 400 });

  } catch (error) {
    console.error('Revalidation Error:', error);
    return NextResponse.json({ message: 'Error processing revalidation request' }, { status: 500 });
  }
}
