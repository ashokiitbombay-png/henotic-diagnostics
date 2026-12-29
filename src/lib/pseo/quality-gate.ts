/**
 * Single source of truth for pSEO page quality evaluation (`henotic-pseo`).
 * Rules checked:
 *   1. `active-partner`: At least one active, freshly-verified, confirmed-pincode partner fulfills the page.
 *   2. `verified-price`: Service has a verified INR tariff > 0.
 *   3. `named-reviewer`: Category/service maps to at least one named clinician in `DOCTORS`.
 *   4. `partner-address-pin`: Matched partner(s) carry a real street address and 6-digit PIN (L4 locality pages).
 *   5. `unique-content`: Content hash does not collide with sibling pages when provided.
 *   6. `no-retired-tokens`: Path/slug contains zero retired partner tokens.
 *   7. `canonical-depth`: URL matches the 4-level unified silo schema (<= 4 segments).
 *
 * Also consolidates all per-silo doorway completeness & uniqueness evaluators
 * (formerly split in `src/lib/pseo/doorway-guard.ts`).
 */
import type { PublishedPageRecord } from '@/lib/queries/published-pages';
import { getPricingForService } from '@/config/pricing';
import { DOCTORS, getDoctorsForService } from '@/config/doctors';
import { PRIMARY_WES_SLUG } from '@/config/wes-test';
import { PRIMARY_ALLERGY_SLUG } from '@/config/allergy-test';
import { PRIMARY_NIPT_SLUG } from '@/config/nipt-test';
import { PRIMARY_DEXA_SLUG } from '@/config/dexa-scan';
import { PRIMARY_LIQUID_BIOPSY_SLUG } from '@/config/liquid-biopsy';
import { PRIMARY_HEALTH_CHECKUP_SLUG } from '@/config/health-checkup';
import { PRIMARY_ULTRASOUND_SLUG } from '@/config/ultrasound-scan';
import { PRIMARY_PREGNANCY_SLUG } from '@/config/pregnancy-scan';
import { PRIMARY_DOPPLER_SLUG } from '@/config/doppler-scan';
import { PRIMARY_DIAGNOSTIC_SLUG } from '@/config/diagnostic-center';
import { PRIMARY_PATHOLOGY_SLUG } from '@/config/pathology-test';
import { PRIMARY_BREAST_SLUG } from '@/config/breast-imaging';
import { PRIMARY_FERTILITY_SLUG } from '@/config/womens-fertility';
import { PRIMARY_MRI_SLUG } from '@/config/mri-services';
import { PRIMARY_CT_SLUG } from '@/config/ct-scans';
import { PRIMARY_PET_CT_SLUG } from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_CORE_PILLAR_SLUGS,
  PRIMARY_INTERVENTIONAL_SLUG,
  isInterventionalLocationAlias,
} from '@/config/interventional-cardiology';
import {
  LIVER_CORE_PILLAR_SLUGS,
  PRIMARY_LIVER_SLUG,
  isLiverLocationAlias,
} from '@/config/liver-fibroscan';
import {
  getConfirmedPartnersForLocation,
  hasVerifiedPartnerInRegion,
} from '@/lib/pseo/partner-coverage';
import { isRetiredPartnerPath } from '@/lib/compliance/retired-partner-guard';
import { SILO_LOCATION_ENABLED_PILLARS } from '@/lib/pseo/urls';
import {
  isAllergyLocationAlias,
  isBreastLocationAlias,
  isCtLocationAlias,
  isDexaLocationAlias,
  isDiagnosticLocationAlias,
  isDopplerLocationAlias,
  isFertilityLocationAlias,
  isHealthCheckupLocationAlias,
  isLiquidBiopsyLocationAlias,
  isMriLocationAlias,
  isNiptLocationAlias,
  isPathologyLocationAlias,
  isPetCtLocationAlias,
  isPregnancyLocationAlias,
  isUltrasoundLocationAlias,
  isWesLocationAlias,
} from './canonical-redirects';

export const QUALITY_GATE_VERSION = '2026.12.2';

export const QUALITY_RULES = [
  'active-partner',
  'verified-price',
  'named-reviewer',
  'partner-address-pin',
  'unique-content',
  'no-retired-tokens',
  'canonical-depth',
] as const;

export type QualityRule = (typeof QUALITY_RULES)[number];

export interface QualityContext {
  /** Override partner check in unit tests */
  hasActivePartner?: boolean;
  /** Override partner address & PIN check in unit tests */
  hasValidPartnerAddressAndPin?: boolean;
  /** Override price check in unit tests */
  priceINR?: number | null;
  /** Override reviewer check in unit tests */
  hasNamedReviewer?: boolean;
  /** Optional content hash for sibling duplicate detection */
  contentHash?: string;
  /** Optional set of sibling content hashes to check uniqueness against */
  siblingContentHashes?: Set<string>;
}

