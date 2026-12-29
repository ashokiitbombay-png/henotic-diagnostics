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
  SILO_CATEGORY_SLUGS,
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
const CANONICAL_9_REGIONS =
  'mumbai|south-mumbai|central-suburbs-mumbai|western-suburbs-mumbai|eastern-suburbs-mumbai|navi-mumbai|thane|pune|raigad';

const rule = (source: string, destination: string): RedirectRule => ({ source, destination, statusCode: 301 });

/** Emits grouped L4/L5 legacy region alias redirects using 3 rules via :location*. */
function emitGroupedRegionAliases(out: RedirectRule[], srcBase: string, dstBase: string): void {
  out.push(rule(`${srcBase}/pune-city/:location*`, `${dstBase}/pune/:location*`));
  out.push(rule(`${srcBase}/:subReg(${SUBURB_REGIONS})/:location*`, `${dstBase}/:subReg-mumbai/:location*`));
  out.push(rule(`${srcBase}/mumbai-suburban/:location*`, `${dstBase}/thane/:location*`));
}

/** Universal 6-rule in-silo region-alias normalizer across all 21 categories (16 silos + 5 generic). */
function universalInSiloRegionAliasRedirects(): RedirectRule[] {
  const all20Cats = Array.from(
    new Set([
      ...SILO_CATEGORY_SLUGS,
      'cardiology',
      'genomic-sequencing',
      'microbiome-testing',
      'urology-tests',
    ]),
  );
  const thane19Cats = all20Cats.filter((c) => c !== 'mri-services');
  return [
    rule(`/services/:anyCat(${all20Cats.join('|')})/:svc/pune-city/:location*`, '/services/:anyCat/:svc/pune/:location*'),
    rule(`/services/:anyCat(${all20Cats.join('|')})/:svc/:subReg(${SUBURB_REGIONS})/:location*`, '/services/:anyCat/:svc/:subReg-mumbai/:location*'),
    rule(`/services/:thaneCat(${thane19Cats.join('|')})/:svc/mumbai-suburban`, '/services/:thaneCat/:svc/thane'),
    rule('/services/mri-services/:svc/mumbai-suburban', '/services/mri-services/:svc/western-suburbs-mumbai'),
    rule('/services/womens-fertility/:svc/south-central-mumbai/:location*', '/services/womens-fertility/:svc/south-mumbai/:location*'),
  ];
}

