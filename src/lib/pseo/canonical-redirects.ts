import {
  PRIMARY_WES_SLUG,
  WES_LOCATION_ALIASES,
  isWesPillarSlug,
} from '@/config/wes-test';
import {
  ALLERGY_LOCATION_ALIASES,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  isAllergyPillarSlug,
} from '@/config/allergy-test';
import {
  NIPT_LOCATION_ALIASES,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  isNiptPillarSlug,
} from '@/config/nipt-test';
import {
  DEXA_LOCATION_ALIASES,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  isDexaPillarSlug,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_LOCATION_ALIASES,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  isLiquidBiopsyPillarSlug,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_LOCATION_ALIASES,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  isHealthCheckupPillarSlug,
} from '@/config/health-checkup';

export {
  ALLERGY_SILO_BASE_PATH,
  NIPT_SILO_BASE_PATH,
  DEXA_SILO_BASE_PATH,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  HEALTH_CHECKUP_SILO_BASE_PATH,
};

export const GENETIC_SILO_BASE_PATH = '/services/genetic-testing';

/**
 * Legacy region slug -> 4th-level WES macro-hub slug mapping.
 */
export const LEGACY_REGION_TO_MACRO_HUB: Record<string, string> = {
  'south-mumbai': 'south-mumbai',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'navi-mumbai': 'navi-mumbai',
  thane: 'thane',
  pune: 'pune',
  raigad: 'raigad',
  'mumbai-suburban': 'thane',
};

/**
 * 4th-level WES macro-hub slug -> primary legacy region key mapping.
 */
export const MACRO_HUB_TO_LEGACY_REGION: Record<string, string> = {
  mumbai: 'south-mumbai',
  'south-mumbai': 'south-mumbai',
  'central-suburbs-mumbai': 'central-suburbs',
  'western-suburbs-mumbai': 'western-suburbs',
  'eastern-suburbs-mumbai': 'eastern-suburbs',
  'navi-mumbai': 'navi-mumbai',
  thane: 'thane',
  pune: 'pune',
  raigad: 'raigad',
};

/**
 * Canonical 301 redirect rules enforced in `next.config.js` and as server fallback.
 */
export const GENETIC_SILO_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(WES_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${GENETIC_SILO_BASE_PATH}/${PRIMARY_WES_SLUG}/${alias}`,
  destination: `${GENETIC_SILO_BASE_PATH}/${PRIMARY_WES_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalWesLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return WES_LOCATION_ALIASES[s] ?? s;
}

export function isWesLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in WES_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Genetic Testing physical silo.
 */
export function resolveGeneticSiloCanonical(
  geneticTestSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!geneticTestSlug) {
    return { canonicalUrl: `${origin}${GENETIC_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = geneticTestSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${GENETIC_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isWesLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalWesLocationSlug(rawLoc);
    const dest = `${GENETIC_SILO_BASE_PATH}/${PRIMARY_WES_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${GENETIC_SILO_BASE_PATH}/${isWesPillarSlug(testSlug) ? testSlug : PRIMARY_WES_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Allergy Testing 4-level physical silo.
 */
export const ALLERGY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(ALLERGY_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${alias}`,
  destination: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalAllergyLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return ALLERGY_LOCATION_ALIASES[s] ?? s;
}

export function isAllergyLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in ALLERGY_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Allergy Testing physical silo.
 */
export function resolveAllergySiloCanonical(
  allergyTestSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!allergyTestSlug) {
    return { canonicalUrl: `${origin}${ALLERGY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = allergyTestSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${ALLERGY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isAllergyLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalAllergyLocationSlug(rawLoc);
    const dest = `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${ALLERGY_SILO_BASE_PATH}/${isAllergyPillarSlug(testSlug) ? testSlug : PRIMARY_ALLERGY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the NIPT & Prenatal Testing 4-level physical silo.
 */
export const NIPT_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(NIPT_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${alias}`,
  destination: `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalNiptLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return NIPT_LOCATION_ALIASES[s] ?? s;
}

export function isNiptLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in NIPT_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level NIPT & Prenatal Testing physical silo.
 */
export function resolveNiptSiloCanonical(
  niptTestSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!niptTestSlug) {
    return { canonicalUrl: `${origin}${NIPT_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = niptTestSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${NIPT_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isNiptLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalNiptLocationSlug(rawLoc);
    const dest = `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${NIPT_SILO_BASE_PATH}/${isNiptPillarSlug(testSlug) ? testSlug : PRIMARY_NIPT_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Bone Health & DEXA 4-level physical silo.
 */
export const DEXA_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(DEXA_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${alias}`,
  destination: `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalDexaLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return DEXA_LOCATION_ALIASES[s] ?? s;
}

export function isDexaLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in DEXA_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Bone Health & DEXA physical silo.
 */
export function resolveDexaSiloCanonical(
  dexaScanSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!dexaScanSlug) {
    return { canonicalUrl: `${origin}${DEXA_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = dexaScanSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${DEXA_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isDexaLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalDexaLocationSlug(rawLoc);
    const dest = `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${DEXA_SILO_BASE_PATH}/${isDexaPillarSlug(testSlug) ? testSlug : PRIMARY_DEXA_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Liquid Biopsy NGS 4-level physical silo.
 */
export const LIQUID_BIOPSY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(LIQUID_BIOPSY_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${alias}`,
  destination: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalLiquidBiopsyLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return LIQUID_BIOPSY_LOCATION_ALIASES[s] ?? s;
}

export function isLiquidBiopsyLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in LIQUID_BIOPSY_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Liquid Biopsy NGS physical silo.
 */
export function resolveLiquidBiopsySiloCanonical(
  liquidBiopsySlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!liquidBiopsySlug) {
    return { canonicalUrl: `${origin}${LIQUID_BIOPSY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = liquidBiopsySlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${LIQUID_BIOPSY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isLiquidBiopsyLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalLiquidBiopsyLocationSlug(rawLoc);
    const dest = `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${LIQUID_BIOPSY_SILO_BASE_PATH}/${isLiquidBiopsyPillarSlug(testSlug) ? testSlug : PRIMARY_LIQUID_BIOPSY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Health Checkups & Preventive Screening 4-level physical silo.
 */
export const HEALTH_CHECKUP_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(HEALTH_CHECKUP_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${alias}`,
  destination: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalHealthCheckupLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return HEALTH_CHECKUP_LOCATION_ALIASES[s] ?? s;
}

export function isHealthCheckupLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in HEALTH_CHECKUP_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Health Checkup physical silo.
 */
export function resolveHealthCheckupSiloCanonical(
  healthCheckupSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!healthCheckupSlug) {
    return { canonicalUrl: `${origin}${HEALTH_CHECKUP_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = healthCheckupSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${HEALTH_CHECKUP_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isHealthCheckupLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalHealthCheckupLocationSlug(rawLoc);
    const dest = `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${HEALTH_CHECKUP_SILO_BASE_PATH}/${isHealthCheckupPillarSlug(testSlug) ? testSlug : PRIMARY_HEALTH_CHECKUP_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}
