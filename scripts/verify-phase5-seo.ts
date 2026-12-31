#!/usr/bin/env node
/**
 * Phase 5 — Google Rich Results, Global @graph, BreadcrumbList, Sitemap Shards,
 * SERP Gallery CDN, Robots.txt & Bing/IndexNow Audit Script.
 *
 * Usage:
 *   npm run seo:verify-phase5
 *   npx tsx scripts/verify-phase5-seo.ts --base https://www.henoticdiagnostics.com
 *   npx tsx scripts/verify-phase5-seo.ts --base http://127.0.0.1:3099 --strict-graph
 *   npx tsx scripts/verify-phase5-seo.ts --base http://127.0.0.1:3099 --strict-graph --skip-shards
 */
/* eslint-disable no-console */

import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const CANONICAL_ORIGIN = 'https://www.henoticdiagnostics.com';
export const INDEXNOW_KEY = 'b872b7a9504a43b2b528adbb279a0cf8';
export const BING_META_CONTENT = '478B90B2BD25B2CF940C5CD10D182CAB';

export const AUDIT_ROUTES = [
  '/',
  '/services',
  '/services?q=mri',
  '/services/health-checkups/full-body-checkup',
  '/services/mri-services/mri-scan/navi-mumbai/kharghar',
  '/services/ct-scans/hrct-chest/navi-mumbai/kharghar',
  '/services/pet-ct-scans/pet-ct/navi-mumbai/vashi',
  '/services/cardiology/interventional-cardiology/coronary-angioplasty',
  '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar',
  '/services/doppler-studies/color-doppler',
  '/pay-online',
] as const;

export interface PageRichResultsAudit {
  routePath: string;
  scriptBlockCount: number;
  parseErrors: number;
  hasMedicalClinic: boolean;
  hasDiagnosticLab: boolean;
  hasWebsite: boolean;
  hasLogo: boolean;
  hasSearchAction: boolean;
  searchActionTarget: string | null;
  inlineWebsiteDuplicates: number;
  breadcrumbCount: number;
  breadcrumbValid: boolean;
  breadcrumbIssues: string[];
  orphanIdRefs: string[];
  galleryImageUrls: string[];
  canonicalHref: string | null;
  canonicalValid: boolean;
  hasBingVerification: boolean;
  schemaTypes: string[];
}

export function extractJsonLdBlocks(html: string): { blocks: unknown[]; parseErrors: number } {
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const blocks: unknown[] = [];
  let parseErrors = 0;

  for (const match of html.matchAll(re)) {
    const raw = (match[1] || '').trim();
    if (!raw) continue;
    try {
      blocks.push(JSON.parse(raw));
    } catch {
      parseErrors++;
    }
  }

  return { blocks, parseErrors };
}

function collectNodes(value: unknown, out: Array<Record<string, unknown>>): void {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    for (const item of value) collectNodes(item, out);
    return;
  }
  const obj = value as Record<string, unknown>;
  out.push(obj);
  for (const v of Object.values(obj)) {
    collectNodes(v, out);
  }
}

function hasType(node: Record<string, unknown>, target: string): boolean {
  const t = node['@type'];
  if (typeof t === 'string') return t === target;
  if (Array.isArray(t)) return t.includes(target);
  return false;
}

