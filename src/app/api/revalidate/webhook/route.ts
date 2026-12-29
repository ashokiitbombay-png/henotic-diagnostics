import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse, after } from 'next/server';
import { getClientIP } from '@/lib/rate-limit';
import { verifyHMAC, verifyPayloadCMSSignature, timingSafeCompare, verifyTimestamp, checkNonce } from '@/lib/webhook/security';
import { webhookRateLimit } from '@/lib/webhook/rate-limiter';
import { enqueueRevalidation, flushAndProcess, FLUSH_DELAY_MS } from '@/lib/webhook/queue';
import { wpCacheInvalidate, wpCachePurgeByPrefix } from '@/lib/cache/wp-cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { getRedis } from '@/lib/cache/redis';
import { deleteFailsafeData } from '@/lib/wordpress/failsafeStore';
import { purgeNginxAndEdgeCache, resolvePathsForContent } from '@/lib/cache/nginx-purge';
import { broadcastRouteCacheFlush } from '@/lib/pseo/route-action-cache';

// ── CMS Source Detection ─────────────────────────────────────────────────

type CMSSource = 'wordpress' | 'payload' | 'unknown';

interface NormalizedWebhookPayload {
  source: CMSSource;
  contentType: string | null;  // 'service' | 'post' | 'page' | 'condition' | null
  slug: string | null;
  action: string;
}

/**
 * Detect the CMS source from request headers.
 *
 * WordPress:   X-Webhook-Signature or X-Revalidation-Secret
 * Payload CMS: payload-signature
 */
function detectCMSSource(request: NextRequest): CMSSource {
  if (request.headers.get('payload-signature')) return 'payload';
  if (
    request.headers.get('X-Webhook-Signature') ||
    request.headers.get('X-Revalidation-Secret')
  ) return 'wordpress';
  return 'unknown';
}

/**
 * Normalize a CMS webhook payload into a unified shape.
 *
 * WordPress sends:  { post_type, post_name, action, ID }
 * Payload CMS sends: { collection, operation, doc: { slug, id, ... } }
 */
