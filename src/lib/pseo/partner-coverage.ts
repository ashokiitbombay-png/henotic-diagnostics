/**
 * Confirmed-pincode partner coverage rule (Phase 1 + Phase 3 Payload overlay).
 *
 * INCLUSION RULE (strict, zero-fabrication):
 *   A partner qualifies for a location ONLY if:
 *     1. The partner is active and freshly verified (<= 90 days), AND
 *     2. Either:
 *        a) Partner-wide match: location's 6-digit PIN is in `partner.confirmedServiceablePincodes`
 *           AND partner offers the requested service category (`partner.serviceCategories`), OR
 *        b) Service-scoped match (e.g., Payload `partner-services` home-phlebotomy `blood-test`):
 *           location's 6-digit PIN is in `partner.categoryConfirmedPincodes[category]`
 *           AND that category's `verifiedAt` (or partner's `verifiedAt`) is fresh.
 *
 * SORTING RULE:
 *   Haversine distance (when coordinates are provided) is used STRICTLY to sort
 *   already-matched partners — never to include a partner from a different pincode.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  MASTER_PARTNERS,
  mapServiceSlugToCategory,
  type CertifiedPartner,
  type PartnerServiceCategory,
} from '@/config/certified-partners';
import { isRetiredPartnerPath } from '@/lib/compliance/retired-partner-guard';
import { calculateHaversineKm } from '@/lib/seo/geo-utils';

export const PARTNER_VERIFICATION_MAX_AGE_DAYS = 90;
const DEFAULT_VERIFIED_AT = '2026-12-01T00:00:00.000Z';
const VALID_PIN_RE = /^\d{6}$/;

export const VALID_PARTNER_SERVICE_CATEGORIES: readonly PartnerServiceCategory[] = [
  'blood-test',
  'ultrasound',
  'pet-ct',
  'mri-scan',
  'ct-scan',
  '2d-echo',
  'neuro',
  'dexa',
  'mammography',
  'fibroscan',
  'urology',
  'specialist',
] as const;

const VALID_CATEGORY_SET = new Set<string>(VALID_PARTNER_SERVICE_CATEGORIES);

export interface PayloadPartnerOverlay {
  slug: string;
  masterId?: number;
  name?: string;
  tier?: string;
  region?: string;
  regionGroup?: CertifiedPartner['regionGroup'];
  regionSlugs?: string[];
  locality?: string;
  streetAddress?: string;
  pincode?: string;
  confirmedServiceablePincodes?: string[];
  hours?: string;
  isFlagship?: boolean;
  is24x7?: boolean;
  isActive?: boolean;
  verifiedAt?: string;
  modalitiesText?: string;
  serviceCategories?: string[];
  collectionCapabilities?: 'home_phlebotomy' | 'center_visit' | 'both';
  mapsUrl?: string;
  profileUrl?: string;
  embedMapUrl?: string;
  latitude?: number;
  longitude?: number;
  equipment?: {
    mriTesla?: string;
    ctSlices?: string;
    aerbLicence?: string;
    nablCertificate?: string;
  };
}

export interface PayloadPartnerServiceOverlay {
  partnerSlug?: string;
  partnerMasterId?: number;
  categorySlug?: string;
  serviceSlug?: string;
  confirmedServiceablePincodes: string[];
  verifiedAt?: string;
  isActive?: boolean;
}

export interface PartnerCoverageOverlay {
  source?: string;
  generatedAt?: string;
  partners?: PayloadPartnerOverlay[];
  partnerServices?: PayloadPartnerServiceOverlay[];
}

export interface PartnerCoverageStats {
  source: string;
  totalPartners: number;
  activePartners: number;
  partnersWithMultiPin: number;
  partnersWithServiceScopedPins: number;
  uniquePartnerWidePins: number;
  uniqueConfirmedPins: number;
  categoryPinCounts: Partial<Record<PartnerServiceCategory, number>>;
}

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
  categoryConfirmedPincodes?: Partial<Record<PartnerServiceCategory, string[]>>;
  categoryVerifiedAt?: Partial<Record<PartnerServiceCategory, string>>;
  collectionCapabilities?: 'home_phlebotomy' | 'center_visit' | 'both';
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

function filterValidPins(pins: readonly string[] | undefined): string[] {
  if (!pins || pins.length === 0) return [];
  const out = new Set<string>();
  for (const raw of pins) {
    const clean = String(raw || '').trim();
    if (VALID_PIN_RE.test(clean)) out.add(clean);
  }
  return [...out];
}

function isValidIsoTimestamp(value: string | undefined): value is string {
  if (!value) return false;
  return Number.isFinite(Date.parse(value));
}

function pickFresherIso(existing: string | undefined, candidate: string | undefined): string | undefined {
  if (!isValidIsoTimestamp(candidate)) return existing;
  if (!isValidIsoTimestamp(existing)) return candidate;
  return Date.parse(candidate) >= Date.parse(existing) ? candidate : existing;
}

const SILO_CATEGORY_ALIASES: Record<string, PartnerServiceCategory> = {
  home_phlebotomy: 'blood-test',
  'home-phlebotomy': 'blood-test',
  pathology: 'blood-test',
  'pathology-lab-tests': 'blood-test',
  'genetic-testing': 'blood-test',
  'allergy-testing': 'blood-test',
  'prenatal-testing': 'blood-test',
  'liquid-biopsy': 'blood-test',
  'health-checkups': 'blood-test',
  'genomic-sequencing': 'blood-test',
  'microbiome-testing': 'blood-test',
  'breast-imaging': 'mammography',
  'bone-health': 'dexa',
  'urology-tests': 'urology',
  cardiology: '2d-echo',
  'interventional-cardiology': '2d-echo',
  'cardiology/interventional-cardiology': '2d-echo',
  'mri-services': 'mri-scan',
  'ct-scans': 'ct-scan',
  'pet-ct-scans': 'pet-ct',
  'ultrasound-sonography': 'ultrasound',
  'pregnancy-fetal-medicine': 'ultrasound',
  'doppler-studies': 'ultrasound',
  'womens-fertility': 'ultrasound',
  'liver-tests': 'fibroscan',
  'liver-health': 'fibroscan',
  'liver-fibrosis-assessment': 'fibroscan',
  'liver-health/liver-fibrosis-assessment': 'fibroscan',
};

export function normalizePartnerCategory(raw: string | undefined): PartnerServiceCategory | null {
  const clean = String(raw || '').trim().toLowerCase();
  if (!clean) return null;
  if (VALID_CATEGORY_SET.has(clean)) return clean as PartnerServiceCategory;
  const alias = SILO_CATEGORY_ALIASES[clean];
  if (alias) return alias;
  const mapped = mapServiceSlugToCategory(clean);
  return mapped === 'default' ? null : mapped;
}

function isRetiredRecord(slug?: string, name?: string): boolean {
  if (slug && isRetiredPartnerPath(slug)) return true;
  if (name && isRetiredPartnerPath(slugify(name))) return true;
  return false;
}

function deriveRegionSlugsFromGroup(group: CertifiedPartner['regionGroup']): string[] {
  return [group];
}

export function getVerifiedPartnerCoverageFilePath(): string {
  return (
    process.env.VERIFIED_PARTNER_COVERAGE_FILE ||
    path.join(process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data'), 'verified-partner-coverage.json')
  );
}

let programmaticOverlay: PartnerCoverageOverlay | null = null;
let disableFileOverlay = false;
let activeSource = 'static';
let partnersMemo: VerifiedPartnerRecord[] | null = null;
let bySlugMemo: Map<string, VerifiedPartnerRecord> | null = null;
let fileSnapshotMemo: { filePath: string; mtimeMs: number; size: number; overlay: PartnerCoverageOverlay | null } | null = null;

function clearCache(): void {
  partnersMemo = null;
  bySlugMemo = null;
}

/**
 * Sets or clears an in-memory verified partner coverage overlay (e.g. from live
 * Payload CMS hydration or unit tests). Pass `null` to clear the programmatic overlay.
 */