function extractCanonicalHref(html: string): string | null {
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkTags) {
    if (!/\brel=["']canonical["']/i.test(tag)) continue;
    const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
    if (hrefMatch?.[1]) return hrefMatch[1].trim();
  }
  return null;
}

function checkBingMetaTag(html: string): boolean {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaTags) {
    if (!/\bname=["']msvalidate\.01["']/i.test(tag)) continue;
    const contentMatch = tag.match(/\bcontent=["']([^"']+)["']/i);
    if (contentMatch?.[1]?.trim() === BING_META_CONTENT) return true;
  }
  return false;
}

export function auditPageRichResultsHtml(
  html: string,
  routePath: string,
  expectedOrigin: string = CANONICAL_ORIGIN
): PageRichResultsAudit {
  const origin = expectedOrigin.replace(/\/+$/, '');
  const { blocks, parseErrors } = extractJsonLdBlocks(html);
  const allNodes: Array<Record<string, unknown>> = [];
  for (const block of blocks) collectNodes(block, allNodes);

  const schemaTypeSet = new Set<string>();
  const orphanSet = new Set<string>();
  const galleryImageSet = new Set<string>();
  const breadcrumbNodes: Array<Record<string, unknown>> = [];

  let hasMedicalClinic = false;
  let hasDiagnosticLab = false;
  let hasWebsite = false;
  let hasLogo = false;
  let hasSearchAction = false;
  let searchActionTarget: string | null = null;
  let websiteDefinitionCount = 0;

  for (const node of allNodes) {
    const t = node['@type'];
    if (typeof t === 'string') schemaTypeSet.add(t);
    else if (Array.isArray(t)) {
      for (const entry of t) {
        if (typeof entry === 'string') schemaTypeSet.add(entry);
      }
    }

    const id = typeof node['@id'] === 'string' ? node['@id'].trim() : '';
    if (id === `${origin}/#organization` || id === `${origin}/#clinic`) {
      orphanSet.add(id);
    }

    if (id === `${origin}/#medicalclinic` && hasType(node, 'MedicalClinic')) {
      hasMedicalClinic = true;
    }
    if (id === `${origin}/#diagnosticlab` && hasType(node, 'DiagnosticLab')) {
      hasDiagnosticLab = true;
    }
    if (id === `${origin}/#logo` && hasType(node, 'ImageObject')) {
      hasLogo = true;
    }

    if (hasType(node, 'WebSite')) {
      const keys = Object.keys(node);
      const isPureRef = keys.length === 1 && id.length > 0;
      if (!isPureRef) {
        websiteDefinitionCount++;
      }
      if (id === `${origin}/#website`) {
        hasWebsite = true;
        const pa = node.potentialAction;
        const actions = Array.isArray(pa) ? pa : pa ? [pa] : [];
        for (const action of actions) {
          if (!action || typeof action !== 'object') continue;
          const actObj = action as Record<string, unknown>;
          if (!hasType(actObj, 'SearchAction')) continue;
          const target = actObj.target;
          const template =
            typeof target === 'string'
              ? target
              : target && typeof target === 'object'
                ? String((target as Record<string, unknown>).urlTemplate || '')
                : '';
          if (template.includes('/services?q={search_term_string}')) {
            hasSearchAction = true;
            searchActionTarget = template;
          }
        }
      }
    }

    if (hasType(node, 'BreadcrumbList')) {
      breadcrumbNodes.push(node);
    }

    if (hasType(node, 'ImageGallery')) {
      const imgs = Array.isArray(node.image)
        ? node.image
        : Array.isArray(node.associatedMedia)
          ? node.associatedMedia
          : [];
      for (const img of imgs) {
        if (typeof img === 'string' && img.startsWith('http')) {
          galleryImageSet.add(img);
        } else if (img && typeof img === 'object') {
          const obj = img as Record<string, unknown>;
          const url = typeof obj.contentUrl === 'string'
            ? obj.contentUrl
            : typeof obj.url === 'string'
              ? obj.url
              : '';
          if (url.startsWith('http')) galleryImageSet.add(url);
        }
      }
    }
  }

  const breadcrumbIssues: string[] = [];
  const isHome = routePath === '/' || routePath === '';
  if (!isHome && breadcrumbNodes.length === 0) {
    breadcrumbIssues.push('Missing BreadcrumbList on non-home route');
  }
  if (breadcrumbNodes.length > 1) {
    breadcrumbIssues.push(`Duplicate BreadcrumbList count: ${breadcrumbNodes.length}`);
  }

  for (const bc of breadcrumbNodes) {
    const items = Array.isArray(bc.itemListElement) ? bc.itemListElement : [];
    if (items.length === 0) {
      breadcrumbIssues.push('BreadcrumbList has empty itemListElement');
      continue;
    }
    items.forEach((rawItem, idx) => {
      if (!rawItem || typeof rawItem !== 'object') {
        breadcrumbIssues.push(`Breadcrumb item at index ${idx} is not an object`);
        return;
      }
      const itemObj = rawItem as Record<string, unknown>;
      const expectedPos = idx + 1;
      if (itemObj.position !== expectedPos) {
        breadcrumbIssues.push(
          `Expected position ${expectedPos}, received ${String(itemObj.position)}`
        );
      }
      const itemUrl =
        typeof itemObj.item === 'string'
          ? itemObj.item
          : itemObj.item && typeof itemObj.item === 'object'
            ? String((itemObj.item as Record<string, unknown>)['@id'] || '')
            : '';
      if (!itemUrl.startsWith(`${origin}/`) && itemUrl !== origin) {
        breadcrumbIssues.push(`Breadcrumb position ${expectedPos} item URL invalid: "${itemUrl}"`);
      }
    });
  }

  const canonicalHref = extractCanonicalHref(html);
  const canonicalValid = Boolean(
    canonicalHref && (canonicalHref === origin || canonicalHref.startsWith(`${origin}/`))
  );

  return {
    routePath,
    scriptBlockCount: blocks.length + parseErrors,
    parseErrors,
    hasMedicalClinic,
    hasDiagnosticLab,
    hasWebsite,
    hasLogo,
    hasSearchAction,
    searchActionTarget,
    inlineWebsiteDuplicates: Math.max(0, websiteDefinitionCount - 1),
    breadcrumbCount: breadcrumbNodes.length,
    breadcrumbValid: breadcrumbIssues.length === 0,
    breadcrumbIssues,
    orphanIdRefs: Array.from(orphanSet),
    galleryImageUrls: Array.from(galleryImageSet),
    canonicalHref,
    canonicalValid,
    hasBingVerification: checkBingMetaTag(html),
    schemaTypes: Array.from(schemaTypeSet).sort(),
  };
}

function getArgValue(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : undefined;
}

function extractLocs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);
}

