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
 * Nested Interventional Cardiology silo inventory (`/services/cardiology/interventional-cardiology/...`):
 *   - 1 Hub
 *   - 26 L3 procedure pillars
 *   - 26 × 9 L4 regional macro-hubs (8 non-composite shards + umbrella `mumbai` hub)
 *   - L5 localities: primary `coronary-angioplasty` emits all 349 canonical localities;
 *     other 25 procedures emit high-intent Navi Mumbai + metro localities in XML sitemap
 *     (all 9,000+ L5 URLs still resolve 200 OK via ISR).
 */
export function listPublishedInterventionalCardiologyPages(
  options: { sitemapOnly?: boolean } = {},
): PublishedPageRecord[] {
  const basePath = '/services/cardiology/interventional-cardiology';
  const primarySlug = 'coronary-angioplasty';
  const slugs = [
    'coronary-angioplasty',
    'coronary-stenting',
    'percutaneous-coronary-intervention',
    'drug-eluting-stent',
    'chronic-total-occlusion-pci',
    'bifurcation-pci',
    'rotational-atherectomy',
    'intravascular-lithotripsy',
    'coronary-angiography',
    'coronary-ffr',
    'coronary-ifr',
    'intravascular-ultrasound',
    'coronary-oct',
    'transcatheter-aortic-valve-replacement',
    'transcatheter-mitral-valve-repair',
    'left-atrial-appendage-closure',
    'asd-device-closure',
    'pfo-device-closure',
    'vsd-device-closure',
    'pda-device-closure',
    'aortic-coarctation-stenting',
    'balloon-mitral-valvotomy',
    'aortic-balloon-valvuloplasty',
    'pulmonary-balloon-valvuloplasty',
    'intra-aortic-balloon-pump',
    'impella-device-insertion',
  ];
  const nodes = getLocationNodes('pet-ct-scans', 'pet-ct');
  const out: PublishedPageRecord[] = [];

  out.push({
    path: basePath,
    level: 'category',
    category: 'interventional-cardiology',
    templateType: 'silo',
    title: 'Interventional Cardiology',
    status: getEffectiveStatus(basePath),
    inSitemap: true,
    priority: 0.95,
    changefreq: 'weekly',
    lastmod: SITEMAP_LASTMOD,
  });

  for (const proc of slugs) {
    const procPath = `${basePath}/${proc}`;
    out.push({
      path: procPath,
      level: 'service',
      category: 'interventional-cardiology',
      service: proc,
      templateType: 'silo',
      title: formatSlug(proc),
      status: getEffectiveStatus(procPath),
      inSitemap: true,
      priority: 0.9,
      changefreq: 'weekly',
      lastmod: SITEMAP_LASTMOD,
    });

    for (const node of nodes) {
      const nodePath =
        node.kind === 'macro'
          ? `${procPath}/${node.slug}`
          : `${procPath}/${node.macroRegion}/${node.slug}`;
      const inSitemap =
        proc === primarySlug
          ? true
          : node.kind === 'macro' || isHighIntentSubServiceSitemapLocality(node.region, node.slug);
      out.push({
        path: nodePath,
        level: 'location',
        category: 'interventional-cardiology',
        service: proc,
        location: node.slug,
        locationKind: node.kind,
        region: node.region,
        pincode: node.pincode,
        templateType: 'silo',
        title:
          node.kind === 'macro'
            ? `${formatSlug(proc)} in ${formatSlug(node.slug)}`
            : `${formatSlug(proc)} in ${formatSlug(node.slug)}, ${getRegionDisplayName(node.region)}`,
        status: getEffectiveStatus(nodePath),
        inSitemap,
        priority: node.kind === 'macro' ? 0.85 : 0.7,
        changefreq: node.kind === 'macro' ? 'weekly' : 'monthly',
        lastmod: SITEMAP_LASTMOD,
      });
    }
  }

  return out.filter((p) => p.status === 'published' && (!options.sitemapOnly || p.inSitemap));
}

/**
 * Nested Liver Health → Liver Fibrosis Assessment & FibroScan® silo inventory:
 *   - 1 L2 Hub (`/services/liver-health`)
 *   - 1 L2.5 Sub-Hub (`/services/liver-health/liver-fibrosis-assessment`)
 *   - 10 L3 service pillars
 *   - 10 × 9 L4 regional macro-hubs
 *   - L5 localities: primary `liver-fibroscan` emits all 349 canonical localities;
 *     other 9 pillars emit high-intent Navi Mumbai + metro localities in XML sitemap
 *     (all L5 URLs resolve 200 OK via ISR).
 */
export function listPublishedLiverFibroscanPages(
  options: { sitemapOnly?: boolean } = {},
): PublishedPageRecord[] {
  const hubPath = '/services/liver-health';
  const basePath = '/services/liver-health/liver-fibrosis-assessment';
  const primarySlug = 'liver-fibroscan';
  const slugs = [
    'liver-fibroscan',
    'liver-elastography',
    'fatty-liver-assessment',
    'fatty-liver-screening',
    'fatty-liver-scan',
    'liver-health-assessment',
    'liver-screening',
    'liver-stiffness-test',
    'cirrhosis-screening',
    'chronic-liver-disease-screening',
  ];
  const nodes = getLocationNodes('pet-ct-scans', 'pet-ct');
  const out: PublishedPageRecord[] = [];

  out.push({
    path: hubPath,
    level: 'category',
    category: 'liver-fibroscan',
    templateType: 'silo',
    title: 'Liver Health',
    status: getEffectiveStatus(hubPath),
    inSitemap: true,
    priority: 0.92,
    changefreq: 'weekly',
    lastmod: SITEMAP_LASTMOD,
  });

  out.push({
    path: basePath,
    level: 'category',
    category: 'liver-fibroscan',
    templateType: 'silo',
    title: 'Liver Fibrosis Assessment & FibroScan®',
    status: getEffectiveStatus(basePath),
    inSitemap: true,
    priority: 0.95,
    changefreq: 'weekly',
    lastmod: SITEMAP_LASTMOD,
  });

  for (const svc of slugs) {
    const svcPath = `${basePath}/${svc}`;
    out.push({
      path: svcPath,
      level: 'service',
      category: 'liver-fibroscan',
      service: svc,
      templateType: 'silo',
      title: formatSlug(svc),
      status: getEffectiveStatus(svcPath),
      inSitemap: true,
      priority: 0.9,
      changefreq: 'weekly',
      lastmod: SITEMAP_LASTMOD,
    });

    for (const node of nodes) {
      const nodePath =
        node.kind === 'macro'
          ? `${svcPath}/${node.slug}`
          : `${svcPath}/${node.macroRegion}/${node.slug}`;
      const inSitemap =
        svc === primarySlug
          ? true
          : node.kind === 'macro' || isHighIntentSubServiceSitemapLocality(node.region, node.slug);
      out.push({
        path: nodePath,
        level: 'location',
        category: 'liver-fibroscan',
        service: svc,
        location: node.slug,
        locationKind: node.kind,
        region: node.region,
        pincode: node.pincode,
        templateType: 'silo',
        title:
          node.kind === 'macro'
            ? `${formatSlug(svc)} in ${formatSlug(node.slug)}`
            : `${formatSlug(svc)} in ${formatSlug(node.slug)}, ${getRegionDisplayName(node.region)}`,
        status: getEffectiveStatus(nodePath),
        inSitemap,
        priority: node.kind === 'macro' ? 0.85 : 0.7,
        changefreq: node.kind === 'macro' ? 'weekly' : 'monthly',
        lastmod: SITEMAP_LASTMOD,
      });
    }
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
