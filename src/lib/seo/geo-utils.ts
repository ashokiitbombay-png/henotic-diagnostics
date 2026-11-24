import { REGION_LOCATIONS, getLocationBySlug } from '../../config/locations';
import {
  PARTNER_HUBS,
  mapServiceToHubCategory,
  regionToHubGroup,
  type PartnerHub,
} from '../../config/partner-hubs';

export const KHARGHAR_HUB = {
  name: 'Henotic Diagnostics — Sector 15, Kharghar',
  streetAddress: 'Second floor, Millennium Empire, Business Park, Plot No 47, D Mart Rd',
  addressLocality: 'Sector 15, Kharghar, Navi Mumbai',
  addressRegion: 'Maharashtra',
  postalCode: '410210',
  addressCountry: 'IN',
  latitude: 19.0445195,
  longitude: 73.0787376,
  mapsUrl: 'https://maps.app.goo.gl/Ex2RG9afjvuEJp7y5',
} as const;

const FLAGSHIP_HUB: PartnerHub =
  PARTNER_HUBS.find((h) => h.isFlagship) ?? PARTNER_HUBS[0];

const EARTH_RADIUS_KM = 6371;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Computes straight-line Haversine distance in kilometers between two WGS84 points.
 */
export function calculateHaversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Returns straight-line distance in kilometers from the Sector 15 Kharghar flagship center
 * to the given neighborhood slug (used for radial Tier 1A/1B classification).
 */
export function getDistanceFromHubKm(
  locationSlug: string,
  regionSlug?: string
): number | null {
  const loc = getLocationBySlug(locationSlug, regionSlug);
  if (!loc) return null;
  return calculateHaversineKm(
    KHARGHAR_HUB.latitude,
    KHARGHAR_HUB.longitude,
    loc.latitude,
    loc.longitude
  );
}

export interface ResolvedFulfillmentHub {
  hub: PartnerHub;
  distanceKm: number | null;
  isRegionalPartner: boolean;
  isFlagshipFallback: boolean;
}

/**
 * Resolves the nearest verified Henotic Diagnostics flagship or partner center capable
 * of fulfilling `serviceSlug` for `(regionSlug, locationSlug)`.
 */
export function resolveNearestFulfillmentHub(
  regionSlug: string,
  locationSlug?: string,
  serviceSlug?: string
): ResolvedFulfillmentHub {
  const region = regionSlug.toLowerCase();
  const targetGroup = regionToHubGroup(region);
  const category = serviceSlug ? mapServiceToHubCategory(serviceSlug) : 'default';

  const fallbackSlug = REGION_LOCATIONS[region]?.[0];
  const origin = locationSlug
    ? getLocationBySlug(locationSlug, region)
    : fallbackSlug
      ? getLocationBySlug(fallbackSlug, region)
      : undefined;

  const isCapable = (hub: PartnerHub): boolean => {
    if (category === 'default') return true;
    if (hub.services.includes(category)) return true;
    // Flagship supports all clinical modalities except when a dedicated regional partner exists
    return Boolean(hub.isFlagship);
  };

  const capableHubs = PARTNER_HUBS.filter(isCapable);
  const regionalHubs = capableHubs.filter((h) => {
    if (h.regionGroup !== targetGroup) return false;
    if (category === 'default') return true;
    return h.services.includes(category) || Boolean(h.isFlagship);
  });

  const pickClosest = (pool: PartnerHub[]) => {
    if (pool.length === 0) return null;
    if (!origin) return { hub: pool[0], distanceKm: null };
    let bestHub = pool[0];
    let bestDist = calculateHaversineKm(
      origin.latitude,
      origin.longitude,
      bestHub.latitude,
      bestHub.longitude
    );
    for (let i = 1; i < pool.length; i++) {
      const candidate = pool[i];
      const dist = calculateHaversineKm(
        origin.latitude,
        origin.longitude,
        candidate.latitude,
        candidate.longitude
      );
      if (dist < bestDist) {
        bestDist = dist;
        bestHub = candidate;
      }
    }
    return { hub: bestHub, distanceKm: bestDist };
  };

  const regionalPick = pickClosest(regionalHubs);
  if (regionalPick && (regionalPick.distanceKm === null || regionalPick.distanceKm <= 35)) {
    return {
      hub: regionalPick.hub,
      distanceKm: regionalPick.distanceKm,
      isRegionalPartner: !regionalPick.hub.isFlagship,
      isFlagshipFallback: false,
    };
  }

  // If no hub inside targetGroup supports the modality (e.g., fixed MRI/PET in Pune, or MRI in Thane),
  // check nearby capable metro hubs within 28 km before falling back to Kharghar Flagship.
  const anyPick = pickClosest(capableHubs);
  if (anyPick && anyPick.distanceKm !== null && anyPick.distanceKm <= 28) {
    return {
      hub: anyPick.hub,
      distanceKm: anyPick.distanceKm,
      isRegionalPartner: !anyPick.hub.isFlagship,
      isFlagshipFallback: Boolean(anyPick.hub.isFlagship),
    };
  }

  const flagshipDist = origin
    ? calculateHaversineKm(
        origin.latitude,
        origin.longitude,
        FLAGSHIP_HUB.latitude,
        FLAGSHIP_HUB.longitude
      )
    : null;

  return {
    hub: FLAGSHIP_HUB,
    distanceKm: flagshipDist,
    isRegionalPartner: false,
    isFlagshipFallback: region !== 'navi-mumbai',
  };
}

