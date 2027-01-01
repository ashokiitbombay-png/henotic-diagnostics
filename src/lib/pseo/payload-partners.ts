/**
 * Server/worker hydrator connecting live Payload CMS `partners` and
 * `partner-services` collections into `src/lib/pseo/partner-coverage.ts`.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { CertifiedPartner } from '@/config/certified-partners';
import {
  applyPartnerCoverageOverlay,
  getPartnerCoverageStats,
  getVerifiedPartnerCoverageFilePath,
  resetPartnerCoverageOverlay,
  type PartnerCoverageOverlay,
  type PartnerCoverageStats,
  type PayloadPartnerOverlay,
  type PayloadPartnerServiceOverlay,
} from './partner-coverage';

export type PartnerCoverageSource = 'auto' | 'payload' | 'static';

interface PayloadListShape<T> {
  docs?: T[];
  hasNextPage?: boolean;
  nextPage?: number | null;
}

interface RawPayloadPartnerDoc {
  slug?: string;
  masterId?: number;
  name?: string;
  tier?: string;
  region?: string;
  regionGroup?: string;
  streetAddress?: string;
  localityName?: string;
  pinCode?: string;
  hours?: string;
  modalitiesText?: string;
  mapsUrl?: string;
  profileUrl?: string;
  embedMapUrl?: string;
  coordinates?: { lat?: number; lng?: number };
  collectionCapabilities?: 'home_phlebotomy' | 'center_visit' | 'both';
  verifiedEquipmentSpecs?: {
    teslaStrength?: string;
    boreSizeCm?: number;
    ctSliceCount?: number;
  };
  serviceCategories?: Array<{ category?: string }>;
  confirmedServiceablePincodes?: Array<{ pincode?: string }>;
  accreditations?: {
    nablCertId?: string;
    aerbLicenseId?: string;
    isoCert?: string;
  };
  isFlagship?: boolean;
  is_24x7?: boolean;
  verifiedAt?: string;
  isActive?: boolean;
}

interface RawPayloadPartnerServiceDoc {
  partner?: string | number | { slug?: string; masterId?: number };
  categorySlug?: string;
  serviceSlug?: string;
  confirmedServiceablePincodes?: Array<{ pincode?: string }>;
  verifiedAt?: string;
  isActive?: boolean;
}

const VALID_REGION_GROUPS = new Set<CertifiedPartner['regionGroup']>([
  'navi-mumbai',
  'mumbai',
  'thane',
  'raigad',
  'pune',
  'maharashtra',
]);

export function resolvePayloadBaseUrl(override?: string): string {
  return (override || process.env.PAYLOAD_INTERNAL_URL || process.env.PAYLOAD_CMS_URL || '')
    .trim()
    .replace(/\/+$/, '');
}

export async function fetchAllPayloadCollectionDocs<T>(
  baseUrl: string,
  collection: string,
  options: { apiKey?: string; depth?: number; limit?: number; maxPages?: number } = {},
): Promise<T[]> {
  const depth = options.depth ?? 1;
  const limit = options.limit ?? 200;
  const maxPages = options.maxPages ?? 25;
  const headers: HeadersInit = { Accept: 'application/json' };
  const apiKey = (options.apiKey ?? process.env.PAYLOAD_API_KEY ?? '').trim();
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const docs: T[] = [];
  for (let page = 1; page <= maxPages; page++) {
    const url = `${baseUrl}/api/${collection}?limit=${limit}&page=${page}&depth=${depth}`;
    const res = await fetch(url, {
      method: 'GET',
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      throw new Error(`Payload GET /api/${collection}?page=${page} failed: ${res.status} ${res.statusText}`);
    }
    const payload = (await res.json()) as PayloadListShape<T>;
    if (Array.isArray(payload.docs)) {
      docs.push(...payload.docs);
    }
    if (!payload.hasNextPage) break;
  }
  return docs;
}

export function normalizePayloadPartnerDoc(doc: RawPayloadPartnerDoc): PayloadPartnerOverlay | null {
  const slug = String(doc.slug || '').trim().toLowerCase();
  if (!slug) return null;

  const regionGroupRaw = String(doc.regionGroup || '').trim().toLowerCase();
  const regionGroup = VALID_REGION_GROUPS.has(regionGroupRaw as CertifiedPartner['regionGroup'])
    ? (regionGroupRaw as CertifiedPartner['regionGroup'])
    : undefined;

  const equipment: PayloadPartnerOverlay['equipment'] = {};
  if (doc.verifiedEquipmentSpecs?.teslaStrength) {
    equipment.mriTesla = doc.verifiedEquipmentSpecs.teslaStrength;
  }
  if (typeof doc.verifiedEquipmentSpecs?.ctSliceCount === 'number' && doc.verifiedEquipmentSpecs.ctSliceCount > 0) {
    equipment.ctSlices = `${doc.verifiedEquipmentSpecs.ctSliceCount}-Slice`;
  }
  if (doc.accreditations?.aerbLicenseId) equipment.aerbLicence = doc.accreditations.aerbLicenseId;
  if (doc.accreditations?.nablCertId) equipment.nablCertificate = doc.accreditations.nablCertId;

  return {
    slug,
    masterId: typeof doc.masterId === 'number' ? doc.masterId : undefined,
    name: doc.name,
    tier: doc.tier,
    region: doc.region,
    regionGroup,
    locality: doc.localityName,
    streetAddress: doc.streetAddress,
    pincode: doc.pinCode,
    confirmedServiceablePincodes: (doc.confirmedServiceablePincodes ?? [])
      .map((row) => String(row?.pincode || '').trim())
      .filter(Boolean),
    hours: doc.hours,
    isFlagship: doc.isFlagship,
    is24x7: doc.is_24x7,
    isActive: doc.isActive,
    verifiedAt: doc.verifiedAt,
    modalitiesText: doc.modalitiesText,
    serviceCategories: (doc.serviceCategories ?? [])
      .map((row) => String(row?.category || '').trim())
      .filter(Boolean),
    collectionCapabilities: doc.collectionCapabilities,
    mapsUrl: doc.mapsUrl,
    profileUrl: doc.profileUrl,
    embedMapUrl: doc.embedMapUrl,
    latitude: typeof doc.coordinates?.lat === 'number' ? doc.coordinates.lat : undefined,
    longitude: typeof doc.coordinates?.lng === 'number' ? doc.coordinates.lng : undefined,
    equipment: Object.keys(equipment).length > 0 ? equipment : undefined,
  };
}

export function normalizePayloadPartnerServiceDoc(
  doc: RawPayloadPartnerServiceDoc,
): PayloadPartnerServiceOverlay | null {
  let partnerSlug: string | undefined;
  let partnerMasterId: number | undefined;

  if (doc.partner && typeof doc.partner === 'object') {
    if (doc.partner.slug) partnerSlug = String(doc.partner.slug).trim().toLowerCase();
    if (typeof doc.partner.masterId === 'number') partnerMasterId = doc.partner.masterId;
  } else if (typeof doc.partner === 'string') {
    partnerSlug = doc.partner.trim().toLowerCase();
  }

  const pins = (doc.confirmedServiceablePincodes ?? [])
    .map((row) => String(row?.pincode || '').trim())
    .filter(Boolean);

  if ((!partnerSlug && typeof partnerMasterId !== 'number') || pins.length === 0) return null;

  return {
    partnerSlug,
    partnerMasterId,
    categorySlug: doc.categorySlug,
    serviceSlug: doc.serviceSlug,
    confirmedServiceablePincodes: pins,
    verifiedAt: doc.verifiedAt,
    isActive: doc.isActive,
  };
}

export interface HydratePartnerCoverageResult {
  hydrated: boolean;
  source: 'payload' | 'snapshot' | 'static';
  partnerDocs: number;
  partnerServiceDocs: number;
  snapshotPath?: string;
  stats: PartnerCoverageStats;
}

export async function hydratePartnerCoverageFromPayload(
  options: {
    source?: PartnerCoverageSource;
    baseUrl?: string;
    apiKey?: string;
    writeSnapshot?: boolean;
  } = {},
): Promise<HydratePartnerCoverageResult> {
  const source = options.source ?? 'auto';
  if (source === 'static') {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    return {
      hydrated: false,
      source: 'static',
      partnerDocs: 0,
      partnerServiceDocs: 0,
      stats: getPartnerCoverageStats(),
    };
  }

  const baseUrl = resolvePayloadBaseUrl(options.baseUrl);
  if (!baseUrl) {
    if (source === 'payload') {
      throw new Error('PAYLOAD_INTERNAL_URL / PAYLOAD_CMS_URL is not configured for --source=payload.');
    }
    applyPartnerCoverageOverlay(null);
    const stats = getPartnerCoverageStats();
    return {
      hydrated: false,
      source: stats.source === 'snapshot' ? 'snapshot' : 'static',
      partnerDocs: 0,
      partnerServiceDocs: 0,
      stats,
    };
  }

  try {
    const [rawPartners, rawPartnerServices] = await Promise.all([
      fetchAllPayloadCollectionDocs<RawPayloadPartnerDoc>(baseUrl, 'partners', {
        apiKey: options.apiKey,
        depth: 0,
      }),
      fetchAllPayloadCollectionDocs<RawPayloadPartnerServiceDoc>(baseUrl, 'partner-services', {
        apiKey: options.apiKey,
        depth: 1,
      }),
    ]);

    const partners = rawPartners
      .map(normalizePayloadPartnerDoc)
      .filter((p): p is PayloadPartnerOverlay => p !== null);
    const partnerServices = rawPartnerServices
      .map(normalizePayloadPartnerServiceDoc)
      .filter((ps): ps is PayloadPartnerServiceOverlay => ps !== null);

    const overlay: PartnerCoverageOverlay = {
      source: 'payload',
      generatedAt: new Date().toISOString(),
      partners,
      partnerServices,
    };

    applyPartnerCoverageOverlay(overlay);

    let snapshotPath: string | undefined;
    if (options.writeSnapshot) {
      snapshotPath = getVerifiedPartnerCoverageFilePath();
      fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(snapshotPath), { recursive: true });
      fs.writeFileSync(/*turbopackIgnore: true*/ snapshotPath, JSON.stringify(overlay, null, 2), 'utf8');
    }

    return {
      hydrated: true,
      source: 'payload',
      partnerDocs: partners.length,
      partnerServiceDocs: partnerServices.length,
      snapshotPath,
      stats: getPartnerCoverageStats(),
    };
  } catch (err) {
    if (source === 'payload') {
      throw err;
    }
    console.warn(
      '[payload-partners] Live Payload CMS unreachable — falling back to local snapshot/static baseline:',
      err instanceof Error ? err.message : String(err),
    );
    applyPartnerCoverageOverlay(null);
    const stats = getPartnerCoverageStats();
    return {
      hydrated: false,
      source: stats.source === 'snapshot' ? 'snapshot' : 'static',
      partnerDocs: 0,
      partnerServiceDocs: 0,
      stats,
    };
  }
}
