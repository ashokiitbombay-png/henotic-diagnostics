import {
  PRIMARY_WES_SLUG,
  WES_LOCATION_ALIASES,
  isWesPillarSlug,
} from '@/config/wes-test';
import {
  ALLERGY_LOCATION_ALIASES,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  isAllergyPillarSlug,
} from '@/config/allergy-test';
import {
  NIPT_LOCATION_ALIASES,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  isNiptPillarSlug,
} from '@/config/nipt-test';
import {
  DEXA_LOCATION_ALIASES,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  isDexaPillarSlug,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_LOCATION_ALIASES,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  isLiquidBiopsyPillarSlug,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_LOCATION_ALIASES,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  isHealthCheckupPillarSlug,
} from '@/config/health-checkup';
import {
  ULTRASOUND_LOCATION_ALIASES,
  ULTRASOUND_SILO_BASE_PATH,
  PRIMARY_ULTRASOUND_SLUG,
  isUltrasoundPillarSlug,
} from '@/config/ultrasound-scan';
import {
  PREGNANCY_LOCATION_ALIASES,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  isPregnancyPillarSlug,
} from '@/config/pregnancy-scan';
import {
  DOPPLER_LOCATION_ALIASES,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  isDopplerPillarSlug,
} from '@/config/doppler-scan';
import {
  DIAGNOSTIC_LOCATION_ALIASES,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  isDiagnosticPillarSlug,
} from '@/config/diagnostic-center';
import {
  PATHOLOGY_LOCATION_ALIASES,
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  isPathologyPillarSlug,
} from '@/config/pathology-test';
import {
  BREAST_LOCATION_ALIASES,
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  isBreastPillarSlug,
} from '@/config/breast-imaging';
import {
  FERTILITY_REGION_ALIAS_MAP,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  isFertilityPillarSlug,
} from '@/config/womens-fertility';
import {
  MRI_LEGACY_REDIRECT_MAP,
  MRI_REGION_ALIASES,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  isMriPillarSlug,
} from '@/config/mri-services';
import {
  CT_LEGACY_REDIRECT_MAP,
  CT_REGION_ALIASES,
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  isCtPillarSlug,
} from '@/config/ct-scans';
import {
  PET_CT_LEGACY_REDIRECT_MAP,
  PET_CT_REGION_ALIASES,
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  isPetCtPillarSlug,
} from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_REGION_ALIASES,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  isInterventionalPillarSlug,
} from '@/config/interventional-cardiology';

export {
  ALLERGY_SILO_BASE_PATH,
  NIPT_SILO_BASE_PATH,
  DEXA_SILO_BASE_PATH,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  ULTRASOUND_SILO_BASE_PATH,
  PREGNANCY_SILO_BASE_PATH,
  DOPPLER_SILO_BASE_PATH,
  DIAGNOSTIC_SILO_BASE_PATH,
  PATHOLOGY_SILO_BASE_PATH,
  BREAST_SILO_BASE_PATH,
  MRI_SILO_BASE_PATH,
  CT_SILO_BASE_PATH,
  PET_CT_SILO_BASE_PATH,
  INTERVENTIONAL_SILO_BASE_PATH,
};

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

/**
 * Canonical 301 redirect rules for the Allergy Testing 4-level physical silo.
 */
