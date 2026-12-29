/**
 * Unified URL resolver for the henotic-pseo 5-level Practo/Justdial services engine.
 *
 *   /services                                              (L1 directory)
 *   /services/{category}                                   (L2 category silo hub)
 *   /services/{category}/{service}                         (L3 service pillar or sub-service)
 *   /services/{category}/{service}/{region}                (L4 regional macro-hub)
 *   /services/{category}/{service}/{region}/{location}     (L5 city / locality / sector / landmark)
 *
 * Every internal link, canonical tag, sitemap entry and llms.txt reference must
 * be built through these helpers so no page ever links to a 301 hop.
 *
 * NOTE: lookup tables are built lazily so importing this module from config /
 * indexing-policy modules never creates an evaluation-order cycle.
 */
import {
  GENERIC_CATEGORIES,
  GENERIC_SERVICE_TO_CATEGORY,
  LEGACY_LOCATION_REWRITES,
  LEGACY_REGION_TO_MACRO,
  NO_LOCATION_SERVICES,
  SILO_CATEGORY_SLUGS,
  SYNONYM_SERVICE_TO_PRIMARY,
  VARIANT_SERVICE_TO_PRIMARY,
  WES_FLAT_TO_SILO,
  type SiloCategorySlug,
} from '@/config/taxonomy/generic-categories';
import { getRegionForLocation } from '@/lib/pseo/locations-index';
import { ALLERGY_LEGACY_REDIRECT_MAP, PRIMARY_ALLERGY_SLUG } from '@/config/allergy-test';
import { BREAST_LEGACY_REDIRECT_MAP, PRIMARY_BREAST_SLUG } from '@/config/breast-imaging';
import { DEXA_LEGACY_REDIRECT_MAP, PRIMARY_DEXA_SLUG } from '@/config/dexa-scan';
import { DIAGNOSTIC_LEGACY_REDIRECT_MAP, PRIMARY_DIAGNOSTIC_SLUG } from '@/config/diagnostic-center';
import { DOPPLER_LEGACY_REDIRECT_MAP, PRIMARY_DOPPLER_SLUG } from '@/config/doppler-scan';
import { HEALTH_CHECKUP_LEGACY_REDIRECT_MAP, PRIMARY_HEALTH_CHECKUP_SLUG } from '@/config/health-checkup';
import { LIQUID_BIOPSY_LEGACY_REDIRECT_MAP, PRIMARY_LIQUID_BIOPSY_SLUG } from '@/config/liquid-biopsy';
import { MRI_LEGACY_REDIRECT_MAP, PRIMARY_MRI_SLUG } from '@/config/mri-services';
import { CT_CORE_PILLAR_SLUGS, CT_LEGACY_REDIRECT_MAP, PRIMARY_CT_SLUG } from '@/config/ct-scans';
import { PET_CT_CORE_PILLAR_SLUGS, PET_CT_LEGACY_REDIRECT_MAP, PRIMARY_PET_CT_SLUG } from '@/config/pet-ct-scans';
import { NIPT_LEGACY_REDIRECT_MAP, PRIMARY_NIPT_SLUG } from '@/config/nipt-test';
import { PATHOLOGY_LEGACY_REDIRECT_MAP, PRIMARY_PATHOLOGY_SLUG } from '@/config/pathology-test';
import { PREGNANCY_LEGACY_REDIRECT_MAP, PRIMARY_PREGNANCY_SLUG } from '@/config/pregnancy-scan';
import { PRIMARY_ULTRASOUND_SLUG, ULTRASOUND_LEGACY_REDIRECT_MAP } from '@/config/ultrasound-scan';
import { FERTILITY_LEGACY_REDIRECT_MAP, PRIMARY_FERTILITY_SLUG } from '@/config/womens-fertility';
import { PRIMARY_WES_SLUG } from '@/config/wes-test';
import {
  LIVER_CORE_PILLAR_SLUGS,
  LIVER_SILO_BASE_PATH,
  resolveCanonicalLiverPillarSlug,
} from '@/config/liver-fibroscan';

