/**
 * Synchronous catalogue of every page the unified services engine can render.
 * Pure configuration (Phase 1 source of truth) — the Payload seeder, sitemaps,
 * llms.txt, HTML sitemap, workers and route guards all read from here through
 * src/lib/queries/published-pages.ts.
 */
import {
  ALLERGY_SILO_ONLY_SLUGS,
  BREAST_SILO_ONLY_SLUGS,
  DEXA_SILO_ONLY_SLUGS,
  DIAGNOSTIC_SILO_ONLY_SLUGS,
  DOPPLER_SILO_ONLY_SLUGS,
  FERTILITY_SILO_ONLY_SLUGS,
  HEALTH_CHECKUP_SILO_ONLY_SLUGS,
  LIQUID_BIOPSY_SILO_ONLY_SLUGS,
  MRI_SILO_ONLY_SLUGS,
  NIPT_SILO_ONLY_SLUGS,
  PATHOLOGY_SILO_ONLY_SLUGS,
  PREGNANCY_SILO_ONLY_SLUGS,
  ULTRASOUND_SILO_ONLY_SLUGS,
} from '@/lib/seo/indexing-policy';
import { ALLERGY_MACRO_REGIONS, getAllCanonicalAllergyLocalities } from '@/config/allergy-test';
import { BREAST_MACRO_REGIONS, getAllCanonicalBreastLocalities } from '@/config/breast-imaging';
import { DEXA_MACRO_REGIONS, getAllCanonicalDexaLocalities } from '@/config/dexa-scan';
import { DIAGNOSTIC_MACRO_REGIONS, getAllCanonicalDiagnosticLocalities } from '@/config/diagnostic-center';
import { DOPPLER_MACRO_REGIONS, getAllCanonicalDopplerLocalities } from '@/config/doppler-scan';
import { HEALTH_CHECKUP_MACRO_REGIONS, getAllCanonicalHealthCheckupLocalities } from '@/config/health-checkup';
import { LIQUID_BIOPSY_MACRO_REGIONS, getAllCanonicalLiquidBiopsyLocalities } from '@/config/liquid-biopsy';
import { MRI_MACRO_HUBS, getAllCanonicalMriLocalities } from '@/config/mri-services';
import { CT_CORE_PILLAR_SLUGS, CT_MACRO_HUBS, getAllCanonicalCtLocalities } from '@/config/ct-scans';
import { PET_CT_CORE_PILLAR_SLUGS, PET_CT_MACRO_HUBS, getAllCanonicalPetCtLocalities } from '@/config/pet-ct-scans';
import { NIPT_MACRO_REGIONS, getAllCanonicalNiptLocalities } from '@/config/nipt-test';
import { PATHOLOGY_MACRO_REGIONS, getAllCanonicalPathologyLocalities } from '@/config/pathology-test';
import { PREGNANCY_MACRO_REGIONS, getAllCanonicalPregnancyLocalities } from '@/config/pregnancy-scan';
import { ULTRASOUND_MACRO_REGIONS, getAllCanonicalUltrasoundLocalities } from '@/config/ultrasound-scan';
import { WES_MACRO_REGIONS, getAllCanonicalWesLocalities } from '@/config/wes-test';
import { FERTILITY_MACRO_REGIONS, getAllCanonicalFertilityLocalities } from '@/config/womens-fertility';
import {
  GENERIC_CATEGORIES,
  NO_LOCATION_SERVICES,
  SILO_CATEGORY_SLUGS,
  WES_FLAT_TO_SILO,
  type GenericCategoryDef,
} from '@/config/taxonomy/generic-categories';
import {
  getAllCategorySlugs,
  isSiloCategory,
  isSiloLocationEnabled,
  toMacroSlug,
} from '@/lib/pseo/urls';
import {
  classifyLocationSlug,
  getAllLocalitySlugs,
  getMacroHubSlugs,
  getPincodeForLocation,
  getRegionForLocation,
} from '@/lib/pseo/locations-index';

interface SiloLocality {
  slug: string;
  region: string;
  pincode?: string;
}

interface SiloCatalogEntry {
  pillars: () => string[];
  macroHubs: () => string[];
  localities: () => SiloLocality[];
}

const fromSet = (set: Set<string>, hub: string) => () => [...set].filter((s) => s !== hub);
const macro = (list: Array<{ slug: string }>) => () => list.map((m) => m.slug);
const locs = (fn: () => Array<{ slug: string; region: string; pincode?: string }>) => () =>
  fn().map((l) => ({ slug: l.slug, region: l.region, pincode: l.pincode }));

