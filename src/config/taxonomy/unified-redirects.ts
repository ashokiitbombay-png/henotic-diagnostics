/**
 * Unified-engine redirect generator (pure — imported by next.config.ts).
 *
 * Produces single-hop 301s (grouped with path-to-regexp to stay well under
 * Next.js's 1,000 custom-routes threshold) for:
 *   - flat legacy services (L1 / L2 region / L3 location) -> /services/{category}/{service}[/{location}]
 *   - variant & synonym flat slugs -> their canonical primary in the unified tree
 *   - flat WES slugs -> Genetic Testing silo pillars
 *   - retired /services/category/{id} hubs
 *   - retired /sitemap-*.xml, /sitemaps/*-core.xml, /sitemaps/*-locations/* and tiered chunk sitemaps
 *   - retired /api/schema/{x}-catalog endpoints -> /api/schema/{category}
 */
import {
  GENERIC_CATEGORIES,
  GENERIC_SERVICE_TO_CATEGORY,
  LEGACY_CATEGORY_ID_TO_SLUG,
  NO_LOCATION_SERVICES,
  SYNONYM_SERVICE_TO_PRIMARY,
  VARIANT_SERVICE_TO_PRIMARY,
  WES_FLAT_TO_SILO,
} from './generic-categories';

export interface RedirectRule {
  source: string;
  destination: string;
  statusCode: 301;
}

const IDENTITY_REGIONS = 'south-mumbai|navi-mumbai|thane|pune|raigad';
const SUBURB_REGIONS = 'central-suburbs|western-suburbs|eastern-suburbs';

const rule = (source: string, destination: string): RedirectRule => ({ source, destination, statusCode: 301 });

/** Emits grouped L4/L5 legacy region alias redirects using 3 rules per level (6 total). */
function emitGroupedRegionAliases(out: RedirectRule[], srcBase: string, dstBase: string, includeLocation: boolean): void {
  const locSuffix = includeLocation ? '/:location' : '';
  out.push(rule(`${srcBase}/pune-city${locSuffix}`, `${dstBase}/pune${locSuffix}`));
  out.push(rule(`${srcBase}/:subReg(${SUBURB_REGIONS})${locSuffix}`, `${dstBase}/:subReg-mumbai${locSuffix}`));
  out.push(rule(`${srcBase}/mumbai-suburban${locSuffix}`, `${dstBase}/thane${locSuffix}`));
}

/** L4 & L5 region/location alias redirects inside unified generic categories. */
function genericLocationAliasRedirects(): RedirectRule[] {
  const genericOnlyCats = ['ct-scans', 'cardiology', 'liver-tests', 'genomic-sequencing', 'microbiome-testing', 'urology-tests'];
  const catParam = `:gcat(${genericOnlyCats.join('|')})`;
  const out: RedirectRule[] = [];
  emitGroupedRegionAliases(out, `/services/${catParam}/:gsvc`, '/services/:gcat/:gsvc', false);
  emitGroupedRegionAliases(out, `/services/${catParam}/:gsvc`, '/services/:gcat/:gsvc', true);
  return out;
}

/** Shorthand clinical & category aliases requested by users / external links -> 1-hop 301. */
function shorthandClinicalAliasRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];

  // Merge /services/mri-scans/mri-ls-spine and /services/mri-services/mri-ls-spine
  const spineSrc = '/services/:mriCat(mri-scans|mri-services)/mri-ls-spine';
  const spineDst = '/services/mri-services/mri-spine';
  emitGroupedRegionAliases(out, spineSrc, spineDst, true);
  emitGroupedRegionAliases(out, spineSrc, spineDst, false);
  out.push(rule(`${spineSrc}/:region/:location`, `${spineDst}/:region/:location`));
  out.push(rule(`${spineSrc}/:region`, `${spineDst}/:region`));
  out.push(rule(spineSrc, spineDst));

  // Generic /services/mri-scans/:service[...] -> /services/mri-services/:service[...]
  emitGroupedRegionAliases(out, '/services/mri-scans/:service', '/services/mri-services/:service', true);
  emitGroupedRegionAliases(out, '/services/mri-scans/:service', '/services/mri-services/:service', false);
  out.push(rule('/services/mri-scans/:service/:region/:location', '/services/mri-services/:service/:region/:location'));
  out.push(rule('/services/mri-scans/:service/:region', '/services/mri-services/:service/:region'));
  out.push(rule('/services/mri-scans/:service', '/services/mri-services/:service'));

  // /services/ct-head and /services/ct-scans/ct-head -> /services/ct-scans/ct-brain
  emitGroupedRegionAliases(out, '/services/ct-scans/ct-head', '/services/ct-scans/ct-brain', true);
  emitGroupedRegionAliases(out, '/services/ct-scans/ct-head', '/services/ct-scans/ct-brain', false);
  out.push(rule('/services/ct-scans/ct-head/:region/:location', '/services/ct-scans/ct-brain/:region/:location'));
  out.push(rule('/services/ct-scans/ct-head/:region', '/services/ct-scans/ct-brain/:region'));
  out.push(rule('/services/ct-scans/ct-head', '/services/ct-scans/ct-brain'));
  out.push(rule('/services/ct-head', '/services/ct-scans/ct-brain'));

  // In-silo CT Scan variant aliases -> canonical pillars
  const ctAliasPairs: Array<[string, string]> = [
    ['brain-ct-scan', 'ct-brain'],
    ['ct-coronary-angiography', 'coronary-ct-angiography'],
  ];
  for (const [aliasSvc, canonicalSvc] of ctAliasPairs) {
    const src = `/services/ct-scans/${aliasSvc}`;
    const dst = `/services/ct-scans/${canonicalSvc}`;
    emitGroupedRegionAliases(out, src, dst, true);
    emitGroupedRegionAliases(out, src, dst, false);
    out.push(rule(`${src}/:region/:location`, `${dst}/:region/:location`));
    out.push(rule(`${src}/:region`, `${dst}/:region`));
    out.push(rule(src, dst));
    emitLegacyLocationTree(out, `/services/${aliasSvc}`, dst);
  }

  return out;
}