export const SITE_URL = 'https://www.henoticdiagnostics.com';

/**
 * Canonical L3 pillars per silo allowed to own L4 regional macro-hubs and L5 locality/sector pages
 * (Primary Pillar + High-Intent Sub-Services matching the Practo/Justdial model).
 */
export const SILO_LOCATION_ENABLED_PILLARS: Record<SiloCategorySlug, readonly string[]> = {
  'genetic-testing': [
    'whole-exome-sequencing',
    'trio-whole-exome-sequencing',
    'clinical-exome-sequencing',
    'prenatal-whole-exome-sequencing',
    'whole-exome-sequencing-mitochondrial-dna',
  ],
  'allergy-testing': [
    'allergy-blood-test',
    'comprehensive-allergy-panel',
    'food-allergy-test',
    'drug-allergy-test',
    'respiratory-inhalant-allergy-test',
  ],
  'prenatal-testing': [
    'nipt-test',
    'nipt-basic-trisomy-screening',
    'comprehensive-nipt-genome-wide',
    'advanced-nipt-microdeletion-panel',
    'nipt-twin-ivf-screening',
  ],
  'bone-health': [
    'dexa-bone-scan',
    'lumbar-spine-hip-dexa-scan',
    'osteoporosis-screening',
    'dexa-scan-body-fat',
    'single-site-bmd-dexa-scan',
  ],
  'liquid-biopsy': [
    'liquid-biopsy-ngs',
    'targeted-liquid-biopsy-panel',
    'comprehensive-liquid-biopsy-cgp',
    'ctdna-mrd-liquid-biopsy',
    'liquid-biopsy-for-cancer',
  ],
  'health-checkups': [
    'full-body-checkup',
    'master-health-checkup',
    'women-health-checkup',
    'men-health-checkup',
    'senior-citizen-health-checkup',
    'corporate-health-checkup',
    'heart-health-checkup',
    'diabetes-health-checkup',
    'cancer-screening',
  ],
  'ultrasound-sonography': [
    'ultrasound-scan',
    'whole-abdomen-ultrasound',
    'pelvic-ultrasound',
    'kub-kidney-prostate-ultrasound',
    'scrotal-groin-hernia-ultrasound',
    'thyroid-neck-parotid-ultrasound',
    'breast-axilla-ultrasound',
    'msk-soft-tissue-vascular-ultrasound',
    'ultrasound-guided-fnac-biopsy',
  ],
  'pregnancy-fetal-medicine': [
    'pregnancy-sonography',
    'early-pregnancy-dating-viability-scan',
    'nt-scan',
    'anomaly-level-2-scan',
    'fetal-growth-wellbeing-scan',
    'cervical-length-scan',
    'fetal-doppler-study',
    'fetal-echocardiography',
    'biophysical-profile-bpp-scan',
    'high-risk-twin-fetal-medicine-scan',
  ],
  'doppler-studies': [
    'color-doppler',
    'carotid-doppler',
    'renal-doppler',
    'arterial-peripheral-doppler',
    'lower-limb-doppler',
    'upper-limb-doppler',
    'deep-vein-thrombosis-scan',
    'venous-doppler-insufficiency',
    'pregnancy-obstetric-doppler',
  ],
  'diagnostic-services': [
    'diagnostic-center',
    'radiology-center',
    'medical-imaging-center',
    'pathology-lab',
    'diagnostic-lab',
  ],
  'pathology-lab-tests': [
    'blood-test',
    'cbc-test',
    'lipid-profile',
    'thyroid-test',
    'liver-function-test',
    'kidney-function-test',
    'hba1c-test',
    'vitamin-d-b12-iron-profile',
    'urine-stool-microscopy-test',
    'hormone-tumor-marker-test',
    'fever-infection-blood-test',
  ],
  'breast-imaging': [
    'mammography',
    '3d-mammography',
    'sonomammography',
    'breast-cancer-screening',
    'breast-diagnostics',
  ],
  'womens-fertility': [
    'follicular-study',
    'fertility-scan',
    'gynecology-ultrasound',
    'reproductive-health-screening',
    'hsg-test',
    'ssg-test',
  ],
  'mri-services': [
    'mri-scan',
    'mri-brain',
    'mri-spine',
    'mri-head-neck-ent',
    'mri-knee',
    'mri-shoulder',
    'mri-joints-msk',
    'mri-abdomen-pelvis',
    'mri-mrcp',
    'mri-angiography',
    'cardiac-mri',
    'mri-prostate',
    'breast-mri',
    'whole-body-mri',
  ],
  'ct-scans': CT_CORE_PILLAR_SLUGS,
  'pet-ct-scans': PET_CT_CORE_PILLAR_SLUGS,
};