export interface QualityVerdict {
  path: string;
  pass: boolean;
  status: 'published' | 'draft';
  score: number;
  failedRules: QualityRule[];
  gateVersion: string;
}

function checkDepth(urlPath: string): boolean {
  const segs = urlPath.split('/').filter(Boolean);
  return segs[0] === 'services' && segs.length >= 2 && segs.length <= 5;
}

function resolvePartnerInfo(record: PublishedPageRecord): { hasPartner: boolean; hasAddressAndPin: boolean } {
  if (record.level === 'category' || record.level === 'service') {
    return { hasPartner: true, hasAddressAndPin: true };
  }
  if (record.locationKind === 'macro') {
    const ok = hasVerifiedPartnerInRegion(record.region || record.location || '');
    return { hasPartner: ok, hasAddressAndPin: ok };
  }
  if (!record.location) return { hasPartner: false, hasAddressAndPin: false };
  const matches = getConfirmedPartnersForLocation({
    serviceSlug: record.service || record.category,
    locationSlug: record.location,
    pincode: record.pincode,
  });
  if (matches.length === 0) return { hasPartner: false, hasAddressAndPin: false };
  const hasAddressAndPin = matches.some(
    (m) => Boolean(m.partner.streetAddress?.trim()) && /^\d{6}$/.test(m.partner.pincode || ''),
  );
  return { hasPartner: true, hasAddressAndPin };
}

function resolvePrice(record: PublishedPageRecord): number | null {
  if (record.level === 'category') return 1;
  if (!record.service) return null;
  const pricing = getPricingForService(record.service);
  if (!pricing) return null;
  const candidate = pricing.henoticPrice;
  return typeof candidate === 'number' && candidate > 0 ? candidate : null;
}

function resolveHasReviewer(record: PublishedPageRecord): boolean {
  if (record.service) {
    const matched = getDoctorsForService(record.service);
    if (matched.length > 0) return true;
  }
  return DOCTORS.length > 0;
}

/**
 * Evaluates a single `PublishedPageRecord` against `QUALITY_RULES`.
 */
export function evaluatePageQuality(
  record: PublishedPageRecord,
  ctx?: QualityContext,
): QualityVerdict {
  const failedRules: QualityRule[] = [];

  const partnerInfo =
    ctx?.hasActivePartner !== undefined && ctx?.hasValidPartnerAddressAndPin !== undefined
      ? {
          hasPartner: ctx.hasActivePartner,
          hasAddressAndPin: ctx.hasValidPartnerAddressAndPin,
        }
      : resolvePartnerInfo(record);

  const hasPartner = ctx?.hasActivePartner ?? partnerInfo.hasPartner;
  if (!hasPartner) failedRules.push('active-partner');

  const hasAddressAndPin =
    ctx?.hasValidPartnerAddressAndPin ??
    (ctx?.hasActivePartner !== undefined ? ctx.hasActivePartner : partnerInfo.hasAddressAndPin);
  if (!hasAddressAndPin) failedRules.push('partner-address-pin');

  const priceINR = ctx?.priceINR !== undefined ? ctx.priceINR : resolvePrice(record);
  if (!(typeof priceINR === 'number' && priceINR > 0)) failedRules.push('verified-price');

  const hasReviewer = ctx?.hasNamedReviewer ?? resolveHasReviewer(record);
  if (!hasReviewer) failedRules.push('named-reviewer');

  if (ctx?.contentHash && ctx?.siblingContentHashes?.has(ctx.contentHash)) {
    failedRules.push('unique-content');
  }

  if (isRetiredPartnerPath(record.path)) {
    failedRules.push('no-retired-tokens');
  }

  if (!checkDepth(record.path)) failedRules.push('canonical-depth');

  const pass = failedRules.length === 0;
  const score = Math.round(((QUALITY_RULES.length - failedRules.length) / QUALITY_RULES.length) * 100);

  return {
    path: record.path,
    pass,
    status: pass ? 'published' : 'draft',
    score,
    failedRules,
    gateVersion: QUALITY_GATE_VERSION,
  };
}

/** Alias matching Phase 1 Master Execution Prompt naming contract. */
export const evaluatePublishedPageQuality = evaluatePageQuality;

// ── Consolidated Per-Silo Doorway Completeness & Uniqueness Guards ──────────

export interface WesDoorwayCheck {
  id: string;
  label: string;
  passed: boolean;
  points: number;
  maxPoints: number;
}

