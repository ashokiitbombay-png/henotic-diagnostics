import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { getAll350WesLocalities, PRIMARY_WES_SLUG, WES_LOCATION_ALIASES } from '@/config/wes-test';
import {
  ALLERGY_LOCATION_ALIASES,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  getAllAllergy350Localities,
} from '@/config/allergy-test';
import {
  NIPT_LOCATION_ALIASES,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  getAllNipt350Localities,
} from '@/config/nipt-test';
import {
  DEXA_LOCATION_ALIASES,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  getAllDexa350Localities,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_LOCATION_ALIASES,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  getAllLiquidBiopsy350Localities,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_LOCATION_ALIASES,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  getAllHealthCheckup350Localities,
} from '@/config/health-checkup';
import {
  PRIMARY_ULTRASOUND_SLUG,
  ULTRASOUND_LOCATION_ALIASES,
  ULTRASOUND_SILO_BASE_PATH,
  getAllUltrasound350Localities,
} from '@/config/ultrasound-scan';
import {
  PREGNANCY_LOCATION_ALIASES,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  getAllCanonicalPregnancyLocalities,
} from '@/config/pregnancy-scan';
import {
  DOPPLER_LOCATION_ALIASES,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  getAllCanonicalDopplerLocalities,
} from '@/config/doppler-scan';
import {
  DIAGNOSTIC_LOCATION_ALIASES,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  getAllCanonicalDiagnosticLocalities,
} from '@/config/diagnostic-center';
import {
  PATHOLOGY_LOCATION_ALIASES,
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  getAllCanonicalPathologyLocalities,
} from '@/config/pathology-test';
import {
  BREAST_LOCATION_ALIASES,
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  getAllCanonicalBreastLocalities,
} from '@/config/breast-imaging';
import {
  FERTILITY_REGION_ALIAS_MAP,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  getAllCanonicalFertilityLocalities,
} from '@/config/womens-fertility';
import {
  MRI_REGION_ALIASES,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  getAllCanonicalMriLocalities,
} from '@/config/mri-services';
import {
  CT_REGION_ALIASES,
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  getAllCanonicalCtLocalities,
} from '@/config/ct-scans';
import {
  PET_CT_REGION_ALIASES,
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  getAllCanonicalPetCtLocalities,
} from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_REGION_ALIASES,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  getAllCanonicalInterventionalLocalities,
} from '@/config/interventional-cardiology';
import {
  LIVER_REGION_ALIASES,
  LIVER_SILO_BASE_PATH,
  PRIMARY_LIVER_SLUG,
  getAllCanonicalLiverLocalities,
} from '@/config/liver-fibroscan';
import {
  computeAllergyHubLogistics,
  computeBreastHubLogistics,
  computeDexaHubLogistics,
  computeDiagnosticHubLogistics,
  computeDopplerHubLogistics,
  computeFertilityHubLogistics,
  computeHealthCheckupHubLogistics,
  computeCtLocalityLogistics,
  computeMriLocalityLogistics,
  computePetCtLocalityLogistics,
  computeInterventionalLocalityLogistics,
  computeLiverLocalityLogistics,
  computeLiquidBiopsyHubLogistics,
  computeNiptHubLogistics,
  computePathologyHubLogistics,
  computePregnancyHubLogistics,
  computeUltrasoundHubLogistics,
  computeWesHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { getEffectiveStatus } from '@/lib/pseo/route-action-cache';
import { toMacroSlug } from '@/lib/pseo/urls';

export const dynamic = 'force-dynamic';

function isPublishedUrl(urlPath: string): boolean {
  return getEffectiveStatus(urlPath) === 'published';
}

export async function GET() {
  const filePath = path.join(process.cwd(), 'src', 'config', 'llms', 'llms-full.txt');
  const baseText = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, 'utf8').trimEnd()
    : '# Henotic Diagnostics — Full LLMO Clinical Index';

  const localities = getAll350WesLocalities();
  const matrixLines = [
    '',
    '## Whole Exome Sequencing (WES) 350-Locality PIN & Cold-Chain Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Hub | Distance (km) | Cold-Chain ETA | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of localities) {
    const targetSlug = loc.slug in WES_LOCATION_ALIASES ? WES_LOCATION_ALIASES[loc.slug] : loc.slug;
    const urlPath = `/services/genetic-testing/${PRIMARY_WES_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`;
    if (!isPublishedUrl(urlPath)) continue;
    if (loc.slug in WES_LOCATION_ALIASES) {
      matrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${targetSlug} | — | — | https://www.henoticdiagnostics.com${urlPath} |`,
      );
      continue;
    }
    const logistics = computeWesHubLogistics(loc.slug);
    matrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '45–75 mins'} | https://www.henoticdiagnostics.com${urlPath} |`,
    );
  }

  const allergyLocalities = getAllAllergy350Localities();
  const allergyMatrixLines = [
    '',
    '## Allergy Testing (Specific IgE) 349-Locality PIN & Doorstep Pickup Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Hub | Distance (km) | Pickup ETA | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of allergyLocalities) {
    const targetSlug = loc.slug in ALLERGY_LOCATION_ALIASES ? ALLERGY_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in ALLERGY_LOCATION_ALIASES) {
      allergyMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${ALLERGY_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${toMacroSlug(loc.region)}/${ALLERGY_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeAllergyHubLogistics(loc.slug);
    allergyMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '45–90 mins'} | https://www.henoticdiagnostics.com${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const niptLocalities = getAllNipt350Localities();
  const niptMatrixLines = [
    '',
    '## NIPT Prenatal Genetic Screening (cfDNA) 349-Locality PIN & Pickup Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Hub | Distance (km) | Pickup ETA | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of niptLocalities) {
    const targetSlug = loc.slug in NIPT_LOCATION_ALIASES ? NIPT_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in NIPT_LOCATION_ALIASES) {
      niptMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${NIPT_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${toMacroSlug(loc.region)}/${NIPT_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeNiptHubLogistics(loc.slug);
    niptMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '45–90 mins'} | https://www.henoticdiagnostics.com${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const dexaLocalities = getAllDexa350Localities();
  const dexaMatrixLines = [
    '',
    '## Bone Health & DEXA Bone Scan (In-Center Open-Table DXA) 349-Locality PIN & Scanner Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest DEXA Hub | Distance (km) | Slot Availability | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of dexaLocalities) {
    const targetSlug = loc.slug in DEXA_LOCATION_ALIASES ? DEXA_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in DEXA_LOCATION_ALIASES) {
      dexaMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${DEXA_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${toMacroSlug(loc.region)}/${DEXA_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeDexaHubLogistics(loc.slug);
    dexaMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Same-day 15-min slot'} | https://www.henoticdiagnostics.com${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const liquidBiopsyLocalities = getAllLiquidBiopsy350Localities();
  const liquidBiopsyMatrixLines = [
    '',
    '## Liquid Biopsy NGS & ctDNA Oncology (24/7 Ambient Streck/PAXgene) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Molecular Hub | Distance (km) | Pickup ETA | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of liquidBiopsyLocalities) {
    const targetSlug = loc.slug in LIQUID_BIOPSY_LOCATION_ALIASES ? LIQUID_BIOPSY_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in LIQUID_BIOPSY_LOCATION_ALIASES) {
      liquidBiopsyMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${LIQUID_BIOPSY_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${toMacroSlug(loc.region)}/${LIQUID_BIOPSY_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeLiquidBiopsyHubLogistics(loc.slug);
    liquidBiopsyMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '45–90 mins'} | https://www.henoticdiagnostics.com${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const healthCheckupLocalities = getAllHealthCheckup350Localities();
  const healthCheckupMatrixLines = [
    '',
    '## Health Checkups & Preventive Screening (Free 24/7 Fasting Home Pickup) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Dispatch Hub | Distance (km) | Pickup ETA | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of healthCheckupLocalities) {
    const targetSlug = loc.slug in HEALTH_CHECKUP_LOCATION_ALIASES ? HEALTH_CHECKUP_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in HEALTH_CHECKUP_LOCATION_ALIASES) {
      healthCheckupMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${HEALTH_CHECKUP_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${toMacroSlug(loc.region)}/${HEALTH_CHECKUP_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeHealthCheckupHubLogistics(loc.slug);
    healthCheckupMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '45–90 mins'} | https://www.henoticdiagnostics.com${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const ultrasoundLocalities = getAllUltrasound350Localities();
  const ultrasoundMatrixLines = [
    '',
    '## Ultrasound & Sonography (34 USG Scans, In-Center PCPNDT) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Imaging Hub | Distance (km) | Report TAT | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of ultrasoundLocalities) {
    const targetSlug = loc.slug in ULTRASOUND_LOCATION_ALIASES ? ULTRASOUND_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in ULTRASOUND_LOCATION_ALIASES) {
      ultrasoundMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${ULTRASOUND_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${toMacroSlug(loc.region)}/${ULTRASOUND_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeUltrasoundHubLogistics(loc.slug);
    ultrasoundMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Same-day 20–45 min report'} | https://www.henoticdiagnostics.com${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const pregnancyLocalities = getAllCanonicalPregnancyLocalities();
  const pregnancyMatrixLines = [
    '',
    '## Pregnancy & Fetal Medicine (30 Prenatal Scans, In-Center PCPNDT Form F) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Fetal Medicine Hub | Distance (km) | Report TAT | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of pregnancyLocalities) {
    const targetSlug = loc.slug in PREGNANCY_LOCATION_ALIASES ? PREGNANCY_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in PREGNANCY_LOCATION_ALIASES) {
      pregnancyMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${PREGNANCY_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${toMacroSlug(loc.region)}/${PREGNANCY_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computePregnancyHubLogistics(loc.slug);
    pregnancyMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Same-day 20–45 min MD report'} | https://www.henoticdiagnostics.com${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const dopplerLocalities = getAllCanonicalDopplerLocalities();
  const dopplerMatrixLines = [
    '',
    '## Doppler Studies & Vascular Hemodynamics (21 Contrast-Free Scans, In-Center MD Suite) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Vascular Duplex Hub | Distance (km) | Report TAT | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of dopplerLocalities) {
    const targetSlug = loc.slug in DOPPLER_LOCATION_ALIASES ? DOPPLER_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in DOPPLER_LOCATION_ALIASES) {
      dopplerMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${DOPPLER_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${toMacroSlug(loc.region)}/${DOPPLER_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeDopplerHubLogistics(loc.slug);
    dopplerMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Urgent DVT: 15–30 min · MD report 25–45 min'} | https://www.henoticdiagnostics.com${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const diagnosticLocalities = getAllCanonicalDiagnosticLocalities();
  const diagnosticMatrixLines = [
    '',
    '## Diagnostic Services & Multi-Specialty Center (NABL, ISO 15189, AERB & PCPNDT) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of diagnosticLocalities) {
    const targetSlug = loc.slug in DIAGNOSTIC_LOCATION_ALIASES ? DIAGNOSTIC_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in DIAGNOSTIC_LOCATION_ALIASES) {
      diagnosticMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${DIAGNOSTIC_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${toMacroSlug(loc.region)}/${DIAGNOSTIC_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeDiagnosticHubLogistics(loc.slug);
    diagnosticMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Home pickup: 45–75 min · Imaging same day'} | https://www.henoticdiagnostics.com${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const pathologyLocalities = getAllCanonicalPathologyLocalities();
  const pathologyMatrixLines = [
    '',
    '## Pathology & Lab Tests (NABL, ISO 15189:2022 & 24/7 Home Blood Collection) 349-Locality PIN & Cold-Chain Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified Lab Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of pathologyLocalities) {
    const targetSlug = loc.slug in PATHOLOGY_LOCATION_ALIASES ? PATHOLOGY_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in PATHOLOGY_LOCATION_ALIASES) {
      pathologyMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${PATHOLOGY_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${toMacroSlug(loc.region)}/${PATHOLOGY_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computePathologyHubLogistics(loc.slug);
    pathologyMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Home pickup: 30–60 min · Same-day MD report'} | https://www.henoticdiagnostics.com${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const breastLocalities = getAllCanonicalBreastLocalities();
  const breastMatrixLines = [
    '',
    '## Breast Imaging (Female-Led 3D Mammography, DBT & Sonomammography) 349-Locality PIN & Suite Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified Suite Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of breastLocalities) {
    const targetSlug = loc.slug in BREAST_LOCATION_ALIASES ? BREAST_LOCATION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in BREAST_LOCATION_ALIASES) {
      breastMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${BREAST_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${toMacroSlug(loc.region)}/${BREAST_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeBreastHubLogistics(loc.slug);
    breastMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'In-center female-led suite · Same-day BI-RADS PDF'} | https://www.henoticdiagnostics.com${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const fertilityLocalities = getAllCanonicalFertilityLocalities();
  const fertilityMatrixLines = [
    '',
    "## Women's Health & Fertility (Follicular Study, AFC, Gynecology USG, HSG & SSG) 349-Locality PIN & Suite Matrix",
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified Suite Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of fertilityLocalities) {
    const targetSlug = loc.slug in FERTILITY_REGION_ALIAS_MAP ? FERTILITY_REGION_ALIAS_MAP[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in FERTILITY_REGION_ALIAS_MAP) {
      fertilityMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${FERTILITY_REGION_ALIAS_MAP[loc.slug]} | — | — | https://www.henoticdiagnostics.com${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${toMacroSlug(loc.region)}/${FERTILITY_REGION_ALIAS_MAP[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeFertilityHubLogistics(loc.slug);
    fertilityMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'In-center female-led suite · 15–30 min PDF relay'} | https://www.henoticdiagnostics.com${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const mriLocalities = getAllCanonicalMriLocalities();
  const mriMatrixLines = [
    '',
    '## MRI Services (3.0T Wide-Bore — 92 Official Scans) 349-Locality PIN & Suite Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified 3.0T Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];
  for (const loc of mriLocalities) {
    const targetSlug = loc.slug in MRI_REGION_ALIASES ? MRI_REGION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in MRI_REGION_ALIASES) {
      mriMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${MRI_REGION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${toMacroSlug(loc.region)}/${MRI_REGION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeMriLocalityLogistics(loc.slug);
    mriMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'In-center 3.0T wide-bore suite · Same-day digital films & PDF'} | https://www.henoticdiagnostics.com${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const ctLocalities = getAllCanonicalCtLocalities();
  const ctMatrixLines = [
    '',
    '## CT Scan Services (128-Slice Low-Dose MDCT — 27 Pillars & 89 Official Scans) 349-Locality PIN & Suite Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified 128-Slice CT Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];
  for (const loc of ctLocalities) {
    const targetSlug = loc.slug in CT_REGION_ALIASES ? CT_REGION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in CT_REGION_ALIASES) {
      ctMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${CT_REGION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${toMacroSlug(loc.region)}/${CT_REGION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeCtLocalityLogistics(loc.slug);
    ctMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF'} | https://www.henoticdiagnostics.com${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const petCtLocalities = getAllCanonicalPetCtLocalities();
  const petCtMatrixLines = [
    '',
    '## PET-CT & Nuclear Medicine (Digital ToF & Gamma SPECT — 28 Pillars & 63 Verified Protocols) 349-Locality PIN & Suite Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Verified PET-CT / SPECT Hub | Distance (km) | Service Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];
  for (const loc of petCtLocalities) {
    const targetSlug = loc.slug in PET_CT_REGION_ALIASES ? PET_CT_REGION_ALIASES[loc.slug] : loc.slug;
    if (!isPublishedUrl(`${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`)) continue;
    if (loc.slug in PET_CT_REGION_ALIASES) {
      petCtMatrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${PET_CT_REGION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${toMacroSlug(loc.region)}/${PET_CT_REGION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computePetCtLocalityLogistics(loc.slug);
    petCtMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report'} | https://www.henoticdiagnostics.com${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${toMacroSlug(loc.region)}/${loc.slug} |`,
    );
  }

  const icLocalities = getAllCanonicalInterventionalLocalities();
  const icMatrixLines = [
    '',
    '## Interventional Cardiology (26 Procedures & 28 Cath Lab Protocols) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Cardiac Hub | Distance (km) | Care Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];
  for (const loc of icLocalities) {
    const targetSlug = loc.slug in INTERVENTIONAL_REGION_ALIASES ? INTERVENTIONAL_REGION_ALIASES[loc.slug] : loc.slug;
    const urlPath = `${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`;
    if (!isPublishedUrl(urlPath)) continue;
    const logistics = computeInterventionalLocalityLogistics(loc.slug);
    icMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '24/7 Cath Lab & Transradial Day-Care'} | https://www.henoticdiagnostics.com${urlPath} |`,
    );
  }

  const liverLocalities = getAllCanonicalLiverLocalities();
  const liverMatrixLines = [
    '',
    '## Liver Health & FibroScan® (10 Pillars & 107 Protocols) 349-Locality PIN & Hub Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest FibroScan® Hub | Distance (km) | Care Window | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];
  for (const loc of liverLocalities) {
    const targetSlug = loc.slug in LIVER_REGION_ALIASES ? LIVER_REGION_ALIASES[loc.slug] : loc.slug;
    const urlPath = `${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}/${toMacroSlug(loc.region)}/${targetSlug}`;
    if (!isPublishedUrl(urlPath)) continue;
    const logistics = computeLiverLocalityLogistics(loc.slug);
    liverMatrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '10–15 Min Painless Scan · ~2 hr MD PDF'} | https://www.henoticdiagnostics.com${urlPath} |`,
    );
  }

  return new NextResponse(`${baseText}\n${matrixLines.join('\n')}\n${allergyMatrixLines.join('\n')}\n${niptMatrixLines.join('\n')}\n${dexaMatrixLines.join('\n')}\n${liquidBiopsyMatrixLines.join('\n')}\n${healthCheckupMatrixLines.join('\n')}\n${ultrasoundMatrixLines.join('\n')}\n${pregnancyMatrixLines.join('\n')}\n${dopplerMatrixLines.join('\n')}\n${diagnosticMatrixLines.join('\n')}\n${pathologyMatrixLines.join('\n')}\n${breastMatrixLines.join('\n')}\n${fertilityMatrixLines.join('\n')}\n${mriMatrixLines.join('\n')}\n${ctMatrixLines.join('\n')}\n${petCtMatrixLines.join('\n')}\n${icMatrixLines.join('\n')}\n${liverMatrixLines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
