/**
 * Location index for the unified engine: every canonical locality slug maps to exactly
 * one legacy region (350 unique nodes, deprecated `mumbai-suburban` + duplicate Raigad
 * nodes excluded), plus the 8 macro-hub slugs.
 */
import { REGION_LOCATIONS, REGION_NAMES, LOCATION_DATABASE } from '@/config/locations';
import { DEPRECATED_REGIONS, DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/indexing-policy';
import { LEGACY_REGION_TO_MACRO, MACRO_TO_LEGACY_REGION } from '@/config/taxonomy/generic-categories';

export const MUMBAI_SUB_MACRO_REGIONS = new Set<string>([
  'south-mumbai',
  'central-suburbs-mumbai',
  'western-suburbs-mumbai',
  'eastern-suburbs-mumbai',
]);

let memo: Map<string, string> | null = null;
let pincodeMemo: Map<string, string> | null = null;

/** locality slug -> pincode string (supports single or dual PINs like '400703 / 400705') */
export function getPincodeForLocation(locationSlug: string): string | undefined {
  if (!pincodeMemo) {
    pincodeMemo = new Map<string, string>();
    for (const loc of LOCATION_DATABASE) {
      if (loc.pincode) {
        pincodeMemo.set(loc.slug.toLowerCase(), loc.pincode);
      }
    }
  }
  return pincodeMemo.get(locationSlug.toLowerCase());
}

/** locality slug -> legacy region key */
export function getLocationRegionMap(): Map<string, string> {
  if (memo) return memo;
  const map = new Map<string, string>();
  for (const [region, locs] of Object.entries(REGION_LOCATIONS)) {
    if (DEPRECATED_REGIONS.has(region)) continue;
    for (const loc of locs) {
      if (region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc)) continue;
      if (!map.has(loc)) map.set(loc, region);
    }
  }
  memo = map;
  return map;
}

export function getRegionForLocation(locationSlug: string): string | undefined {
  return getLocationRegionMap().get(locationSlug.toLowerCase());
}

export function getAllLocalitySlugs(): string[] {
  return [...getLocationRegionMap().keys()];
}

export function getMacroHubSlugs(): string[] {
  return Object.keys(MACRO_TO_LEGACY_REGION);
}

export function getLegacyRegionForMacro(macroSlug: string): string | undefined {
  return MACRO_TO_LEGACY_REGION[macroSlug.toLowerCase()];
}

export function getRegionDisplayName(region: string): string {
  return (
    REGION_NAMES[region] ??
    region
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  );
}

export type LocationNode =
  | { kind: 'macro'; slug: string; region: string }
  | { kind: 'locality'; slug: string; region: string };

/** Returns the canonical L4 macro-region URL slug for a locality slug (e.g. `kharghar` -> `navi-mumbai`, `andheri-west` -> `western-suburbs-mumbai`). */
export function getCanonicalMacroRegionForLocation(locationSlug: string): string | undefined {
  const region = getRegionForLocation(locationSlug);
  if (!region) return undefined;
  return LEGACY_REGION_TO_MACRO[region] ?? region;
}

/** True iff `slug` is one of the 8 non-composite macro regions or the umbrella `'mumbai'` hub. */
export function isValidMacroRegionSlug(slug: string): boolean {
  const s = slug.toLowerCase();
  return s === 'mumbai' || s in MACRO_TO_LEGACY_REGION;
}

/** True iff `locationSlug` is a canonical locality whose canonical macro-region equals `macroRegionSlug`. */
export function isValidRegionLocalityPair(macroRegionSlug: string, locationSlug: string): boolean {
  const canonicalMacro = getCanonicalMacroRegionForLocation(locationSlug);
  return Boolean(canonicalMacro && canonicalMacro === macroRegionSlug.toLowerCase());
}

/** Classifies an L4 slug as a macro-hub or a canonical locality. */
export function classifyLocationSlug(slug: string): LocationNode | null {
  const s = slug.toLowerCase();
  const macroRegion = getLegacyRegionForMacro(s);
  if (macroRegion) return { kind: 'macro', slug: s, region: macroRegion };
  const region = getRegionForLocation(s);
  if (region) return { kind: 'locality', slug: s, region };
  return null;
}

/** Classifies an L4 region slug (8 non-composite macro regions + optional `'mumbai'` umbrella). */
export function classifyRegionSlug(
  slug: string,
): { kind: 'macro'; slug: string; region: string; isCompositeMumbai?: boolean } | null {
  const s = slug.toLowerCase();
  if (s === 'mumbai') {
    return { kind: 'macro', slug: 'mumbai', region: 'south-mumbai', isCompositeMumbai: true };
  }
  const macroRegion = getLegacyRegionForMacro(s);
  if (macroRegion) return { kind: 'macro', slug: s, region: macroRegion };
  return null;
}
