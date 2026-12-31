import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { servicePath } from '@/lib/pseo/urls';
import { broadcastRouteCacheFlush } from '@/lib/pseo/route-action-cache';
import { isConfiguredSecret } from '@/lib/config/integrations';

export interface EdgePurgeResult {
  nginxFilesDeleted: number;
  nginxRefreshed: number;
  cloudflarePurged: number;
  redisBroadcast?: boolean;
  paths: string[];
}

export interface EdgePurgeOptions {
  purgeAll?: boolean;
  cacheDir?: string;
  siteUrl?: string;
}

const CACHE_KEY_PREFIXES = ['httpsGET', 'httpGET', 'httpsHEAD', 'httpHEAD'] as const;
const MD5_FILENAME_RE = /^[0-9a-f]{32}$/i;

/**
 * Computes the Nginx `proxy_cache_path ... levels=1:2` file path for a cache key.
 */
export function computeNginxCachePath(cacheDir: string, cacheKey: string): string {
  const hash = crypto.createHash('md5').update(cacheKey).digest('hex');
  return path.join(cacheDir, hash.slice(-1), hash.slice(-3, -1), hash);
}

/**
 * Resolves public site URL paths affected by a CMS content update.
 */
export function resolvePathsForContent(contentType: string, slug: string): string[] {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');

  switch (contentType) {
    case 'service':
      return cleanSlug ? [servicePath(cleanSlug)] : ['/services'];
    case 'health-checkup-page':
      return cleanSlug
        ? [`/services/health-checkups/${cleanSlug}`]
        : ['/services/health-checkups'];
    case 'health-packages':
      return [
        '/services/health-checkups',
        '/services/health-checkups/full-body-checkup',
        '/services/health-checkups/master-health-checkup',
      ];
    case 'health-checkup-silo':
      return cleanSlug
        ? [`/services/health-checkups/full-body-checkup/${cleanSlug}`, '/services/health-checkups']
        : ['/services/health-checkups'];
    case 'ultrasound-scans':
      return ['/services/ultrasound-sonography', '/services/ultrasound-sonography/ultrasound-scan'];
    case 'ultrasound-page':
      return cleanSlug
        ? [`/services/ultrasound-sonography/${cleanSlug}`]
        : ['/services/ultrasound-sonography'];
    case 'ultrasound-silo':
      return cleanSlug
        ? [`/services/ultrasound-sonography/ultrasound-scan/${cleanSlug}`, '/services/ultrasound-sonography']
        : ['/services/ultrasound-sonography'];
    case 'pregnancy-scans':
      return ['/services/pregnancy-fetal-medicine', '/services/pregnancy-fetal-medicine/pregnancy-sonography'];
    case 'pregnancy-page':
      return cleanSlug
        ? [`/services/pregnancy-fetal-medicine/${cleanSlug}`]
        : ['/services/pregnancy-fetal-medicine'];
    case 'pregnancy-silo':
      return cleanSlug
        ? [`/services/pregnancy-fetal-medicine/pregnancy-sonography/${cleanSlug}`, '/services/pregnancy-fetal-medicine']
        : ['/services/pregnancy-fetal-medicine'];
    case 'doppler-scans':
      return ['/services/doppler-studies', '/services/doppler-studies/color-doppler'];
    case 'doppler-page':
      return cleanSlug
        ? [`/services/doppler-studies/${cleanSlug}`]
        : ['/services/doppler-studies'];
    case 'doppler-silo':
      return cleanSlug
        ? [`/services/doppler-studies/color-doppler/${cleanSlug}`, '/services/doppler-studies']
        : ['/services/doppler-studies'];
    case 'diagnostic-services':
      return ['/services/diagnostic-services', '/services/diagnostic-services/diagnostic-center'];
    case 'diagnostic-page':
      return cleanSlug
        ? [`/services/diagnostic-services/${cleanSlug}`]
        : ['/services/diagnostic-services'];
    case 'diagnostic-silo':
      return cleanSlug
        ? [`/services/diagnostic-services/diagnostic-center/${cleanSlug}`, '/services/diagnostic-services']
        : ['/services/diagnostic-services'];
    case 'pathology-tests':
      return ['/services/pathology-lab-tests', '/services/pathology-lab-tests/blood-test'];
    case 'pathology-page':
      return cleanSlug
        ? [`/services/pathology-lab-tests/${cleanSlug}`]
        : ['/services/pathology-lab-tests'];
    case 'pathology-silo':
      return cleanSlug
        ? [`/services/pathology-lab-tests/blood-test/${cleanSlug}`, '/services/pathology-lab-tests']
        : ['/services/pathology-lab-tests'];
    case 'breast-imaging':
      return ['/services/breast-imaging', '/services/breast-imaging/mammography'];
    case 'breast-page':
      return cleanSlug
        ? [`/services/breast-imaging/${cleanSlug}`]
        : ['/services/breast-imaging'];
    case 'breast-silo':
      return cleanSlug
        ? [`/services/breast-imaging/mammography/${cleanSlug}`, '/services/breast-imaging']
        : ['/services/breast-imaging'];
    case 'fertility-services':
      return ['/services/womens-fertility', '/services/womens-fertility/follicular-study'];
    case 'fertility-page':
      return cleanSlug
        ? [`/services/womens-fertility/${cleanSlug}`]
        : ['/services/womens-fertility'];
    case 'fertility-silo':
      return cleanSlug
        ? [`/services/womens-fertility/follicular-study/${cleanSlug}`, '/services/womens-fertility']
        : ['/services/womens-fertility'];
    case 'mri-services':
      return ['/services/mri-services', '/services/mri-services/mri-scan'];
    case 'mri-page':
      return cleanSlug
        ? [`/services/mri-services/${cleanSlug}`]
        : ['/services/mri-services'];
    case 'mri-silo':
      return cleanSlug
        ? [`/services/mri-services/mri-scan/${cleanSlug}`, '/services/mri-services']
        : ['/services/mri-services'];
    case 'interventional-cardiology':
      return [
        '/services/cardiology/interventional-cardiology',
        '/services/cardiology/interventional-cardiology/coronary-angioplasty',
      ];
    case 'interventional-cardiology-page':
      return cleanSlug
        ? [`/services/cardiology/interventional-cardiology/${cleanSlug}`]
        : ['/services/cardiology/interventional-cardiology'];
    case 'liver-fibroscan':
      return [
        '/services/liver-health',
        '/services/liver-health/liver-fibrosis-assessment',
        '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan',
      ];
    case 'liver-fibroscan-page':
      return cleanSlug
        ? [`/services/liver-health/liver-fibrosis-assessment/${cleanSlug}`]
        : ['/services/liver-health/liver-fibrosis-assessment'];
    case 'specialty-silo-category':
      return cleanSlug
        ? [`/services/${cleanSlug}`, '/sitemap']
        : ['/services', '/sitemap'];
    case 'specialty-silo-service':
      return cleanSlug
        ? [`/services/${cleanSlug}`, '/sitemap']
        : ['/services', '/sitemap'];
    case 'specialty-silo-guide':
      return cleanSlug
        ? [`/guides/${cleanSlug}`, '/guides', '/sitemap']
        : ['/guides', '/sitemap'];
    case 'nipt-tests':
      return ['/services/prenatal-testing', '/services/prenatal-testing/nipt-test'];
    case 'nipt-page':
      return cleanSlug
        ? [`/services/prenatal-testing/${cleanSlug}`]
        : ['/services/prenatal-testing'];
    case 'nipt-silo':
      return cleanSlug
        ? [`/services/prenatal-testing/nipt-test/${cleanSlug}`, '/services/prenatal-testing']
        : ['/services/prenatal-testing'];
    case 'dexa-scans':
      return ['/services/bone-health', '/services/bone-health/dexa-bone-scan'];
    case 'dexa-page':
      return cleanSlug
        ? [`/services/bone-health/${cleanSlug}`]
        : ['/services/bone-health'];
    case 'dexa-silo':
      return cleanSlug
        ? [`/services/bone-health/dexa-bone-scan/${cleanSlug}`, '/services/bone-health']
        : ['/services/bone-health'];
    case 'liquid-biopsy':
      return ['/services/liquid-biopsy', '/services/liquid-biopsy/liquid-biopsy-ngs'];
    case 'liquid-biopsy-page':
      return cleanSlug
        ? [`/services/liquid-biopsy/${cleanSlug}`]
        : ['/services/liquid-biopsy'];
    case 'liquid-biopsy-silo':
      return cleanSlug
        ? [`/services/liquid-biopsy/liquid-biopsy-ngs/${cleanSlug}`, '/services/liquid-biopsy']
        : ['/services/liquid-biopsy'];
    case 'allergy-tests':
      return ['/services/allergy-testing', '/services/allergy-testing/allergy-blood-test'];
    case 'allergy-page':
      return cleanSlug
        ? [`/services/allergy-testing/${cleanSlug}`]
        : ['/services/allergy-testing'];
    case 'allergy-silo':
      return cleanSlug
        ? [`/services/allergy-testing/allergy-blood-test/${cleanSlug}`, '/services/allergy-testing']
        : ['/services/allergy-testing'];
    case 'wes-tests':
      return ['/services/genetic-testing', '/services/genetic-testing/whole-exome-sequencing'];
    case 'wes-page':
      return cleanSlug
        ? [`/services/genetic-testing/${cleanSlug}`, `/services/${cleanSlug}`]
        : ['/services/genetic-testing'];
    case 'genetic-silo':
      return cleanSlug
        ? [`/services/genetic-testing/whole-exome-sequencing/${cleanSlug}`, '/services/genetic-testing']
        : ['/services/genetic-testing'];
    case 'post':
      return cleanSlug ? [`/blog/${cleanSlug}`, '/blog'] : ['/blog'];
    case 'page':
      return [slug.startsWith('/') ? slug : `/${cleanSlug}`];
    case 'condition':
      return cleanSlug ? [`/conditions/${cleanSlug}`, '/conditions'] : ['/conditions'];
    default:
      return [];
  }
}