async function runWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  });
  await Promise.all(runners);
  return results;
}

async function probeImageHead(url: string): Promise<{ url: string; status: number }> {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 200) return { url, status: 200 };
    if (res.status !== 405 && res.status !== 403) return { url, status: res.status };
  } catch {
    // Fallback to GET below
  }
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    return { url, status: res.status };
  } catch {
    return { url, status: 0 };
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const base = (getArgValue(args, '--base') || CANONICAL_ORIGIN).replace(/\/+$/, '');
  const strictGraph = args.includes('--strict-graph');
  const skipShards = args.includes('--skip-shards');
  const isLocal = /^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/i.test(base);

  let failures = 0;
  let warnings = 0;

  const pass = (label: string, detail: string) => console.log(`[PASS] ${label}: ${detail}`);
  const warn = (label: string, detail: string) => {
    warnings++;
    console.log(`[WARN] ${label}: ${detail}`);
  };
  const fail = (label: string, detail: string) => {
    failures++;
    console.log(`[FAIL] ${label}: ${detail}`);
  };

  console.log(`\nPhase 5 SEO / Rich Results / Sitemap Audit — ${base}`);
  console.log(`Mode: ${strictGraph ? 'STRICT GRAPH' : 'STANDARD'}${skipShards ? ' (skip shards)' : ''}`);
  console.log('='.repeat(72));

  // ── A. Sitemap Index & All Shards ──────────────────────────────────────────
  if (!skipShards) {
    const indexRes = await fetch(`${base}/sitemap.xml`, { signal: AbortSignal.timeout(15000) });
    if (indexRes.status !== 200) {
      fail('Sitemap Index', `HTTP ${indexRes.status}`);
    } else {
      const indexXml = await indexRes.text();
      const shards = extractLocs(indexXml);
      const uniqueShards = new Set(shards);
      if (shards.length === 0 || !indexXml.includes('<sitemapindex')) {
        fail('Sitemap Index', 'Missing <sitemapindex> or zero shards');
      } else {
        pass('Sitemap Index', `HTTP 200, ${shards.length} shards (${uniqueShards.size} unique)`);
      }

      if (uniqueShards.size !== shards.length) {
        fail('Sitemap Shard Uniqueness', `${shards.length - uniqueShards.size} duplicate shard(s)`);
      }

      const shardChecks = await runWithConcurrency(shards, 5, async (shardUrl) => {
        const fetchUrl = isLocal
          ? shardUrl.replace(CANONICAL_ORIGIN, base)
          : shardUrl;
        try {
          const res = await fetch(fetchUrl, { signal: AbortSignal.timeout(20000) });
          const xml = await res.text();
          const locs = extractLocs(xml);
          const badLocs = locs.filter((u) => !u.startsWith(`${CANONICAL_ORIGIN}/`) && u !== CANONICAL_ORIGIN);
          return {
            shardUrl,
            status: res.status,
            hasUrlset: xml.includes('<urlset'),
            urlCount: locs.length,
            badCount: badLocs.length,
          };
        } catch (err) {
          return {
            shardUrl,
            status: 0,
            hasUrlset: false,
            urlCount: 0,
            badCount: 0,
            err: err instanceof Error ? err.message : String(err),
          };
        }
      });

      const failedShards = shardChecks.filter((s) => s.status !== 200 || !s.hasUrlset);
      const badLocTotal = shardChecks.reduce((acc, s) => acc + s.badCount, 0);
      const totalSitemapUrls = shardChecks.reduce((acc, s) => acc + s.urlCount, 0);

      if (failedShards.length === 0) {
        pass('All Sitemap Shards', `${shardChecks.length}/${shardChecks.length} HTTP 200, ${totalSitemapUrls.toLocaleString()} total URLs`);
      } else {
        fail('Sitemap Shards', `${failedShards.length} shard(s) failed: ${failedShards.map((s) => `${s.shardUrl} (${s.status})`).join(', ')}`);
      }
      if (badLocTotal === 0) {
        pass('Sitemap Canonical URLs', `0 non-canonical/non-HTTPS <loc> entries across ${totalSitemapUrls.toLocaleString()} URLs`);
      } else {
        fail('Sitemap Canonical URLs', `${badLocTotal} invalid <loc> entries found`);
      }
    }
  }

  // ── B. robots.txt & IndexNow Key ───────────────────────────────────────────
  const robotsRes = await fetch(`${base}/robots.txt`, { signal: AbortSignal.timeout(10000) });
  const robotsTxt = await robotsRes.text();
  if (
    robotsRes.status === 200 &&
    robotsTxt.includes(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`)
  ) {
    pass('robots.txt', 'HTTP 200 & Sitemap directive points to canonical sitemap.xml');
  } else {
    fail('robots.txt', `HTTP ${robotsRes.status} or missing canonical Sitemap directive`);
  }

  const keyRes = await fetch(`${base}/${INDEXNOW_KEY}.txt`, { signal: AbortSignal.timeout(10000) });
  const keyBody = (await keyRes.text()).trim();
  if (keyRes.status === 200 && keyBody === INDEXNOW_KEY) {
    pass('IndexNow Key File', `HTTP 200 (/${INDEXNOW_KEY}.txt verified)`);
  } else {
    fail('IndexNow Key File', `HTTP ${keyRes.status} or body mismatch`);
  }

  // ── C. Route Rich Results, @graph, BreadcrumbList & SERP Images ────────────
  const allGalleryUrls = new Set<string>();
  let totalOrphans = 0;
  let totalDupWebsites = 0;

  for (const routePath of AUDIT_ROUTES) {
    const res = await fetch(`${base}${routePath}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(20000),
    });

    if (res.status !== 200) {
      fail(`Route ${routePath}`, `HTTP ${res.status}`);
      continue;
    }

    const html = await res.text();
    const audit = auditPageRichResultsHtml(html, routePath, CANONICAL_ORIGIN);
    for (const img of audit.galleryImageUrls) allGalleryUrls.add(img);
    totalOrphans += audit.orphanIdRefs.length;
    totalDupWebsites += audit.inlineWebsiteDuplicates;

    const globalOk =
      audit.parseErrors === 0 &&
      audit.hasMedicalClinic &&
      audit.hasDiagnosticLab &&
      audit.hasWebsite &&
      audit.hasLogo;

    if (!globalOk) {
      fail(
        `Schema ${routePath}`,
        `parseErrors=${audit.parseErrors} clinic=${audit.hasMedicalClinic} lab=${audit.hasDiagnosticLab} web=${audit.hasWebsite} logo=${audit.hasLogo}`
      );
      continue;
    }

    if (!audit.breadcrumbValid) {
      fail(`Breadcrumb ${routePath}`, audit.breadcrumbIssues.join('; '));
    }

    if (!audit.hasBingVerification) {
      fail(`Bing Meta ${routePath}`, 'Missing msvalidate.01 verification tag');
    }

    if (routePath !== '/services?q=mri' && !audit.canonicalValid) {
      warn(`Canonical ${routePath}`, `Unexpected canonical: ${audit.canonicalHref || '(missing)'}`);
    }

    if (strictGraph) {
      if (!audit.hasSearchAction) {
        fail(`SearchAction ${routePath}`, 'Missing WebSite SearchAction targeting /services?q={search_term_string}');
      }
      if (audit.orphanIdRefs.length > 0) {
        fail(`Orphan @id ${routePath}`, audit.orphanIdRefs.join(', '));
      }
      if (audit.inlineWebsiteDuplicates > 0) {
        fail(`Duplicate WebSite ${routePath}`, `${audit.inlineWebsiteDuplicates} inline duplicate(s)`);
      }
    }

    pass(
      `Route ${routePath}`,
      `200 OK | blocks=${audit.scriptBlockCount} | bc=${audit.breadcrumbCount} | searchAction=${audit.hasSearchAction} | orphans=${audit.orphanIdRefs.length} | dupWeb=${audit.inlineWebsiteDuplicates} | galleryImgs=${audit.galleryImageUrls.length}`
    );
  }

  // ── D. SERP Gallery CDN Image HEAD Sweep ───────────────────────────────────
  const uniqueGalleryList = Array.from(allGalleryUrls).filter((u) =>
    u.includes('cdn.henoticdiagnostics.com')
  );
  if (uniqueGalleryList.length > 0) {
    const imgResults = await runWithConcurrency(uniqueGalleryList, 8, probeImageHead);
    const brokenImgs = imgResults.filter((r) => r.status !== 200);
    if (brokenImgs.length === 0) {
      pass('SERP Gallery CDN Images', `${imgResults.length}/${imgResults.length} HTTP 200`);
    } else {
      fail(
        'SERP Gallery CDN Images',
        `${brokenImgs.length} broken: ${brokenImgs.map((b) => `${b.status} ${b.url}`).join('; ')}`
      );
    }
  } else {
    warn('SERP Gallery CDN Images', 'No ImageGallery CDN URLs collected across sampled routes');
  }

  console.log('\n' + '-'.repeat(72));
  console.log(
    `SUMMARY: ${failures} FAIL | ${warnings} WARN | totalOrphanRefs=${totalOrphans} | totalDupWebSite=${totalDupWebsites}`
  );
  console.log('='.repeat(72));

  if (failures > 0) {
    process.exit(1);
  }
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  main().catch((err) => {
    console.error('[verify-phase5-seo] Fatal error:', err);
    process.exit(1);
  });
}