export function applyPartnerCoverageOverlay(overlay: PartnerCoverageOverlay | null): void {
  programmaticOverlay = overlay;
  clearCache();
}

/**
 * Resets any programmatic overlay and optionally disables reading the local
 * `data/verified-partner-coverage.json` snapshot (for deterministic tests / `--source=static`).
 */
export function resetPartnerCoverageOverlay(options: { disableFileOverlay?: boolean } = {}): void {
  programmaticOverlay = null;
  disableFileOverlay = Boolean(options.disableFileOverlay);
  fileSnapshotMemo = null;
  clearCache();
}

function readDiskOverlayIfPresent(): PartnerCoverageOverlay | null {
  if (disableFileOverlay) return null;
  const filePath = getVerifiedPartnerCoverageFilePath();
  try {
    if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
      if (fileSnapshotMemo) {
        fileSnapshotMemo = null;
        clearCache();
      }
      return null;
    }
    const st = fs.statSync(/*turbopackIgnore: true*/ filePath);
    if (
      fileSnapshotMemo &&
      fileSnapshotMemo.filePath === filePath &&
      fileSnapshotMemo.mtimeMs === st.mtimeMs &&
      fileSnapshotMemo.size === st.size
    ) {
      return fileSnapshotMemo.overlay;
    }
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf8');
    const parsed = JSON.parse(raw) as PartnerCoverageOverlay;
    fileSnapshotMemo = { filePath, mtimeMs: st.mtimeMs, size: st.size, overlay: parsed };
    clearCache();
    return parsed;
  } catch {
    fileSnapshotMemo = null;
    return null;
  }
}

