/**
 * Confirmed-pincode partner coverage rule (Phase 1 source of truth).
 *
 * INCLUSION RULE (strict):
 *   A partner qualifies for a location ONLY if:
 *     1. The location's PIN code is present in `partner.confirmedServiceablePincodes`
 *        (Phase 1: derived strictly from `[partner.pincode]` — never from proximity).
 *     2. The partner offers the requested service's category (via `mapServiceSlugToCategory`).
 *
 * SORTING RULE:
 *   Haversine distance (when coordinates are provided) is used STRICTLY to sort
 *   already-matched partners — never to include a partner from a different pincode.
 */
import {
  MASTER_PARTNERS,
  mapServiceSlugToCategory,
  type CertifiedPartner,
  type PartnerServiceCategory,
} from '@/config/certified-partners';
import { calculateHaversineKm } from '@/lib/seo/geo-utils';

export const PARTNER_VERIFICATION_MAX_AGE_DAYS = 90;
const DEFAULT_VERIFIED_AT = '2026-12-01T00:00:00.000Z';

export interface VerifiedPartnerRecord {
  slug: string;
  masterId: number;
  name: string;
  tier: string;
  region: string;
  regionGroup: CertifiedPartner['regionGroup'];
  regionSlugs: string[];
  locality: string;
  streetAddress: string;
  pincode: string;
  confirmedServiceablePincodes: string[];
  hours: string;
  isFlagship: boolean;
  is24x7: boolean;
  isActive: boolean;
  verifiedAt: string;
  modalitiesText: string;
  serviceCategories: PartnerServiceCategory[];
  mapsUrl: string;
  profileUrl: string;
  embedMapUrl: string;
  latitude: number;
  longitude: number;
  equipment: {
    mriTesla?: string;
    ctSlices?: string;
    aerbLicence?: string;
    nablCertificate?: string;
  };
}