/** Shorthand clinical & category aliases requested by users / external links -> 1-hop 301. */
function shorthandClinicalAliasRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];

  // Merge /services/mri-scans/mri-ls-spine and /services/mri-services/mri-ls-spine (5 rules)
  const spineSrc = '/services/:mriCat(mri-scans|mri-services)/mri-ls-spine';
  const spineDst = '/services/mri-services/mri-spine';
  emitGroupedRegionAliases(out, spineSrc, spineDst);
  out.push(rule(`${spineSrc}/:region/:location*`, `${spineDst}/:region/:location*`));
  out.push(rule(spineSrc, spineDst));

  // Generic /services/mri-scans/:service[...] -> /services/mri-services/:service[...] (5 rules)
  emitGroupedRegionAliases(out, '/services/mri-scans/:service', '/services/mri-services/:service');
  out.push(rule('/services/mri-scans/:service/:region/:location*', '/services/mri-services/:service/:region/:location*'));
  out.push(rule('/services/mri-scans/:service', '/services/mri-services/:service'));

  // /services/ct-head and /services/ct-scans/ct-head -> /services/ct-scans/ct-brain (5 rules)
  const ctHeadSrc = '/services/:optCt(ct-scans)?/ct-head';
  const ctHeadDst = '/services/ct-scans/ct-brain';
  emitGroupedRegionAliases(out, ctHeadSrc, ctHeadDst);
  out.push(rule(`${ctHeadSrc}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${ctHeadDst}/:cReg/:location*`));
  out.push(rule(ctHeadSrc, ctHeadDst));

  // In-silo + flat CT Scan variant aliases -> canonical pillars (11 rules each = 22 total)
  const ctAliasPairs: Array<[string, string]> = [
    ['brain-ct-scan', 'ct-brain'],
    ['ct-coronary-angiography', 'coronary-ct-angiography'],
  ];
  for (const [aliasSvc, canonicalSvc] of ctAliasPairs) {
    const src = `/services/:optCt(ct-scans)?/${aliasSvc}`;
    const dst = `/services/ct-scans/${canonicalSvc}`;
    out.push(rule(`${src}/pune/pune-city`, `${dst}/pune`));
    out.push(rule(`${src}/raigad/:rLoc(old-panvel|khandeshwar|karanjade)`, `${dst}/navi-mumbai/:rLoc`));
    out.push(rule(`${src}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${dst}/thane/mira-road`));
    out.push(rule(`${src}/mumbai-suburban/bhiwandi-town`, `${dst}/thane/bhiwandi`));
    out.push(rule(`${src}/mumbai-suburban/thane-city`, `${dst}/thane/thane-west`));
    out.push(rule(`${src}/mumbai-suburban/navi-mumbai-east`, `${dst}/navi-mumbai/vashi`));
    emitGroupedRegionAliases(out, src, dst);
    out.push(rule(`${src}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${dst}/:cReg/:location*`));
    out.push(rule(src, dst));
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
  // Bare legacy region paths like /services/ct-scans/navi-mumbai/kharghar (merged via :location*)
  out.push(rule(`/services/ct-scans/:idReg(${IDENTITY_REGIONS})/:location*`, '/services/ct-scans/ct-scan/:idReg/:location*'));
  out.push(rule(`/services/ct-scans/:subReg(${SUBURB_REGIONS})/:location*`, '/services/ct-scans/ct-scan/:subReg-mumbai/:location*'));
  out.push(rule('/services/ct-scans/mumbai-suburban/:location*', '/services/ct-scans/ct-scan/thane/:location*'));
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
  // Bare legacy region paths like /services/pet-ct-scans/navi-mumbai/kharghar (merged via :location*)
  out.push(rule(`/services/pet-ct-scans/:idReg(${IDENTITY_REGIONS})/:location*`, '/services/pet-ct-scans/pet-ct/:idReg/:location*'));
  out.push(rule(`/services/pet-ct-scans/:subReg(${SUBURB_REGIONS})/:location*`, '/services/pet-ct-scans/pet-ct/:subReg-mumbai/:location*'));
  out.push(rule('/services/pet-ct-scans/mumbai-suburban/:location*', '/services/pet-ct-scans/pet-ct/thane/:location*'));
  // Group aliases by canonical destination with optional :optPet(pet-ct-scans)? prefix (6 rules x 8 = 48)
  const byDest = new Map<string, string[]>();
  for (const [alias, canon] of PET_CT_ALIAS_PAIRS) {
    const arr = byDest.get(canon) ?? [];
    arr.push(alias);
    byDest.set(canon, arr);
  }
  for (const [canon, aliases] of byDest.entries()) {
    const aliasPattern = aliases.length === 1 ? aliases[0] : `:petAlias(${aliases.join('|')})`;
    const src = `/services/:optPet(pet-ct-scans)?/${aliasPattern}`;
    const dst = `/services/pet-ct-scans/${canon}`;
    out.push(rule(`${src}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${dst}/thane/mira-road`));
    out.push(rule(`${src}/pune-city/:location*`, `${dst}/pune/:location*`));
    out.push(rule(`${src}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${dst}/:cReg/:location*`));
    out.push(rule(`${src}/:subReg(${SUBURB_REGIONS})/:location*`, `${dst}/:subReg-mumbai/:location*`));
    out.push(rule(`${src}/mumbai-suburban/:location*`, `${dst}/thane/:location*`));
    out.push(rule(src, dst));
  }
  return out;
}

const INTERVENTIONAL_CARDIOLOGY_SLUGS = [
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
] as const;

const LEGACY_INTERVENTIONAL_ALIAS_PAIRS: Array<[string, string]> = [
  ['angioplasty', 'coronary-angioplasty'],
  ['ptca', 'coronary-angioplasty'],
  ['tavr', 'transcatheter-aortic-valve-replacement'],
  ['tavi', 'transcatheter-aortic-valve-replacement'],
  ['angiography', 'coronary-angiography'],
  ['cardiac-catheterization', 'coronary-angiography'],
];