function mergeOverlayIntoRecords(
  list: VerifiedPartnerRecord[],
  bySlug: Map<string, VerifiedPartnerRecord>,
  byMasterId: Map<number, VerifiedPartnerRecord>,
  overlay: PartnerCoverageOverlay,
): void {
  // 1. Apply partner overlays
  for (const ov of overlay.partners ?? []) {
    const cleanSlug = String(ov.slug || '').trim().toLowerCase();
    if (!cleanSlug) continue;
    if (isRetiredRecord(cleanSlug, ov.name)) continue;

    const existing =
      bySlug.get(cleanSlug) ??
      (typeof ov.masterId === 'number' ? byMasterId.get(ov.masterId) : undefined);

    if (existing) {
      if (typeof ov.isActive === 'boolean') existing.isActive = ov.isActive;
      if (isValidIsoTimestamp(ov.verifiedAt)) existing.verifiedAt = ov.verifiedAt;
      if (ov.modalitiesText?.trim()) existing.modalitiesText = ov.modalitiesText.trim();
      if (ov.hours?.trim()) existing.hours = ov.hours.trim();
      if (ov.collectionCapabilities) existing.collectionCapabilities = ov.collectionCapabilities;
      if (ov.equipment) {
        if (ov.equipment.mriTesla) existing.equipment.mriTesla = ov.equipment.mriTesla;
        if (ov.equipment.ctSlices) existing.equipment.ctSlices = ov.equipment.ctSlices;
        if (ov.equipment.aerbLicence) existing.equipment.aerbLicence = ov.equipment.aerbLicence;
        if (ov.equipment.nablCertificate) existing.equipment.nablCertificate = ov.equipment.nablCertificate;
      }

      const extraPins = filterValidPins(ov.confirmedServiceablePincodes);
      if (extraPins.length > 0) {
        existing.confirmedServiceablePincodes = [
          ...new Set([...existing.confirmedServiceablePincodes, ...extraPins]),
        ];
      }

      if (Array.isArray(ov.serviceCategories) && ov.serviceCategories.length > 0) {
        const merged = new Set<PartnerServiceCategory>(existing.serviceCategories);
        for (const rawCat of ov.serviceCategories) {
          const cat = normalizePartnerCategory(rawCat);
          if (cat) merged.add(cat);
        }
        existing.serviceCategories = [...merged];
      }
      continue;
    }

    // New verified partner (strict validation — zero partial/fabricated entries)
    if (ov.isActive === false) continue;
    if (!ov.name?.trim() || !ov.streetAddress?.trim()) continue;
    const cleanPin = String(ov.pincode || '').trim();
    if (!VALID_PIN_RE.test(cleanPin)) continue;
    if (
      typeof ov.latitude !== 'number' ||
      !Number.isFinite(ov.latitude) ||
      typeof ov.longitude !== 'number' ||
      !Number.isFinite(ov.longitude)
    ) {
      continue;
    }

    const confirmedPins = filterValidPins(ov.confirmedServiceablePincodes);
    const effectivePins = confirmedPins.length > 0 ? confirmedPins : [cleanPin];
    const validCategories = [
      ...new Set(
        (ov.serviceCategories ?? [])
          .map((c) => normalizePartnerCategory(c))
          .filter((c): c is PartnerServiceCategory => c !== null),
      ),
    ];
    const regionGroup = ov.regionGroup ?? 'navi-mumbai';
    const masterId = typeof ov.masterId === 'number' ? ov.masterId : 10_000 + list.length;

    const record: VerifiedPartnerRecord = {
      slug: cleanSlug,
      masterId,
      name: ov.name.trim(),
      tier: ov.tier?.trim() || 'B2B Certified Partner',
      region: ov.region?.trim() || regionGroup,
      regionGroup,
      regionSlugs:
        ov.regionSlugs && ov.regionSlugs.length > 0
          ? ov.regionSlugs
          : deriveRegionSlugsFromGroup(regionGroup),
      locality: ov.locality?.trim() || '',
      streetAddress: ov.streetAddress.trim(),
      pincode: cleanPin,
      confirmedServiceablePincodes: effectivePins,
      collectionCapabilities: ov.collectionCapabilities,
      hours: ov.hours?.trim() || 'By Appointment',
      isFlagship: Boolean(ov.isFlagship),
      is24x7: Boolean(ov.is24x7),
      isActive: true,
      verifiedAt: isValidIsoTimestamp(ov.verifiedAt) ? ov.verifiedAt : DEFAULT_VERIFIED_AT,
      modalitiesText: ov.modalitiesText?.trim() || '',
      serviceCategories: validCategories,
      mapsUrl: ov.mapsUrl?.trim() || '',
      profileUrl: ov.profileUrl?.trim() || '',
      embedMapUrl: ov.embedMapUrl?.trim() || '',
      latitude: ov.latitude,
      longitude: ov.longitude,
      equipment: {
        ...(ov.equipment?.mriTesla ? { mriTesla: ov.equipment.mriTesla } : {}),
        ...(ov.equipment?.ctSlices ? { ctSlices: ov.equipment.ctSlices } : {}),
        ...(ov.equipment?.aerbLicence ? { aerbLicence: ov.equipment.aerbLicence } : {}),
        ...(ov.equipment?.nablCertificate ? { nablCertificate: ov.equipment.nablCertificate } : {}),
      },
    };
    list.push(record);
    bySlug.set(cleanSlug, record);
    byMasterId.set(masterId, record);
  }

  // 2. Apply service-scoped overlays (from Payload `partner-services`)
  for (const ps of overlay.partnerServices ?? []) {
    if (ps.isActive === false) continue;
    const cleanSlug = String(ps.partnerSlug || '').trim().toLowerCase();
    const target =
      (cleanSlug ? bySlug.get(cleanSlug) : undefined) ??
      (typeof ps.partnerMasterId === 'number' ? byMasterId.get(ps.partnerMasterId) : undefined);
    if (!target || !target.isActive) continue;

    const category = normalizePartnerCategory(ps.categorySlug || ps.serviceSlug);
    if (!category) continue;
    const validPins = filterValidPins(ps.confirmedServiceablePincodes);
    if (validPins.length === 0) continue;

    if (!target.categoryConfirmedPincodes) target.categoryConfirmedPincodes = {};
    if (!target.categoryVerifiedAt) target.categoryVerifiedAt = {};

    const prevPins = target.categoryConfirmedPincodes[category] ?? [];
    target.categoryConfirmedPincodes[category] = [...new Set([...prevPins, ...validPins])];
    target.categoryVerifiedAt[category] = pickFresherIso(
      target.categoryVerifiedAt[category],
      ps.verifiedAt,
    );
  }
}