function normalizePayload(source: CMSSource, body: Record<string, unknown>): NormalizedWebhookPayload {
  if (source === 'payload') {
    const collection = (body.collection as string | undefined) ?? (body.global ? `global:${body.global as string}` : undefined);
    const operation = (body.operation || 'update') as string;
    const doc = body.doc as Record<string, unknown> | undefined;
    const slug = (doc?.slug || doc?.code || doc?.id || (body.global as string | undefined) || '') as string;

    // Map Payload CMS collections to our content types
    const typeMap: Record<string, string> = {
      services: 'service',
      posts: 'post',
      pages: 'page',
      conditions: 'condition',
      'blog-posts': 'post',
      // Health checkup authority pages → revalidates CACHE_TAGS.service(slug) + healthPackages
      'health-checkup-pages': 'health-checkup-page',
      // Packages & trust global are shared by the 26 authority pages → healthPackages tag is revalidated
      'health-packages': 'health-packages',
      'global:health-checkup-trust': 'health-packages',
      // NIPT prenatal screening authority pages, panels & trust global
      'nipt-pages': 'nipt-page',
      'nipt-panels': 'nipt-tests',
      'global:nipt-trust': 'nipt-tests',
      // DEXA bone density & osteoporosis 4-level silo collections
      'dexa-pages': 'dexa-page',
      'dexa-panels': 'dexa-scans',
      'global:dexa-trust': 'dexa-scans',
      // Allergy & Liquid Biopsy clusters
      'allergy-pages': 'allergy-page',
      'allergy-panels': 'allergy-tests',
      'global:allergy-trust': 'allergy-tests',
      'liquid-biopsy-pages': 'liquid-biopsy-page',
      'liquid-biopsy-panels': 'liquid-biopsy',
      'global:liquid-biopsy-trust': 'liquid-biopsy',
      // Whole Exome Sequencing (WES) & Genetic Testing 4-level silo collections
      'wes-pages': 'wes-page',
      'wes-panels': 'wes-tests',
      'global:wes-trust': 'wes-tests',
      // Ultrasound & Sonography 4-level silo collections
      'ultrasound-pages': 'ultrasound-page',
      'ultrasound-panels': 'ultrasound-scans',
      'global:ultrasound-trust': 'ultrasound-scans',
      // Pregnancy & Fetal Medicine 4-level silo collections
      'pregnancy-pages': 'pregnancy-page',
      'pregnancy-panels': 'pregnancy-scans',
      'global:pregnancy-trust': 'pregnancy-scans',
      // Doppler Studies & Vascular Hemodynamics 4-level silo collections
      'doppler-pages': 'doppler-page',
      'doppler-panels': 'doppler-scans',
      'global:doppler-trust': 'doppler-scans',
  // Diagnostic Services & Center 4-level silo collections
  'diagnostic-pages': 'diagnostic-page',
  'diagnostic-panels': 'diagnostic-services',
  'global:diagnostic-trust': 'diagnostic-services',
  // Pathology & Lab Tests 4-level silo collections
  'pathology-pages': 'pathology-page',
  'pathology-panels': 'pathology-tests',
  'global:pathology-trust': 'pathology-tests',
  // Breast Imaging & 3D Mammography 4-level silo collections
  'breast-pages': 'breast-page',
  'breast-packages': 'breast-imaging',
  'global:breast-trust': 'breast-imaging',
  // Women's Health & Fertility Services 4-level silo collections
  'fertility-pages': 'fertility-page',
  'fertility-packages': 'fertility-services',
  'global:fertility-trust': 'fertility-services',
  // MRI Services & 3.0T Wide-Bore 4-level silo collections
  'mri-pages': 'mri-page',
  'mri-scans': 'mri-services',
  'global:mri-trust': 'mri-services',
  // Interventional Cardiology nested silo collections
  'interventional-cardiology-pages': 'interventional-cardiology-page',
  'interventional-cardiology-procedures': 'interventional-cardiology',
  'global:interventional-cardiology-trust': 'interventional-cardiology',
  // Liver & FibroScan® nested silo collections
  'liver-fibroscan-pages': 'liver-fibroscan-page',
  'liver-fibroscan-panels': 'liver-fibroscan',
  'global:liver-fibroscan-trust': 'liver-fibroscan',
  // Specialty Generic Authority Silos (cardiology, genomic-sequencing, microbiome-testing, urology-tests)
  'specialty-silo-categories': 'specialty-silo-category',
  'specialty-silo-services': 'specialty-silo-service',
  'specialty-silo-guides': 'specialty-silo-guide',
      'genetic-services': 'wes-page',
      locations: 'genetic-silo',
      regions: 'genetic-silo',
      'diagnostic-centers': 'genetic-silo',
      'medical-reviewers': 'wes-tests',
      partners: 'governance-partners',
      'partner-services': 'governance-partners',
      'slug-redirects': 'governance-routes',
      'published-pages': 'governance-routes',
    };

    return {
      source,
      contentType: collection ? (typeMap[collection] || null) : null,
      slug: slug || null,
      action: operation,
    };
  }

  // WordPress (default)
  const postType = (body.post_type || body.postType) as string | undefined;
  const postSlug = (body.post_name || body.postName || body.slug) as string | undefined;
  const action = (body.action || body.status || 'update') as string;

  const typeMap: Record<string, string> = {
    service: 'service',
    post: 'post',
    page: 'page',
    condition: 'condition',
  };

  return {
    source,
    contentType: postType ? (typeMap[postType] || null) : null,
    slug: postSlug || null,
    action,
  };
}

// ── Main Handler ─────────────────────────────────────────────────────────

/**
 * Unified Webhook Handler — WordPress & Payload CMS
 *
 * Security layers:
 *   1. Rate limiting (Redis-backed distributed, 100 req/10s burst)
 *   2. Authentication (HMAC-SHA256 per CMS, or legacy secret fallback)
 *   3. Replay prevention (timestamp ±5 min + Redis nonce dedup)
 *
 * Bulk handling:
 *   - Each webhook enqueues its slug into a Redis Set (natural dedup)
 *   - First webhook in a batch triggers a 5-second flush timer
 *   - After 5s, all queued slugs are batch-processed via revalidateTag
 *   - If ≥50 unique slugs → full tag purge (cheaper)
 *   - If <50 → per-slug tag invalidation (precise, O(1) per slug)
 *
 * POST /api/revalidate/webhook
 */
