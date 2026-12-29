import { toMacroSlug } from '@/lib/pseo/urls';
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
import {
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  getAllCanonicalDiagnosticLocalities,
  getCanonicalDiagnosticLocality,
  getDiagnosticLocalitiesForShard,
  getDiagnosticMacroRegion,
  getDiagnosticMacroRegionForLocality,
  type DiagnosticMacroRegion,
  type DiagnosticSiblingLocation,
} from '@/config/diagnostic-center';
import {
  PRIMARY_ALLERGY_SLUG,
  getAllCanonicalAllergyLocalities,
  getAllergyMacroRegion,
  getCanonicalAllergyLocality,
  getLocalitiesForAllergyMacroRegion,
  getMacroSlugForAllergyLegacyRegion,
  type AllergyMacroRegionHub,
  type AllergySiblingLink,
} from '@/config/allergy-test';
import {
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  getAllCanonicalNiptLocalities,
  getCanonicalNiptLocality,
  getLocalitiesForNiptMacroRegion,
  getMacroSlugForNiptLegacyRegion,
  getNiptMacroRegion,
  type NiptMacroRegionHub,
  type NiptSiblingLink,
} from '@/config/nipt-test';
import {
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  getAllCanonicalDexaLocalities,
  getCanonicalDexaLocality,
  getDexaMacroRegion,
  getLocalitiesForDexaMacroRegion,
  getMacroSlugForDexaLegacyRegion,
  type DexaMacroRegionHub,
  type DexaSiblingLink,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  getAllCanonicalLiquidBiopsyLocalities,
  getCanonicalLiquidBiopsyLocality,
  getLiquidBiopsyMacroRegion,
  getLocalitiesForLiquidBiopsyMacroRegion,
  getMacroSlugForLiquidBiopsyLegacyRegion,
  type LiquidBiopsyMacroRegionHub,
  type LiquidBiopsySiblingLink,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  getAllCanonicalHealthCheckupLocalities,
  getCanonicalHealthCheckupLocality,
  getHealthCheckupMacroRegion,
  getLocalitiesForHealthCheckupMacroRegion,
  getMacroSlugForHealthCheckupLegacyRegion,
  type HealthCheckupMacroRegionHub,
  type HealthCheckupSiblingLink,
} from '@/config/health-checkup';
import {
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  getAllCanonicalFertilityLocalities,
  getCanonicalFertilityLocality,
  getFertilityLocalitiesForShard,
  getFertilityMacroRegion,
  getFertilityMacroRegionForLocality,
  type FertilityMacroRegion,
  type FertilitySiblingLocation,
} from '@/config/womens-fertility';
import {
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  getAllCanonicalMriLocalities,
  getMriLocalitiesByShard,
  getMriLocationDetails,
  getMriMacroRegion,
  getMriMacroRegionForLocality,
  type MriMacroRegion,
  type MriSiblingLocation,
} from '@/config/mri-services';
import {
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  getAllCanonicalCtLocalities,
  getCtLocalitiesForShard,
  getCtLocationDetails,
  getCtMacroRegion,
  getCtMacroRegionForLocality,
  type CtMacroRegionHub,
  type CtSiblingLocation,
} from '@/config/ct-scans';
import {
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  getAllCanonicalPetCtLocalities,
  getPetCtLocalitiesForShard,
  getPetCtLocationDetails,
  getPetCtMacroRegion,
  getPetCtMacroRegionForLocality,
  type PetCtMacroRegionHub,
  type PetCtSiblingLocation,
} from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  getAllCanonicalInterventionalLocalities,
  getInterventionalLocalitiesForShard,
  getInterventionalLocationDetails,
  getInterventionalMacroRegion,
  getInterventionalMacroRegionForLocality,
  type InterventionalMacroRegionHub,
  type InterventionalSiblingLocation,
} from '@/config/interventional-cardiology';
import {
  LIVER_SILO_BASE_PATH,
  PRIMARY_LIVER_SLUG,
  getAllCanonicalLiverLocalities,
  getLiverLocalitiesForShard,
  getLiverLocationDetails,
  getLiverMacroRegion,
  getLiverMacroRegionForLocality,
  type LiverMacroRegionHub,
  type LiverSiblingLocation,
} from '@/config/liver-fibroscan';
import {
  PRIMARY_ULTRASOUND_SLUG,
  ULTRASOUND_SILO_BASE_PATH,
  getAllCanonicalUltrasoundLocalities,
  getCanonicalUltrasoundLocality,
  getUltrasoundMacroRegion,
  getUltrasoundMacroRegionForLocality,
  getUltrasoundLocalitiesForSitemapRegion,
  type UltrasoundMacroRegionHub,
  type UltrasoundSiblingLocation,
} from '@/config/ultrasound-scan';
import {
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  getAllCanonicalPregnancyLocalities,
  getCanonicalPregnancyLocality,
  getPregnancyLocalitiesForShard,
  getPregnancyMacroRegion,
  getPregnancyMacroRegionForLocality,
  type PregnancyMacroRegion,
  type PregnancySiblingLocation,
} from '@/config/pregnancy-scan';
import {
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  getAllCanonicalDopplerLocalities,
  getCanonicalDopplerLocality,
  getDopplerLocalitiesForShard,
  getDopplerMacroRegion,
  getDopplerMacroRegionForLocality,
  type DopplerMacroRegion,
  type DopplerSiblingLocation,
} from '@/config/doppler-scan';
import {
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  getAllCanonicalPathologyLocalities,
  getCanonicalPathologyLocality,
  getPathologyLocalitiesForShard,
  getPathologyMacroRegion,
  getPathologyMacroRegionForLocality,
  type PathologyMacroRegion,
  type PathologySiblingLocation,
} from '@/config/pathology-test';
import {
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  getAllCanonicalBreastLocalities,
  getBreastLocalitiesForShard,
  getBreastMacroRegion,
  getBreastMacroRegionForLocality,
  getCanonicalBreastLocality,
  type BreastMacroRegion,
  type BreastSiblingLocation,
} from '@/config/breast-imaging';