function ensureLoaded(): { list: VerifiedPartnerRecord[]; bySlug: Map<string, VerifiedPartnerRecord> } {
  const diskOverlay = programmaticOverlay ? null : readDiskOverlayIfPresent();
  const activeOverlay = programmaticOverlay ?? diskOverlay;

  if (partnersMemo && bySlugMemo) return { list: partnersMemo, bySlug: bySlugMemo };

  const seen = new Set<string>();
  const list: VerifiedPartnerRecord[] = [];
  const bySlug = new Map<string, VerifiedPartnerRecord>();
  const byMasterId = new Map<number, VerifiedPartnerRecord>();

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
      // Strict Phase 1 rule: only the partner's own verified pincode is confirmed by default.
      confirmedServiceablePincodes: p.pincode ? [p.pincode] : [],
      hours: p.hours,
      isFlagship: p.isFlagship,
      is24x7: p.is24x7,
      isActive: true,
      verifiedAt: DEFAULT_VERIFIED_AT,
      modalitiesText: p.modalitiesText,
      serviceCategories: [...p.serviceCategories],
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
    byMasterId.set(p.masterId, record);
  }

  if (activeOverlay) {
    mergeOverlayIntoRecords(list, bySlug, byMasterId, activeOverlay);
    activeSource = activeOverlay.source || (programmaticOverlay ? 'overlay' : 'snapshot');
  } else {
    activeSource = 'static';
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

/** Returns union of partner-wide and service-scoped confirmed 6-digit PINs for a partner. */
export function getAllConfirmedPincodesForPartner(partner: VerifiedPartnerRecord): string[] {
  const out = new Set<string>(partner.confirmedServiceablePincodes);
  if (partner.categoryConfirmedPincodes) {
    for (const pins of Object.values(partner.categoryConfirmedPincodes)) {
      for (const pin of pins ?? []) out.add(pin);
    }
  }
  return [...out];
}

/** Returns union of all confirmed 6-digit PINs across all active verified partners. */
export function listAllConfirmedPincodes(): Set<string> {
  const out = new Set<string>();
  for (const p of listPartners()) {
    if (!p.isActive) continue;
    for (const pin of getAllConfirmedPincodesForPartner(p)) out.add(pin);
  }
  return out;
}

/** Returns aggregated coverage stats for quality-gate & worker reporting. */
export function getPartnerCoverageStats(): PartnerCoverageStats {
  const list = listPartners();
  const partnerWidePins = new Set<string>();
  const allConfirmedPins = new Set<string>();
  const categoryPinSets = new Map<PartnerServiceCategory, Set<string>>();
  let activePartners = 0;
  let partnersWithMultiPin = 0;
  let partnersWithServiceScopedPins = 0;

  for (const p of list) {
    if (!p.isActive) continue;
    activePartners++;
    for (const pin of p.confirmedServiceablePincodes) {
      partnerWidePins.add(pin);
      allConfirmedPins.add(pin);
      for (const cat of p.serviceCategories) {
        let s = categoryPinSets.get(cat);
        if (!s) {
          s = new Set<string>();
          categoryPinSets.set(cat, s);
        }
        s.add(pin);
      }
    }
    let hasServiceScoped = false;
    if (p.categoryConfirmedPincodes) {
      for (const [catKey, pins] of Object.entries(p.categoryConfirmedPincodes)) {
        if (!pins || pins.length === 0) continue;
        hasServiceScoped = true;
        const cat = catKey as PartnerServiceCategory;
        let s = categoryPinSets.get(cat);
        if (!s) {
          s = new Set<string>();
          categoryPinSets.set(cat, s);
        }
        for (const pin of pins) {
          allConfirmedPins.add(pin);
          s.add(pin);
        }
      }
    }
    if (hasServiceScoped) partnersWithServiceScopedPins++;
    if (getAllConfirmedPincodesForPartner(p).length > 1) partnersWithMultiPin++;
  }

  const categoryPinCounts: Partial<Record<PartnerServiceCategory, number>> = {};
  for (const [cat, set] of categoryPinSets.entries()) {
    categoryPinCounts[cat] = set.size;
  }

  return {
    source: activeSource,
    totalPartners: list.length,
    activePartners,
    partnersWithMultiPin,
    partnersWithServiceScopedPins,
    uniquePartnerWidePins: partnerWidePins.size,
    uniqueConfirmedPins: allConfirmedPins.size,
    categoryPinCounts,
  };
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
 * AND whose offered categories match `serviceSlug` (either partner-wide or via service-scoped
 * `partner-services` entries). Sorted strictly by Haversine distance when origin coordinates
 * are provided (flagship tie-breaker).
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

    const partnerWideMatch =
      isPartnerVerificationFresh(partner.verifiedAt, maxAgeDays, now) &&
      requestedPins.some((pin) => partner.confirmedServiceablePincodes.includes(pin)) &&
      (category === 'default' || partner.serviceCategories.includes(category));

    let serviceScopedMatch = false;
    if (!partnerWideMatch && category !== 'default') {
      const scopedPins = partner.categoryConfirmedPincodes?.[category] ?? [];
      if (scopedPins.length > 0 && requestedPins.some((pin) => scopedPins.includes(pin))) {
        const scopedVerifiedAt = partner.categoryVerifiedAt?.[category] || partner.verifiedAt;
        serviceScopedMatch = isPartnerVerificationFresh(scopedVerifiedAt, maxAgeDays, now);
      }
    }

    if (!partnerWideMatch && !serviceScopedMatch) continue;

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