const SHORTHAND_INTERVENTIONAL_ALIAS_PAIRS: Array<[string, string]> = [
  ['tmvr', 'transcatheter-mitral-valve-repair'],
  ['laac', 'left-atrial-appendage-closure'],
  ['ivus', 'intravascular-ultrasound'],
  ['oct', 'coronary-oct'],
  ['ffr', 'coronary-ffr'],
  ['ifr', 'coronary-ifr'],
  ['rotablation', 'rotational-atherectomy'],
  ['ivl', 'intravascular-lithotripsy'],
  ['bmv', 'balloon-mitral-valvotomy'],
  ['bav', 'aortic-balloon-valvuloplasty'],
  ['bpv', 'pulmonary-balloon-valvuloplasty'],
  ['iabp', 'intra-aortic-balloon-pump'],
  ['impella', 'impella-device-insertion'],
];

/** Flat & legacy Cardiology interventional URLs -> single-hop 301 into nested Interventional Cardiology silo. */
function interventionalCardiologySiloRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  const base = '/services/cardiology/interventional-cardiology';

  // Bare /services/interventional-cardiology -> nested hub
  out.push(rule('/services/interventional-cardiology/:path+', `${base}/:path+`));
  out.push(rule('/services/interventional-cardiology', base));

  // All 26 canonical flat slugs -> /services/cardiology/interventional-cardiology/:icProc[...]
  const procPattern = `:icProc(${INTERVENTIONAL_CARDIOLOGY_SLUGS.join('|')})`;
  emitLegacyLocationTree(out, `/services/${procPattern}`, `${base}/:icProc`);

  // Legacy /services/cardiology/coronary-angiography[...] -> nested canonical (6 rules via :location*)
  const caSrc = '/services/cardiology/coronary-angiography';
  const caDst = `${base}/coronary-angiography`;
  out.push(rule(`${caSrc}/pune-city/:location*`, `${caDst}/pune/:location*`));
  out.push(rule(`${caSrc}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${caDst}/thane/mira-road`));
  out.push(rule(`${caSrc}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${caDst}/:cReg/:location*`));
  out.push(rule(`${caSrc}/:cSub(${SUBURB_REGIONS})/:location*`, `${caDst}/:cSub-mumbai/:location*`));
  out.push(rule(`${caSrc}/mumbai-suburban/:location*`, `${caDst}/thane/:location*`));
  out.push(rule(caSrc, caDst));

  // In-silo region alias normalization (3 rules — leave 6-segment mumbai-suburban/:location to proxy.ts exact resolver)
  out.push(rule(`${base}/:icRegProc/pune-city/:location*`, `${base}/:icRegProc/pune/:location*`));
  out.push(rule(`${base}/:icRegProc/:subReg(${SUBURB_REGIONS})/:location*`, `${base}/:icRegProc/:subReg-mumbai/:location*`));
  out.push(rule(`${base}/:icRegProc/mumbai-suburban`, `${base}/:icRegProc/thane`));

  // Bare skipped-procedure region paths (3 rules)
  out.push(rule(`${base}/:idReg(${IDENTITY_REGIONS})/:location*`, `${base}/coronary-angioplasty/:idReg/:location*`));
  out.push(rule(`${base}/:subReg(${SUBURB_REGIONS})/:location*`, `${base}/coronary-angioplasty/:subReg-mumbai/:location*`));
  out.push(rule(`${base}/mumbai-suburban/:location*`, `${base}/coronary-angioplasty/thane/:location*`));

  // Full L1/L2/L3/region trees for the 3 legacy production slug groups via :optCard(cardiology)? (11 x 3 = 33 rules)
  const byDest = new Map<string, string[]>();
  for (const [alias, canon] of LEGACY_INTERVENTIONAL_ALIAS_PAIRS) {
    const arr = byDest.get(canon) ?? [];
    arr.push(alias);
    byDest.set(canon, arr);
  }
  for (const [canon, aliases] of byDest.entries()) {
    const aliasPattern = aliases.length === 1 ? aliases[0] : `:icAlias(${aliases.join('|')})`;
    const src = `/services/:optCard(cardiology)?/${aliasPattern}`;
    const dst = `${base}/${canon}`;
    out.push(rule(`${src}/pune/pune-city`, `${dst}/pune`));
    out.push(rule(`${src}/raigad/:rLoc(old-panvel|khandeshwar|karanjade)`, `${dst}/navi-mumbai/:rLoc`));
    out.push(rule(`${src}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${dst}/thane/mira-road`));
    out.push(rule(`${src}/mumbai-suburban/bhiwandi-town`, `${dst}/thane/bhiwandi`));
    out.push(rule(`${src}/mumbai-suburban/thane-city`, `${dst}/thane/thane-west`));
    out.push(rule(`${src}/mumbai-suburban/navi-mumbai-east`, `${dst}/navi-mumbai/vashi`));
    emitGroupedRegionAliases(out, src, dst);
    out.push(rule(`${src}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${dst}/:cReg/:location*`));
    out.push(rule(src, dst));
  }

  // Compact L1 redirects for the 13 new shorthand procedure aliases (13 rules via :optCard(cardiology)?)
  for (const [alias, canon] of SHORTHAND_INTERVENTIONAL_ALIAS_PAIRS) {
    out.push(rule(`/services/:optCard(cardiology)?/${alias}`, `${base}/${canon}`));
  }

  return out;
}