export const ALLERGY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(ALLERGY_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${alias}`,
  destination: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalAllergyLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return ALLERGY_LOCATION_ALIASES[s] ?? s;
}

export function isAllergyLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in ALLERGY_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Allergy Testing physical silo.
 */
export function resolveAllergySiloCanonical(
  allergyTestSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!allergyTestSlug) {
    return { canonicalUrl: `${origin}${ALLERGY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = allergyTestSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${ALLERGY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isAllergyLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalAllergyLocationSlug(rawLoc);
    const dest = `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${ALLERGY_SILO_BASE_PATH}/${isAllergyPillarSlug(testSlug) ? testSlug : PRIMARY_ALLERGY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the NIPT & Prenatal Testing 4-level physical silo.
 */
export const NIPT_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(NIPT_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${alias}`,
  destination: `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalNiptLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return NIPT_LOCATION_ALIASES[s] ?? s;
}

export function isNiptLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in NIPT_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level NIPT & Prenatal Testing physical silo.
 */
export function resolveNiptSiloCanonical(
  niptTestSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!niptTestSlug) {
    return { canonicalUrl: `${origin}${NIPT_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = niptTestSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${NIPT_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isNiptLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalNiptLocationSlug(rawLoc);
    const dest = `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${NIPT_SILO_BASE_PATH}/${isNiptPillarSlug(testSlug) ? testSlug : PRIMARY_NIPT_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Bone Health & DEXA 4-level physical silo.
 */
export const DEXA_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(DEXA_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${alias}`,
  destination: `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalDexaLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return DEXA_LOCATION_ALIASES[s] ?? s;
}

export function isDexaLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in DEXA_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Bone Health & DEXA physical silo.
 */
export function resolveDexaSiloCanonical(
  dexaScanSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!dexaScanSlug) {
    return { canonicalUrl: `${origin}${DEXA_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = dexaScanSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${DEXA_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isDexaLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalDexaLocationSlug(rawLoc);
    const dest = `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${DEXA_SILO_BASE_PATH}/${isDexaPillarSlug(testSlug) ? testSlug : PRIMARY_DEXA_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Liquid Biopsy NGS 4-level physical silo.
 */
export const LIQUID_BIOPSY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(LIQUID_BIOPSY_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${alias}`,
  destination: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalLiquidBiopsyLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return LIQUID_BIOPSY_LOCATION_ALIASES[s] ?? s;
}

export function isLiquidBiopsyLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in LIQUID_BIOPSY_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Liquid Biopsy NGS physical silo.
 */
export function resolveLiquidBiopsySiloCanonical(
  liquidBiopsySlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!liquidBiopsySlug) {
    return { canonicalUrl: `${origin}${LIQUID_BIOPSY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = liquidBiopsySlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${LIQUID_BIOPSY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isLiquidBiopsyLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalLiquidBiopsyLocationSlug(rawLoc);
    const dest = `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${LIQUID_BIOPSY_SILO_BASE_PATH}/${isLiquidBiopsyPillarSlug(testSlug) ? testSlug : PRIMARY_LIQUID_BIOPSY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Health Checkups & Preventive Screening 4-level physical silo.
 */
export const HEALTH_CHECKUP_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(HEALTH_CHECKUP_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${alias}`,
  destination: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalHealthCheckupLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return HEALTH_CHECKUP_LOCATION_ALIASES[s] ?? s;
}

export function isHealthCheckupLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in HEALTH_CHECKUP_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Health Checkup physical silo.
 */
export function resolveHealthCheckupSiloCanonical(
  healthCheckupSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!healthCheckupSlug) {
    return { canonicalUrl: `${origin}${HEALTH_CHECKUP_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = healthCheckupSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${HEALTH_CHECKUP_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isHealthCheckupLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalHealthCheckupLocationSlug(rawLoc);
    const dest = `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${HEALTH_CHECKUP_SILO_BASE_PATH}/${isHealthCheckupPillarSlug(testSlug) ? testSlug : PRIMARY_HEALTH_CHECKUP_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Ultrasound & Sonography 4-level physical silo.
 */
export const ULTRASOUND_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(ULTRASOUND_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${alias}`,
  destination: `${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalUltrasoundLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return ULTRASOUND_LOCATION_ALIASES[s] ?? s;
}

export function isUltrasoundLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in ULTRASOUND_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Ultrasound & Sonography physical silo.
 */
export function resolveUltrasoundSiloCanonical(
  ultrasoundSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!ultrasoundSlug) {
    return { canonicalUrl: `${origin}${ULTRASOUND_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = ultrasoundSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${ULTRASOUND_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isUltrasoundLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalUltrasoundLocationSlug(rawLoc);
    const dest = `${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${ULTRASOUND_SILO_BASE_PATH}/${isUltrasoundPillarSlug(testSlug) ? testSlug : PRIMARY_ULTRASOUND_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Pregnancy & Fetal Medicine 4-level physical silo.
 */
export const PREGNANCY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(PREGNANCY_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${alias}`,
  destination: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalPregnancyLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return PREGNANCY_LOCATION_ALIASES[s] ?? s;
}

export function isPregnancyLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in PREGNANCY_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Pregnancy & Fetal Medicine physical silo.
 */
export function resolvePregnancySiloCanonical(
  pregnancySlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!pregnancySlug) {
    return { canonicalUrl: `${origin}${PREGNANCY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = pregnancySlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${PREGNANCY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isPregnancyLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalPregnancyLocationSlug(rawLoc);
    const dest = `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${PREGNANCY_SILO_BASE_PATH}/${isPregnancyPillarSlug(testSlug) ? testSlug : PRIMARY_PREGNANCY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Doppler Studies 4-level physical silo.
 */
export const DOPPLER_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(DOPPLER_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${alias}`,
  destination: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalDopplerLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return DOPPLER_LOCATION_ALIASES[s] ?? s;
}

export function isDopplerLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in DOPPLER_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Doppler Studies physical silo.
 */
export function resolveDopplerSiloCanonical(
  dopplerSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!dopplerSlug) {
    return { canonicalUrl: `${origin}${DOPPLER_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = dopplerSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${DOPPLER_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isDopplerLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalDopplerLocationSlug(rawLoc);
    const dest = `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${DOPPLER_SILO_BASE_PATH}/${isDopplerPillarSlug(testSlug) ? testSlug : PRIMARY_DOPPLER_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Diagnostic Services 4-level physical silo.
 */
export const DIAGNOSTIC_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(DIAGNOSTIC_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${alias}`,
  destination: `${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalDiagnosticLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return DIAGNOSTIC_LOCATION_ALIASES[s] ?? s;
}

export function isDiagnosticLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in DIAGNOSTIC_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Diagnostic Services physical silo.
 */
export function resolveDiagnosticSiloCanonical(
  diagnosticSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!diagnosticSlug) {
    return { canonicalUrl: `${origin}${DIAGNOSTIC_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = diagnosticSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${DIAGNOSTIC_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isDiagnosticLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalDiagnosticLocationSlug(rawLoc);
    const dest = `${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${DIAGNOSTIC_SILO_BASE_PATH}/${isDiagnosticPillarSlug(testSlug) ? testSlug : PRIMARY_DIAGNOSTIC_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Pathology & Lab Tests 4-level physical silo.
 */
export const PATHOLOGY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(PATHOLOGY_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${alias}`,
  destination: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalPathologyLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return PATHOLOGY_LOCATION_ALIASES[s] ?? s;
}

export function isPathologyLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in PATHOLOGY_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Pathology & Lab Tests physical silo.
 */
export function resolvePathologySiloCanonical(
  pathologySlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!pathologySlug) {
    return { canonicalUrl: `${origin}${PATHOLOGY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = pathologySlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${PATHOLOGY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isPathologyLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalPathologyLocationSlug(rawLoc);
    const dest = `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${PATHOLOGY_SILO_BASE_PATH}/${isPathologyPillarSlug(testSlug) ? testSlug : PRIMARY_PATHOLOGY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Breast Imaging 4-level physical silo.
 */
export const BREAST_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(BREAST_LOCATION_ALIASES).map(([alias, canonical]) => ({
  source: `${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${alias}`,
  destination: `${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalBreastLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return BREAST_LOCATION_ALIASES[s] ?? s;
}

export function isBreastLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in BREAST_LOCATION_ALIASES;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Breast Imaging physical silo.
 */
export function resolveBreastSiloCanonical(
  breastSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!breastSlug) {
    return { canonicalUrl: `${origin}${BREAST_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = breastSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${BREAST_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isBreastLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalBreastLocationSlug(rawLoc);
    const dest = `${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${BREAST_SILO_BASE_PATH}/${isBreastPillarSlug(testSlug) ? testSlug : PRIMARY_BREAST_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the Women's Health & Fertility 4-level physical silo.
 */
export const FERTILITY_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(FERTILITY_REGION_ALIAS_MAP).map(([alias, canonical]) => ({
  source: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${alias}`,
  destination: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalFertilityLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return FERTILITY_REGION_ALIAS_MAP[s] ?? s;
}

export function isFertilityLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in FERTILITY_REGION_ALIAS_MAP;
}

/**
 * Resolves the canonical URL for any route inside the 4-level Women's Health & Fertility physical silo.
 */
export function resolveFertilitySiloCanonical(
  fertilitySlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!fertilitySlug) {
    return { canonicalUrl: `${origin}${FERTILITY_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = fertilitySlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${FERTILITY_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isFertilityLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalFertilityLocationSlug(rawLoc);
    const dest = `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${FERTILITY_SILO_BASE_PATH}/${isFertilityPillarSlug(testSlug) ? testSlug : PRIMARY_FERTILITY_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 redirect rules for the MRI Services 4-level physical silo.
 */
export const MRI_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(MRI_REGION_ALIASES).map(([alias, canonical]) => ({
  source: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${alias}`,
  destination: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalMriLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return MRI_REGION_ALIASES[s] ?? s;
}

export function isMriLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in MRI_REGION_ALIASES;
}

export function resolveLegacyMriRedirect(oldSlug: string): string | null {
  return MRI_LEGACY_REDIRECT_MAP[oldSlug.toLowerCase()] ?? null;
}

export function resolveMriLocationRedirect(locationSlug: string): string | null {
  const s = locationSlug.toLowerCase();
  if (s in MRI_REGION_ALIASES) {
    return `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${MRI_REGION_ALIASES[s]}`;
  }
  return null;
}

/**
 * Resolves the canonical URL for any route inside the 4-level MRI Services physical silo.
 */
export function resolveMriSiloCanonical(
  mriSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!mriSlug) {
    return { canonicalUrl: `${origin}${MRI_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = mriSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${MRI_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isMriLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalMriLocationSlug(rawLoc);
    const dest = `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${MRI_SILO_BASE_PATH}/${isMriPillarSlug(testSlug) ? testSlug : PRIMARY_MRI_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 helpers for the CT Scan Services 5-level physical silo.
 */
export const CT_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(CT_REGION_ALIASES).map(([alias, canonical]) => ({
  source: `${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${alias}`,
  destination: `${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalCtLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return CT_REGION_ALIASES[s] ?? s;
}

export function isCtLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in CT_REGION_ALIASES;
}

export function resolveLegacyCtRedirect(oldSlug: string): string | null {
  return CT_LEGACY_REDIRECT_MAP[oldSlug.toLowerCase()] ?? null;
}

export function resolveCtSiloCanonical(
  ctSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!ctSlug) {
    return { canonicalUrl: `${origin}${CT_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = ctSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${CT_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isCtLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalCtLocationSlug(rawLoc);
    const dest = `${CT_SILO_BASE_PATH}/${isCtPillarSlug(testSlug) ? testSlug : PRIMARY_CT_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${CT_SILO_BASE_PATH}/${isCtPillarSlug(testSlug) ? testSlug : PRIMARY_CT_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 helpers for the PET CT & Nuclear Medicine 5-level physical silo.
 */
export const PET_CT_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(PET_CT_REGION_ALIASES).map(([alias, canonical]) => ({
  source: `${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${alias}`,
  destination: `${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalPetCtLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return PET_CT_REGION_ALIASES[s] ?? s;
}

export function isPetCtLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in PET_CT_REGION_ALIASES;
}

export function resolveLegacyPetCtRedirect(oldSlug: string): string | null {
  return PET_CT_LEGACY_REDIRECT_MAP[oldSlug.toLowerCase()] ?? null;
}

export function resolvePetCtSiloCanonical(
  petSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!petSlug) {
    return { canonicalUrl: `${origin}${PET_CT_SILO_BASE_PATH}`, redirectTo: null };
  }

  const testSlug = petSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${PET_CT_SILO_BASE_PATH}/${testSlug}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isPetCtLocationAlias(rawLoc)) {
    const canonicalLoc = getCanonicalPetCtLocationSlug(rawLoc);
    const dest = `${PET_CT_SILO_BASE_PATH}/${isPetCtPillarSlug(testSlug) ? testSlug : PRIMARY_PET_CT_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${PET_CT_SILO_BASE_PATH}/${isPetCtPillarSlug(testSlug) ? testSlug : PRIMARY_PET_CT_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}

/**
 * Canonical 301 helpers for the nested Interventional Cardiology silo.
 */
export const INTERVENTIONAL_SILO_LOCATION_REDIRECTS: Array<{
  source: string;
  destination: string;
  statusCode: 301;
}> = Object.entries(INTERVENTIONAL_REGION_ALIASES).map(([alias, canonical]) => ({
  source: `${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${alias}`,
  destination: `${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${canonical}`,
  statusCode: 301,
}));

export function getCanonicalInterventionalLocationSlug(rawSlug: string): string {
  const s = rawSlug.toLowerCase();
  return INTERVENTIONAL_REGION_ALIASES[s] ?? s;
}

export function resolveInterventionalSiloCanonical(
  procedureSlug?: string,
  locationSlug?: string,
): { canonicalUrl: string; redirectTo: string | null } {
  const origin = 'https://www.henoticdiagnostics.com';

  if (!procedureSlug) {
    return { canonicalUrl: `${origin}${INTERVENTIONAL_SILO_BASE_PATH}`, redirectTo: null };
  }

  const proc = procedureSlug.toLowerCase();
  if (!locationSlug) {
    return {
      canonicalUrl: `${origin}${INTERVENTIONAL_SILO_BASE_PATH}/${proc}`,
      redirectTo: null,
    };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (rawLoc in INTERVENTIONAL_REGION_ALIASES) {
    const canonicalLoc = getCanonicalInterventionalLocationSlug(rawLoc);
    const dest = `${INTERVENTIONAL_SILO_BASE_PATH}/${isInterventionalPillarSlug(proc) ? proc : PRIMARY_INTERVENTIONAL_SLUG}/${canonicalLoc}`;
    return {
      canonicalUrl: `${origin}${dest}`,
      redirectTo: dest,
    };
  }

  return {
    canonicalUrl: `${origin}${INTERVENTIONAL_SILO_BASE_PATH}/${isInterventionalPillarSlug(proc) ? proc : PRIMARY_INTERVENTIONAL_SLUG}/${rawLoc}`,
    redirectTo: null,
  };
}