const CT_CANONICAL_SLUGS = [
  'ct-scan',
  'hrct-scan',
  'hrct-chest',
  'ct-brain',
  'ct-neck',
  'ct-face',
  'ct-orbit',
  'ct-pns',
  'ct-temporal-bone',
  'ct-spine',
  'chest-ct-scan',
  'abdomen-ct-scan',
  'ct-abdomen-pelvis',
  'ct-kub',
  'cardiac-ct-scan',
  'ct-angiography',
  'coronary-ct-angiography',
  'ct-pulmonary-angiography',
  'ct-enterography',
  'ct-colonography',
  'ct-urology',
  'ct-guided-biopsy',
  'ct-guided-fnac',
  'whole-body-ct-scan',
  'contrast-ct-scan',
  'low-dose-ct',
  'lung-cancer-screening-ct',
] as const;

/** Flat legacy CT Scan slugs & bare legacy region paths under /services/ct-scans -> 1-hop 301. */
function ctScansSiloRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  const svc = `:ctSvc(${CT_CANONICAL_SLUGS.join('|')})`;
  emitLegacyLocationTree(out, `/services/${svc}`, '/services/ct-scans/:ctSvc');
  // Bare legacy region paths like /services/ct-scans/navi-mumbai/kharghar (strictly 9 region keys)
  out.push(rule(`/services/ct-scans/:idReg(${IDENTITY_REGIONS})/:location`, '/services/ct-scans/ct-scan/:idReg/:location'));
  out.push(rule(`/services/ct-scans/:subReg(${SUBURB_REGIONS})/:location`, '/services/ct-scans/ct-scan/:subReg-mumbai/:location'));
  out.push(rule('/services/ct-scans/mumbai-suburban/:location', '/services/ct-scans/ct-scan/thane/:location'));
  out.push(rule(`/services/ct-scans/:idReg(${IDENTITY_REGIONS})`, '/services/ct-scans/ct-scan/:idReg'));
  out.push(rule(`/services/ct-scans/:subReg(${SUBURB_REGIONS})`, '/services/ct-scans/ct-scan/:subReg-mumbai'));
  out.push(rule('/services/ct-scans/mumbai-suburban', '/services/ct-scans/ct-scan/thane'));
  return out;
}

const PET_CT_CANONICAL_SLUGS = [
  'pet-ct',
  'whole-body-pet-ct',
  'fdg-pet-ct',
  'oncology-pet-ct',
  'cardiac-pet-ct',
  'neurology-pet-ct',
  'cancer-pet-scan',
  'pet-cancer-screening',
  'spect-scan',
  'nuclear-medicine',
  'dtpa-scan',
  'ec-scan',
  'renal-scan',
  'renal-function-scan',
  'mag3-scan',
  'bone-scan',
  'thyroid-scan',
  'thyroid-uptake-scan',
  'parathyroid-scan',
  'gfr-test',
  'myocardial-perfusion-scan',
  'lung-perfusion-scan',
  'gastric-emptying-study',
  'hepatobiliary-scan',
  'fapi-pet-ct',
  'dota-pet-ct',
  'dopa-pet-ct',
  'psma-pet-scan',
] as const;