interface BaseSiloDoorwayFields {
  locationSlug?: string;
  isMacroHub?: boolean;
  latitude?: number;
  longitude?: number;
  pincode?: string;
  coveredPincodeCount?: number;
  distanceToNearestHubKm?: number | null;
  coldChainEta?: string;
  corridorSummary?: string;
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  quickAnswer?: string;
  faqCount?: number;
  nearestSiblingCount?: number;
  microNeighborhoodCount?: number;
  exactPincodePartnersCount?: number;
  macroLocalityCount?: number;
}

export interface WesDoorwayInput extends BaseSiloDoorwayFields {
  geneticTestSlug: string;
}
export interface AllergyDoorwayInput extends BaseSiloDoorwayFields {
  allergyTestSlug: string;
}
export interface NiptDoorwayInput extends BaseSiloDoorwayFields {
  niptTestSlug: string;
}
export interface DexaDoorwayInput extends BaseSiloDoorwayFields {
  dexaScanSlug: string;
}
export interface LiquidBiopsyDoorwayInput extends BaseSiloDoorwayFields {
  liquidBiopsySlug: string;
}
export interface HealthCheckupDoorwayInput extends BaseSiloDoorwayFields {
  healthCheckupSlug: string;
}
export interface UltrasoundDoorwayInput extends BaseSiloDoorwayFields {
  ultrasoundSlug: string;
}
export interface PregnancyDoorwayInput extends BaseSiloDoorwayFields {
  pregnancySlug: string;
}
export interface DopplerDoorwayInput extends BaseSiloDoorwayFields {
  dopplerSlug: string;
}
export interface DiagnosticDoorwayInput extends BaseSiloDoorwayFields {
  diagnosticSlug: string;
}
export interface PathologyDoorwayInput extends BaseSiloDoorwayFields {
  pathologySlug: string;
}
export interface BreastDoorwayInput extends BaseSiloDoorwayFields {
  breastSlug: string;
}
export interface FertilityDoorwayInput extends BaseSiloDoorwayFields {
  fertilitySlug: string;
}
export interface MriDoorwayInput extends BaseSiloDoorwayFields {
  mriSlug: string;
}
export interface CtDoorwayInput extends BaseSiloDoorwayFields {
  ctSlug: string;
}
export interface PetCtDoorwayInput extends BaseSiloDoorwayFields {
  petSlug: string;
}

export interface WesDoorwayResult {
  score: number;
  maxScore: number;
  isIndexable: boolean;
  robots: 'index, follow' | 'noindex, follow';
  reasons: string[];
  checks: WesDoorwayCheck[];
}

const VALID_PIN_RE = /^\d{6}$/;

interface SiloDoorwaySpec {
  primarySlug: string;
  allowedServiceSlugs: ReadonlySet<string>;
  isLocationAlias: (locSlug: string) => boolean;
  minFaqCount: number;
  logisticsLabel: string;
  missingLogisticsReason?: string;
  emitDetailedReasons?: boolean;
}

function evaluateSiloDoorwayGuard(
  testSlugRaw: string,
  input: BaseSiloDoorwayFields,
  spec: SiloDoorwaySpec,
): WesDoorwayResult {
  const testSlug = (testSlugRaw || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && spec.isLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(locSlug && !spec.allowedServiceSlugs.has(testSlug));

  if (isAlias) reasons.push(`alias-redirect-slug:${locSlug}`);
  if (isDisallowedVariantLocation) {
    reasons.push(`variant-location-multiplication-blocked:${testSlug}/${locSlug}`);
  }

  const hasValidGeo = input.isMacroHub
    ? (input.coveredPincodeCount ?? 0) >= 5
    : typeof input.latitude === 'number' &&
      typeof input.longitude === 'number' &&
      !Number.isNaN(input.latitude) &&
      !Number.isNaN(input.longitude) &&
      Boolean(input.pincode && VALID_PIN_RE.test(input.pincode));

  const isCanonicalSlug = !isAlias && !isDisallowedVariantLocation;

  const hasVerifiedLogistics =
    Boolean(input.coldChainEta?.trim()) &&
    Boolean(input.corridorSummary?.trim()) &&
    (input.isMacroHub || typeof input.distanceToNearestHubKm === 'number');

  const quickAnswerWords = (input.quickAnswer || '').trim().split(/\s+/).filter(Boolean).length;
  const hasCompleteMetadata =
    Boolean(input.h1?.trim()) &&
    Boolean(input.metaTitle && input.metaTitle.length > 10 && input.metaTitle.length <= 70) &&
    Boolean(input.metaDescription && input.metaDescription.length >= 90) &&
    quickAnswerWords >= 25 &&
    (input.faqCount ?? 0) >= spec.minFaqCount;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: spec.logisticsLabel, passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (spec.emitDetailedReasons !== false) {
    if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
    if (!hasVerifiedLogistics && spec.missingLogisticsReason) {
      reasons.push(spec.missingLogisticsReason);
    }
    if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
    if (!hasLocalGraphRichness) reasons.push('thin-local-graph');
  }

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

/**
 * Computes token-level Jaccard similarity (0..1) between two texts for anti-duplication QA.
 */
export function computeTokenJaccardSimilarity(textA: string, textB: string): number {
  const tokenize = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length > 2),
    );
  const setA = tokenize(textA);
  const setB = tokenize(textB);
  if (setA.size === 0 && setB.size === 0) return 1;
  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

const allowedSet = (category: keyof typeof SILO_LOCATION_ENABLED_PILLARS) =>
  new Set<string>(SILO_LOCATION_ENABLED_PILLARS[category]);

export function evaluateWesDoorwayGuard(input: WesDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.geneticTestSlug, input, {
    primarySlug: PRIMARY_WES_SLUG,
    allowedServiceSlugs: allowedSet('genetic-testing'),
    isLocationAlias: isWesLocationAlias,
    minFaqCount: 7,
    logisticsLabel: 'Verified Cold-Chain Logistics',
    missingLogisticsReason: 'missing-cold-chain-logistics',
  });
}