/**
 * Returns factual, region-accurate corridor & transit guidance for the resolved hub.
 */
export function getEstimatedTravelSummary(
  distanceKm: number,
  regionSlug: string,
  hub?: PartnerHub
): string {
  const r = regionSlug.toLowerCase();
  const hubLabel = hub?.locality || KHARGHAR_HUB.addressLocality;
  const isKharghar = !hub || hub.id === 'kharghar-flagship' || hub.locality.includes('Kharghar');

  if (r === 'pune') {
    if (!isKharghar && distanceKm <= 30) {
      return `Local Pune access via Mumbai–Bengaluru Highway (NH 48), Paud Road, Wakad–Baner corridor, or Pune Metro to ${hubLabel}.`;
    }
    return `Outstation access via Mumbai–Pune Expressway to Sector 15, Kharghar, or book 24/7 doorstep blood pickup across Pune.`;
  }

  if (r === 'western-suburbs') {
    if (!isKharghar && distanceKm <= 25) {
      return `Convenient transit via Western Express Highway, SV Road, Link Road, or Western Line rail to ${hubLabel}.`;
    }
    return `Accessible via Western Express Highway and Atal Setu (MTHL) / Bandra–Worli Sea Link to ${hubLabel}.`;
  }

  if (r === 'south-mumbai') {
    if (!isKharghar && distanceKm <= 20) {
      return `Quick central-south access via Dr. Annie Besant Road, Gokhale Road, or Western/Central Line rail to ${hubLabel}.`;
    }
    return `Direct connectivity via Eastern Freeway and Atal Setu (MTHL) to ${hubLabel}, or 24/7 doorstep collection.`;
  }

  if (r === 'central-suburbs' || r === 'eastern-suburbs') {
    if (!isKharghar && distanceKm <= 20) {
      return `Fast local transit via LBS Marg, Eastern Express Highway, or Central/Harbour Line suburban rail to ${hubLabel}.`;
    }
    return `Direct road access via Eastern Freeway / Sion–Panvel corridor to ${hubLabel}, with 24/7 doorstep phlebotomy.`;
  }

  if (r === 'thane') {
    if (!isKharghar && distanceKm <= 25) {
      return `Accessible via Ghodbunder Road, Eastern Express Highway, or Central Line rail to ${hubLabel}.`;
    }
    return `Connected via Thane–Belapur Road and Trans-Harbour Line rail to ${hubLabel}, plus doorstep blood pickup.`;
  }

  if (r === 'raigad') {
    if (distanceKm <= 25) {
      return `Short highway transit via Sion–Panvel corridor or Uran–JNPT highway to ${hubLabel}.`;
    }
    return `Regional access via Mumbai–Goa Highway (NH 66) or Central/Konkan rail to ${hubLabel}; doorstep phlebotomy available.`;
  }

  if (distanceKm <= 10) {
    return `Short drive via Sion–Panvel Expressway, Palm Beach Road, or Harbour Line rail to ${hubLabel}.`;
  }
  if (distanceKm <= 25) {
    return `Direct road access via Sion–Panvel Expressway, Thane–Belapur Road, or Harbour / Trans-Harbour rail to ${hubLabel}.`;
  }
  return `Accessible via Sion–Panvel Expressway or Harbour Line rail to ${hubLabel}, with priority booking slots.`;
}