const PET_CT_ALIAS_PAIRS: Array<[string, string]> = [
  ['pet-scan', 'pet-ct'],
  ['whole-body-pet-scan', 'whole-body-pet-ct'],
  ['ec-renal-scan', 'ec-scan'],
  ['bone-scintigraphy', 'bone-scan'],
  ['thyroid-scintigraphy', 'thyroid-scan'],
  ['fapi-pet-scan', 'fapi-pet-ct'],
  ['dota-pet-scan', 'dota-pet-ct'],
  ['dopa-scan', 'dopa-pet-ct'],
];

/** Flat legacy PET-CT & Nuclear Medicine slugs, bare region paths & 8 aliases -> 1-hop 301. */
function petCtSiloRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  const svc = `:petSvc(${PET_CT_CANONICAL_SLUGS.join('|')})`;
  emitLegacyLocationTree(out, `/services/${svc}`, '/services/pet-ct-scans/:petSvc');
  emitGroupedRegionAliases(out, '/services/pet-ct-scans/:petSvc', '/services/pet-ct-scans/:petSvc', true);
  emitGroupedRegionAliases(out, '/services/pet-ct-scans/:petSvc', '/services/pet-ct-scans/:petSvc', false);
  // Bare legacy region paths like /services/pet-ct-scans/navi-mumbai/kharghar
  out.push(rule(`/services/pet-ct-scans/:idReg(${IDENTITY_REGIONS})/:location`, '/services/pet-ct-scans/pet-ct/:idReg/:location'));
  out.push(rule(`/services/pet-ct-scans/:subReg(${SUBURB_REGIONS})/:location`, '/services/pet-ct-scans/pet-ct/:subReg-mumbai/:location'));
  out.push(rule('/services/pet-ct-scans/mumbai-suburban/:location', '/services/pet-ct-scans/pet-ct/thane/:location'));
  out.push(rule(`/services/pet-ct-scans/:idReg(${IDENTITY_REGIONS})`, '/services/pet-ct-scans/pet-ct/:idReg'));
  out.push(rule(`/services/pet-ct-scans/:subReg(${SUBURB_REGIONS})`, '/services/pet-ct-scans/pet-ct/:subReg-mumbai'));
  out.push(rule('/services/pet-ct-scans/mumbai-suburban', '/services/pet-ct-scans/pet-ct/thane'));
  // Group aliases by canonical destination to keep custom route count compact
  const byDest = new Map<string, string[]>();
  for (const [alias, canon] of PET_CT_ALIAS_PAIRS) {
    const arr = byDest.get(canon) ?? [];
    arr.push(alias);
    byDest.set(canon, arr);
  }
  for (const [canon, aliases] of byDest.entries()) {
    const aliasPattern = aliases.length === 1 ? aliases[0] : `:petAlias(${aliases.join('|')})`;
    const dst = `/services/pet-ct-scans/${canon}`;
    out.push(rule(`/services/pet-ct-scans/${aliasPattern}/:region/:location`, `${dst}/:region/:location`));
    out.push(rule(`/services/pet-ct-scans/${aliasPattern}/:region`, `${dst}/:region`));
    out.push(rule(`/services/pet-ct-scans/${aliasPattern}`, dst));
    out.push(rule(`/services/${aliasPattern}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${dst}/thane/mira-road`));
    out.push(rule(`/services/${aliasPattern}/:idReg(${IDENTITY_REGIONS})/:location`, `${dst}/:idReg/:location`));
    out.push(rule(`/services/${aliasPattern}/:subReg(${SUBURB_REGIONS})/:location`, `${dst}/:subReg-mumbai/:location`));
    out.push(rule(`/services/${aliasPattern}/mumbai-suburban/:location`, `${dst}/thane/:location`));
    out.push(rule(`/services/${aliasPattern}/:idReg(${IDENTITY_REGIONS})`, `${dst}/:idReg`));
    out.push(rule(`/services/${aliasPattern}/:subReg(${SUBURB_REGIONS})`, `${dst}/:subReg-mumbai`));
    out.push(rule(`/services/${aliasPattern}/mumbai-suburban`, `${dst}/thane`));
    out.push(rule(`/services/${aliasPattern}`, dst));
  }
  return out;
}