const SILO_LOCATION_ENABLED_SETS = Object.fromEntries(
  Object.entries(SILO_LOCATION_ENABLED_PILLARS).map(([cat, list]) => [cat, new Set(list)]),
) as Record<SiloCategorySlug, Set<string>>;

export function getSiloLocationEnabledPillars(category: string): readonly string[] {
  return SILO_LOCATION_ENABLED_PILLARS[category as SiloCategorySlug] ?? [];
}

export function isSiloLocationEnabled(category: string, service?: string): boolean {
  if (!service) return false;
  const set = SILO_LOCATION_ENABLED_SETS[category as SiloCategorySlug];
  return Boolean(set && set.has(service.toLowerCase()));
}

/** Primary L3 pillar per silo. */
export function getSiloPrimaryServiceMap(): Record<string, string> {
  return {
    'genetic-testing': PRIMARY_WES_SLUG,
    'allergy-testing': PRIMARY_ALLERGY_SLUG,
    'prenatal-testing': PRIMARY_NIPT_SLUG,
    'bone-health': PRIMARY_DEXA_SLUG,
    'liquid-biopsy': PRIMARY_LIQUID_BIOPSY_SLUG,
    'health-checkups': PRIMARY_HEALTH_CHECKUP_SLUG,
    'ultrasound-sonography': PRIMARY_ULTRASOUND_SLUG,
    'pregnancy-fetal-medicine': PRIMARY_PREGNANCY_SLUG,
    'doppler-studies': PRIMARY_DOPPLER_SLUG,
    'diagnostic-services': PRIMARY_DIAGNOSTIC_SLUG,
    'pathology-lab-tests': PRIMARY_PATHOLOGY_SLUG,
    'breast-imaging': PRIMARY_BREAST_SLUG,
    'womens-fertility': PRIMARY_FERTILITY_SLUG,
    'mri-services': PRIMARY_MRI_SLUG,
    'ct-scans': PRIMARY_CT_SLUG,
    'pet-ct-scans': PRIMARY_PET_CT_SLUG,
  };
}

let siloLegacyMemo: Record<string, string> | null = null;