function normalizeUrlPath(rawPath: string): string {
  const trimmed = rawPath.trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

function deleteAllNginxCacheEntries(cacheDir: string): number {
  let deleted = 0;
  const stack = [cacheDir];

  while (stack.length > 0) {
    const dir = stack.pop()!;
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile() && MD5_FILENAME_RE.test(entry.name)) {
        try {
          fs.unlinkSync(/*turbopackIgnore: true*/ fullPath);
          deleted++;
        } catch (err) {
          const code = (err as NodeJS.ErrnoException)?.code;
          if (code !== 'ENOENT') {
            console.warn(`[NginxPurge] Failed to unlink ${fullPath}:`, code || err);
          }
        }
      }
    }
  }

  return deleted;
}

/**
 * Purges stale Nginx micro-cache files on disk, optionally refreshes entries via
 * loopback Nginx, and optionally purges Cloudflare Edge cache when credentials exist.
 * Never throws so webhook/revalidation calls remain resilient across all environments.
 */
export async function purgeNginxAndEdgeCache(
  paths: string[],
  options: EdgePurgeOptions = {}
): Promise<EdgePurgeResult> {
  const siteUrl = (options.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || 'https://www.henoticdiagnostics.com').replace(/\/+$/, '');
  let host = 'www.henoticdiagnostics.com';
  try {
    host = new URL(siteUrl).host;
  } catch {
    // Keep canonical host fallback
  }

  const uniquePaths = Array.from(new Set(paths.map(normalizeUrlPath)));
  const cacheDir = options.cacheDir ?? process.env.NGINX_CACHE_DIR ?? '/var/cache/nginx/henotic';

  let nginxFilesDeleted = 0;
  let nginxRefreshed = 0;
  let cloudflarePurged = 0;
  let redisBroadcast = false;

  try {
    // Layer A: Direct Nginx proxy_cache disk unlink
    if (cacheDir && fs.existsSync(/*turbopackIgnore: true*/ cacheDir)) {
      if (options.purgeAll) {
        nginxFilesDeleted += deleteAllNginxCacheEntries(cacheDir);
      } else {
        for (const urlPath of uniquePaths) {
          for (const prefix of CACHE_KEY_PREFIXES) {
            const cacheFile = computeNginxCachePath(cacheDir, `${prefix}${host}${urlPath}`);
            try {
              fs.unlinkSync(/*turbopackIgnore: true*/ cacheFile);
              nginxFilesDeleted++;
            } catch (err) {
              const code = (err as NodeJS.ErrnoException)?.code;
              if (code && code !== 'ENOENT') {
                console.warn(`[NginxPurge] Unable to delete cache file ${cacheFile}:`, code);
              }
            }
          }
        }
      }
    }

    // Layer B: Loopback Nginx refresh bypass (overwrites cached HTML immediately)
    const internalBase = process.env.NGINX_INTERNAL_URL?.replace(/\/+$/, '');
    if (internalBase && !options.purgeAll && uniquePaths.length > 0) {
      const refreshResults = await Promise.allSettled(
        uniquePaths.map(async (urlPath) => {
          const res = await fetch(`${internalBase}${urlPath}`, {
            method: 'GET',
            redirect: 'manual',
            signal: AbortSignal.timeout(3000),
            headers: {
              Host: host,
              'X-Cache-Refresh': '1',
              'X-Cache-Refresh-Scheme': 'https',
              'User-Agent': 'HenoticRevalidator/1.0',
            },
          });
          return res.status < 400;
        })
      );

      for (const r of refreshResults) {
        if (r.status === 'fulfilled' && r.value) {
          nginxRefreshed++;
        } else if (r.status === 'rejected') {
          console.warn('[NginxPurge] Loopback refresh failed:', r.reason);
        }
      }
    }

    // Layer C: Optional Cloudflare Zone Cache Purge
    const cfZoneId = process.env.CLOUDFLARE_ZONE_ID;
    const cfToken = process.env.CLOUDFLARE_API_TOKEN;
    if (isConfiguredSecret(cfZoneId) && isConfiguredSecret(cfToken)) {
      const cfEndpoint = `https://api.cloudflare.com/client/v4/zones/${(cfZoneId as string).trim()}/purge_cache`;
      const cfHeaders = {
        Authorization: `Bearer ${(cfToken as string).trim()}`,
        'Content-Type': 'application/json',
      };

      if (options.purgeAll) {
        const res = await fetch(cfEndpoint, {
          method: 'POST',
          headers: cfHeaders,
          body: JSON.stringify({ purge_everything: true }),
          signal: AbortSignal.timeout(5000),
        });
        if (res.ok) {
          cloudflarePurged = Math.max(uniquePaths.length, 1);
        } else {
          console.warn(`[CloudflarePurge] purge_everything failed with status ${res.status}`);
        }
      } else if (uniquePaths.length > 0) {
        const fullUrls = uniquePaths.map((p) => `${siteUrl}${p}`);
        for (let i = 0; i < fullUrls.length; i += 30) {
          const batch = fullUrls.slice(i, i + 30);
          const res = await fetch(cfEndpoint, {
            method: 'POST',
            headers: cfHeaders,
            body: JSON.stringify({ files: batch }),
            signal: AbortSignal.timeout(5000),
          });
          if (res.ok) {
            cloudflarePurged += batch.length;
          } else {
            console.warn(`[CloudflarePurge] batch purge failed with status ${res.status}`);
          }
        }
      }
    }
  } catch (err) {
    console.warn('[NginxPurge] Edge purge encountered a non-fatal error:', err instanceof Error ? err.message : String(err));
  }

  try {
    const flushRes = await broadcastRouteCacheFlush({
      reason: options.purgeAll ? 'nginx-edge-purge-all' : 'nginx-edge-purge',
      paths: uniquePaths,
    });
    redisBroadcast = flushRes.publishedRedis;
  } catch (err) {
    console.warn('[NginxPurge] Redis cache flush broadcast skipped:', err instanceof Error ? err.message : String(err));
  }

  return {
    nginxFilesDeleted,
    nginxRefreshed,
    cloudflarePurged,
    redisBroadcast,
    paths: uniquePaths,
  };
}
