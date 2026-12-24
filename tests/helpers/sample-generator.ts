import { services } from '../../src/config/services';
import { REGION_LOCATIONS } from '../../src/config/locations';
import { CITIES } from '../../src/config/cities';
import { COMPARISONS } from '../../src/config/comparisons';
import { CONDITIONS } from '../../src/config/conditions';
import { DOCTORS } from '../../src/config/doctors';
import { SERVICE_CATEGORIES } from '../../src/config/categories';
import {
  DEPRECATED_REGIONS,
  DUPLICATE_RAIGAD_LOCATIONS,
  getL1IndexingDirective,
  getL2IndexingDirective,
  getL3IndexingDirective,
} from '../../src/lib/seo/indexing-policy';

export interface PseoTestUrl {
  url: string;
  category: 'static' | 'service' | 'category' | 'region' | 'location' | 'condition' | 'doctor' | 'compare' | 'city' | 'gmc';
}

/**
 * 🎲 Generate a statistical, representative sample of 500 canonical indexable PSEO page URLs
 */
export function generatePseoTestSample(targetCount: number = 500): PseoTestUrl[] {
  const sample: PseoTestUrl[] = [];
  const seen = new Set<string>();
  const add = (url: string, category: PseoTestUrl['category']) => {
    if (seen.has(url)) return;
    seen.add(url);
    sample.push({ url, category });
  };

  // 1. Canonical Static Core & Legal Pages (zero 301-redirect legacy routes)
  const staticPaths = [
    '/', '/about-us', '/contact', '/services', '/doctors', '/conditions',
    '/blog', '/pricing', '/locations', '/leadership', '/gallery',
    '/privacy', '/terms', '/cancellation-policy', '/delivery-policy',
    '/grievance-policy', '/medical-disclaimer', '/refund-policy'
  ];
  staticPaths.forEach(p => add(p, 'static'));

  // 2. Canonical Indexable L1 Services + all six 4-level Silo Hubs, Primary Pillars & Kharghar Localities
  const canonicalSiloUrls = [
    '/services/health-checkups',
    '/services/health-checkups/full-body-checkup',
    '/services/health-checkups/full-body-checkup/kharghar',
    '/services/genetic-testing',
    '/services/genetic-testing/whole-exome-sequencing',
    '/services/genetic-testing/whole-exome-sequencing/kharghar',
    '/services/allergy-testing',
    '/services/allergy-testing/allergy-blood-test',
    '/services/allergy-testing/allergy-blood-test/kharghar',
    '/services/prenatal-testing',
    '/services/prenatal-testing/nipt-test',
    '/services/prenatal-testing/nipt-test/kharghar',
    '/services/bone-health',
    '/services/bone-health/dexa-bone-scan',
    '/services/bone-health/dexa-bone-scan/kharghar',
    '/services/liquid-biopsy',
    '/services/liquid-biopsy/liquid-biopsy-ngs',
    '/services/liquid-biopsy/liquid-biopsy-ngs/kharghar',
  ];
  canonicalSiloUrls.forEach((u) => add(u, 'service'));

  const indexableServices = services.filter((s) => getL1IndexingDirective(s).includeInSitemap);
  indexableServices.slice(0, 30).forEach(s => add(`/services/${s}`, 'service'));

  // 3. Category Hubs (all 19 categories)
  SERVICE_CATEGORIES.forEach(c => add(`/services/category/${c.id}`, 'category'));

  // 4. City Hubs (directory + all cities)
  add('/city', 'city');
  CITIES.forEach(c => add(`/city/${c.slug}`, 'city'));

  // 5. Comparisons (directory + comparisons)
  add('/compare', 'compare');
  COMPARISONS.forEach(c => add(`/compare/${c.slug}`, 'compare'));

  // 6. Conditions (up to 40 conditions)
  CONDITIONS.slice(0, 40).forEach(c => add(`/conditions/${c.id}`, 'condition'));

  // 7. Doctors (all doctors)
  DOCTORS.forEach(d => add(`/doctors/${d.id}`, 'doctor'));

  // 8. GMC Products (13 products)
  const gmcSlugs = [
    'mri-brain-plain', 'ct-brain-plain', 'pet-ct-whole-body',
    'cbc-test', 'hba1c-test', 'crp-test', 'digital-mammography',
    'bmd-dexa-scan', 'nt-scan', 'anomaly-scan', 'abdomen-ultrasound',
    'fetal-2d-echo', '2d-echo-test'
  ];
  gmcSlugs.forEach(g => add(`/gmc/${g}`, 'gmc'));

  // 9. Canonical Indexable Regional L2 Hubs
  const topServices = indexableServices.slice(0, 20);
  const canonicalRegions = Object.keys(REGION_LOCATIONS).filter((r) => !DEPRECATED_REGIONS.has(r));

  topServices.forEach(s => {
    canonicalRegions.forEach(r => {
      if (getL2IndexingDirective(s, r).includeInSitemap) {
        add(`/services/${s}/${r}`, 'region');
      }
    });
  });

  // 10. Canonical Indexable Hyper-local L3 Location Pages (fill up to targetCount)
  for (const s of topServices) {
    for (const r of canonicalRegions) {
      const locs = REGION_LOCATIONS[r] ?? [];
      for (const loc of locs) {
        if (sample.length >= targetCount) break;
        if (r === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc)) continue;
        if (!getL3IndexingDirective(s, r, loc).includeInSitemap) continue;
        add(`/services/${s}/${r}/${loc}`, 'location');
      }
      if (sample.length >= targetCount) break;
    }
    if (sample.length >= targetCount) break;
  }

  return sample.slice(0, targetCount);
}