/** Compact 10-rule legacy region/location tree (uses :location* to merge L2 + L3 region rules). */
function emitLegacyLocationTree(out: RedirectRule[], sourceBase: string, destBase: string): void {
  out.push(rule(`${sourceBase}/pune/pune-city`, `${destBase}/pune`));
  out.push(rule(`${sourceBase}/raigad/:rLoc(old-panvel|khandeshwar|karanjade)`, `${destBase}/navi-mumbai/:rLoc`));
  out.push(rule(`${sourceBase}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${destBase}/thane/mira-road`));
  out.push(rule(`${sourceBase}/mumbai-suburban/bhiwandi-town`, `${destBase}/thane/bhiwandi`));
  out.push(rule(`${sourceBase}/mumbai-suburban/thane-city`, `${destBase}/thane/thane-west`));
  out.push(rule(`${sourceBase}/mumbai-suburban/navi-mumbai-east`, `${destBase}/navi-mumbai/vashi`));
  out.push(rule(`${sourceBase}/:idReg(${IDENTITY_REGIONS})/:location*`, `${destBase}/:idReg/:location*`));
  out.push(rule(`${sourceBase}/:subReg(${SUBURB_REGIONS})/:location*`, `${destBase}/:subReg-mumbai/:location*`));
  out.push(rule(`${sourceBase}/mumbai-suburban/:location*`, `${destBase}/thane/:location*`));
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
  const sameSitemap: string[] = [];
  for (const [legacy, category] of Object.entries(LEGACY_SITEMAP_TO_CATEGORY)) {
    if (legacy === category) sameSitemap.push(legacy);
    else out.push(rule(`/sitemap-${legacy}.xml`, `/sitemaps/services-${category}.xml`));
  }
  if (sameSitemap.length > 0) {
    out.push(rule(`/sitemap-:same(${sameSitemap.join('|')}).xml`, '/sitemaps/services-:same.xml'));
  }

  const samePrefix: string[] = [];
  const diffByCat = new Map<string, string[]>();
  for (const [prefix, category] of Object.entries(LEGACY_SILO_SHARD_PREFIX_TO_CATEGORY)) {
    if (prefix === category) {
      samePrefix.push(prefix);
    } else {
      const list = diffByCat.get(category) ?? [];
      list.push(prefix);
      diffByCat.set(category, list);
    }
  }
  if (samePrefix.length > 0) {
    out.push(rule(`/sitemaps/:same(${samePrefix.join('|')})-:kind(core\\.xml|locations/[^/]+)`, '/sitemaps/services-:same.xml'));
  }
  for (const [category, prefixes] of diffByCat.entries()) {
    const pPattern = prefixes.length === 1 ? prefixes[0] : `:pfx(${prefixes.join('|')})`;
    out.push(rule(`/sitemaps/${pPattern}-:kind(core\\.xml|locations/[^/]+)`, `/sitemaps/services-${category}.xml`));
  }

  // Retired tiered static chunks (sitemap-core.xml, sitemap-tier1a.xml, sitemap-pune-1.xml, …)
  out.push(rule('/sitemaps/services-liver-tests.xml', '/sitemaps/services-liver-fibroscan.xml'));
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
  const out: RedirectRule[] = [];
  const sameSchema: string[] = [];
  for (const [legacy, category] of Object.entries(LEGACY_SCHEMA_CATALOG_TO_CATEGORY)) {
    if (legacy === category) sameSchema.push(legacy);
    else out.push(rule(`/api/schema/${legacy}-catalog`, `/api/schema/${category}`));
  }
  if (sameSchema.length > 0) {
    out.push(rule(`/api/schema/:same(${sameSchema.join('|')})-catalog`, '/api/schema/:same'));
  }
  out.push(rule('/api/schema/liver-tests', '/api/schema/liver-fibroscan'));
  return out;
}