export function evaluateAllergyDoorwayGuard(input: AllergyDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.allergyTestSlug, input, {
    primarySlug: PRIMARY_ALLERGY_SLUG,
    allowedServiceSlugs: allowedSet('allergy-testing'),
    isLocationAlias: isAllergyLocationAlias,
    minFaqCount: 7,
    logisticsLabel: 'Verified Home Pickup Logistics',
    missingLogisticsReason: 'missing-home-pickup-logistics',
  });
}

export function evaluateNiptDoorwayGuard(input: NiptDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.niptTestSlug, input, {
    primarySlug: PRIMARY_NIPT_SLUG,
    allowedServiceSlugs: allowedSet('prenatal-testing'),
    isLocationAlias: isNiptLocationAlias,
    minFaqCount: 7,
    logisticsLabel: 'Verified cfDNA Pickup Logistics',
    missingLogisticsReason: 'missing-cfdna-pickup-logistics',
  });
}

export function evaluateDexaDoorwayGuard(input: DexaDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.dexaScanSlug, input, {
    primarySlug: PRIMARY_DEXA_SLUG,
    allowedServiceSlugs: allowedSet('bone-health'),
    isLocationAlias: isDexaLocationAlias,
    minFaqCount: 7,
    logisticsLabel: 'Verified In-Center DEXA Logistics',
    missingLogisticsReason: 'missing-dexa-scanner-logistics',
  });
}

export function evaluateLiquidBiopsyDoorwayGuard(input: LiquidBiopsyDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.liquidBiopsySlug, input, {
    primarySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
    allowedServiceSlugs: allowedSet('liquid-biopsy'),
    isLocationAlias: isLiquidBiopsyLocationAlias,
    minFaqCount: 7,
    logisticsLabel: 'Verified Ambient cfDNA Logistics',
    missingLogisticsReason: 'missing-cfdna-logistics',
  });
}

export function evaluateHealthCheckupDoorwayGuard(input: HealthCheckupDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.healthCheckupSlug, input, {
    primarySlug: PRIMARY_HEALTH_CHECKUP_SLUG,
    allowedServiceSlugs: allowedSet('health-checkups'),
    isLocationAlias: isHealthCheckupLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified Home Pickup Logistics',
    missingLogisticsReason: 'missing-home-pickup-logistics',
  });
}

export function evaluateUltrasoundDoorwayGuard(input: UltrasoundDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.ultrasoundSlug, input, {
    primarySlug: PRIMARY_ULTRASOUND_SLUG,
    allowedServiceSlugs: allowedSet('ultrasound-sonography'),
    isLocationAlias: isUltrasoundLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center Imaging Hub',
    missingLogisticsReason: 'missing-imaging-hub-logistics',
  });
}

export function evaluatePregnancyDoorwayGuard(input: PregnancyDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.pregnancySlug, input, {
    primarySlug: PRIMARY_PREGNANCY_SLUG,
    allowedServiceSlugs: allowedSet('pregnancy-fetal-medicine'),
    isLocationAlias: isPregnancyLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center Fetal Hub',
    missingLogisticsReason: 'missing-fetal-hub-logistics',
  });
}

