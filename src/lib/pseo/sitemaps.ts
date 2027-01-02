/**
 * Dynamic XML Sitemap builder reading strictly from `listPublishedPages()` (`status = 'published'`).
 * Serves:
 *   - `/sitemap.xml` (master index)
 *   - `/sitemaps/core.xml`
 *   - `/sitemaps/locations.xml`
 *   - `/sitemaps/partners.xml`
 *   - `/sitemaps/services-{category}.xml` (or chunked `services-{category}-1.xml`, `-2.xml`, … if > 10,000 URLs)
 */
import { CITIES } from '@/config/cities';
import { COMPARISONS } from '@/config/comparisons';
import { CONDITIONS } from '@/config/conditions';
import { DOCTORS } from '@/config/doctors';
import { GMC_PRODUCTS } from '@/config/gmc-products';
import { STATIC_BLOG_ARTICLES } from '@/config/blog-articles';
import { getHeroImageForService } from '@/config/services';
import blogRedirects from '@/config/blog-redirects.json';
import {
  listPublishedInterventionalCardiologyPages,
  listPublishedLiverFibroscanPages,
  listPublishedPagesForCategory,
  type PublishedPageRecord,
} from '@/lib/queries/published-pages';
import { getCategorySlugs } from '@/lib/pseo/engine';
import { getAllLocalitySlugs, getMacroHubSlugs, getRegionForLocation, getLegacyRegionForMacro } from '@/lib/pseo/locations-index';
import { listPartners } from '@/lib/pseo/partner-coverage';
import { SITEMAP_LASTMOD } from '@/lib/seo/indexing-policy';
import { absoluteUrl, getCategoryLabel } from '@/lib/pseo/urls';
import { STATIC_GENETIC_GUIDES } from '@/config/wes-test';
import { STATIC_ALLERGY_GUIDES } from '@/config/allergy-test';
import { STATIC_NIPT_GUIDES } from '@/config/nipt-test';
import { STATIC_DEXA_GUIDES } from '@/config/dexa-scan';
import { STATIC_LIQUID_BIOPSY_GUIDES } from '@/config/liquid-biopsy';
import { STATIC_HEALTH_CHECKUP_GUIDES } from '@/config/health-checkup';
import { STATIC_ULTRASOUND_GUIDES } from '@/config/ultrasound-scan';
import { STATIC_PREGNANCY_GUIDES } from '@/config/pregnancy-scan';
import { STATIC_DOPPLER_GUIDES } from '@/config/doppler-scan';
import { STATIC_DIAGNOSTIC_GUIDES } from '@/config/diagnostic-center';
import { STATIC_PATHOLOGY_GUIDES } from '@/config/pathology-test';
import { STATIC_BREAST_GUIDES } from '@/config/breast-imaging';
import { STATIC_FERTILITY_GUIDES } from '@/config/womens-fertility';
import { STATIC_MRI_GUIDES } from '@/config/mri-services';
import { STATIC_CT_GUIDES } from '@/config/ct-scans';
import {
  PET_CT_DEFAULT_SERP_TRIO,
  STATIC_PET_CT_GUIDES,
  getPetCtPageBySlug,
  toAbsolutePetCtImageUrl,
} from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_DEFAULT_SERP_TRIO,
  STATIC_INTERVENTIONAL_GUIDES,
  getInterventionalPageBySlug,
  toAbsoluteInterventionalImageUrl,
} from '@/config/interventional-cardiology';
import {
  LIVER_DEFAULT_SERP_TRIO,
  STATIC_LIVER_GUIDES,
  getLiverPageBySlug,
  toAbsoluteLiverImageUrl,
} from '@/config/liver-fibroscan';
import { STATIC_GENERIC_SILO_GUIDES } from '@/config/generic-silos';
import {
  getSerpGalleryForCategory,
  isSerpGalleryCategorySlug,
  toAbsoluteSerpImageUrl,
} from '@/config/seo/serp-galleries';

export const SITEMAP_CHUNK_SIZE = 10_000;