/** Compact 13-rule legacy region/location tree (equivalent to the prior 28 per-region rules). */
function emitLegacyLocationTree(out: RedirectRule[], sourceBase: string, destBase: string): void {
  out.push(rule(`${sourceBase}/pune/pune-city`, `${destBase}/pune`));
  out.push(rule(`${sourceBase}/raigad/:rLoc(old-panvel|khandeshwar|karanjade)`, `${destBase}/navi-mumbai/:rLoc`));
  out.push(rule(`${sourceBase}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${destBase}/thane/mira-road`));
  out.push(rule(`${sourceBase}/mumbai-suburban/bhiwandi-town`, `${destBase}/thane/bhiwandi`));
  out.push(rule(`${sourceBase}/mumbai-suburban/thane-city`, `${destBase}/thane/thane-west`));
  out.push(rule(`${sourceBase}/mumbai-suburban/navi-mumbai-east`, `${destBase}/navi-mumbai/vashi`));
  out.push(rule(`${sourceBase}/:idReg(${IDENTITY_REGIONS})/:location`, `${destBase}/:idReg/:location`));
  out.push(rule(`${sourceBase}/:subReg(${SUBURB_REGIONS})/:location`, `${destBase}/:subReg-mumbai/:location`));
  out.push(rule(`${sourceBase}/mumbai-suburban/:location`, `${destBase}/thane/:location`));
  out.push(rule(`${sourceBase}/:idReg(${IDENTITY_REGIONS})`, `${destBase}/:idReg`));
  out.push(rule(`${sourceBase}/:subReg(${SUBURB_REGIONS})`, `${destBase}/:subReg-mumbai`));
  out.push(rule(`${sourceBase}/mumbai-suburban`, `${destBase}/thane`));
  out.push(rule(sourceBase, destBase));
}

/** Location-owning flat services grouped by category, plus L3-only inpatient services. */
function genericServiceRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  for (const cat of GENERIC_CATEGORIES) {
    const owning = cat.services.filter((s) => !NO_LOCATION_SERVICES.has(s));
    const l3Only = cat.services.filter((s) => NO_LOCATION_SERVICES.has(s));

    if (owning.length > 0) {
      const svc = `:svc(${owning.join('|')})`;
      emitLegacyLocationTree(out, `/services/${svc}`, `/services/${cat.slug}/:svc`);
    }

    if (l3Only.length > 0) {
      const svc = `:svc(${l3Only.join('|')})`;
      out.push(rule(`/services/${svc}/:path+`, `/services/${cat.slug}/:svc`));
      out.push(rule(`/services/${svc}`, `/services/${cat.slug}/:svc`));
    }
  }
  return out;
}

/** Variant / synonym flat slugs grouped by their canonical (category, primary) destination. */
function consolidationRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  const pairs = { ...VARIANT_SERVICE_TO_PRIMARY, ...SYNONYM_SERVICE_TO_PRIMARY };
  const grouped = new Map<string, { primary: string; flats: string[] }>();

  for (const [flat, primary] of Object.entries(pairs)) {
    if (flat in WES_FLAT_TO_SILO) continue;
    const category = GENERIC_SERVICE_TO_CATEGORY[primary];
    if (!category) continue; // silo-owned primaries are consolidated by the silo sections
    const base = `/services/${category}/${primary}`;
    const entry = grouped.get(base) ?? { primary, flats: [] };
    entry.flats.push(flat);
    grouped.set(base, entry);
  }

  for (const [base, { primary, flats }] of grouped.entries()) {
    const srcSlug = flats.length === 1 ? flats[0] : `:alias(${flats.join('|')})`;
    if (NO_LOCATION_SERVICES.has(primary)) {
      out.push(rule(`/services/${srcSlug}/:path+`, base));
      out.push(rule(`/services/${srcSlug}`, base));
      continue;
    }
    emitLegacyLocationTree(out, `/services/${srcSlug}`, base);
  }
  return out;
}

/** Flat WES URLs -> Genetic Testing silo (all 5 canonical WES pillars own L4/L5 locations). */
function wesFlatRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  const wesSlugs = Object.keys(WES_FLAT_TO_SILO);
  emitLegacyLocationTree(out, `/services/:wesFlat(${wesSlugs.join('|')})`, '/services/genetic-testing/:wesFlat');
  return out;
}

function categoryHubRedirects(): RedirectRule[] {
  return [
    ...Object.entries(LEGACY_CATEGORY_ID_TO_SLUG)
      .filter(([id, slug]) => id !== slug)
      .map(([id, slug]) => rule(`/services/category/${id}`, `/services/${slug}`)),
    rule('/services/category/mri-scans', '/services/mri-services'),
    rule('/services/category/:category', '/services/:category'),
    rule('/services/mri-scans', '/services/mri-services'),
    rule('/services/category', '/services'),
  ];
}

