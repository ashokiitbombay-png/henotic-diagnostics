import {
  KHARGHAR_HUB,
  calculateHaversineKm,
  getEstimatedTravelSummary,
  resolveNearestFulfillmentHub,
} from '@/lib/seo/geo-utils';
import { selectPartnersForPseo } from '@/config/certified-partners';
import {
  PRIMARY_WES_SLUG,
  getAllCanonicalWesLocalities,
  getCanonicalWesLocality,
  getLocalitiesForMacroRegion,
  getMacroSlugForLegacyRegion,
  getWesMacroRegion,
  type WesMacroRegionHub,
  type WesSiblingLink,
} from '@/config/wes-test';
import { CITY_MICRO_NEIGHBORHOODS, type LocationItem } from '@/config/locations';

export const WES_COLD_CHAIN_PROTOCOL =
  '2–8°C Temperature-Logged K2-EDTA Vacutainer Transit (48h Stability)';

export interface WesHubLogistics {
  location: LocationItem;
  macroRegionSlug: string;
  macroRegionName: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  nearestHubAddress: string;
  isFlagshipHub: boolean;
  isRegionalPartner: boolean;
  distanceToNearestHubKm: number;
  distanceToFlagshipKm: number;
  coldChainEtaMinutes: string;
  coldChainProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: WesSiblingLink[];
}

export interface WesMacroHubLogistics {
  macroHub: WesMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  coldChainProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

function roundKm(value: number): number {
  return Math.round(value * 10) / 10;
}

function resolveColdChainEta(
  regionSlug: string,
  distanceToNearestKm: number,
  distanceToFlagshipKm: number,
): string {
  const r = regionSlug.toLowerCase();
  if (r === 'navi-mumbai' && distanceToFlagshipKm <= 10) return '30–45 mins';
  if (r === 'navi-mumbai' || distanceToNearestKm <= 12) return '45–60 mins';
  if (r === 'pune') return distanceToNearestKm <= 18 ? '60–90 mins' : '90–120 mins';
  if (r === 'raigad') return distanceToNearestKm <= 25 ? '60–90 mins' : '90–120 mins';
  if (r === 'thane' && distanceToNearestKm > 25) return '75–105 mins';
  return '45–75 mins';
}

/**
 * Computes nearest verified Henotic lab, cold-chain EDTA ETA, Haversine distance,
 * region-accurate transit corridor, PIN-code partner count, and 5 nearest sibling cities
 * for any canonical Maharashtra locality.
 */
export function computeWesHubLogistics(locationSlug: string): WesHubLogistics | null {
  const loc = getCanonicalWesLocality(locationSlug);
  if (!loc) return null;

  const macroRegionSlug = getMacroSlugForLegacyRegion(loc.region);
  const macroHub = getWesMacroRegion(macroRegionSlug);

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_WES_SLUG);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(loc.latitude, loc.longitude, KHARGHAR_HUB.latitude, KHARGHAR_HUB.longitude),
  );
  const distanceToNearestHubKm = roundKm(
    resolved.distanceKm ?? distanceToFlagshipKm,
  );

  const coldChainEtaMinutes = resolveColdChainEta(
    loc.region,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
  );

  const corridorSummary = getEstimatedTravelSummary(
    distanceToNearestHubKm,
    loc.region,
    resolved.hub,
  );

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_WES_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  // Compute 5 nearest canonical sibling localities across the network by Haversine distance
  const allLocalities = getAllCanonicalWesLocalities();
  const candidates: WesSiblingLink[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      regionSlug: other.region,
      distanceKm: dist,
      href: `/services/genetic-testing/${PRIMARY_WES_SLUG}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug,
    macroRegionName: macroHub?.name || loc.regionName,
    nearestHubName: resolved.hub.name,
    nearestHubLocality: resolved.hub.locality,
    nearestHubPincode: resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    coldChainProtocol: WES_COLD_CHAIN_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Regional Macro-Hubs.
 */
export function computeMacroHubLogistics(macroRegionSlug: string): WesMacroHubLogistics | null {
  const macroHub = getWesMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = getLocalitiesForMacroRegion(macroHub.slug);
  const uniquePincodes = Array.from(new Set(localities.map((l) => l.pincode).filter(Boolean))).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    coldChainProtocol: WES_COLD_CHAIN_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}