interface UrlEntry {
  loc: string;
  lastmod: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: number;
  image?: { loc: string; title: string };
  images?: Array<{ loc: string; title: string; caption?: string }>;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderUrlset(entries: UrlEntry[]): string {
  const hasImages = entries.some((e) => e.image || (e.images && e.images.length > 0));
  const ns = hasImages
    ? 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

  const body = entries.map((e) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(e.loc)}</loc>`,
      `    <lastmod>${e.lastmod}</lastmod>`,
    ];
    if (e.changefreq) lines.push(`    <changefreq>${e.changefreq}</changefreq>`);
    if (e.priority !== undefined) lines.push(`    <priority>${e.priority.toFixed(2)}</priority>`);
    if (e.images && e.images.length > 0) {
      for (const img of e.images) {
        lines.push(
          '    <image:image>',
          `      <image:loc>${escapeXml(img.loc)}</image:loc>`,
          `      <image:title>${escapeXml(img.title)}</image:title>`,
          ...(img.caption ? [`      <image:caption>${escapeXml(img.caption)}</image:caption>`] : []),
          '    </image:image>',
        );
      }
    } else if (e.image) {
      lines.push(
        '    <image:image>',
        `      <image:loc>${escapeXml(e.image.loc)}</image:loc>`,
        `      <image:title>${escapeXml(e.image.title)}</image:title>`,
        '    </image:image>',
      );
    }
    lines.push('  </url>');
    return lines.join('\n');
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset ${ns}>\n${body.join('\n')}\n</urlset>\n`;
}

function recordToEntry(r: PublishedPageRecord): UrlEntry {
  if (r.category === 'liver-fibroscan' && (r.level === 'category' || r.level === 'service')) {
    const trio =
      r.level === 'service' && r.service
        ? getLiverPageBySlug(r.service)?.serpGallery ?? LIVER_DEFAULT_SERP_TRIO
        : LIVER_DEFAULT_SERP_TRIO;
    return {
      loc: absoluteUrl(r.path),
      lastmod: r.lastmod,
      changefreq: r.changefreq,
      priority: r.priority,
      images: trio.map((img) => ({
        loc: toAbsoluteLiverImageUrl(img.url),
        title: img.title,
        caption: img.caption,
      })),
    };
  }
  if (r.category === 'interventional-cardiology' && (r.level === 'category' || r.level === 'service')) {
    const trio =
      r.level === 'service' && r.service
        ? getInterventionalPageBySlug(r.service)?.serpGallery ?? INTERVENTIONAL_DEFAULT_SERP_TRIO
        : INTERVENTIONAL_DEFAULT_SERP_TRIO;
    return {
      loc: absoluteUrl(r.path),
      lastmod: r.lastmod,
      changefreq: r.changefreq,
      priority: r.priority,
      images: trio.map((img) => ({
        loc: toAbsoluteInterventionalImageUrl(img.url),
        title: img.title,
        caption: img.caption,
      })),
    };
  }
  if (r.category === 'pet-ct-scans' && (r.level === 'category' || r.level === 'service')) {
    const trio = r.level === 'service' && r.service
      ? getPetCtPageBySlug(r.service)?.serpGallery ?? PET_CT_DEFAULT_SERP_TRIO
      : PET_CT_DEFAULT_SERP_TRIO;
    return {
      loc: absoluteUrl(r.path),
      lastmod: r.lastmod,
      changefreq: r.changefreq,
      priority: r.priority,
      images: trio.map((img) => ({
        loc: toAbsolutePetCtImageUrl(img.url),
        title: img.title,
        caption: img.caption,
      })),
    };
  }
  if (isSerpGalleryCategorySlug(r.category) && (r.level === 'category' || r.level === 'service')) {
    const gallery = getSerpGalleryForCategory(r.category, {
      keyword: r.level === 'service' ? r.title : undefined,
    });
    return {
      loc: absoluteUrl(r.path),
      lastmod: r.lastmod,
      changefreq: r.changefreq,
      priority: r.priority,
      images: gallery.images.map((img) => ({
        loc: toAbsoluteSerpImageUrl(img.url),
        title: img.title,
        caption: img.caption,
      })),
    };
  }
  const imgSlug = r.service || r.category;
  const rawImg = r.level === 'service' || r.level === 'category' ? getHeroImageForService(imgSlug) : undefined;
  const image = rawImg && rawImg.startsWith('https://cdn.henoticdiagnostics.com/')
    ? { loc: rawImg, title: `${r.title} — Henotic Diagnostics` }
    : undefined;
  return {
    loc: absoluteUrl(r.path),
    lastmod: r.lastmod,
    changefreq: r.changefreq,
    priority: r.priority,
    image,
  };
}

function allGuideSlugs(): string[] {
  const guides = [
    ...STATIC_GENETIC_GUIDES,
    ...STATIC_ALLERGY_GUIDES,
    ...STATIC_NIPT_GUIDES,
    ...STATIC_DEXA_GUIDES,
    ...STATIC_LIQUID_BIOPSY_GUIDES,
    ...STATIC_HEALTH_CHECKUP_GUIDES,
    ...STATIC_ULTRASOUND_GUIDES,
    ...STATIC_PREGNANCY_GUIDES,
    ...STATIC_DOPPLER_GUIDES,
    ...STATIC_DIAGNOSTIC_GUIDES,
    ...STATIC_PATHOLOGY_GUIDES,
    ...STATIC_BREAST_GUIDES,
    ...STATIC_FERTILITY_GUIDES,
    ...STATIC_MRI_GUIDES,
    ...STATIC_CT_GUIDES,
    ...STATIC_PET_CT_GUIDES,
    ...STATIC_INTERVENTIONAL_GUIDES,
    ...STATIC_LIVER_GUIDES,
    ...STATIC_GENERIC_SILO_GUIDES,
  ];
  return Array.from(new Set(guides.map((g) => g.slug)));
}

function buildCoreEntries(): UrlEntry[] {
  const staticRoutes = [
    '/', '/services', '/locations', '/pricing', '/tools', '/pay-online', '/city', '/doctors', '/conditions',
    '/compare', '/guides', '/blog', '/about-us', '/contact', '/gallery', '/leadership',
    '/booking-system', '/video/corporate-overview', '/privacy', '/terms',
    '/cancellation-policy', '/delivery-policy', '/grievance-policy',
    '/medical-disclaimer', '/refund-policy',
  ];
  const entries: UrlEntry[] = staticRoutes.map((route) => ({
    loc: absoluteUrl(route),
    lastmod: SITEMAP_LASTMOD,
    changefreq: 'weekly',
    priority: route === '/' ? 1.0 : ['/services', '/locations', '/city'].includes(route) ? 0.9 : route === '/tools' ? 0.85 : ['/pricing', '/pay-online'].includes(route) ? 0.8 : 0.7,
  }));

  const blogRedirectMap = blogRedirects as Record<string, string>;
  for (const a of STATIC_BLOG_ARTICLES) {
    if (a.slug in blogRedirectMap) continue;
    entries.push({ loc: absoluteUrl(`/blog/${a.slug}`), lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: 0.75 });
  }
  for (const p of GMC_PRODUCTS) {
    entries.push({ loc: absoluteUrl(`/gmc/${p.slug}`), lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: 0.7 });
  }
  for (const c of CITIES) {
    entries.push({ loc: absoluteUrl(`/city/${c.slug}`), lastmod: SITEMAP_LASTMOD, changefreq: 'weekly', priority: 0.85 });
  }
  for (const comp of COMPARISONS) {
    entries.push({ loc: absoluteUrl(`/compare/${comp.slug}`), lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: 0.75 });
  }
  for (const g of allGuideSlugs()) {
    entries.push({ loc: absoluteUrl(`/guides/${g}`), lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: 0.8 });
  }
  for (const cond of CONDITIONS) {
    entries.push({ loc: absoluteUrl(`/conditions/${cond.id}`), lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: 0.75 });
  }
  for (const doc of DOCTORS) {
    entries.push({ loc: absoluteUrl(`/doctors/${doc.id}`), lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: 0.75 });
  }
  return entries;
}

function buildLocationHubEntries(): UrlEntry[] {
  const entries: UrlEntry[] = [];
  const macros = getMacroHubSlugs();
  const legacyToMacro = new Map<string, string>();
  for (const m of macros) {
    const leg = getLegacyRegionForMacro(m);
    if (leg) legacyToMacro.set(leg, m);
    entries.push({
      loc: absoluteUrl(`/locations/${m}`),
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'weekly',
      priority: 0.85,
    });
  }
  for (const loc of getAllLocalitySlugs()) {
    const reg = getRegionForLocation(loc);
    const macroSlug = reg ? legacyToMacro.get(reg) : undefined;
    if (!macroSlug) continue;
    entries.push({
      loc: absoluteUrl(`/locations/${macroSlug}/${loc}`),
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'monthly',
      priority: 0.7,
    });
  }
  return entries;
}

function buildPartnerEntries(): UrlEntry[] {
  const img = getHeroImageForService('diagnostic-center');
  return listPartners().map((p) => ({
    loc: absoluteUrl(`/partners/${p.slug}`),
    lastmod: SITEMAP_LASTMOD,
    changefreq: 'monthly',
    priority: 0.75,
    image: img.startsWith('https://cdn.henoticdiagnostics.com/')
      ? { loc: img, title: `${p.name} — Verified Partner` }
      : undefined,
  }));
}

/** Lists every dynamic sitemap shard filename referenced by `/sitemap.xml`. */
export function listSitemapShards(): string[] {
  const shards: string[] = ['core.xml', 'locations.xml', 'partners.xml'];
  for (const category of getCategorySlugs()) {
    const count = listPublishedPagesForCategory(category, { sitemapOnly: true }).length;
    if (count === 0) continue;
    if (count <= SITEMAP_CHUNK_SIZE) {
      shards.push(`services-${category}.xml`);
    } else {
      const parts = Math.ceil(count / SITEMAP_CHUNK_SIZE);
      for (let i = 1; i <= parts; i++) shards.push(`services-${category}-${i}.xml`);
    }
    if (category === 'cardiology') {
      shards.push('services-interventional-cardiology.xml');
      shards.push('services-liver-fibroscan.xml');
    }
  }
  return shards;
}

/** Renders the master XML Sitemap Index (`/sitemap.xml`). */
export function buildMasterSitemapIndexXml(): string {
  const shards = listSitemapShards();
  const rows = shards.map(
    (file) =>
      `  <sitemap>\n    <loc>${escapeXml(absoluteUrl(`/sitemaps/${file}`))}</loc>\n    <lastmod>${SITEMAP_LASTMOD}</lastmod>\n  </sitemap>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>\n`;
}

/** Renders one shard XML file (`/sitemaps/[file]`), or `null` when unknown. */
export function buildSitemapShardXml(filename: string): string | null {
  const clean = filename.toLowerCase();
  if (!clean.endsWith('.xml')) return null;

  if (clean === 'core.xml') return renderUrlset(buildCoreEntries());
  if (clean === 'locations.xml') return renderUrlset(buildLocationHubEntries());
  if (clean === 'partners.xml') return renderUrlset(buildPartnerEntries());
  if (clean === 'services-interventional-cardiology.xml') {
    const records = listPublishedInterventionalCardiologyPages({ sitemapOnly: true });
    return renderUrlset(records.map(recordToEntry));
  }
  if (clean === 'services-liver-fibroscan.xml') {
    const records = listPublishedLiverFibroscanPages({ sitemapOnly: true });
    return renderUrlset(records.map(recordToEntry));
  }

  const chunkMatch = clean.match(/^services-([a-z0-9-]+?)(?:-(\d+))?\.xml$/);
  if (!chunkMatch) return null;

  const category = chunkMatch[1];
  const partStr = chunkMatch[2];
  if (!getCategorySlugs().includes(category)) return null;

  const records = listPublishedPagesForCategory(category, { sitemapOnly: true });
  if (records.length === 0) return null;

  if (!partStr) {
    return renderUrlset(records.map(recordToEntry));
  }

  const part = Number.parseInt(partStr, 10);
  const totalParts = Math.ceil(records.length / SITEMAP_CHUNK_SIZE);
  if (!Number.isFinite(part) || part < 1 || part > totalParts) return null;

  const slice = records.slice((part - 1) * SITEMAP_CHUNK_SIZE, part * SITEMAP_CHUNK_SIZE);
  return renderUrlset(slice.map(recordToEntry));
}

export { getCategoryLabel };
