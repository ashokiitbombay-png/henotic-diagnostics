import {
  PRIMARY_WES_SLUG,
  WES_LOCATION_ALIASES,
  isWesPillarSlug,
} from '@/config/wes-test';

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
