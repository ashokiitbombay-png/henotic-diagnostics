/**
 * PublishedPages query layer — the ONLY place sitemaps, llms.txt, the HTML sitemap,
 * the Payload seeder and workers obtain the page inventory from.
 *
 * Every public feed MUST filter `status === 'published'` (use `listPublishedPages`).
 */
import { SITEMAP_LASTMOD, getL2IndexingDirective, getL3IndexingDirective } from '@/lib/seo/indexing-policy';
import {
  getCategorySlugs,
  getLocationNodes,
  getServiceSlugs,
  resolveServiceTemplate,
  macroRegionExists,
  locationPairExists,
  categoryExists,
  type L4Node,
} from '@/lib/pseo/engine';
import { getCategoryLabel, getSiloPrimaryServiceMap, isSiloCategory } from '@/lib/pseo/urls';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
import { getEffectiveStatus, type PageStatus } from '@/lib/pseo/route-action-cache';

const HIGH_INTENT_METRO_LOCALITIES = new Set<string>([
  'dadar', 'worli', 'parel', 'colaba', 'bandra', 'bandra-west', 'andheri-west', 'andheri-east', 'powai',
  'borivali-west', 'malad-west', 'goregaon-west', 'chembur', 'ghatkopar', 'ghatkopar-west', 'mulund-west',
  'thane-west', 'kalyan-west', 'dombivli', 'dombivli-east', 'mira-road', 'vasai', 'virar',
  'bavdhan', 'wakad', 'baner', 'hinjewadi', 'kothrud', 'kharadi', 'hadapsar', 'ravet', 'pimpri', 'chinchwad', 'aundh', 'viman-nagar',
  'panvel', 'new-panvel', 'old-panvel', 'alibag', 'karjat', 'uran',
]);

function isHighIntentSubServiceSitemapLocality(region: string, locationSlug: string): boolean {
  return region === 'navi-mumbai' || HIGH_INTENT_METRO_LOCALITIES.has(locationSlug.toLowerCase());
}

export type PageLevel = 'category' | 'service' | 'location';

export interface PublishedPageRecord {
  path: string;
  level: PageLevel;
  category: string;
  service?: string;
  location?: string;
  locationKind?: L4Node['kind'];
  region?: string;
  pincode?: string;
  templateType: 'silo' | 'generic';
  title: string;
  status: PageStatus;
  /** Indexable + self-canonical — eligible for XML sitemaps & llms feeds. */
  inSitemap: boolean;
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
  lastmod: string;
}

function categoryRecord(category: string): PublishedPageRecord {
  const path = `/services/${category}`;
  return {
    path,
    level: 'category',
    category,
    templateType: isSiloCategory(category) ? 'silo' : 'generic',
    title: getCategoryLabel(category),
    status: getEffectiveStatus(path),
    inSitemap: true,
    priority: 0.95,
    changefreq: 'weekly',
    lastmod: SITEMAP_LASTMOD,
  };
}

function serviceRecord(category: string, service: string): PublishedPageRecord {
  const path = `/services/${category}/${service}`;
  const template = resolveServiceTemplate(category, service)!;
  return {
    path,
    level: 'service',
    category,
    service,
    templateType: template,
    title: formatSlug(service),
    status: getEffectiveStatus(path),
    inSitemap: true,
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: SITEMAP_LASTMOD,
  };
}

function locationRecord(category: string, service: string, node: L4Node): PublishedPageRecord {
  const path =
    node.kind === 'macro'
      ? `/services/${category}/${service}/${node.slug}`
      : `/services/${category}/${service}/${node.macroRegion}/${node.slug}`;
  const template = resolveServiceTemplate(category, service)!;
  let inSitemap = true;
  if (template === 'generic') {
    inSitemap =
      node.kind === 'macro'
        ? node.slug === 'mumbai'
          ? true
          : getL2IndexingDirective(service, node.region).includeInSitemap
        : getL3IndexingDirective(service, node.region, node.slug).includeInSitemap;
  } else {
    const primaryForSilo = getSiloPrimaryServiceMap()[category];
    if (service !== primaryForSilo) {
      inSitemap = node.kind === 'macro' || isHighIntentSubServiceSitemapLocality(node.region, node.slug);
    }
  }
  return {
    path,
    level: 'location',
    category,
    service,
    location: node.slug,
    locationKind: node.kind,
    region: node.region,
    pincode: node.pincode,
    templateType: template,
    title:
      node.kind === 'macro'
        ? `${formatSlug(service)} in ${formatSlug(node.slug)}`
        : `${formatSlug(service)} in ${formatSlug(node.slug)}, ${getRegionDisplayName(node.region)}`,
    status: getEffectiveStatus(path),
    inSitemap,
    priority: node.kind === 'macro' ? 0.85 : 0.7,
    changefreq: node.kind === 'macro' ? 'weekly' : 'monthly',
    lastmod: SITEMAP_LASTMOD,
  };
}

/** Full inventory (all statuses). Workers & the Payload seeder use this. */
export function listAllPages(options: { includeLocations?: boolean } = {}): PublishedPageRecord[] {
  const includeLocations = options.includeLocations ?? true;
  const out: PublishedPageRecord[] = [];
  for (const category of getCategorySlugs()) {
    out.push(categoryRecord(category));
    for (const service of getServiceSlugs(category)) {
      out.push(serviceRecord(category, service));
      if (!includeLocations) continue;
      for (const node of getLocationNodes(category, service)) {
        out.push(locationRecord(category, service, node));
      }
    }
  }
  return out;
}

/** `status === 'published'` only — every public surface reads this. */
export function listPublishedPages(options: { includeLocations?: boolean; sitemapOnly?: boolean } = {}) {
  return listAllPages(options).filter((p) => p.status === 'published' && (!options.sitemapOnly || p.inSitemap));
}

export function listPublishedPagesForCategory(category: string, options: { sitemapOnly?: boolean } = {}) {
  const out: PublishedPageRecord[] = [];
  if (!categoryExists(category)) return out;
  out.push(categoryRecord(category));
  for (const service of getServiceSlugs(category)) {
    out.push(serviceRecord(category, service));
    for (const node of getLocationNodes(category, service)) out.push(locationRecord(category, service, node));
  }
  return out.filter((p) => p.status === 'published' && (!options.sitemapOnly || p.inSitemap));
}

/**
 * Route guard: resolves an L2/L3/L4/L5 path to its effective status, or `null` when the
 * page does not exist in the catalogue (→ 404).
 *   - 1 arg:  /services/{category}
 *   - 2 args: /services/{category}/{service}
 *   - 3 args: /services/{category}/{service}/{macroRegion}          (L4 regional macro-hub)
 *   - 4 args: /services/{category}/{service}/{macroRegion}/{loc}    (L5 city / locality / sector / landmark)
 */
export function getRouteStatus(
  category: string,
  service?: string,
  region?: string,
  location?: string,
): PageStatus | null {
  if (!categoryExists(category)) return null;
  if (service === undefined) return getEffectiveStatus(`/services/${category}`);
  const s = service.toLowerCase();
  if (!resolveServiceTemplate(category, s)) return null;
  if (region === undefined) return getEffectiveStatus(`/services/${category}/${s}`);
  const r = region.toLowerCase();
  if (location === undefined) {
    if (!macroRegionExists(category, s, r)) return null;
    return getEffectiveStatus(`/services/${category}/${s}/${r}`);
  }
  const l = location.toLowerCase();
  if (!locationPairExists(category, s, r, l)) return null;
  return getEffectiveStatus(`/services/${category}/${s}/${r}/${l}`);
}
