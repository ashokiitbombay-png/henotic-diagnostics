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
import {
  isAllergyLocationAlias,
  isBreastLocationAlias,
  isDexaLocationAlias,
  isFertilityLocationAlias,
  isMriLocationAlias,
  isHealthCheckupLocationAlias,
  isLiquidBiopsyLocationAlias,
  isNiptLocationAlias,
  isDiagnosticLocationAlias,
  isDopplerLocationAlias,
  isPathologyLocationAlias,
  isPregnancyLocationAlias,
  isUltrasoundLocationAlias,
  isWesLocationAlias,
} from './canonical-redirects';

export interface WesDoorwayCheck {
  id: string;
  label: string;
  passed: boolean;
  points: number;
  maxPoints: number;
}

export interface WesDoorwayInput {
  geneticTestSlug: string;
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

export interface WesDoorwayResult {
  score: number;
  maxScore: number;
  isIndexable: boolean;
  robots: 'index, follow' | 'noindex, follow';
  reasons: string[];
  checks: WesDoorwayCheck[];
}

const VALID_PIN_RE = /^\d{6}$/;

/**
 * Uniqueness & completeness gate (`isIndexable` calculator) preventing thin/doorway pages
 * across the 4-level Genetic Testing -> Whole Exome Sequencing physical silo.
 */
export function evaluateWesDoorwayGuard(input: WesDoorwayInput): WesDoorwayResult {
  const testSlug = input.geneticTestSlug.toLowerCase();
  const locSlug = input.locationSlug?.toLowerCase() ?? '';
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isWesLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(locSlug && testSlug !== PRIMARY_WES_SLUG);

  if (isAlias) reasons.push(`alias-redirect-slug:${locSlug}`);
  if (isDisallowedVariantLocation) reasons.push(`variant-location-multiplication-blocked:${testSlug}/${locSlug}`);

  // 1. Geo coordinates & PIN code check (or macro-hub PIN coverage)
  const hasValidGeo = input.isMacroHub
    ? (input.coveredPincodeCount ?? 0) >= 5
    : typeof input.latitude === 'number' &&
      typeof input.longitude === 'number' &&
      !Number.isNaN(input.latitude) &&
      !Number.isNaN(input.longitude) &&
      Boolean(input.pincode && VALID_PIN_RE.test(input.pincode));

  // 2. Canonical non-duplicate slug check
  const isCanonicalSlug = !isAlias && !isDisallowedVariantLocation;

  // 3. Verified Haversine hub distance + cold-chain ETA + corridor summary
  const hasVerifiedLogistics =
    Boolean(input.coldChainEta?.trim()) &&
    Boolean(input.corridorSummary?.trim()) &&
    (input.isMacroHub || typeof input.distanceToNearestHubKm === 'number');

  // 4. Complete unique SEO/AEO metadata
  const quickAnswerWords = (input.quickAnswer || '').trim().split(/\s+/).filter(Boolean).length;
  const hasCompleteMetadata =
    Boolean(input.h1?.trim()) &&
    Boolean(input.metaTitle && input.metaTitle.length > 10 && input.metaTitle.length <= 70) &&
    Boolean(input.metaDescription && input.metaDescription.length >= 90) &&
    quickAnswerWords >= 25 &&
    (input.faqCount ?? 0) >= 7;

  // 5. Local graph richness
  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified Cold-Chain Logistics', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-cold-chain-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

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

export interface AllergyDoorwayInput {
  allergyTestSlug: string;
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

/**
 * Uniqueness & completeness gate (`isIndexable` calculator) preventing thin/doorway pages
 * across the 4-level Allergy Testing -> Allergy Blood Test physical silo.
 */
export function evaluateAllergyDoorwayGuard(input: AllergyDoorwayInput): WesDoorwayResult {
  const testSlug = input.allergyTestSlug.toLowerCase();
  const locSlug = input.locationSlug?.toLowerCase() ?? '';
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isAllergyLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(locSlug && testSlug !== PRIMARY_ALLERGY_SLUG);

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
    (input.faqCount ?? 0) >= 7;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified Home Pickup Logistics', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-home-pickup-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface NiptDoorwayInput {
  niptTestSlug: string;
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

/**
 * Uniqueness & completeness gate (`isIndexable` calculator) preventing thin/doorway pages
 * across the 4-level Prenatal Testing -> NIPT Test physical silo.
 */
export function evaluateNiptDoorwayGuard(input: NiptDoorwayInput): WesDoorwayResult {
  const testSlug = input.niptTestSlug.toLowerCase();
  const locSlug = input.locationSlug?.toLowerCase() ?? '';
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isNiptLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(locSlug && testSlug !== PRIMARY_NIPT_SLUG);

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
    (input.faqCount ?? 0) >= 7;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified cfDNA Pickup Logistics', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-cfdna-pickup-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface DexaDoorwayInput {
  dexaScanSlug: string;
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

/**
 * Uniqueness & completeness gate (`isIndexable` calculator) preventing thin/doorway pages
 * across the 4-level Bone Health & DEXA Scan physical silo.
 */
export function evaluateDexaDoorwayGuard(input: DexaDoorwayInput): WesDoorwayResult {
  const testSlug = input.dexaScanSlug.toLowerCase();
  const locSlug = input.locationSlug?.toLowerCase() ?? '';
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isDexaLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(locSlug && testSlug !== PRIMARY_DEXA_SLUG);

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
    (input.faqCount ?? 0) >= 7;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center DEXA Logistics', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-dexa-scanner-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface LiquidBiopsyDoorwayInput {
  liquidBiopsySlug: string;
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

/**
 * Evaluates doorway/thin-content risk for Liquid Biopsy NGS 4-level silo location nodes.
 * Gates indexing strictly to canonical non-alias primary-pillar (`liquid-biopsy-ngs`) pages
 * with verified ambient cfDNA logistics and complete SEO/AEO metadata.
 */
export function evaluateLiquidBiopsyDoorwayGuard(
  input: LiquidBiopsyDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.liquidBiopsySlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isLiquidBiopsyLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(locSlug && testSlug !== PRIMARY_LIQUID_BIOPSY_SLUG);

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
    (input.faqCount ?? 0) >= 7;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified Ambient cfDNA Logistics', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-cfdna-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface HealthCheckupDoorwayInput {
  healthCheckupSlug: string;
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

/**
 * Evaluates doorway/thin-content risk for Health Checkups & Preventive Screening
 * 4-level silo location nodes. Gates indexing strictly to canonical non-alias
 * primary-pillar (`full-body-checkup`) pages with verified home pickup logistics
 * and complete SEO/AEO metadata.
 */
export function evaluateHealthCheckupDoorwayGuard(
  input: HealthCheckupDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.healthCheckupSlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isHealthCheckupLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_HEALTH_CHECKUP_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified Home Pickup Logistics', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-home-pickup-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface UltrasoundDoorwayInput {
  ultrasoundSlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant × locality multiplication across `/services/ultrasound-sonography`.
 */
export function evaluateUltrasoundDoorwayGuard(
  input: UltrasoundDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.ultrasoundSlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isUltrasoundLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_ULTRASOUND_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center Imaging Hub', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-imaging-hub-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface PregnancyDoorwayInput {
  pregnancySlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant × locality multiplication across `/services/pregnancy-fetal-medicine`.
 */
export function evaluatePregnancyDoorwayGuard(
  input: PregnancyDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.pregnancySlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isPregnancyLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_PREGNANCY_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center Fetal Hub', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-fetal-hub-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface DopplerDoorwayInput {
  dopplerSlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant × locality multiplication across `/services/doppler-studies`.
 */
export function evaluateDopplerDoorwayGuard(
  input: DopplerDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.dopplerSlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isDopplerLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_DOPPLER_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center Vascular Hub', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-vascular-hub-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface DiagnosticDoorwayInput {
  diagnosticSlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant × locality multiplication across /services/diagnostic-services.
 */
export function evaluateDiagnosticDoorwayGuard(
  input: DiagnosticDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.diagnosticSlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isDiagnosticLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_DIAGNOSTIC_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified Hybrid Hub & Home Pickup', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-diagnostic-hub-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface PathologyDoorwayInput {
  pathologySlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant x locality multiplication across /services/pathology-lab-tests.
 */
export function evaluatePathologyDoorwayGuard(
  input: PathologyDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.pathologySlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isPathologyLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_PATHOLOGY_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified Cold-Chain Hub & Home Pickup', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface BreastDoorwayInput {
  breastSlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant x locality multiplication across /services/breast-imaging.
 */
export function evaluateBreastDoorwayGuard(
  input: BreastDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.breastSlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isBreastLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_BREAST_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center Female Suite Access', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-breast-suite-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface FertilityDoorwayInput {
  fertilitySlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant x locality multiplication across /services/womens-fertility.
 */
export function evaluateFertilityDoorwayGuard(
  input: FertilityDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.fertilitySlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isFertilityLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_FERTILITY_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center Female Suite Access', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-fertility-suite-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}

export interface MriDoorwayInput {
  mriSlug: string;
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

/**
 * Uniqueness & completeness gate preventing thin/doorway pages and blocking
 * variant x locality multiplication across /services/mri-services.
 */
export function evaluateMriLocationGate(
  input: MriDoorwayInput,
): WesDoorwayResult {
  const testSlug = (input.mriSlug || '').toLowerCase();
  const locSlug = (input.locationSlug || '').toLowerCase();
  const reasons: string[] = [];

  const isAlias = Boolean(locSlug && isMriLocationAlias(locSlug));
  const isDisallowedVariantLocation = Boolean(
    locSlug && testSlug !== PRIMARY_MRI_SLUG,
  );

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
    (input.faqCount ?? 0) >= 6;

  const hasLocalGraphRichness = input.isMacroHub
    ? (input.macroLocalityCount ?? 0) >= 5
    : (input.nearestSiblingCount ?? 0) >= 3 &&
      ((input.microNeighborhoodCount ?? 0) >= 1 ||
        (input.exactPincodePartnersCount ?? 0) >= 1 ||
        (input.nearestSiblingCount ?? 0) >= 5);

  const checks: WesDoorwayCheck[] = [
    { id: 'geo-pin', label: 'Valid Geo & PIN Coverage', passed: hasValidGeo, points: hasValidGeo ? 20 : 0, maxPoints: 20 },
    { id: 'canonical', label: 'Canonical Non-Alias Slug', passed: isCanonicalSlug, points: isCanonicalSlug ? 20 : 0, maxPoints: 20 },
    { id: 'logistics', label: 'Verified In-Center 3.0T MRI Suite Access', passed: hasVerifiedLogistics, points: hasVerifiedLogistics ? 20 : 0, maxPoints: 20 },
    { id: 'metadata', label: 'Complete SEO & AEO Content', passed: hasCompleteMetadata, points: hasCompleteMetadata ? 20 : 0, maxPoints: 20 },
    { id: 'graph', label: 'Internal Sibling / Local Graph', passed: hasLocalGraphRichness, points: hasLocalGraphRichness ? 20 : 0, maxPoints: 20 },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const isIndexable = score >= 80 && !isAlias && !isDisallowedVariantLocation;

  if (!hasValidGeo) reasons.push('missing-valid-geo-or-pin');
  if (!hasVerifiedLogistics) reasons.push('missing-mri-suite-logistics');
  if (!hasCompleteMetadata) reasons.push('incomplete-seo-aeo-metadata');
  if (!hasLocalGraphRichness) reasons.push('thin-local-graph');

  return {
    score,
    maxScore: 100,
    isIndexable,
    robots: isIndexable ? 'index, follow' : 'noindex, follow',
    reasons,
    checks,
  };
}