/** Flat legacy slug -> silo L3 path (e.g. `mri-scan` -> `/services/mri-services/mri-scan`). */
export function getSiloLegacyServiceMap(): Record<string, string> {
  if (siloLegacyMemo) return siloLegacyMemo;
  const wes = Object.fromEntries(
    Object.entries(WES_FLAT_TO_SILO).map(([flat, pillar]) => [flat, `/services/genetic-testing/${pillar}`]),
  );
  const merged: Record<string, string> = {
    ...ALLERGY_LEGACY_REDIRECT_MAP,
    ...NIPT_LEGACY_REDIRECT_MAP,
    ...DEXA_LEGACY_REDIRECT_MAP,
    ...LIQUID_BIOPSY_LEGACY_REDIRECT_MAP,
    ...HEALTH_CHECKUP_LEGACY_REDIRECT_MAP,
    ...ULTRASOUND_LEGACY_REDIRECT_MAP,
    ...PREGNANCY_LEGACY_REDIRECT_MAP,
    ...DOPPLER_LEGACY_REDIRECT_MAP,
    ...DIAGNOSTIC_LEGACY_REDIRECT_MAP,
    ...PATHOLOGY_LEGACY_REDIRECT_MAP,
    ...BREAST_LEGACY_REDIRECT_MAP,
    ...FERTILITY_LEGACY_REDIRECT_MAP,
    ...MRI_LEGACY_REDIRECT_MAP,
    ...CT_LEGACY_REDIRECT_MAP,
    ...PET_CT_LEGACY_REDIRECT_MAP,
    ...wes,
  };
  // Every silo pillar slug also resolves to itself (e.g. `mri-head-neck-ent`).
  for (const path of Object.values(merged)) {
    const parts = path.split('/');
    if (parts.length === 4 && parts[1] === 'services') {
      const pillar = parts[3];
      if (!(pillar in merged)) merged[pillar] = path;
    }
  }
  // Silo-owned primaries always map to the silo (e.g. `blood-test`, `mammography`).
  for (const [category, primary] of Object.entries(getSiloPrimaryServiceMap())) {
    if (!(primary in merged)) merged[primary] = `/services/${category}/${primary}`;
  }
  siloLegacyMemo = merged;
  return siloLegacyMemo;
}

const SILO_SET = new Set<string>(SILO_CATEGORY_SLUGS);

export function isSiloCategory(slug: string): boolean {
  return SILO_SET.has(slug);
}

export function isGenericCategory(slug: string): boolean {
  return GENERIC_CATEGORIES.some((c) => c.slug === slug && !SILO_SET.has(slug));
}

/** All unified category slugs (14 silos + generic-only categories). */
export function getAllCategorySlugs(): string[] {
  const out = new Set<string>(SILO_CATEGORY_SLUGS);
  for (const c of GENERIC_CATEGORIES) out.add(c.slug);
  return [...out];
}

/** Follows variant / synonym consolidation to the canonical primary flat slug. */
export function getPrimaryServiceSlug(slug: string): string {
  let s = slug.toLowerCase();
  for (let i = 0; i < 4; i++) {
    const next = VARIANT_SERVICE_TO_PRIMARY[s] ?? SYNONYM_SERVICE_TO_PRIMARY[s];
    if (!next || next === s) break;
    s = next;
  }
  return s;
}

export interface ResolvedService {
  category: string;
  service: string;
  kind: 'silo' | 'generic';
  /** True when this service may own L4 macro-hub / locality pages. */
  ownsLocations: boolean;
}

/** Resolves any flat / silo / variant / synonym slug to its unified (category, service). */
export function resolveService(slug: string): ResolvedService | null {
  const raw = slug.toLowerCase();
  const silo = getSiloLegacyServiceMap();
  const primary = getPrimaryServiceSlug(raw);

  for (const candidate of [raw, primary]) {
    const siloPath = silo[candidate];
    if (siloPath) {
      const [, , category, service] = siloPath.split('/');
      return {
        category,
        service: service || '',
        kind: 'silo',
        ownsLocations: Boolean(service && isSiloLocationEnabled(category, service)),
      };
    }
  }

  const category = GENERIC_SERVICE_TO_CATEGORY[primary];
  if (category) {
    return { category, service: primary, kind: 'generic', ownsLocations: !NO_LOCATION_SERVICES.has(primary) };
  }
  const liverPillar =
    raw === 'liver-fibrosis-assessment'
      ? ''
      : resolveCanonicalLiverPillarSlug(raw);
  if (liverPillar !== undefined) {
    return {
      category: 'liver-health/liver-fibrosis-assessment',
      service: liverPillar,
      kind: 'silo',
      ownsLocations: Boolean(liverPillar && LIVER_CORE_PILLAR_SLUGS.includes(liverPillar)),
    };
  }
  return null;
}