const SILO_CATALOG: Record<string, SiloCatalogEntry> = {
  'genetic-testing': {
    pillars: () => Object.values(WES_FLAT_TO_SILO),
    macroHubs: macro(WES_MACRO_REGIONS),
    localities: locs(getAllCanonicalWesLocalities),
  },
  'allergy-testing': {
    pillars: fromSet(ALLERGY_SILO_ONLY_SLUGS, 'allergy-testing'),
    macroHubs: macro(ALLERGY_MACRO_REGIONS),
    localities: locs(getAllCanonicalAllergyLocalities),
  },
  'prenatal-testing': {
    pillars: fromSet(NIPT_SILO_ONLY_SLUGS, 'prenatal-testing'),
    macroHubs: macro(NIPT_MACRO_REGIONS),
    localities: locs(getAllCanonicalNiptLocalities),
  },
  'bone-health': {
    pillars: fromSet(DEXA_SILO_ONLY_SLUGS, 'bone-health'),
    macroHubs: macro(DEXA_MACRO_REGIONS),
    localities: locs(getAllCanonicalDexaLocalities),
  },
  'liquid-biopsy': {
    pillars: fromSet(LIQUID_BIOPSY_SILO_ONLY_SLUGS, 'liquid-biopsy'),
    macroHubs: macro(LIQUID_BIOPSY_MACRO_REGIONS),
    localities: locs(getAllCanonicalLiquidBiopsyLocalities),
  },
  'health-checkups': {
    pillars: fromSet(HEALTH_CHECKUP_SILO_ONLY_SLUGS, 'health-checkups'),
    macroHubs: macro(HEALTH_CHECKUP_MACRO_REGIONS),
    localities: locs(getAllCanonicalHealthCheckupLocalities),
  },
  'ultrasound-sonography': {
    pillars: fromSet(ULTRASOUND_SILO_ONLY_SLUGS, 'ultrasound-sonography'),
    macroHubs: macro(ULTRASOUND_MACRO_REGIONS),
    localities: locs(getAllCanonicalUltrasoundLocalities),
  },
  'pregnancy-fetal-medicine': {
    pillars: fromSet(PREGNANCY_SILO_ONLY_SLUGS, 'pregnancy-fetal-medicine'),
    macroHubs: macro(PREGNANCY_MACRO_REGIONS),
    localities: locs(getAllCanonicalPregnancyLocalities),
  },
  'doppler-studies': {
    pillars: fromSet(DOPPLER_SILO_ONLY_SLUGS, 'doppler-studies'),
    macroHubs: macro(DOPPLER_MACRO_REGIONS),
    localities: locs(getAllCanonicalDopplerLocalities),
  },
  'diagnostic-services': {
    pillars: fromSet(DIAGNOSTIC_SILO_ONLY_SLUGS, 'diagnostic-services'),
    macroHubs: macro(DIAGNOSTIC_MACRO_REGIONS),
    localities: locs(getAllCanonicalDiagnosticLocalities),
  },
  'pathology-lab-tests': {
    pillars: fromSet(PATHOLOGY_SILO_ONLY_SLUGS, 'pathology-lab-tests'),
    macroHubs: macro(PATHOLOGY_MACRO_REGIONS),
    localities: locs(getAllCanonicalPathologyLocalities),
  },
  'breast-imaging': {
    pillars: fromSet(BREAST_SILO_ONLY_SLUGS, 'breast-imaging'),
    macroHubs: macro(BREAST_MACRO_REGIONS),
    localities: locs(getAllCanonicalBreastLocalities),
  },
  'womens-fertility': {
    pillars: fromSet(FERTILITY_SILO_ONLY_SLUGS, 'womens-fertility'),
    macroHubs: macro(FERTILITY_MACRO_REGIONS),
    localities: locs(getAllCanonicalFertilityLocalities),
  },
  'mri-services': {
    pillars: fromSet(MRI_SILO_ONLY_SLUGS, 'mri-services'),
    macroHubs: macro(MRI_MACRO_HUBS),
    localities: locs(getAllCanonicalMriLocalities),
  },
  'ct-scans': {
    pillars: () => CT_CORE_PILLAR_SLUGS,
    macroHubs: macro(CT_MACRO_HUBS),
    localities: locs(getAllCanonicalCtLocalities),
  },
  'pet-ct-scans': {
    pillars: () => PET_CT_CORE_PILLAR_SLUGS,
    macroHubs: macro(PET_CT_MACRO_HUBS),
    localities: locs(getAllCanonicalPetCtLocalities),
  },
};

export function getGenericCategoryDef(category: string): GenericCategoryDef | undefined {
  return GENERIC_CATEGORIES.find((c) => c.slug === category);
}

export function getCategorySlugs(): string[] {
  return getAllCategorySlugs();
}

export function categoryExists(category: string): boolean {
  return isSiloCategory(category) || !!getGenericCategoryDef(category);
}

/** Silo L3 pillar slugs (canonical only — aliases 301 via next.config). */
export function getSiloPillarSlugs(category: string): string[] {
  return SILO_CATALOG[category]?.pillars() ?? [];
}