function partnerComplianceRedirects(): RedirectRule[] {
  return [
    rule('/partners/we-care-diagnostics-dr-prabha-ranjana-410210', '/partners/we-care-diagnostics-410210'),
    rule('/partners/medicover-hospitals-kharghar-also-dr-harish-r-naik-410210', '/partners/medicover-hospitals-kharghar-410210'),
    rule('/partners/rhea-speciality-clinic-and-urodynamic-centre-dr-piyush-singhania-410210', '/partners/rhea-speciality-clinic-and-urodynamic-centre-410210'),
    rule('/partners/welcare-chest-clinic-dr-vinod-b-chavhan-410210', '/partners/welcare-chest-clinic-410210'),
    rule('/partners/lifeline-clinic-dr-deepali-sangale-410210', '/partners/lifeline-clinic-410210'),
    rule('/partners/heart-mate-advanced-cardiac-clinic-dr-anup-mahajani-410210', '/partners/heart-mate-advanced-cardiac-clinic-410210'),
    rule('/partners/apollo-hospitals-cbd-belapur-drs-verma-dudekula-reddy-vutha-400614', '/partners/apollo-hospitals-cbd-belapur-400614'),
    rule('/partners/heart-fitt-cardiac-wellness-clinic-dr-charan-reddy-400614', '/partners/heart-fitt-cardiac-wellness-clinic-400614'),
    rule('/partners/cranium-neurocare-clinic-nerul-east-dr-manisha-400706', '/partners/cranium-neurocare-clinic-nerul-east-400706'),
    rule('/partners/radicare-dr-ankita-doshi-s-imaging-and-diagnostic-centre-400086', '/partners/radicare-imaging-and-diagnostic-centre-400086'),
    rule('/partners/sushrut-hospital-chembur-dr-ravikiran-vutha-400071', '/partners/sushrut-hospital-chembur-400071'),
    rule('/partners/nebula-diagnostics-dr-gargi-barelikar-400083', '/partners/nebula-diagnostics-400083'),
    rule('/partners/gastrohub-d-n-nagar-andheri-west-dr-nitin-400053', '/partners/gastrohub-d-n-nagar-andheri-west-400053'),
    rule('/partners/bliss-fetal-medicine-centre-dr-priyanka-s-chaudhari-401202', '/partners/bliss-fetal-medicine-centre-401202'),
    rule('/partners/suyash-diagnostic-centre-dr-sasalekar-401202', '/partners/suyash-diagnostic-centre-401202'),
    rule('/partners/pune-institute-of-nephro-urology-dr-rajesh-dhake-dr-sunil-mhaske-411017', '/partners/pune-institute-of-nephro-urology-411017'),
    rule('/partners/dr-dhake-urology-clinic-dr-rajesh-dhake-411033', '/partners/dr-dhake-urology-clinic-411033'),
  ];
}

/** Ordered rule list — MUST be placed after the 13 dedicated silo sections in next.config.ts. */
const LIVER_FIBROSCAN_PILLAR_SLUGS = [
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
] as const;

/**
 * Legacy `/services/liver-tests/*` and flat Liver & FibroScan® URLs -> single-hop 301
 * into `/services/liver-health/liver-fibrosis-assessment/[service][/:region][/:location]`.
 * Kept compact with path-to-regexp to stay well under the 700 custom-routes ceiling.
 */