export const HEALTH_CHECKUP_SAMPLE_PROTOCOL =
  '24/7 Fasting Home Blood & Urine Collection (8–12h Overnight Fast, Plain Water Allowed, 8–12h Digital MD Report)';

export const DEXA_SCAN_PROTOCOL =
  'In-Center Open-Table Dual-Energy X-Ray Absorptiometry (10–15 Min Scan, Ultra-Low Dose, Zero Fasting, Pause Calcium 24h, Same-Day MD Report)';

export const NIPT_SAMPLE_PROTOCOL =
  '10 mL Maternal Peripheral Blood in Streck cfDNA BCT Ambient Stabilization Tube (10+ Weeks, Zero Fasting, Zero Fetal Risk)';

export const ALLERGY_SAMPLE_PROTOCOL =
  'Barcoded SST Gel / Serum Vacutainer Transit (No Fasting, No Antihistamine Stop)';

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
      href: `/services/genetic-testing/${PRIMARY_WES_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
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

export interface AllergyHubLogistics {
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
  sampleProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: AllergySiblingLink[];
}

export interface AllergyMacroHubLogistics {
  macroHub: AllergyMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  sampleProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

/**
 * Computes nearest verified Henotic lab, serum home-pickup ETA, Haversine distance,
 * region-accurate transit corridor, PIN-code partner count, and 5 nearest sibling cities
 * for any canonical Maharashtra locality under the Allergy Testing 4-level silo.
 */
export function computeAllergyHubLogistics(locationSlug: string): AllergyHubLogistics | null {
  const loc = getCanonicalAllergyLocality(locationSlug);
  if (!loc) return null;

  const macroRegionSlug = getMacroSlugForAllergyLegacyRegion(loc.region);
  const macroHub = getAllergyMacroRegion(macroRegionSlug);

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_ALLERGY_SLUG);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(loc.latitude, loc.longitude, KHARGHAR_HUB.latitude, KHARGHAR_HUB.longitude),
  );
  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? distanceToFlagshipKm);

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
    serviceSlug: PRIMARY_ALLERGY_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalAllergyLocalities();
  const candidates: AllergySiblingLink[] = [];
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
      href: `/services/allergy-testing/${PRIMARY_ALLERGY_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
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
    sampleProtocol: ALLERGY_SAMPLE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Allergy Regional Macro-Hubs.
 */
export function computeAllergyMacroHubLogistics(
  macroRegionSlug: string,
): AllergyMacroHubLogistics | null {
  const macroHub = getAllergyMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = getLocalitiesForAllergyMacroRegion(macroHub.slug);
  const uniquePincodes = Array.from(new Set(localities.map((l) => l.pincode).filter(Boolean))).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    sampleProtocol: ALLERGY_SAMPLE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export interface NiptHubLogistics {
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
  sampleProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: NiptSiblingLink[];
}

export interface NiptMacroHubLogistics {
  macroHub: NiptMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  sampleProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

/**
 * Computes exact Haversine distance, nearest accredited hub, Streck cfDNA BCT ETA,
 * corridor summary, micro-neighborhoods, and 5 nearest sibling localities for any
 * canonical NIPT location node.
 */
export function computeNiptHubLogistics(locationSlug: string): NiptHubLogistics | null {
  const loc = getCanonicalNiptLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_NIPT_SLUG);
  const macroRegionSlug = getMacroSlugForNiptLegacyRegion(loc.region);
  const macroHub = getNiptMacroRegion(macroRegionSlug);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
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
    serviceSlug: PRIMARY_NIPT_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalNiptLocalities();
  const candidates: NiptSiblingLink[] = [];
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
      href: `${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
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
    sampleProtocol: NIPT_SAMPLE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 NIPT Regional Macro-Hubs.
 */
export function computeNiptMacroHubLogistics(
  macroRegionSlug: string,
): NiptMacroHubLogistics | null {
  const macroHub = getNiptMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = getLocalitiesForNiptMacroRegion(macroHub.slug);
  const uniquePincodes = Array.from(new Set(localities.map((l) => l.pincode).filter(Boolean))).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    sampleProtocol: NIPT_SAMPLE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export interface DexaHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: DexaSiblingLink[];
}

export interface DexaMacroHubLogistics {
  macroHub: DexaMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

/**
 * Computes exact Haversine distance, nearest verified in-center DEXA scanner hub,
 * slot availability summary, corridor summary, micro-neighborhoods, and 5 nearest
 * sibling localities for any canonical Bone Health & DEXA location node.
 */
export function computeDexaHubLogistics(locationSlug: string): DexaHubLogistics | null {
  const loc = getCanonicalDexaLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_DEXA_SLUG);
  const macroRegionSlug = getMacroSlugForDexaLegacyRegion(loc.region);
  const macroHub = getDexaMacroRegion(macroRegionSlug);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  // In-center scan slot label tailored by proximity (no home collection for DEXA).
  const rawTransitEta = resolveColdChainEta(
    loc.region,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
  );
  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Walk-in / 15-min slot'
      : loc.region === 'raigad' && distanceToNearestHubKm > 30
      ? 'Priority scheduled slot'
      : `Same-day 15-min slot (${rawTransitEta} transit)`;

  const corridorSummary = getEstimatedTravelSummary(
    distanceToNearestHubKm,
    loc.region,
    resolved.hub,
  );

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_DEXA_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalDexaLocalities();
  const candidates: DexaSiblingLink[] = [];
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
      href: `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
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
    scanProtocol: DEXA_SCAN_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Bone Health & DEXA Regional Macro-Hubs.
 */
export function computeDexaMacroHubLogistics(
  macroRegionSlug: string,
): DexaMacroHubLogistics | null {
  const macroHub = getDexaMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = getLocalitiesForDexaMacroRegion(macroHub.slug);
  const uniquePincodes = Array.from(new Set(localities.map((l) => l.pincode).filter(Boolean))).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: DEXA_SCAN_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export const LIQUID_BIOPSY_SAMPLE_PROTOCOL =
  '24/7 Ambient Streck Cell-Free DNA BCT® / PAXgene® draw (2 × 10 mL, 18–25°C, never frozen · zero fasting)';

export interface LiquidBiopsyHubLogistics {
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
  sampleProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: LiquidBiopsySiblingLink[];
}

export interface LiquidBiopsyMacroHubLogistics {
  macroHub: LiquidBiopsyMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  sampleProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

/**
 * Computes exact Haversine distance, nearest molecular dispatch hub, ambient cfDNA
 * pickup ETA, corridor summary, micro-neighborhoods, and 5 nearest sibling localities
 * for any canonical Liquid Biopsy NGS location node.
 */
export function computeLiquidBiopsyHubLogistics(
  locationSlug: string,
): LiquidBiopsyHubLogistics | null {
  const loc = getCanonicalLiquidBiopsyLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_LIQUID_BIOPSY_SLUG);
  const macroRegionSlug = getMacroSlugForLiquidBiopsyLegacyRegion(loc.region);
  const macroHub = getLiquidBiopsyMacroRegion(macroRegionSlug);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes = resolveColdChainEta(
    loc.region,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
  );

  const corridorSummary =
    loc.region.toLowerCase() === 'pune' && macroHub?.corridorSummary
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_LIQUID_BIOPSY_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalLiquidBiopsyLocalities();
  const candidates: LiquidBiopsySiblingLink[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug,
    macroRegionName: macroHub?.name || loc.regionName,
    nearestHubName:
      loc.region.toLowerCase() === 'pune' && macroHub?.dispatchHubName
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune' && macroHub?.dispatchHubLocality
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune' && macroHub?.dispatchHubPincode
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    sampleProtocol: LIQUID_BIOPSY_SAMPLE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Liquid Biopsy NGS Regional Macro-Hubs.
 */
export function computeLiquidBiopsyMacroHubLogistics(
  macroRegionSlug: string,
): LiquidBiopsyMacroHubLogistics | null {
  const macroHub = getLiquidBiopsyMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = getLocalitiesForLiquidBiopsyMacroRegion(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    sampleProtocol: LIQUID_BIOPSY_SAMPLE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export interface HealthCheckupHubLogistics {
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
  sampleProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: HealthCheckupSiblingLink[];
}

export interface HealthCheckupMacroHubLogistics {
  macroHub: HealthCheckupMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  sampleProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

/**
 * Computes exact Haversine distance, nearest verified hub, 24/7 fasting home pickup ETA,
 * corridor summary, micro-neighborhoods, and 5 nearest sibling localities for any canonical
 * Health Checkup location node. Ensures Pune routes through Pune & PCMC hub (zero Sion–Panvel).
 */
export function computeHealthCheckupHubLogistics(
  locationSlug: string,
): HealthCheckupHubLogistics | null {
  const loc = getCanonicalHealthCheckupLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_HEALTH_CHECKUP_SLUG);
  const macroRegionSlug = getMacroSlugForHealthCheckupLegacyRegion(loc.region);
  const macroHub = getHealthCheckupMacroRegion(macroRegionSlug);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes = resolveColdChainEta(
    loc.region,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
  );

  const corridorSummary =
    loc.region.toLowerCase() === 'pune' && macroHub?.corridorSummary
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalHealthCheckupLocalities();
  const candidates: HealthCheckupSiblingLink[] = [];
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
      href: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug,
    macroRegionName: macroHub?.name || loc.regionName,
    nearestHubName:
      loc.region.toLowerCase() === 'pune' && macroHub?.dispatchHubName
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune' && macroHub?.dispatchHubLocality
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune' && macroHub?.dispatchHubPincode
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    sampleProtocol: HEALTH_CHECKUP_SAMPLE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Health Checkup Regional Macro-Hubs.
 */
export function computeHealthCheckupMacroHubLogistics(
  macroRegionSlug: string,
): HealthCheckupMacroHubLogistics | null {
  const macroHub = getHealthCheckupMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = getLocalitiesForHealthCheckupMacroRegion(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    sampleProtocol: HEALTH_CHECKUP_SAMPLE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export interface UltrasoundHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: UltrasoundSiblingLocation[];
}

export interface UltrasoundMacroHubLogistics {
  macroHub: UltrasoundMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

const ULTRASOUND_SCAN_PROTOCOL =
  'In-center PCPNDT-compliant high-resolution ultrasound (2–18 MHz B-mode & Color Doppler) with MD Radiologist report in 20–45 minutes.';

/**
 * Computes Haversine distance, nearest imaging center, slot availability, corridor
 * summary, micro-neighborhoods, and 5 nearest sibling localities for any canonical
 * Ultrasound & Sonography location node. Zero Pune Sion–Panvel leakage.
 */
export function computeUltrasoundHubLogistics(
  locationSlug: string,
): UltrasoundHubLogistics | null {
  const loc = getCanonicalUltrasoundLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, 'ultrasound');
  const macroHub = getUltrasoundMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Walk-in / 20–45 min report'
      : 'Same-day 20–45 min report';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_ULTRASOUND_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalUltrasoundLocalities();
  const candidates: UltrasoundSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: ULTRASOUND_SCAN_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Ultrasound & Sonography Regional Macro-Hubs.
 */
export function computeUltrasoundMacroHubLogistics(
  macroRegionSlug: string,
): UltrasoundMacroHubLogistics | null {
  const macroHub = getUltrasoundMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalUltrasoundLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getUltrasoundLocalitiesForSitemapRegion(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    corridorSummary: macroHub.corridorSummary,
    scanProtocol: ULTRASOUND_SCAN_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
  };
}

export interface PregnancyHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: PregnancySiblingLocation[];
}

export interface PregnancyMacroHubLogistics {
  macroHub: PregnancyMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

const PREGNANCY_SCAN_PROTOCOL =
  'In-center PCPNDT-compliant obstetric & fetal medicine ultrasound (ALARA-safe, Form F mandatory) with MD Radiologist report in 20–45 minutes.';

/**
 * Computes Haversine distance, nearest fetal imaging center, slot availability, corridor
 * summary, micro-neighborhoods, and 5 nearest sibling localities for any canonical
 * Pregnancy & Fetal Medicine location node. Zero Pune Sion–Panvel leakage.
 */
export function computePregnancyHubLogistics(
  locationSlug: string,
): PregnancyHubLogistics | null {
  const loc = getCanonicalPregnancyLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, 'pregnancy-sonography');
  const macroHub = getPregnancyMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Walk-in / 20–45 min MD report'
      : 'Same-day 20–45 min MD report';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_PREGNANCY_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalPregnancyLocalities();
  const candidates: PregnancySiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: PREGNANCY_SCAN_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Pregnancy & Fetal Medicine Regional Macro-Hubs.
 */
export function computePregnancyMacroHubLogistics(
  macroRegionSlug: string,
): PregnancyMacroHubLogistics | null {
  const macroHub = getPregnancyMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalPregnancyLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getPregnancyLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: PREGNANCY_SCAN_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export interface DopplerHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: DopplerSiblingLocation[];
}

export interface DopplerMacroHubLogistics {
  macroHub: DopplerMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

const DOPPLER_SCAN_PROTOCOL =
  'In-center contrast-free, radiation-free Triplex Color & Spectral PW Doppler (urgent DVT same-day triage 15–30 min; Renal 6–8h fast; Obstetric PCPNDT Form F mandatory).';

/**
 * Computes Haversine distance, nearest vascular Doppler suite, urgent DVT ETA,
 * corridor summary, micro-neighborhoods, and 5 nearest sibling localities for any
 * canonical Doppler Studies location node. Zero Pune Sion–Panvel leakage.
 */
export function computeDopplerHubLogistics(
  locationSlug: string,
): DopplerHubLogistics | null {
  const loc = getCanonicalDopplerLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, 'color-doppler');
  const macroHub = getDopplerMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Walk-in Urgent DVT: 15–30 min'
      : 'Urgent DVT: 15–30 min · MD report 25–45 min';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_DOPPLER_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalDopplerLocalities();
  const candidates: DopplerSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: DOPPLER_SCAN_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

/**
 * Computes logistics summary for any of the 9 Doppler Studies Regional Macro-Hubs.
 */
export function computeDopplerMacroHubLogistics(
  macroRegionSlug: string,
): DopplerMacroHubLogistics | null {
  const macroHub = getDopplerMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalDopplerLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getDopplerLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: DOPPLER_SCAN_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

const DIAGNOSTIC_HYBRID_PROTOCOL =
  '24/7 home phlebotomy (blood/urine/NGS) · Walk-in AERB/PCPNDT imaging suites';

export interface DiagnosticHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: DiagnosticSiblingLocation[];
}

export interface DiagnosticMacroHubLogistics {
  macroHub: DiagnosticMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeDiagnosticHubLogistics(
  locationSlug: string,
): DiagnosticHubLogistics | null {
  const loc = getCanonicalDiagnosticLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, 'diagnostic-center');
  const macroHub = getDiagnosticMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Home pickup: 30–60 min · Walk-in 24×7'
      : loc.region === 'pune'
        ? 'Home pickup: 45–90 min · Imaging same day'
        : loc.region === 'raigad'
          ? 'Home pickup: 60–90 min · Imaging same day'
          : 'Home pickup: 45–75 min · Imaging same day';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_DIAGNOSTIC_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalDiagnosticLocalities();
  const candidates: DiagnosticSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: DIAGNOSTIC_HYBRID_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeDiagnosticMacroHubLogistics(
  macroRegionSlug: string,
): DiagnosticMacroHubLogistics | null {
  const macroHub = getDiagnosticMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalDiagnosticLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getDiagnosticLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: DIAGNOSTIC_HYBRID_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

const PATHOLOGY_COLD_CHAIN_PROTOCOL =
  '24/7 doorstep cold-chain vacutainer pickup (2–8°C LIMS barcode) · Walk-in NABL/ISO 15189 lab desks';

export interface PathologyHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: PathologySiblingLocation[];
}

export interface PathologyMacroHubLogistics {
  macroHub: PathologyMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computePathologyHubLogistics(
  locationSlug: string,
): PathologyHubLogistics | null {
  const loc = getCanonicalPathologyLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, 'blood-test');
  const macroHub = getPathologyMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Home pickup: 30–60 min · Same-day MD report'
      : loc.region === 'pune'
        ? 'Home pickup: 45–75 min · Same-day MD report'
        : loc.region === 'raigad'
          ? 'Home pickup: 60–90 min · Same-day MD report'
          : 'Home pickup: 30–60 min · Same-day MD report';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_PATHOLOGY_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalPathologyLocalities();
  const candidates: PathologySiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: PATHOLOGY_COLD_CHAIN_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computePathologyMacroHubLogistics(
  macroRegionSlug: string,
): PathologyMacroHubLogistics | null {
  const macroHub = getPathologyMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalPathologyLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getPathologyLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: PATHOLOGY_COLD_CHAIN_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

const BREAST_SUITE_PROTOCOL =
  'In-center 100% female-led private suite · AERB low-dose ALARA · ACR BI-RADS 0–6 & Density A–D';

export interface BreastHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: BreastSiblingLocation[];
}

export interface BreastMacroHubLogistics {
  macroHub: BreastMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeBreastHubLogistics(
  locationSlug: string,
): BreastHubLogistics | null {
  const loc = getCanonicalBreastLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_BREAST_SLUG);
  const macroHub = getBreastMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Flagship in-center suite · Same-day BI-RADS PDF (2–6 hrs)'
      : 'In-center female-led suite · Same-day BI-RADS PDF';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_BREAST_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalBreastLocalities();
  const candidates: BreastSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: BREAST_SUITE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeBreastMacroHubLogistics(
  macroRegionSlug: string,
): BreastMacroHubLogistics | null {
  const macroHub = getBreastMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalBreastLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getBreastLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: BREAST_SUITE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

const FERTILITY_SUITE_PROTOCOL =
  'In-center 100% female-led private suite · PCPNDT & AERB compliant · 15–30 min IVF/gynec PDF relay';

export interface FertilityHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: FertilitySiblingLocation[];
}

export interface FertilityMacroHubLogistics {
  macroHub: FertilityMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeFertilityHubLogistics(
  locationSlug: string,
): FertilityHubLogistics | null {
  const loc = getCanonicalFertilityLocality(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_FERTILITY_SLUG);
  const macroHub = getFertilityMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Flagship in-center suite · Instant 15–30 min WhatsApp relay'
      : 'In-center female-led suite · 15–30 min PDF relay';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_FERTILITY_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalFertilityLocalities();
  const candidates: FertilitySiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: FERTILITY_SUITE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeFertilityMacroHubLogistics(
  macroRegionSlug: string,
): FertilityMacroHubLogistics | null {
  const macroHub = getFertilityMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalFertilityLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getFertilityLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: FERTILITY_SUITE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export const MRI_SUITE_PROTOCOL =
  'In-center 3.0 Tesla wide-bore MRI · 0 mSv non-ionising magnetic field · Mandatory implant & renal safety screening';

export interface MriHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: MriSiblingLocation[];
}

export interface MriMacroHubLogistics {
  macroHub: MriMacroRegion;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeMriLocalityLogistics(
  locationSlug: string,
): MriHubLogistics | null {
  const loc = getMriLocationDetails(locationSlug);
  if (!loc) return null;

  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_MRI_SLUG);
  const macroHub = getMriMacroRegionForLocality(loc);

  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(
      loc.latitude,
      loc.longitude,
      KHARGHAR_HUB.latitude,
      KHARGHAR_HUB.longitude,
    ),
  );

  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Flagship in-center 3.0T suite · Same-day DICOM & PDF relay'
      : 'In-center 3.0T wide-bore suite · Same-day digital films & PDF';

  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);

  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_MRI_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;

  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];

  const allLocalities = getAllCanonicalMriLocalities();
  const candidates: MriSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));

  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubName
        : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubLocality
        : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune'
        ? macroHub.dispatchHubPincode
        : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: MRI_SUITE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeMriMacroHubLogistics(
  macroRegionSlug: string,
): MriMacroHubLogistics | null {
  const macroHub = getMriMacroRegion(macroRegionSlug);
  if (!macroHub) return null;

  const localities = macroHub.isComposite
    ? getAllCanonicalMriLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getMriLocalitiesByShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();

  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: MRI_SUITE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}


export const CT_SUITE_PROTOCOL =
  'In-center 128-slice low-dose MDCT · AERB ALARA modulation · Mandatory pregnancy, allergy & eGFR screening';

export interface CtHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: CtSiblingLocation[];
}

export interface CtMacroHubLogistics {
  macroHub: CtMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeCtLocalityLogistics(locationSlug: string): CtHubLogistics | null {
  const loc = getCtLocationDetails(locationSlug);
  if (!loc) return null;
  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_CT_SLUG);
  const macroHub = getCtMacroRegionForLocality(loc);
  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(calculateHaversineKm(loc.latitude, loc.longitude, KHARGHAR_HUB.latitude, KHARGHAR_HUB.longitude));
  const coldChainEtaMinutes = loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
    ? 'Flagship 128-Slice CT · Urgent 2–4 hr & same-day DICOM'
    : '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF';
  const corridorSummary = loc.region.toLowerCase() === 'pune'
    ? macroHub.corridorSummary
    : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);
  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_CT_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;
  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];
  const allLocalities = getAllCanonicalCtLocalities();
  const candidates: CtSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude));
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: CT_SILO_BASE_PATH + '/' + PRIMARY_CT_SLUG + '/' + toMacroSlug(other.region) + '/' + other.slug,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));
  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName: loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubName : resolved.hub.name,
    nearestHubLocality: loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubLocality : resolved.hub.locality,
    nearestHubPincode: loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubPincode : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: CT_SUITE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeCtMacroHubLogistics(macroRegionSlug: string): CtMacroHubLogistics | null {
  const macroHub = getCtMacroRegion(macroRegionSlug);
  if (!macroHub) return null;
  const localities = macroHub.isComposite
    ? getAllCanonicalCtLocalities().filter((loc) => macroHub.legacyRegionKeys.includes(loc.region))
    : getCtLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(new Set(localities.map((l) => l.pincode).filter(Boolean))).sort();
  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: CT_SUITE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export const PET_CT_SUITE_PROTOCOL =
  'In-center Digital ToF PET-CT & Dual-Head Gamma SPECT · AERB ALARA tracer dosing · Mandatory fasting & eGFR check (CECT only)';

export interface PetCtHubLogistics {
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
  scanProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: PetCtSiblingLocation[];
}

export interface PetCtMacroHubLogistics {
  macroHub: PetCtMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  scanProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computePetCtLocalityLogistics(locationSlug: string): PetCtHubLogistics | null {
  const loc = getPetCtLocationDetails(locationSlug);
  if (!loc) return null;
  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_PET_CT_SLUG);
  const macroHub = getPetCtMacroRegionForLocality(loc);
  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(loc.latitude, loc.longitude, KHARGHAR_HUB.latitude, KHARGHAR_HUB.longitude),
  );
  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Flagship Digital ToF PET-CT · Daily batches & 24–48 hr MD report'
      : 'Digital ToF PET-CT & Gamma SPECT · Scheduled batches & 24–48 hr report';
  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);
  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_PET_CT_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;
  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];
  const allLocalities = getAllCanonicalPetCtLocalities();
  const candidates: PetCtSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));
  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName: loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubName : resolved.hub.name,
    nearestHubLocality: loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubLocality : resolved.hub.locality,
    nearestHubPincode: loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubPincode : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    scanProtocol: PET_CT_SUITE_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computePetCtMacroHubLogistics(macroRegionSlug: string): PetCtMacroHubLogistics | null {
  const macroHub = getPetCtMacroRegion(macroRegionSlug);
  if (!macroHub) return null;
  const localities = macroHub.isComposite
    ? getAllCanonicalPetCtLocalities().filter((loc) => macroHub.legacyRegionKeys.includes(loc.region))
    : getPetCtLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(new Set(localities.map((l) => l.pincode).filter(Boolean))).sort();
  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    scanProtocol: PET_CT_SUITE_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export const INTERVENTIONAL_CATH_PROTOCOL =
  'In-center DM Cardiology FSCAI cath lab coordination · Transradial wrist-first access · ALARA low-dose fluoroscopy · FFR/iFR/IVUS/OCT & 24/7 STAT STEMI';

export interface InterventionalHubLogistics {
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
  cathProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: InterventionalSiblingLocation[];
}

export interface InterventionalMacroHubLogistics {
  macroHub: InterventionalMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  cathProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeInterventionalLocalityLogistics(
  locationSlug: string,
): InterventionalHubLogistics | null {
  const loc = getInterventionalLocationDetails(locationSlug);
  if (!loc) return null;
  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_INTERVENTIONAL_SLUG);
  const macroHub = getInterventionalMacroRegionForLocality(loc);
  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(loc.latitude, loc.longitude, KHARGHAR_HUB.latitude, KHARGHAR_HUB.longitude),
  );
  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Flagship Cardiac Desk · 4–6 hr Radial Day-Care & 24/7 STAT'
      : '24/7 Cath Lab & Transradial Day-Care · Same-Day DICOM Report';
  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);
  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_INTERVENTIONAL_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;
  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];
  const allLocalities = getAllCanonicalInterventionalLocalities();
  const candidates: InterventionalSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));
  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubName : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubLocality : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubPincode : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    cathProtocol: INTERVENTIONAL_CATH_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeInterventionalMacroHubLogistics(
  macroRegionSlug: string,
): InterventionalMacroHubLogistics | null {
  const macroHub = getInterventionalMacroRegion(macroRegionSlug);
  if (!macroHub) return null;
  const localities = macroHub.isComposite
    ? getAllCanonicalInterventionalLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getInterventionalLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();
  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    cathProtocol: INTERVENTIONAL_CATH_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}

export const LIVER_ELASTOGRAPHY_PROTOCOL =
  'In-center FibroScan® VCTE (kPa) + CAP™ (dB/m) & 100 Hz Spleen SSM · Auto-matched S/M/XL probes · ≥10 valid shots · IQR/median ≤30% WFUMB gating · ~2 hr MD PDF';

export interface LiverHubLogistics {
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
  elastographyProtocol: string;
  corridorSummary: string;
  microNeighborhoods: string[];
  exactPincodePartnersCount: number;
  nearestSiblings: LiverSiblingLocation[];
}

export interface LiverMacroHubLogistics {
  macroHub: LiverMacroRegionHub;
  localityCount: number;
  uniquePincodes: string[];
  localities: LocationItem[];
  elastographyProtocol: string;
  nearestHubName: string;
  nearestHubLocality: string;
  nearestHubPincode: string;
  coldChainEtaMinutes: string;
  corridorSummary: string;
}

export function computeLiverLocalityLogistics(
  locationSlug: string,
): LiverHubLogistics | null {
  const loc = getLiverLocationDetails(locationSlug);
  if (!loc) return null;
  const resolved = resolveNearestFulfillmentHub(loc.region, loc.slug, PRIMARY_LIVER_SLUG);
  const macroHub = getLiverMacroRegionForLocality(loc);
  const distanceToNearestHubKm = roundKm(resolved.distanceKm ?? 0);
  const distanceToFlagshipKm = roundKm(
    calculateHaversineKm(loc.latitude, loc.longitude, KHARGHAR_HUB.latitude, KHARGHAR_HUB.longitude),
  );
  const coldChainEtaMinutes =
    loc.region === 'navi-mumbai' && distanceToFlagshipKm <= 10
      ? 'Flagship Suite · 10–15 Min Scan & ~2 hr MD PDF'
      : '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF';
  const corridorSummary =
    loc.region.toLowerCase() === 'pune'
      ? macroHub.corridorSummary
      : getEstimatedTravelSummary(distanceToNearestHubKm, loc.region, resolved.hub);
  const exactPincodePartnersCount = selectPartnersForPseo({
    serviceSlug: PRIMARY_LIVER_SLUG,
    regionSlug: loc.region,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    strictPincodeOnly: true,
    limit: 12,
  }).length;
  const microNeighborhoods = CITY_MICRO_NEIGHBORHOODS[loc.slug.toLowerCase()] || [];
  const allLocalities = getAllCanonicalLiverLocalities();
  const candidates: LiverSiblingLocation[] = [];
  for (const other of allLocalities) {
    if (other.slug === loc.slug) continue;
    const dist = roundKm(
      calculateHaversineKm(loc.latitude, loc.longitude, other.latitude, other.longitude),
    );
    candidates.push({
      slug: other.slug,
      name: other.name,
      region: other.region,
      pincode: other.pincode,
      distanceKm: dist,
      href: `${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}/${toMacroSlug(other.region)}/${other.slug}`,
    });
  }
  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name));
  return {
    location: loc,
    macroRegionSlug: macroHub.slug,
    macroRegionName: macroHub.name,
    nearestHubName:
      loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubName : resolved.hub.name,
    nearestHubLocality:
      loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubLocality : resolved.hub.locality,
    nearestHubPincode:
      loc.region.toLowerCase() === 'pune' ? macroHub.dispatchHubPincode : resolved.hub.pincode,
    nearestHubAddress: resolved.hub.address,
    isFlagshipHub: Boolean(resolved.hub.isFlagship),
    isRegionalPartner: resolved.isRegionalPartner,
    distanceToNearestHubKm,
    distanceToFlagshipKm,
    coldChainEtaMinutes,
    elastographyProtocol: LIVER_ELASTOGRAPHY_PROTOCOL,
    corridorSummary,
    microNeighborhoods,
    exactPincodePartnersCount,
    nearestSiblings: candidates.slice(0, 5),
  };
}

export function computeLiverMacroHubLogistics(
  macroRegionSlug: string,
): LiverMacroHubLogistics | null {
  const macroHub = getLiverMacroRegion(macroRegionSlug);
  if (!macroHub) return null;
  const localities = macroHub.isComposite
    ? getAllCanonicalLiverLocalities().filter((loc) =>
        macroHub.legacyRegionKeys.includes(loc.region),
      )
    : getLiverLocalitiesForShard(macroHub.slug);
  const uniquePincodes = Array.from(
    new Set(localities.map((l) => l.pincode).filter(Boolean)),
  ).sort();
  return {
    macroHub,
    localityCount: localities.length,
    uniquePincodes,
    localities,
    elastographyProtocol: LIVER_ELASTOGRAPHY_PROTOCOL,
    nearestHubName: macroHub.dispatchHubName,
    nearestHubLocality: macroHub.dispatchHubLocality,
    nearestHubPincode: macroHub.dispatchHubPincode,
    coldChainEtaMinutes: macroHub.coldChainEta,
    corridorSummary: macroHub.corridorSummary,
  };
}