/** Retired sitemap feeds -> unified /sitemaps/services-{category}.xml shards. */
export const LEGACY_SITEMAP_TO_CATEGORY: Record<string, string> = {
  'allergy-tests': 'allergy-testing',
  'breast-imaging': 'breast-imaging',
  'ct-scans': 'ct-scans',
  'dexa-scans': 'bone-health',
  'diagnostic-services': 'diagnostic-services',
  'doppler-scans': 'doppler-studies',
  'health-checkups': 'health-checkups',
  'liquid-biopsy': 'liquid-biopsy',
  'mri-scans': 'mri-services',
  'nipt-tests': 'prenatal-testing',
  'pathology-tests': 'pathology-lab-tests',
  'pet-ct-scans': 'pet-ct-scans',
  'pregnancy-scans': 'pregnancy-fetal-medicine',
  'ultrasound-scans': 'ultrasound-sonography',
  'womens-fertility': 'womens-fertility',
};

export const LEGACY_SILO_SHARD_PREFIX_TO_CATEGORY: Record<string, string> = {
  allergy: 'allergy-testing',
  'bone-health': 'bone-health',
  'breast-imaging': 'breast-imaging',
  ct: 'ct-scans',
  'diagnostic-services': 'diagnostic-services',
  doppler: 'doppler-studies',
  genetics: 'genetic-testing',
  wes: 'genetic-testing',
  'health-checkups': 'health-checkups',
  'liquid-biopsy': 'liquid-biopsy',
  mri: 'mri-services',
  pathology: 'pathology-lab-tests',
  'pet-ct': 'pet-ct-scans',
  pregnancy: 'pregnancy-fetal-medicine',
  prenatal: 'prenatal-testing',
  ultrasound: 'ultrasound-sonography',
  'womens-fertility': 'womens-fertility',
};

function sitemapRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  for (const [legacy, category] of Object.entries(LEGACY_SITEMAP_TO_CATEGORY)) {
    out.push(rule(`/sitemap-${legacy}.xml`, `/sitemaps/services-${category}.xml`));
  }
  for (const [prefix, category] of Object.entries(LEGACY_SILO_SHARD_PREFIX_TO_CATEGORY)) {
    out.push(rule(`/sitemaps/${prefix}-core.xml`, `/sitemaps/services-${category}.xml`));
    out.push(rule(`/sitemaps/${prefix}-locations/:region`, `/sitemaps/services-${category}.xml`));
  }
  // Retired tiered static chunks (sitemap-core.xml, sitemap-tier1a.xml, sitemap-pune-1.xml, …)
  out.push(rule('/sitemaps/services-pet-ct-scans-:chunk(1|2).xml', '/sitemaps/services-pet-ct-scans.xml'));
  out.push(rule('/sitemaps/sitemap-:rest(.+)', '/sitemap.xml'));
  return out;
}

/** Retired /api/schema/{x}-catalog -> /api/schema/{category}. */
export const LEGACY_SCHEMA_CATALOG_TO_CATEGORY: Record<string, string> = {
  allergy: 'allergy-testing',
  'breast-imaging': 'breast-imaging',
  ct: 'ct-scans',
  dexa: 'bone-health',
  'diagnostic-services': 'diagnostic-services',
  doppler: 'doppler-studies',
  'health-checkups': 'health-checkups',
  'liquid-biopsy': 'liquid-biopsy',
  mri: 'mri-services',
  nipt: 'prenatal-testing',
  pathology: 'pathology-lab-tests',
  'pet-ct': 'pet-ct-scans',
  pregnancy: 'pregnancy-fetal-medicine',
  ultrasound: 'ultrasound-sonography',
  wes: 'genetic-testing',
  'womens-fertility': 'womens-fertility',
};

function schemaRedirects(): RedirectRule[] {
  return Object.entries(LEGACY_SCHEMA_CATALOG_TO_CATEGORY).map(([legacy, category]) =>
    rule(`/api/schema/${legacy}-catalog`, `/api/schema/${category}`),
  );
}

/** Ordered rule list — MUST be placed after the 13 dedicated silo sections in next.config.ts. */
export function buildUnifiedRedirects(): RedirectRule[] {
  return [
    ...shorthandClinicalAliasRedirects(),
    ...ctScansSiloRedirects(),
    ...petCtSiloRedirects(),
    ...wesFlatRedirects(),
    ...consolidationRedirects(),
    ...genericServiceRedirects(),
    ...genericLocationAliasRedirects(),
    ...categoryHubRedirects(),
    ...sitemapRedirects(),
    ...schemaRedirects(),
    rule('/partners/we-care-diagnostics-dr-prabha-ranjana-410210', '/partners/we-care-diagnostics-410210'),
  ];
}