function liverFibroscanSiloRedirects(): RedirectRule[] {
  const out: RedirectRule[] = [];
  const base = '/services/liver-health/liver-fibrosis-assessment';
  const primary = `${base}/liver-fibroscan`;

  // Duplicate segment guard
  out.push(rule(`${base}/liver-fibrosis-assessment`, base));

  // Legacy hub + liver-fibrosis-assessment under /services/liver-tests or flat
  out.push(rule(`/services/liver-tests/liver-fibrosis-assessment/:idReg(${IDENTITY_REGIONS})/:location*`, `${primary}/:idReg/:location*`));
  out.push(rule(`/services/liver-tests/liver-fibrosis-assessment/:subReg(${SUBURB_REGIONS})/:location*`, `${primary}/:subReg-mumbai/:location*`));
  out.push(rule('/services/liver-tests/liver-fibrosis-assessment', base));
  out.push(rule('/services/liver-fibrosis-assessment', base));
  out.push(rule('/services/liver-tests', base));

  // Aliases (`fibroscan`, `fibroscan-test`, `liver-fibroscan`) -> primary pillar (1-hop 301)
  const fibSrc = '/services/:optLiv(liver-tests)?/:lfFib(fibroscan|fibroscan-test|liver-fibroscan)';
  out.push(rule(`${fibSrc}/pune/pune-city`, `${primary}/pune`));
  out.push(rule(`${fibSrc}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${primary}/:cReg/:location*`));
  out.push(rule(`${fibSrc}/:subReg(${SUBURB_REGIONS})/:location*`, `${primary}/:subReg-mumbai/:location*`));
  out.push(rule(`${fibSrc}/mumbai-suburban/:location*`, `${primary}/thane/:location*`));
  out.push(rule(fibSrc, primary));

  // `hepatic-elastography` -> `liver-elastography` (1-hop 301)
  const hepSrc = '/services/:optLiv(liver-tests)?/hepatic-elastography';
  out.push(rule(`${hepSrc}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${base}/liver-elastography/:cReg/:location*`));
  out.push(rule(`${hepSrc}/:subReg(${SUBURB_REGIONS})/:location*`, `${base}/liver-elastography/:subReg-mumbai/:location*`));
  out.push(rule(hepSrc, `${base}/liver-elastography`));

  // All 9 non-primary canonical slugs under /services/liver-tests or flat -> nested L3/L4/L5
  const otherSlugs = LIVER_FIBROSCAN_PILLAR_SLUGS.filter((s) => s !== 'liver-fibroscan');
  const otherSrc = `/services/:optLiv(liver-tests)?/:lfSvc(${otherSlugs.join('|')})`;
  out.push(rule(`${otherSrc}/pune/pune-city`, `${base}/:lfSvc/pune`));
  out.push(rule(`${otherSrc}/:cReg(${CANONICAL_9_REGIONS})/:location*`, `${base}/:lfSvc/:cReg/:location*`));
  out.push(rule(`${otherSrc}/:subReg(${SUBURB_REGIONS})/:location*`, `${base}/:lfSvc/:subReg-mumbai/:location*`));
  out.push(rule(`${otherSrc}/mumbai-suburban/:location*`, `${base}/:lfSvc/thane/:location*`));
  out.push(rule(otherSrc, `${base}/:lfSvc`));

  // In-silo region alias normalization (leave 6-segment mumbai/* & mumbai-suburban/* to proxy.ts exact resolver)
  out.push(rule(`${base}/:lfRegSvc/pune-city/:location*`, `${base}/:lfRegSvc/pune/:location*`));
  out.push(rule(`${base}/:lfRegSvc/:subReg(${SUBURB_REGIONS})/:location*`, `${base}/:lfRegSvc/:subReg-mumbai/:location*`));
  out.push(rule(`${base}/:lfRegSvc/mumbai-suburban`, `${base}/:lfRegSvc/thane`));

  // Bare skipped-service region paths -> primary `liver-fibroscan`
  out.push(rule(`${base}/:idReg(${IDENTITY_REGIONS})/:location*`, `${primary}/:idReg/:location*`));
  out.push(rule(`${base}/:subReg(${SUBURB_REGIONS})/:location*`, `${primary}/:subReg-mumbai/:location*`));
  out.push(rule(`${base}/mumbai-suburban/:location*`, `${primary}/thane/:location*`));

  return out;
}

export function buildUnifiedRedirects(): RedirectRule[] {
  return [
    ...shorthandClinicalAliasRedirects(),
    ...ctScansSiloRedirects(),
    ...petCtSiloRedirects(),
    ...interventionalCardiologySiloRedirects(),
    ...liverFibroscanSiloRedirects(),
    ...wesFlatRedirects(),
    ...consolidationRedirects(),
    ...genericServiceRedirects(),
    ...universalInSiloRegionAliasRedirects(),
    ...categoryHubRedirects(),
    ...sitemapRedirects(),
    ...schemaRedirects(),
    ...partnerComplianceRedirects(),
  ];
}