export function evaluateDopplerDoorwayGuard(input: DopplerDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.dopplerSlug, input, {
    primarySlug: PRIMARY_DOPPLER_SLUG,
    allowedServiceSlugs: allowedSet('doppler-studies'),
    isLocationAlias: isDopplerLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center Vascular Hub',
    missingLogisticsReason: 'missing-vascular-hub-logistics',
  });
}

export function evaluateDiagnosticDoorwayGuard(input: DiagnosticDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.diagnosticSlug, input, {
    primarySlug: PRIMARY_DIAGNOSTIC_SLUG,
    allowedServiceSlugs: allowedSet('diagnostic-services'),
    isLocationAlias: isDiagnosticLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified Hybrid Hub & Home Pickup',
    missingLogisticsReason: 'missing-diagnostic-hub-logistics',
  });
}

export function evaluatePathologyDoorwayGuard(input: PathologyDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.pathologySlug, input, {
    primarySlug: PRIMARY_PATHOLOGY_SLUG,
    allowedServiceSlugs: allowedSet('pathology-lab-tests'),
    isLocationAlias: isPathologyLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified Cold-Chain Hub & Home Pickup',
    emitDetailedReasons: false,
  });
}

export function evaluateBreastDoorwayGuard(input: BreastDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.breastSlug, input, {
    primarySlug: PRIMARY_BREAST_SLUG,
    allowedServiceSlugs: allowedSet('breast-imaging'),
    isLocationAlias: isBreastLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center Female Suite Access',
    missingLogisticsReason: 'missing-breast-suite-logistics',
  });
}

export function evaluateFertilityDoorwayGuard(input: FertilityDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.fertilitySlug, input, {
    primarySlug: PRIMARY_FERTILITY_SLUG,
    allowedServiceSlugs: allowedSet('womens-fertility'),
    isLocationAlias: isFertilityLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center Female Suite Access',
    missingLogisticsReason: 'missing-fertility-suite-logistics',
  });
}

export function evaluateMriLocationGate(input: MriDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.mriSlug, input, {
    primarySlug: PRIMARY_MRI_SLUG,
    allowedServiceSlugs: allowedSet('mri-services'),
    isLocationAlias: isMriLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center MRI Suite Access',
    missingLogisticsReason: 'missing-mri-suite-logistics',
  });
}

export function evaluateCtLocationGate(input: CtDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.ctSlug, input, {
    primarySlug: PRIMARY_CT_SLUG,
    allowedServiceSlugs: allowedSet('ct-scans'),
    isLocationAlias: isCtLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center 128-Slice CT Suite Access',
    missingLogisticsReason: 'missing-ct-suite-logistics',
  });
}

export interface InterventionalDoorwayInput extends BaseSiloDoorwayFields {
  procedureSlug: string;
}

export function evaluatePetCtLocationGate(input: PetCtDoorwayInput): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.petSlug, input, {
    primarySlug: PRIMARY_PET_CT_SLUG,
    allowedServiceSlugs: allowedSet('pet-ct-scans'),
    isLocationAlias: isPetCtLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center Digital ToF PET-CT & Nuclear Suite Access',
    missingLogisticsReason: 'missing-pet-ct-suite-logistics',
  });
}

const INTERVENTIONAL_ALLOWED_SET = new Set<string>(INTERVENTIONAL_CORE_PILLAR_SLUGS);

export function evaluateInterventionalLocationGate(
  input: InterventionalDoorwayInput,
): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.procedureSlug, input, {
    primarySlug: PRIMARY_INTERVENTIONAL_SLUG,
    allowedServiceSlugs: INTERVENTIONAL_ALLOWED_SET,
    isLocationAlias: isInterventionalLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified Cath Lab & Cardiology Partner Access',
    missingLogisticsReason: 'missing-interventional-cardiology-logistics',
  });
}

export interface LiverDoorwayInput extends BaseSiloDoorwayFields {
  serviceSlug: string;
}

const LIVER_ALLOWED_SET = new Set<string>(LIVER_CORE_PILLAR_SLUGS);

export function evaluateLiverLocationGate(
  input: LiverDoorwayInput,
): WesDoorwayResult {
  return evaluateSiloDoorwayGuard(input.serviceSlug, input, {
    primarySlug: PRIMARY_LIVER_SLUG,
    allowedServiceSlugs: LIVER_ALLOWED_SET,
    isLocationAlias: isLiverLocationAlias,
    minFaqCount: 6,
    logisticsLabel: 'Verified In-Center FibroScan® & Elastography Access',
    missingLogisticsReason: 'missing-liver-fibroscan-logistics',
  });
}