/** Generic L3 service slugs attached to a category (incl. Genetic Testing extensions). */
export function getGenericServiceSlugs(category: string): string[] {
  return getGenericCategoryDef(category)?.services ?? [];
}

export type ServiceTemplate = 'silo' | 'generic';

export function resolveServiceTemplate(category: string, service: string): ServiceTemplate | null {
  const s = service.toLowerCase();
  if (isSiloCategory(category) && getSiloPillarSlugs(category).includes(s)) return 'silo';
  if (getGenericServiceSlugs(category).includes(s)) return 'generic';
  return null;
}

export function getServiceSlugs(category: string): string[] {
  return [...new Set([...getSiloPillarSlugs(category), ...getGenericServiceSlugs(category)])];
}

export interface L4Node {
  slug: string;
  kind: 'macro' | 'locality';
  /** Legacy region key (`navi-mumbai`, `central-suburbs`, …) or silo macro slug. */
  region: string;
  /** Canonical L4 macro-region URL slug (`navi-mumbai`, `western-suburbs-mumbai`, …). */
  macroRegion: string;
  pincode?: string;
}

/** Memoized locality lookup per silo to avoid rebuilding 350-element arrays on every guard call. */
const siloLocalityMapMemo = new Map<string, Map<string, SiloLocality>>();
const siloMacroSetMemo = new Map<string, Set<string>>();

function getSiloMacroSet(category: string): Set<string> {
  let set = siloMacroSetMemo.get(category);
  if (!set) {
    set = new Set(SILO_CATALOG[category]?.macroHubs() ?? []);
    siloMacroSetMemo.set(category, set);
  }
  return set;
}

function getSiloLocalityMap(category: string): Map<string, SiloLocality> {
  let map = siloLocalityMapMemo.get(category);
  if (!map) {
    map = new Map();
    for (const l of SILO_CATALOG[category]?.localities() ?? []) {
      map.set(l.slug.toLowerCase(), l);
    }
    siloLocalityMapMemo.set(category, map);
  }
  return map;
}

/** All L4 macro-hub + L5 locality nodes a (category, service) pair owns; [] when the service owns no locations. */
export function getLocationNodes(category: string, service: string): L4Node[] {
  const s = service.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) return [];
  if (template === 'silo') {
    if (!isSiloLocationEnabled(category, s)) return [];
    const entry = SILO_CATALOG[category];
    return [
      ...entry.macroHubs().map((slug) => ({ slug, kind: 'macro' as const, region: slug, macroRegion: slug })),
      ...entry.localities().map((l) => ({
        slug: l.slug,
        kind: 'locality' as const,
        region: l.region,
        macroRegion: toMacroSlug(l.region),
        pincode: l.pincode,
      })),
    ];
  }
  if (NO_LOCATION_SERVICES.has(s)) return [];
  return [
    ...getMacroHubSlugs().map((slug) => ({
      slug,
      kind: 'macro' as const,
      region: classifyLocationSlug(slug)!.region,
      macroRegion: slug,
    })),
    ...getAllLocalitySlugs().map((slug) => {
      const region = getRegionForLocation(slug)!;
      return {
        slug,
        kind: 'locality' as const,
        region,
        macroRegion: toMacroSlug(region),
        pincode: getPincodeForLocation(slug),
      };
    }),
  ];
}

/** True when (category, service, region) is a renderable L4 regional macro-hub. */
export function macroRegionExists(category: string, service: string, region: string): boolean {
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) return false;
  if (template === 'silo') {
    if (!isSiloLocationEnabled(category, s)) return false;
    return getSiloMacroSet(category).has(r);
  }
  if (NO_LOCATION_SERVICES.has(s)) return false;
  return r === 'mumbai' || getMacroHubSlugs().includes(r);
}

/** True when (category, service, macroRegion, location) is a strictly valid L5 locality/sector page. */
export function locationPairExists(category: string, service: string, region: string, location: string): boolean {
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const l = location.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) return false;
  if (template === 'silo') {
    if (!isSiloLocationEnabled(category, s)) return false;
    const loc = getSiloLocalityMap(category).get(l);
    return Boolean(loc && toMacroSlug(loc.region) === r);
  }
  if (NO_LOCATION_SERVICES.has(s)) return false;
  const locRegion = getRegionForLocation(l);
  return Boolean(locRegion && toMacroSlug(locRegion) === r);
}

/**
 * True when (category, service, regionOrLoc[, location]) is a renderable L4 macro-hub or L5 locality page.
 * Supports both 3-arg macro checks and 4-arg strict `(region, location)` checks.
 */
export function locationNodeExists(
  category: string,
  service: string,
  regionOrLoc: string,
  location?: string,
): boolean {
  if (location !== undefined) {
    return locationPairExists(category, service, regionOrLoc, location);
  }
  return macroRegionExists(category, service, regionOrLoc);
}

export const SILO_CATEGORIES = SILO_CATEGORY_SLUGS;
