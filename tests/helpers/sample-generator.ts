import { REGION_LOCATIONS } from '../../src/config/locations';
import { CITIES } from '../../src/config/cities';
import { COMPARISONS } from '../../src/config/comparisons';
import { CONDITIONS } from '../../src/config/conditions';
import { DOCTORS } from '../../src/config/doctors';
import {
  GENERIC_CATEGORIES,
  LEGACY_REGION_TO_MACRO,
  NO_LOCATION_SERVICES,
} from '../../src/config/taxonomy/generic-categories';
import {
  DEPRECATED_REGIONS,
  DUPLICATE_RAIGAD_LOCATIONS,
} from '../../src/lib/seo/indexing-policy';

export interface PseoTestUrl {
  url: string;
  category:
    | 'static'
    | 'guide'
    | 'service'
    | 'category'
    | 'region'
    | 'location'
    | 'condition'
    | 'doctor'
    | 'compare'
    | 'city'
    | 'gmc';
}

/**
 * Generates a representative sample of canonical indexable 5-level PSEO URLs
 * (zero legacy 301-redirected flat/category/4-segment paths).
 */
export function generatePseoTestSample(targetCount: number = 500): PseoTestUrl[] {
  const sample: PseoTestUrl[] = [];
  const seen = new Set<string>();
  const add = (url: string, category: PseoTestUrl['category']) => {
    if (seen.has(url) || sample.length >= targetCount) return;
    seen.add(url);
    sample.push({ url, category });
  };

  // 1. Canonical Static Core & Legal Pages (zero 301-redirect legacy routes)
  const staticPaths = [
    '/', '/about-us', '/contact', '/services', '/doctors', '/conditions',
    '/blog', '/pricing', '/pay-online', '/locations', '/leadership', '/gallery',
    '/privacy', '/terms', '/cancellation-policy', '/delivery-policy',
    '/grievance-policy', '/medical-disclaimer', '/refund-policy',
  ];
  staticPaths.forEach((p) => add(p, 'static'));

  // 2. Canonical Editorial Guides
  add('/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs', 'guide');
  add('/guides/128-slice-ct-scan-vs-hrct-vs-mri-vs-ultrasound', 'guide');

  // 3. All 18 Dedicated Physical Silo Hubs, Primary Pillars, L4 Macro Hubs & 5-Segment Localities
  const canonicalSiloUrls: Array<[string, PseoTestUrl['category']]> = [
    ['/services/genetic-testing', 'category'],
    ['/services/genetic-testing/whole-exome-sequencing', 'service'],
    ['/services/genetic-testing/whole-exome-sequencing/navi-mumbai', 'region'],
    ['/services/genetic-testing/whole-exome-sequencing/navi-mumbai/kharghar', 'location'],

    ['/services/allergy-testing', 'category'],
    ['/services/allergy-testing/allergy-blood-test', 'service'],
    ['/services/allergy-testing/allergy-blood-test/navi-mumbai', 'region'],
    ['/services/allergy-testing/allergy-blood-test/navi-mumbai/kharghar', 'location'],

    ['/services/prenatal-testing', 'category'],
    ['/services/prenatal-testing/nipt-test', 'service'],
    ['/services/prenatal-testing/nipt-test/navi-mumbai', 'region'],
    ['/services/prenatal-testing/nipt-test/navi-mumbai/kharghar', 'location'],

    ['/services/bone-health', 'category'],
    ['/services/bone-health/dexa-bone-scan', 'service'],
    ['/services/bone-health/dexa-bone-scan/navi-mumbai', 'region'],
    ['/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar', 'location'],

    ['/services/liquid-biopsy', 'category'],
    ['/services/liquid-biopsy/liquid-biopsy-ngs', 'service'],
    ['/services/liquid-biopsy/liquid-biopsy-ngs/navi-mumbai', 'region'],
    ['/services/liquid-biopsy/liquid-biopsy-ngs/navi-mumbai/kharghar', 'location'],

    ['/services/health-checkups', 'category'],
    ['/services/health-checkups/full-body-checkup', 'service'],
    ['/services/health-checkups/full-body-checkup/navi-mumbai', 'region'],
    ['/services/health-checkups/full-body-checkup/navi-mumbai/kharghar', 'location'],

    ['/services/ultrasound-sonography', 'category'],
    ['/services/ultrasound-sonography/ultrasound-scan', 'service'],
    ['/services/ultrasound-sonography/ultrasound-scan/navi-mumbai', 'region'],
    ['/services/ultrasound-sonography/ultrasound-scan/navi-mumbai/kharghar', 'location'],

    ['/services/pregnancy-fetal-medicine', 'category'],
    ['/services/pregnancy-fetal-medicine/pregnancy-sonography', 'service'],
    ['/services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai', 'region'],
    ['/services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai/kharghar', 'location'],

    ['/services/doppler-studies', 'category'],
    ['/services/doppler-studies/color-doppler', 'service'],
    ['/services/doppler-studies/color-doppler/navi-mumbai', 'region'],
    ['/services/doppler-studies/color-doppler/navi-mumbai/kharghar', 'location'],

    ['/services/diagnostic-services', 'category'],
    ['/services/diagnostic-services/diagnostic-center', 'service'],
    ['/services/diagnostic-services/diagnostic-center/navi-mumbai', 'region'],
    ['/services/diagnostic-services/diagnostic-center/navi-mumbai/kharghar', 'location'],

    ['/services/pathology-lab-tests', 'category'],
    ['/services/pathology-lab-tests/blood-test', 'service'],
    ['/services/pathology-lab-tests/blood-test/navi-mumbai', 'region'],
    ['/services/pathology-lab-tests/blood-test/navi-mumbai/kharghar', 'location'],

    ['/services/breast-imaging', 'category'],
    ['/services/breast-imaging/mammography', 'service'],
    ['/services/breast-imaging/mammography/navi-mumbai', 'region'],
    ['/services/breast-imaging/mammography/navi-mumbai/kharghar', 'location'],

    ['/services/womens-fertility', 'category'],
    ['/services/womens-fertility/follicular-study', 'service'],
    ['/services/womens-fertility/follicular-study/navi-mumbai', 'region'],
    ['/services/womens-fertility/follicular-study/navi-mumbai/kharghar', 'location'],

    ['/services/mri-services', 'category'],
    ['/services/mri-services/mri-scan', 'service'],
    ['/services/mri-services/mri-scan/navi-mumbai', 'region'],
    ['/services/mri-services/mri-spine/navi-mumbai/kharghar', 'location'],

    ['/services/ct-scans', 'category'],
    ['/services/ct-scans/ct-scan', 'service'],
    ['/services/ct-scans/ct-scan/navi-mumbai', 'region'],
    ['/services/ct-scans/hrct-chest/navi-mumbai/kharghar', 'location'],
    ['/services/ct-scans/ct-brain/pune/ravet', 'location'],

    ['/services/pet-ct-scans', 'category'],
    ['/services/pet-ct-scans/pet-ct', 'service'],
    ['/services/pet-ct-scans/pet-ct/navi-mumbai', 'region'],
    ['/services/pet-ct-scans/pet-ct/navi-mumbai/kharghar', 'location'],

    ['/services/cardiology/interventional-cardiology', 'category'],
    ['/services/cardiology/interventional-cardiology/coronary-angioplasty', 'service'],
    ['/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai', 'region'],
    ['/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar', 'location'],

    ['/services/liver-health/liver-fibrosis-assessment/liver-fibroscan', 'service'],
    ['/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai', 'region'],
    ['/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar', 'location'],
  ];
  canonicalSiloUrls.forEach(([u, cat]) => add(u, cat));

  // 4. Generic Category Hubs & Canonical L3 Services (6 pure generic categories + genetic-testing non-WES)
  for (const cat of GENERIC_CATEGORIES) {
    add(`/services/${cat.slug}`, 'category');
    for (const svc of cat.services) {
      add(`/services/${cat.slug}/${svc}`, 'service');
    }
  }

  // 5. City Hubs (directory + all cities)
  add('/city', 'city');
  CITIES.forEach((c) => add(`/city/${c.slug}`, 'city'));

  // 6. Comparisons (directory + comparisons)
  add('/compare', 'compare');
  COMPARISONS.forEach((c) => add(`/compare/${c.slug}`, 'compare'));

  // 7. Conditions (up to 40 conditions)
  CONDITIONS.slice(0, 40).forEach((c) => add(`/conditions/${c.id}`, 'condition'));

  // 8. Doctors (all doctors)
  DOCTORS.forEach((d) => add(`/doctors/${d.id}`, 'doctor'));

  // 9. GMC Products (13 products)
  const gmcSlugs = [
    'mri-brain-plain', 'ct-brain-plain', 'pet-ct-whole-body',
    'cbc-test', 'hba1c-test', 'crp-test', 'digital-mammography',
    'bmd-dexa-scan', 'nt-scan', 'anomaly-scan', 'abdomen-ultrasound',
    'fetal-2d-echo', '2d-echo-test',
  ];
  gmcSlugs.forEach((g) => add(`/gmc/${g}`, 'gmc'));

  // 10. Canonical 4-segment Macro Hubs & 5-segment Localities for Generic Services (fill to targetCount)
  const canonicalLegacyRegions = Object.keys(REGION_LOCATIONS).filter(
    (r) => !DEPRECATED_REGIONS.has(r),
  );

  for (const cat of GENERIC_CATEGORIES) {
    const owningServices = cat.services.filter((s) => !NO_LOCATION_SERVICES.has(s)).slice(0, 4);
    for (const svc of owningServices) {
      for (const r of canonicalLegacyRegions) {
        const macro = LEGACY_REGION_TO_MACRO[r];
        if (!macro) continue;
        add(`/services/${cat.slug}/${svc}/${macro}`, 'region');
        if (sample.length >= targetCount) break;
      }
      if (sample.length >= targetCount) break;
    }
    if (sample.length >= targetCount) break;
  }

  for (const cat of GENERIC_CATEGORIES) {
    const owningServices = cat.services.filter((s) => !NO_LOCATION_SERVICES.has(s)).slice(0, 4);
    for (const svc of owningServices) {
      for (const r of canonicalLegacyRegions) {
        const macro = LEGACY_REGION_TO_MACRO[r];
        if (!macro) continue;
        const locs = REGION_LOCATIONS[r] ?? [];
        for (const loc of locs) {
          if (sample.length >= targetCount) break;
          if (r === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc)) continue;
          add(`/services/${cat.slug}/${svc}/${macro}/${loc}`, 'location');
        }
        if (sample.length >= targetCount) break;
      }
      if (sample.length >= targetCount) break;
    }
    if (sample.length >= targetCount) break;
  }

  return sample.slice(0, targetCount);
}