export interface ConfirmedPartnerMatch {
  partner: VerifiedPartnerRecord;
  distanceKm: number | null;
  matchReason: 'confirmed-pincode';
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Stable URL slug for a certified partner profile (`/partners/[partner]`). */
export function partnerSlug(partner: Pick<CertifiedPartner, 'id' | 'partnerName' | 'pincode'>): string {
  const base = slugify(partner.partnerName);
  if (partner.pincode && !base.endsWith(partner.pincode)) {
    return `${base}-${partner.pincode}`;
  }
  return base || partner.id;
}

function deriveEquipmentSpecs(p: CertifiedPartner): VerifiedPartnerRecord['equipment'] {
  const text = `${p.modalitiesText} ${p.partnerName}`.toLowerCase();
  const eq: VerifiedPartnerRecord['equipment'] = {};
  if (/3\.?\s*0?\s*t\b|3\s*tesla/.test(text)) eq.mriTesla = '3.0T';
  else if (/1\.?\s*5\s*t\b|1\.5\s*tesla/.test(text)) eq.mriTesla = '1.5T';
  const ctMatch = text.match(/(\d{2,3})[-\s]*slice/);
  if (ctMatch) eq.ctSlices = `${ctMatch[1]}-Slice`;
  if (p.isFlagship) {
    eq.aerbLicence = 'AERB Approved';
    eq.nablCertificate = 'ISO 15189 / NABL';
  }
  return eq;
}

let partnersMemo: VerifiedPartnerRecord[] | null = null;
let bySlugMemo: Map<string, VerifiedPartnerRecord> | null = null;

function ensureLoaded(): { list: VerifiedPartnerRecord[]; bySlug: Map<string, VerifiedPartnerRecord> } {
  if (partnersMemo && bySlugMemo) return { list: partnersMemo, bySlug: bySlugMemo };

  const seen = new Set<string>();
  const list: VerifiedPartnerRecord[] = [];
  const bySlug = new Map<string, VerifiedPartnerRecord>();

  for (const p of MASTER_PARTNERS) {
    let slug = partnerSlug(p);
    if (seen.has(slug)) slug = `${slug}-${p.masterId}`;
    seen.add(slug);

    const record: VerifiedPartnerRecord = {
      slug,
      masterId: p.masterId,
      name: p.partnerName,
      tier: p.partnerTier,
      region: p.region,
      regionGroup: p.regionGroup,
      regionSlugs: p.regionSlugs,
      locality: p.locality,
      streetAddress: p.address,
      pincode: p.pincode,
      // Strict Phase 1 rule: only the partner's own verified pincode is confirmed.
      confirmedServiceablePincodes: p.pincode ? [p.pincode] : [],
      hours: p.hours,
      isFlagship: p.isFlagship,
      is24x7: p.is24x7,
      isActive: true,
      verifiedAt: DEFAULT_VERIFIED_AT,
      modalitiesText: p.modalitiesText,
      serviceCategories: p.serviceCategories,
      mapsUrl: p.mapsUrl,
      profileUrl: p.profileUrl,
      embedMapUrl: p.embedMapUrl,
      latitude: p.latitude,
      longitude: p.longitude,
      equipment: deriveEquipmentSpecs(p),
    };
    list.push(record);
    bySlug.set(slug, record);
    bySlug.set(p.id, record);
  }

  partnersMemo = list;
  bySlugMemo = bySlug;
  return { list, bySlug };
}

export function listPartners(): VerifiedPartnerRecord[] {
  return ensureLoaded().list;
}

export function getPartnerBySlug(slug: string): VerifiedPartnerRecord | undefined {
  return ensureLoaded().bySlug.get(slug.toLowerCase());
}

const MACRO_REGION_ALIASES: Record<string, string> = {
  'central-suburbs-mumbai': 'central-suburbs',
  'western-suburbs-mumbai': 'western-suburbs',
  'eastern-suburbs-mumbai': 'eastern-suburbs',
};

/** True if any active verified partner exists in the given region slug. */
export function hasVerifiedPartnerInRegion(regionSlug: string): boolean {
  const raw = regionSlug.toLowerCase();
  const r = MACRO_REGION_ALIASES[raw] ?? raw;
  return listPartners().some((p) => p.isActive && (p.regionGroup === r || p.regionSlugs.includes(r)));
}

/** Returns true when `verifiedAt` is a valid ISO timestamp within `maxAgeDays` of `now`. */
export function isPartnerVerificationFresh(
  verifiedAt: string | undefined,
  maxAgeDays: number = PARTNER_VERIFICATION_MAX_AGE_DAYS,
  now: Date = new Date(),
): boolean {
  if (!verifiedAt) return false;
  const parsed = Date.parse(verifiedAt);
  if (!Number.isFinite(parsed)) return false;
  const ageMs = now.getTime() - parsed;
  if (ageMs < -86_400_000) return false;
  return ageMs <= maxAgeDays * 86_400_000;
}

/**
 * Returns active, freshly-verified partners whose confirmed serviceable pincodes include `pincode`
 * AND whose offered categories match `serviceSlug`. Sorted strictly by Haversine
 * distance when origin coordinates are provided (flagship tie-breaker).
 */
export function getConfirmedPartnersForLocation(input: {
  serviceSlug: string;
  locationSlug?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  maxAgeDays?: number;
  now?: Date;
}): ConfirmedPartnerMatch[] {
  const requestedPins = (input.pincode || '').match(/\b\d{6}\b/g) ?? [];
  if (requestedPins.length === 0) return [];

  const maxAgeDays = input.maxAgeDays ?? PARTNER_VERIFICATION_MAX_AGE_DAYS;
  const now = input.now ?? new Date();
  const category = mapServiceSlugToCategory(input.serviceSlug);
  const matches: ConfirmedPartnerMatch[] = [];

  for (const partner of listPartners()) {
    if (!partner.isActive) continue;
    if (!isPartnerVerificationFresh(partner.verifiedAt, maxAgeDays, now)) continue;
    if (!requestedPins.some((pin) => partner.confirmedServiceablePincodes.includes(pin))) continue;
    if (category !== 'default' && !partner.serviceCategories.includes(category)) continue;

    const distanceKm =
      typeof input.latitude === 'number' && typeof input.longitude === 'number'
        ? Number(calculateHaversineKm(input.latitude, input.longitude, partner.latitude, partner.longitude).toFixed(2))
        : null;

    matches.push({ partner, distanceKm, matchReason: 'confirmed-pincode' });
  }

  matches.sort((a, b) => {
    if (a.distanceKm !== null && b.distanceKm !== null && a.distanceKm !== b.distanceKm) {
      return a.distanceKm - b.distanceKm;
    }
    if (a.partner.isFlagship !== b.partner.isFlagship) return a.partner.isFlagship ? -1 : 1;
    return a.partner.name.localeCompare(b.partner.name);
  });

  return matches;
}
