import {
  HENOTIC_PHONE,
  MASTER_PARTNERS,
  type CertifiedPartner,
  type PartnerServiceCategory,
} from '@/config/certified-partners';
import { LOCATION_DATABASE } from '@/config/locations';

export interface ResolvedOrigin {
  label: string;
  pincode?: string;
  latitude: number;
  longitude: number;
  source: 'gps' | 'pincode' | 'locality' | 'default_hq';
}

export interface NearestCenterMatch {
  id: number;
  slug: string;
  displayName: string;
  address: string;
  locality: string;
  pincode: string;
  regionLabel: string;
  partnerTier: string;
  modalitiesText: string;
  serviceCategories: PartnerServiceCategory[];
  latitude: number;
  longitude: number;
  distanceKm: number;
  estimatedDriveMins: number;
  exactPinMatch: boolean;
  isFlagship: boolean;
  phone: string;
  mapsUrl: string;
  detailUrl: string;
}

export interface NearestCenterSearchResult {
  resolvedOrigin: ResolvedOrigin;
  matches: NearestCenterMatch[];
  totalMatchingPartners: number;
  homeCollectionInfo: {
    available: boolean;
    turnaround: string;
    sameDayReportDelivery: boolean;
    nearestHub: string;
  } | null;
}

const DEFAULT_HQ_ORIGIN: ResolvedOrigin = {
  label: 'Kharghar Flagship HQ (410210)',
  pincode: '410210',
  latitude: 19.043145,
  longitude: 73.077929,
  source: 'default_hq',
};

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/** Computes great-circle distance between two coordinates in kilometers. */
export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(earthRadiusKm * c * 10) / 10;
}

function partnerDetailUrl(partner: CertifiedPartner): string {
  return `/partners/${partner.id}`;
}

/**
 * Ranks Henotic's 136 certified diagnostic partner centers by exact PIN match,
 * Haversine GPS/locality distance, and required imaging/pathology modality.
 */
export function findNearestDiagnosticCenters(params: {
  pincode?: string;
  query?: string;
  lat?: number;
  lng?: number;
  modality?: PartnerServiceCategory | 'all';
  limit?: number;
}): NearestCenterSearchResult {
  const limit = Math.max(1, Math.min(20, params.limit ?? 8));
  const cleanPin = (params.pincode || '').replace(/\D/g, '').slice(0, 6);
  const rawQuery = (params.query || '').trim();
  const inferredPin = !cleanPin && /^\d{6}$/.test(rawQuery) ? rawQuery : cleanPin;
  const queryLow = rawQuery.toLowerCase();
  const modality = params.modality && params.modality !== 'all' ? params.modality : null;

  let origin: ResolvedOrigin = DEFAULT_HQ_ORIGIN;
  let homeCollectionInfo: NearestCenterSearchResult['homeCollectionInfo'] = null;

  if (
    typeof params.lat === 'number' &&
    typeof params.lng === 'number' &&
    Number.isFinite(params.lat) &&
    Number.isFinite(params.lng)
  ) {
    origin = {
      label: `GPS Location (${params.lat.toFixed(4)}, ${params.lng.toFixed(4)})`,
      latitude: params.lat,
      longitude: params.lng,
      source: 'gps',
    };
  } else if (inferredPin.length === 6) {
    const locMatch = LOCATION_DATABASE.find((l) => l.pincode === inferredPin);
    const partnerMatch = MASTER_PARTNERS.find((p) => p.pincode === inferredPin);
    if (locMatch) {
      origin = {
        label: `${locMatch.name} (${locMatch.pincode})`,
        pincode: locMatch.pincode,
        latitude: locMatch.latitude,
        longitude: locMatch.longitude,
        source: 'pincode',
      };
      homeCollectionInfo = {
        available: locMatch.hasHomeCollection,
        turnaround: locMatch.homeCollectionTurnaround,
        sameDayReportDelivery: locMatch.sameDayReportDelivery,
        nearestHub: locMatch.nearestPartnerHub,
      };
    } else if (partnerMatch) {
      origin = {
        label: `${partnerMatch.locality} (${partnerMatch.pincode})`,
        pincode: partnerMatch.pincode,
        latitude: partnerMatch.latitude,
        longitude: partnerMatch.longitude,
        source: 'pincode',
      };
    }
  } else if (queryLow) {
    const locMatch =
      LOCATION_DATABASE.find(
        (l) =>
          l.name.toLowerCase() === queryLow ||
          l.slug.toLowerCase() === queryLow ||
          l.city.toLowerCase() === queryLow,
      ) ||
      LOCATION_DATABASE.find(
        (l) =>
          l.name.toLowerCase().includes(queryLow) ||
          l.regionName.toLowerCase().includes(queryLow),
      );
    const partnerMatch = MASTER_PARTNERS.find(
      (p) =>
        p.locality.toLowerCase().includes(queryLow) ||
        p.address.toLowerCase().includes(queryLow) ||
        p.partnerName.toLowerCase().includes(queryLow),
    );
    if (locMatch) {
      origin = {
        label: `${locMatch.name} (${locMatch.pincode})`,
        pincode: locMatch.pincode,
        latitude: locMatch.latitude,
        longitude: locMatch.longitude,
        source: 'locality',
      };
      homeCollectionInfo = {
        available: locMatch.hasHomeCollection,
        turnaround: locMatch.homeCollectionTurnaround,
        sameDayReportDelivery: locMatch.sameDayReportDelivery,
        nearestHub: locMatch.nearestPartnerHub,
      };
    } else if (partnerMatch) {
      origin = {
        label: `${partnerMatch.locality} (${partnerMatch.pincode})`,
        pincode: partnerMatch.pincode,
        latitude: partnerMatch.latitude,
        longitude: partnerMatch.longitude,
        source: 'locality',
      };
    }
  }

  const eligible = modality
    ? MASTER_PARTNERS.filter((p) => p.serviceCategories.includes(modality))
    : MASTER_PARTNERS;

  const ranked: NearestCenterMatch[] = eligible
    .map((partner) => {
      const dist = haversineDistanceKm(
        origin.latitude,
        origin.longitude,
        partner.latitude,
        partner.longitude,
      );
      const exactPinMatch = Boolean(origin.pincode && partner.pincode === origin.pincode);
      return {
        id: partner.masterId,
        slug: partner.id,
        displayName: partner.partnerName,
        address: partner.address,
        locality: partner.locality,
        pincode: partner.pincode,
        regionLabel: partner.region,
        partnerTier: partner.partnerTier,
        modalitiesText: partner.modalitiesText,
        serviceCategories: partner.serviceCategories,
        latitude: partner.latitude,
        longitude: partner.longitude,
        distanceKm: dist,
        estimatedDriveMins: Math.max(5, Math.round(dist * 3.2)),
        exactPinMatch,
        isFlagship: partner.isFlagship,
        phone: HENOTIC_PHONE,
        mapsUrl: partner.mapsUrl,
        detailUrl: partnerDetailUrl(partner),
      };
    })
    .sort((a, b) => {
      if (a.exactPinMatch !== b.exactPinMatch) return a.exactPinMatch ? -1 : 1;
      if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
      if (a.isFlagship !== b.isFlagship) return a.isFlagship ? -1 : 1;
      return a.id - b.id;
    });

  return {
    resolvedOrigin: origin,
    matches: ranked.slice(0, limit),
    totalMatchingPartners: ranked.length,
    homeCollectionInfo,
  };
}