export async function POST(request: NextRequest) {
  try {
    // ── 1. Rate Limiting ───────────────────────────────────────────────
    const ip = getClientIP(request);
    const rateLimitResult = await webhookRateLimit(ip);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        { message: 'Rate limit exceeded' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimitResult.resetSeconds),
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    // ── 2. Read Raw Body (needed for HMAC verification) ────────────────
    const rawBody = await request.text();
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ message: 'Invalid JSON body' }, { status: 400 });
    }

    // ── 3. Detect CMS Source & Authenticate ────────────────────────────
    const cmsSource = detectCMSSource(request);
    let authenticated = false;

    if (cmsSource === 'payload') {
      // Payload CMS: verify payload-signature header
      const payloadSecret = process.env.PAYLOAD_WEBHOOK_SECRET || process.env.WEBHOOK_SIGNING_SECRET;
      const payloadSig = request.headers.get('payload-signature');

      if (payloadSecret && payloadSig) {
        authenticated = verifyPayloadCMSSignature(rawBody, payloadSig, payloadSecret);
        if (!authenticated) {
          console.warn(`[Webhook] Payload CMS HMAC verification failed from IP: ${ip}`);
          return NextResponse.json({ message: 'Invalid Payload CMS signature' }, { status: 401 });
        }
      }
    } else {
      // WordPress: HMAC signature or legacy secret
      const signatureHeader = request.headers.get('X-Webhook-Signature');
      const legacySecret = request.headers.get('X-Revalidation-Secret') || (body.secret as string);
      const signingSecret = process.env.WEBHOOK_SIGNING_SECRET || process.env.REVALIDATION_SECRET;
      const revalidationSecret = process.env.REVALIDATION_SECRET;

      // Try HMAC-SHA256 first (more secure)
      if (signatureHeader && signingSecret) {
        authenticated = verifyHMAC(rawBody, signatureHeader, signingSecret);
        if (!authenticated) {
          console.warn(`[Webhook] WordPress HMAC verification failed from IP: ${ip}`);
          return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
        }
      }
      // Fallback: legacy secret comparison (timing-safe)
      else if (legacySecret && revalidationSecret) {
        authenticated = timingSafeCompare(legacySecret, revalidationSecret);
        if (!authenticated) {
          console.warn(`[Webhook] Secret verification failed from IP: ${ip}`);
          return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
        }
      }
    }

    if (!authenticated) {
      return NextResponse.json(
        { message: 'Authentication required. Provide X-Webhook-Signature, payload-signature, or X-Revalidation-Secret header.' },
        { status: 401 }
      );
    }

    // ── 4. Replay Prevention ───────────────────────────────────────────
    const timestampHeader = request.headers.get('X-Webhook-Timestamp');
    if (timestampHeader) {
      const { valid, ageSeconds } = verifyTimestamp(timestampHeader);
      if (!valid) {
        console.warn(`[Webhook] Stale timestamp rejected (age: ${ageSeconds}s) from IP: ${ip}`);
        return NextResponse.json(
          { message: 'Webhook timestamp expired. Request is too old or too far in the future.' },
          { status: 403 }
        );
      }
    }

    // Nonce deduplication
    const deliveryId = request.headers.get('X-Webhook-Delivery') || request.headers.get('payload-delivery-id');
    if (deliveryId) {
      const redis = getRedis();
      if (redis) {
        const isNew = await checkNonce(redis, deliveryId);
        if (!isNew) {
          console.log(`[Webhook] Duplicate delivery rejected: ${deliveryId}`);
          return NextResponse.json(
            { message: 'Duplicate webhook delivery', deliveryId },
            { status: 200 } // 200 so CMS doesn't retry
          );
        }
      }
    }

    // ── 5. Parse & Normalize Payload ───────────────────────────────────
    const { contentType, slug, action, source } = normalizePayload(cmsSource, body);

    if (!contentType || !slug) {
      return NextResponse.json(
        { message: 'Missing content type or slug in webhook payload' },
        { status: 400 }
      );
    }

    console.log(`📡 [Webhook] Received: ${action} ${contentType}/${slug} from ${source} (IP: ${ip})`);

    // If item was sent to trash or deleted in WordPress, evict from disk failsafe immediately
    const isTrashOrDelete = ['trash', 'delete', 'unpublish', 'trash_post', 'before_delete_post', 'deleted_post'].includes(String(action).toLowerCase());
    if (isTrashOrDelete) {
      deleteFailsafeData(slug);
      if (contentType === 'page') {
        deleteFailsafeData(`/${slug}`);
      }
      console.log(`🗑️ [Webhook] Evicted trashed/deleted item from failsafe store: ${contentType}/${slug}`);
    }

    // ── 6. Enqueue for Batch Processing ────────────────────────────────
    const { queued, shouldFlush, queueSize } = await enqueueRevalidation(contentType, slug);

    if (queued) {
      if (shouldFlush) {
        scheduleFlush(contentType);
      }

      return NextResponse.json({
        ok: true,
        queued: true,
        source,
        contentType,
        slug,
        queueSize,
        message: `Queued for batch revalidation (window: ${FLUSH_DELAY_MS / 1000}s)`,
      }, { status: 202 });
    }

    // ── 7. Fallback: Immediate Tag-Based Processing (no Redis) ─────────
    console.log(`[Webhook] No Redis — processing ${contentType}/${slug} immediately via tags`);

    if (contentType === 'service') {
      await wpCacheInvalidate('service', slug);
      revalidateTag(CACHE_TAGS.service(slug), 'max');
    } else if (contentType === 'health-packages') {
      revalidateTag(CACHE_TAGS.healthPackages, 'max');
      revalidateTag(CACHE_TAGS.healthCheckupSilo, 'max');
    } else if (contentType === 'health-checkup-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.healthPackages, 'max');
      revalidateTag(CACHE_TAGS.healthCheckupSilo, 'max');
    } else if (contentType === 'health-checkup-silo') {
      revalidateTag(CACHE_TAGS.healthCheckupSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'ultrasound-scans') {
      revalidateTag(CACHE_TAGS.ultrasoundScans, 'max');
      revalidateTag(CACHE_TAGS.ultrasoundSilo, 'max');
    } else if (contentType === 'ultrasound-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.ultrasoundScans, 'max');
      revalidateTag(CACHE_TAGS.ultrasoundSilo, 'max');
    } else if (contentType === 'ultrasound-silo') {
      revalidateTag(CACHE_TAGS.ultrasoundSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'pregnancy-scans') {
      revalidateTag(CACHE_TAGS.pregnancyScans, 'max');
      revalidateTag(CACHE_TAGS.pregnancySilo, 'max');
    } else if (contentType === 'pregnancy-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.pregnancyScans, 'max');
      revalidateTag(CACHE_TAGS.pregnancySilo, 'max');
    } else if (contentType === 'pregnancy-silo') {
      revalidateTag(CACHE_TAGS.pregnancySilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'doppler-scans') {
      revalidateTag(CACHE_TAGS.dopplerScans, 'max');
      revalidateTag(CACHE_TAGS.dopplerSilo, 'max');
    } else if (contentType === 'doppler-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.dopplerScans, 'max');
      revalidateTag(CACHE_TAGS.dopplerSilo, 'max');
    } else if (contentType === 'doppler-silo') {
      revalidateTag(CACHE_TAGS.dopplerSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'diagnostic-services') {
      revalidateTag(CACHE_TAGS.diagnosticServices, 'max');
      revalidateTag(CACHE_TAGS.diagnosticSilo, 'max');
    } else if (contentType === 'diagnostic-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.diagnosticServices, 'max');
      revalidateTag(CACHE_TAGS.diagnosticSilo, 'max');
    } else if (contentType === 'diagnostic-silo') {
      revalidateTag(CACHE_TAGS.diagnosticSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'pathology-tests') {
      revalidateTag(CACHE_TAGS.pathologyTests, 'max');
      revalidateTag(CACHE_TAGS.pathologySilo, 'max');
    } else if (contentType === 'pathology-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.pathologyTests, 'max');
      revalidateTag(CACHE_TAGS.pathologySilo, 'max');
    } else if (contentType === 'pathology-silo') {
      revalidateTag(CACHE_TAGS.pathologySilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'breast-imaging') {
      revalidateTag(CACHE_TAGS.breastImaging, 'max');
      revalidateTag(CACHE_TAGS.breastSilo, 'max');
    } else if (contentType === 'breast-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.breastImaging, 'max');
      revalidateTag(CACHE_TAGS.breastSilo, 'max');
    } else if (contentType === 'breast-silo') {
      revalidateTag(CACHE_TAGS.breastSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'fertility-services') {
      revalidateTag(CACHE_TAGS.fertilityServices, 'max');
      revalidateTag(CACHE_TAGS.fertilitySilo, 'max');
    } else if (contentType === 'fertility-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.fertilityServices, 'max');
      revalidateTag(CACHE_TAGS.fertilitySilo, 'max');
    } else if (contentType === 'fertility-silo') {
      revalidateTag(CACHE_TAGS.fertilitySilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'nipt-tests') {
      revalidateTag(CACHE_TAGS.niptTests, 'max');
      revalidateTag(CACHE_TAGS.niptSilo, 'max');
    } else if (contentType === 'nipt-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.niptTests, 'max');
      revalidateTag(CACHE_TAGS.niptSilo, 'max');
    } else if (contentType === 'nipt-silo') {
      revalidateTag(CACHE_TAGS.niptSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'dexa-scans') {
      revalidateTag(CACHE_TAGS.dexaScans, 'max');
      revalidateTag(CACHE_TAGS.dexaSilo, 'max');
    } else if (contentType === 'dexa-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.dexaScans, 'max');
      revalidateTag(CACHE_TAGS.dexaSilo, 'max');
    } else if (contentType === 'dexa-silo') {
      revalidateTag(CACHE_TAGS.dexaSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'allergy-tests') {
      revalidateTag(CACHE_TAGS.allergyTests, 'max');
      revalidateTag(CACHE_TAGS.allergySilo, 'max');
    } else if (contentType === 'allergy-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.allergyTests, 'max');
      revalidateTag(CACHE_TAGS.allergySilo, 'max');
    } else if (contentType === 'allergy-silo') {
      revalidateTag(CACHE_TAGS.allergySilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'liquid-biopsy') {
      revalidateTag(CACHE_TAGS.liquidBiopsy, 'max');
      revalidateTag(CACHE_TAGS.liquidBiopsySilo, 'max');
    } else if (contentType === 'liquid-biopsy-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.liquidBiopsy, 'max');
      revalidateTag(CACHE_TAGS.liquidBiopsySilo, 'max');
    } else if (contentType === 'liquid-biopsy-silo') {
      revalidateTag(CACHE_TAGS.liquidBiopsySilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'wes-tests') {
      await wpCachePurgeByPrefix('payload:medical-reviewers');
      revalidateTag(CACHE_TAGS.wesTests, 'max');
      revalidateTag(CACHE_TAGS.geneticSilo, 'max');
    } else if (contentType === 'governance-partners') {
      await wpCachePurgeByPrefix('payload:partners');
      await wpCachePurgeByPrefix('payload:partner-services');
      revalidateTag(CACHE_TAGS.servicesList, 'max');
      revalidateTag(CACHE_TAGS.locationsList, 'max');
      await broadcastRouteCacheFlush({ reason: 'cms-governance-partners' });
    } else if (contentType === 'governance-routes') {
      await wpCachePurgeByPrefix('payload:slug-redirects');
      await wpCachePurgeByPrefix('payload:published-pages');
      revalidateTag('route-status', 'max');
      revalidateTag('sitemaps', 'max');
      await broadcastRouteCacheFlush({ reason: 'cms-governance-routes' });
    } else if (contentType === 'wes-page') {
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.wesTests, 'max');
      revalidateTag(CACHE_TAGS.geneticSilo, 'max');
    } else if (contentType === 'genetic-silo') {
      revalidateTag(CACHE_TAGS.geneticSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'mri-services') {
      revalidateTag(CACHE_TAGS.mriPages, 'max');
      revalidateTag(CACHE_TAGS.mriTrust, 'max');
      revalidateTag(CACHE_TAGS.mriSilo, 'max');
    } else if (contentType === 'mri-page') {
      revalidateTag(CACHE_TAGS.mriPage(slug), 'max');
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.mriPages, 'max');
      revalidateTag(CACHE_TAGS.mriSilo, 'max');
    } else if (contentType === 'mri-silo') {
      revalidateTag(CACHE_TAGS.mriSilo, 'max');
      revalidateTag(CACHE_TAGS.location(slug), 'max');
    } else if (contentType === 'interventional-cardiology') {
      revalidateTag(CACHE_TAGS.interventionalCardiology, 'max');
      revalidateTag(CACHE_TAGS.interventionalCardiologyTrust, 'max');
      revalidateTag(CACHE_TAGS.interventionalCardiologySilo, 'max');
    } else if (contentType === 'interventional-cardiology-page') {
      revalidateTag(CACHE_TAGS.interventionalCardiologyPage(slug), 'max');
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.interventionalCardiology, 'max');
      revalidateTag(CACHE_TAGS.interventionalCardiologySilo, 'max');
    } else if (contentType === 'liver-fibroscan') {
      revalidateTag(CACHE_TAGS.liverFibroscan, 'max');
      revalidateTag(CACHE_TAGS.liverFibroscanTrust, 'max');
      revalidateTag(CACHE_TAGS.liverFibroscanSilo, 'max');
    } else if (contentType === 'liver-fibroscan-page') {
      revalidateTag(CACHE_TAGS.liverFibroscanPage(slug), 'max');
      revalidateTag(CACHE_TAGS.service(slug), 'max');
      revalidateTag(CACHE_TAGS.liverFibroscan, 'max');
      revalidateTag(CACHE_TAGS.liverFibroscanSilo, 'max');
    } else if (contentType === 'specialty-silo-category') {
      await wpCachePurgeByPrefix('payload:specialty-silo-categories');
      revalidateTag(CACHE_TAGS.specialtySiloCategories, 'max');
      revalidateTag(CACHE_TAGS.specialtySiloSilo, 'max');
    } else if (contentType === 'specialty-silo-service') {
      await wpCachePurgeByPrefix('payload:specialty-silo-services');
      revalidateTag(CACHE_TAGS.specialtySiloService(slug), 'max');
      revalidateTag(CACHE_TAGS.specialtySiloServices, 'max');
      revalidateTag(CACHE_TAGS.specialtySiloSilo, 'max');
      revalidateTag(CACHE_TAGS.service(slug), 'max');
    } else if (contentType === 'specialty-silo-guide') {
      await wpCachePurgeByPrefix('payload:specialty-silo-guides');
      revalidateTag(CACHE_TAGS.specialtySiloGuides, 'max');
      revalidateTag(CACHE_TAGS.specialtySiloSilo, 'max');
    } else if (contentType === 'post') {
      await wpCacheInvalidate('post', slug);
      await wpCachePurgeByPrefix('posts');
      revalidateTag(CACHE_TAGS.post(slug), 'max');
      revalidateTag(CACHE_TAGS.postsList, 'max');
    } else if (contentType === 'page') {
      await wpCacheInvalidate('page', `/${slug}`);
      revalidateTag(CACHE_TAGS.page(`/${slug}`), 'max');
    } else if (contentType === 'condition') {
      revalidateTag(CACHE_TAGS.condition(slug), 'max');
      revalidateTag(CACHE_TAGS.conditionsList, 'max');
    }

    const edgePurge = await purgeNginxAndEdgeCache(resolvePathsForContent(contentType, slug));

    return NextResponse.json({
      ok: true,
      queued: false,
      source,
      contentType,
      slug,
      edgePurge,
      message: 'Processed immediately via tag-based revalidation (no queue available)',
    });

  } catch (error) {
    console.error('[Webhook] Unhandled error:', error);
    return NextResponse.json({ message: 'Internal webhook processing error' }, { status: 500 });
  }
}

// ── Flush Scheduler ──────────────────────────────────────────────────────

/**
 * Schedule a flush of the dedup queue after the debounce window.
 *
 * Uses Next.js after() to keep serverless execution alive until the background
 * debounce promise and flush finish, preventing dropped revalidations.
 */
function scheduleFlush(type: string): void {
  after(async () => {
    await new Promise((resolve) => setTimeout(resolve, FLUSH_DELAY_MS));
    try {
      const result = await flushAndProcess(type);
      console.log(`🔄 [Flush] ${type}: ${result.mode} — ${result.processed} slug(s) processed`);
    } catch (err) {
      console.error(`[Flush] Error processing ${type} queue:`, err);
    }
  });
}