/** L3 path for any service slug (unknown slugs fall back to the bare directory). */
export function servicePath(slug: string): string {
  const r = resolveService(slug);
  if (!r) return '/services';
  return r.service ? `/services/${r.category}/${r.service}` : `/services/${r.category}`;
}

export function categoryPath(category: string): string {
  return `/services/${category}`;
}

const SILO_CATEGORY_LABELS: Record<string, string> = {
  'genetic-testing': 'Genetic Testing',
  'allergy-testing': 'Allergy Testing',
  'prenatal-testing': 'Prenatal Testing (NIPT)',
  'bone-health': 'Bone Health & DEXA',
  'liquid-biopsy': 'Liquid Biopsy',
  'health-checkups': 'Health Checkups',
  'ultrasound-sonography': 'Ultrasound & Sonography',
  'pregnancy-fetal-medicine': 'Pregnancy & Fetal Medicine',
  'doppler-studies': 'Doppler Studies',
  'diagnostic-services': 'Diagnostic Services',
  'pathology-lab-tests': 'Pathology & Lab Tests',
  'breast-imaging': 'Breast Imaging',
  'womens-fertility': "Women's Health & Fertility",
  'mri-services': 'MRI Services',
  'ct-scans': 'CT Scan Services',
  'pet-ct-scans': 'PET CT & Nuclear Medicine',
  'liver-health': 'Liver Health & FibroScan®',
  'liver-health/liver-fibrosis-assessment': 'Liver Fibrosis Assessment & FibroScan®',
  'liver-fibroscan': 'Liver & FibroScan®',
};

/** Human-readable label for a unified category slug (breadcrumbs, sitemaps, schema). */
export function getCategoryLabel(category: string): string {
  if (SILO_CATEGORY_LABELS[category]) return SILO_CATEGORY_LABELS[category];
  const generic = GENERIC_CATEGORIES.find((c) => c.slug === category);
  if (generic) return generic.shortTitle;
  return category
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/** Converts a legacy region key or macro slug into the unified macro-hub location slug. */
export function toMacroSlug(regionOrMacro: string): string {
  const r = regionOrMacro.toLowerCase();
  return LEGACY_REGION_TO_MACRO[r] ?? r;
}

/** Applies legacy location renames (e.g. `mira-bhayandar` -> `mira-road`). */
export function toCanonicalLocationSlug(region: string, location: string): string {
  const r = region.toLowerCase();
  const l = location.toLowerCase();
  const hit = LEGACY_LOCATION_REWRITES.find(([oldR, oldL]) => oldR === r && oldL === l);
  return hit ? hit[2] : l;
}

/** Resolves a canonical locality slug to its canonical L4 macro-region slug (`kharghar` -> `navi-mumbai`). */
export function canonicalRegionForLocation(locationSlug: string): string | null {
  const region = getRegionForLocation(locationSlug);
  return region ? toMacroSlug(region) : null;
}

/**
 * Canonical regional/locality path for (service, legacy region, optional locality).
 * - Regional macro-hub (no `location`): `/services/{category}/{service}/{macroRegion}` (4 segments)
 * - Locality / sector / landmark (`location`): `/services/{category}/{service}/{macroRegion}/{location}` (5 segments)
 * Services that do not own locations resolve to their L3 pillar.
 */
export function serviceLocationPath(slug: string, region: string, location?: string): string {
  const r = resolveService(slug);
  if (!r) return '/services';
  const base = `/services/${r.category}/${r.service}`;
  if (!r.ownsLocations) return base;
  if (!location) return `${base}/${toMacroSlug(region)}`;
  const destLoc = toCanonicalLocationSlug(region, location);
  const destMacro = canonicalRegionForLocation(destLoc) ?? toMacroSlug(region);
  return `${base}/${destMacro}/${destLoc}`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}
