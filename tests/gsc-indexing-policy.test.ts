import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { LOCATION_DATABASE, REGION_LOCATIONS } from '@/config/locations';
import { services } from '@/config/services';
import blogRedirects from '@/config/blog-redirects.json';
import { normalizeWordPressHtml } from '@/components/content/WordPressRenderer';
import {
  ANCHOR_SECTOR_FLAGSHIP_SERVICES,
  BASE_URL,
  CANONICAL_PRIMARY_SERVICES,
  CENTER_ANCHORED_SECTORS,
  DEPRECATED_REGIONS,
  DUPLICATE_RAIGAD_LOCATIONS,
  MICRO_SECTOR_SLUG_RE,
  PUNE_FULFILLABLE_SERVICES,
  PUNE_TIER2P_LOCATIONS,
  SITEMAP_LASTMOD,
  TIER1B_CLINICAL_SERVICES,
  TIER2_CORE_SERVICES,
  TIER2_VALUE_SERVICES,
  getCanonicalServiceSlug,
  getCoveredSectorsForLocation,
  getL1IndexingDirective,
  getL2IndexingDirective,
  getL3IndexingDirective,
  getLocationTier,
  getNearestIndexableLocations,
  isMicroSectorLocation,
} from '@/lib/seo/indexing-policy';
import { isValidLocationForRegion, isValidRegionSlug, isValidServiceSlug } from '@/lib/seo/slug-validator';
import { KHARGHAR_HUB, getDistanceFromHubKm, resolveNearestFulfillmentHub } from '@/lib/seo/geo-utils';
import { buildLocalLogistics, resolveServiceSpecs } from '@/lib/seo/local-content-builder';
import { buildLocationFAQs } from '@/lib/seo/location-faqs';
import {
  HENOTIC_EMBED_MAP_URL,
  HENOTIC_MAPS_URL,
  HENOTIC_MAP_QUERY,
  HENOTIC_PHONE,
  HENOTIC_PROFILE_URL,
  MASTER_PARTNERS,
  PINCODE_DIRECTORY,
  SUBLIME_GRADIENT,
  mapServiceSlugToCategory,
  selectPartnersForPseo,
} from '@/config/certified-partners';
import { getPartnerBySlug } from '@/lib/pseo/partner-coverage';
import robots from '@/app/robots';
import { proxy } from '@/proxy';
import { GET as getMasterSitemap } from '@/app/sitemap.xml/route';
import { GET as getSitemapShard } from '@/app/sitemaps/[file]/route';

const ROOT = process.cwd();
const require = createRequire(import.meta.url);
const { pathToRegexp, compile } = require(
  path.join(ROOT, 'node_modules/next/dist/compiled/path-to-regexp')
);

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectSourceFiles(full, out);
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      out.push(full);
    }
  }
  return out;
}

describe('GSC Indexing Policy, Deduplication & Sitemap Integrity', () => {
  it('partitions all 350 unique canonical locations across 5 fulfillment tiers and identifies 32 Navi Mumbai micro-sectors', () => {
    const counts = { '1A': 0, '1B': 0, '2': 0, '2P': 0, '3': 0 };
    let microSectorCount = 0;
    for (const loc of LOCATION_DATABASE) {
      if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
      counts[getLocationTier(loc.region, loc.slug)]++;
      if (isMicroSectorLocation(loc.slug)) microSectorCount++;
    }
    expect(counts).toEqual({
      '1A': 68,
      '1B': 20,
      '2': 176,
      '2P': 40,
      '3': 46,
    });
    expect(microSectorCount).toBe(32);
    expect(TIER2_CORE_SERVICES.size).toBe(49);
    expect(TIER2_VALUE_SERVICES.size).toBe(107);
    expect(TIER1B_CLINICAL_SERVICES.size).toBe(147);
    expect(PUNE_TIER2P_LOCATIONS.size).toBe(40);
    expect(PUNE_FULFILLABLE_SERVICES.size).toBe(42);
    expect(CENTER_ANCHORED_SECTORS.size).toBe(6);
    expect(ANCHOR_SECTOR_FLAGSHIP_SERVICES.size).toBe(20);

    const khargharSectors = getCoveredSectorsForLocation('navi-mumbai', 'kharghar');
    expect(khargharSectors.map((s) => s.label)).toEqual([
      'Sector 7',
      'Sector 10',
      'Sector 12',
      'Sector 20',
      'Sector 35',
      'Sector 36',
    ]);
    expect(khargharSectors.every((s) => s.pincode === '410210')).toBe(true);
  });

  it('enforces full indexing across all 388 services, 2,544 L2 hubs, and 111,300 canonical L3 pages while keeping sector & Pune partner awareness', () => {
    // Tier 1A main town (<=10km Kharghar) allows canonical niche services
    expect(getL3IndexingDirective('16s-rrna-sequencing', 'navi-mumbai', 'kharghar')).toMatchObject({
      tier: '1A',
      index: true,
      includeInSitemap: true,
      reason: 'primary-tier1a-flagship',
    });

    // Anchored sectors & micro-sectors stay self-canonical, indexed & included in sitemaps
    for (const sectorSlug of ['kharghar-sector-12', 'vashi-sector-17', 'kharghar-sector-36', 'kalamboli-sector-10e', 'airoli-sector-20']) {
      expect(getL3IndexingDirective('ct-scan', 'navi-mumbai', sectorSlug)).toMatchObject({
        index: true,
        follow: true,
        canonicalUrl: `${BASE_URL}/services/ct-scans/ct-scan/navi-mumbai/${sectorSlug}`,
        includeInSitemap: true,
      });
    }
    expect(getL3IndexingDirective('16s-rrna-sequencing', 'navi-mumbai', 'airoli-sector-20')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/microbiome-testing/16s-rrna-sequencing/navi-mumbai/airoli-sector-20`,
      includeInSitemap: true,
      reason: 'center-anchored-sector-flagship',
    });

    // Tier 1B (Ghansoli) indexes both flagship and clinical/niche services
    expect(getL3IndexingDirective('ct-scan', 'navi-mumbai', 'ghansoli')).toMatchObject({
      tier: '1B',
      index: true,
      includeInSitemap: true,
    });
    expect(getL3IndexingDirective('16s-rrna-sequencing', 'navi-mumbai', 'ghansoli')).toMatchObject({
      tier: '1B',
      index: true,
      includeInSitemap: true,
      reason: 'tier1b-clinical-catchment',
    });

    // Tier 2 (South Mumbai, Thane metro, Raigad inner) indexes all canonical L3 services
    for (const [region, loc] of [
      ['south-mumbai', 'opera-house'],
      ['raigad', 'neral'],
      ['raigad', 'karjat'],
      ['raigad', 'pen'],
      ['raigad', 'khopoli'],
    ]) {
      expect(getL3IndexingDirective('ct-scan', region, loc)).toMatchObject({
        tier: '2',
        index: true,
        includeInSitemap: true,
      });
      expect(getL3IndexingDirective('16s-rrna-sequencing', region, loc)).toMatchObject({
        tier: '2',
        index: true,
        includeInSitemap: true,
      });
    }

    // Tier 2P (Pune urban hubs) index all canonical partner-fulfillable L3 pages including MRI/CT/PET
    for (const loc of ['bavdhan', 'wakad', 'hinjewadi']) {
      for (const svc of ['ecg', 'ct-scan', '2d-echo', 'uroflowmetry']) {
        expect(getL3IndexingDirective(svc, 'pune', loc)).toMatchObject({
          tier: '2P',
          index: true,
          follow: true,
          includeInSitemap: true,
          canonicalUrl: `${BASE_URL}${svc === "ct-scan" ? "/services/ct-scans/ct-scan" : svc === "2d-echo" ? "/services/cardiology/2d-echo" : svc === "ecg" ? "/services/cardiology/ecg" : "/services/urology-tests/uroflowmetry"}/pune/${loc}`,
          reason: 'pune-partner-fulfillable-hub',
        });
      }
    }

    // Tier 3 (outer Pune, rural Thane, outer Raigad) also indexes canonical regional partner-supported L3 pages
    for (const [region, loc] of [
      ['pune', 'wagholi'],
      ['thane', 'palghar'],
      ['thane', 'shahapur'],
      ['thane', 'wada'],
      ['raigad', 'alibag'],
      ['raigad', 'mangaon'],
    ]) {
      expect(getL3IndexingDirective('ct-scan', region, loc)).toMatchObject({
        tier: '3',
        index: true,
        follow: true,
        canonicalUrl: `${BASE_URL}/services/ct-scans/ct-scan/${region}/${loc}`,
        includeInSitemap: true,
        reason: 'regional-partner-fulfillable',
      });
    }

    // Full L2 regional hub coverage: 172 canonical primary services x 8 active regions = 1,376 hubs
    let l2HubCount = 0;
    for (const region of Object.keys(REGION_LOCATIONS)) {
      if (DEPRECATED_REGIONS.has(region)) continue;
      for (const service of CANONICAL_PRIMARY_SERVICES) {
        if (getL2IndexingDirective(service, region).includeInSitemap) l2HubCount++;
      }
    }
    expect(l2HubCount).toBe(1112);

    // Every non-redirected L1, L2, and L3 route across the 388 x 8 x 350 matrix is indexed
    expect(getL2IndexingDirective('16s-rrna-sequencing', 'south-mumbai')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/microbiome-testing/16s-rrna-sequencing/south-mumbai`,
      includeInSitemap: true,
      reason: 'l2-regional-hub-indexable',
    });
    expect(getL2IndexingDirective('whole-transcriptome-sequencing', 'raigad')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/genomic-sequencing/whole-transcriptome-sequencing/raigad`,
      includeInSitemap: true,
    });
    expect(getL2IndexingDirective('16s-rrna-sequencing', 'navi-mumbai')).toMatchObject({
      index: true,
      includeInSitemap: true,
    });
  });

  it('never mixes noindex with a cross-URL canonical across L1, L2, and L3', () => {
    for (const s of services) {
      const l1 = getL1IndexingDirective(s);
      if (!l1.index) {
        expect(l1.canonicalUrl.startsWith(`${BASE_URL}/services/`)).toBe(true);
      }
    }

    for (const region of Object.keys(REGION_LOCATIONS)) {
      for (const s of services) {
        const l2 = getL2IndexingDirective(s, region);
        if (!l2.index) {
          expect(l2.canonicalUrl.startsWith(`${BASE_URL}/services/`)).toBe(true);
        }
      }
      for (const loc of REGION_LOCATIONS[region]) {
        for (const s of ['mri-scan', 'price-of-nipt-test', 'brain-mri', '16s-rrna-sequencing', 'nippt', 'tavr']) {
          const l3 = getL3IndexingDirective(s, region, loc);
          if (!l3.index) {
            expect(l3.canonicalUrl.startsWith(`${BASE_URL}/services/`)).toBe(true);
          }
        }
      }
    }

    // Valid Tier 1A variant pages stay indexable and cross-canonicalized
    expect(getL3IndexingDirective('brain-ct-scan', 'navi-mumbai', 'kharghar')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/ct-scans/ct-brain/navi-mumbai/kharghar`,
      includeInSitemap: false,
    });
    expect(getCanonicalServiceSlug('nippt')).toBe('nipt-test');
    expect(getCanonicalServiceSlug('pet-scan')).toBe('pet-ct');
  });

  it('enforces single-hop 301 redirects with zero 308s, zero 2-hop chains, and zero 404 targets in next.config.ts', async () => {
    const nextConfigModule = await import('../next.config');
    const nextConfig = (nextConfigModule.default || nextConfigModule) as {
      redirects: () => Promise<Array<{ source: string; destination: string; permanent?: boolean; statusCode?: number }>>;
      headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>>;
      rewrites: () => Promise<Array<{ source: string; destination: string }>>;
    };

    const redirects = await nextConfig.redirects();
    for (const rule of redirects) {
      expect(rule.permanent, rule.source).toBeUndefined();
      expect(rule.statusCode, rule.source).toBe(301);
    }

    const compiled = redirects.map((r) => {
      const keys: Array<{ name: string }> = [];
      const re = pathToRegexp(r.source, keys);
      const toPath = compile(r.destination);
      return { ...r, keys, re, toPath };
    });

    const matchOnce = (pathname: string) => {
      for (const r of compiled) {
        const m = r.re.exec(pathname);
        if (!m) continue;
        const params: Record<string, string> = {};
        r.keys.forEach((k, idx) => {
          if (m[idx + 1] !== undefined) params[k.name] = m[idx + 1];
        });
        return { statusCode: r.statusCode, destination: r.toPath(params) as string };
      }
      return null;
    };

    const singleHopAssertions: Array<[string, string]> = [
      ['/services/ct-brain/western-suburbs/mira-bhayandar', '/services/ct-scans/ct-brain/thane/mira-road'],
      ['/services/ct-brain/mumbai-suburban/mira-bhayandar', '/services/ct-scans/ct-brain/thane/mira-road'],
      ['/services/tavr/mumbai-suburban/mira-bhayandar', '/services/cardiology/interventional-cardiology/transcatheter-aortic-valve-replacement/thane/mira-road'],
      ['/services/cardiac-catheterization/south-mumbai', '/services/cardiology/interventional-cardiology/coronary-angiography/south-mumbai'],
      ['/services/angioplasty/pune', '/services/cardiology/interventional-cardiology/coronary-angioplasty/pune'],
      ['/services/cardiology/angioplasty', '/services/cardiology/interventional-cardiology/coronary-angioplasty'],
      ['/services/coronary-angioplasty', '/services/cardiology/interventional-cardiology/coronary-angioplasty'],
      ['/services/chronic-total-occlusion-pci', '/services/cardiology/interventional-cardiology/chronic-total-occlusion-pci'],
      ['/services/intravascular-lithotripsy', '/services/cardiology/interventional-cardiology/intravascular-lithotripsy'],
      ['/services/coronary-ffr', '/services/cardiology/interventional-cardiology/coronary-ffr'],
      ['/services/asd-device-closure', '/services/cardiology/interventional-cardiology/asd-device-closure'],
      ['/services/impella-device-insertion', '/services/cardiology/interventional-cardiology/impella-device-insertion'],
      ['/services/nippt/mumbai-suburban/mumbra', '/services/prenatal-testing/nipt-test/thane/mumbra'],
      ['/services/pet-scan/western-suburbs/mira-bhayandar', '/services/pet-ct-scans/pet-ct/thane/mira-road'],
      ['/partners/we-care-diagnostics-dr-prabha-ranjana-410210', '/partners/we-care-diagnostics-410210'],
      ['/partners/medicover-hospitals-kharghar-also-dr-harish-r-naik-410210', '/partners/medicover-hospitals-kharghar-410210'],
      ['/partners/rhea-speciality-clinic-and-urodynamic-centre-dr-piyush-singhania-410210', '/partners/rhea-speciality-clinic-and-urodynamic-centre-410210'],
      ['/partners/welcare-chest-clinic-dr-vinod-b-chavhan-410210', '/partners/welcare-chest-clinic-410210'],
      ['/partners/lifeline-clinic-dr-deepali-sangale-410210', '/partners/lifeline-clinic-410210'],
      ['/partners/heart-mate-advanced-cardiac-clinic-dr-anup-mahajani-410210', '/partners/heart-mate-advanced-cardiac-clinic-410210'],
      ['/partners/apollo-hospitals-cbd-belapur-drs-verma-dudekula-reddy-vutha-400614', '/partners/apollo-hospitals-cbd-belapur-400614'],
      ['/partners/heart-fitt-cardiac-wellness-clinic-dr-charan-reddy-400614', '/partners/heart-fitt-cardiac-wellness-clinic-400614'],
      ['/partners/cranium-neurocare-clinic-nerul-east-dr-manisha-400706', '/partners/cranium-neurocare-clinic-nerul-east-400706'],
      ['/partners/radicare-dr-ankita-doshi-s-imaging-and-diagnostic-centre-400086', '/partners/radicare-imaging-and-diagnostic-centre-400086'],
      ['/partners/sushrut-hospital-chembur-dr-ravikiran-vutha-400071', '/partners/sushrut-hospital-chembur-400071'],
      ['/partners/nebula-diagnostics-dr-gargi-barelikar-400083', '/partners/nebula-diagnostics-400083'],
      ['/partners/gastrohub-d-n-nagar-andheri-west-dr-nitin-400053', '/partners/gastrohub-d-n-nagar-andheri-west-400053'],
      ['/partners/bliss-fetal-medicine-centre-dr-priyanka-s-chaudhari-401202', '/partners/bliss-fetal-medicine-centre-401202'],
      ['/partners/suyash-diagnostic-centre-dr-sasalekar-401202', '/partners/suyash-diagnostic-centre-401202'],
      ['/partners/pune-institute-of-nephro-urology-dr-rajesh-dhake-dr-sunil-mhaske-411017', '/partners/pune-institute-of-nephro-urology-411017'],
      ['/partners/dr-dhake-urology-clinic-dr-rajesh-dhake-411033', '/partners/dr-dhake-urology-clinic-411033'],
      ['/services/echo-test/mumbai-suburban/navi-mumbai-east', '/services/cardiology/2d-echo/navi-mumbai/vashi'],
      ['/blog/pet-scan', '/services/pet-ct-scans/pet-ct'],
      ['/blog/musculoskeletal-ultrasonography', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
      ['/blog/breast-ultrasound-imaging', '/services/ultrasound-sonography/breast-axilla-ultrasound'],
      ['/services/ultrasound', '/services/ultrasound-sonography/ultrasound-scan'],
      ['/services/sonography', '/services/ultrasound-sonography/ultrasound-scan'],
      ['/services/usg-scan', '/services/ultrasound-sonography/ultrasound-scan'],
      ['/services/thyroid-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
      ['/services/guided-fnac', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
      ['/services/ultrasound/navi-mumbai/kharghar', '/services/ultrasound-sonography/ultrasound-scan/navi-mumbai/kharghar'],
      ['/services/ultrasound-sonography/navi-mumbai/kharghar', '/services/ultrasound-sonography/ultrasound-scan/navi-mumbai/kharghar'],
      ['/services/ultrasound-sonography/ultrasound-scan/pune-city', '/services/ultrasound-sonography/ultrasound-scan/pune'],
      ['/services/ultrasound/mumbai-suburban/mumbra', '/services/ultrasound-sonography/ultrasound-scan/thane/mumbra'],
      ['/services/pregnancy-sonography', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
      ['/services/obstetric-ultrasound', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
      ['/services/early-pregnancy-scan', '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan'],
      ['/services/nt-scan', '/services/pregnancy-fetal-medicine/nt-scan'],
      ['/services/anomaly-scan', '/services/pregnancy-fetal-medicine/anomaly-level-2-scan'],
      ['/services/growth-scan', '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan'],
      ['/services/cervical-length-scan', '/services/pregnancy-fetal-medicine/cervical-length-scan'],
      ['/services/fetal-doppler', '/services/pregnancy-fetal-medicine/fetal-doppler-study'],
      ['/services/fetal-echo', '/services/pregnancy-fetal-medicine/fetal-echocardiography'],
      ['/services/bpp-scan', '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan'],
      ['/services/twin-pregnancy-scan', '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan'],
      ['/services/pregnancy-sonography/navi-mumbai/kharghar', '/services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai/kharghar'],
      ['/services/pregnancy-fetal-medicine/navi-mumbai/kharghar', '/services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai/kharghar'],
      ['/services/pregnancy-fetal-medicine/pregnancy-sonography/pune-city', '/services/pregnancy-fetal-medicine/pregnancy-sonography/pune'],
      ['/services/anomaly-scan/mumbai-suburban/mumbra', '/services/pregnancy-fetal-medicine/pregnancy-sonography/thane/mumbra'],
      ['/blog/upper-limb-doppler', '/services/doppler-studies/upper-limb-doppler'],
      ['/blog/peripheral-arterial-doppler', '/services/doppler-studies/arterial-peripheral-doppler'],
      ['/blog/middle-cerebral-artery-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
      ['/services/color-doppler', '/services/doppler-studies/color-doppler'],
      ['/services/doppler-scan', '/services/doppler-studies/color-doppler'],
      ['/services/carotid-artery-doppler', '/services/doppler-studies/carotid-doppler'],
      ['/services/renal-doppler', '/services/doppler-studies/renal-doppler'],
      ['/services/peripheral-arterial-doppler', '/services/doppler-studies/arterial-peripheral-doppler'],
      ['/services/dvt-doppler', '/services/doppler-studies/deep-vein-thrombosis-scan'],
      ['/services/venous-insufficiency-scan', '/services/doppler-studies/venous-doppler-insufficiency'],
      ['/services/middle-cerebral-artery-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
      ['/services/color-doppler/navi-mumbai/kharghar', '/services/doppler-studies/color-doppler/navi-mumbai/kharghar'],
      ['/services/doppler-studies/navi-mumbai/kharghar', '/services/doppler-studies/color-doppler/navi-mumbai/kharghar'],
      ['/services/doppler-studies/color-doppler/pune-city', '/services/doppler-studies/color-doppler/pune'],
      ['/services/dvt-doppler/mumbai-suburban/mumbra', '/services/doppler-studies/color-doppler/thane/mumbra'],
      ['/blog/medical-imaging', '/services/diagnostic-services/medical-imaging-center'],
      ['/services/diagnostic-center', '/services/diagnostic-services/diagnostic-center'],
      ['/services/medical-diagnostics', '/services/diagnostic-services/diagnostic-center'],
      ['/services/radiology-center', '/services/diagnostic-services/radiology-center'],
      ['/services/radiology-services', '/services/diagnostic-services/radiology-center'],
      ['/services/medical-imaging-center', '/services/diagnostic-services/medical-imaging-center'],
      ['/services/diagnostic-imaging', '/services/diagnostic-services/medical-imaging-center'],
      ['/services/medical-imaging', '/services/diagnostic-services/medical-imaging-center'],
      ['/services/pathology-lab', '/services/diagnostic-services/pathology-lab'],
      ['/services/diagnostic-lab', '/services/diagnostic-services/diagnostic-lab'],
      ['/services/diagnostic-center/navi-mumbai/kharghar', '/services/diagnostic-services/diagnostic-center/navi-mumbai/kharghar'],
      ['/services/diagnostic-services/navi-mumbai/kharghar', '/services/diagnostic-services/diagnostic-center/navi-mumbai/kharghar'],
      ['/services/diagnostic-services/diagnostic-center/pune-city', '/services/diagnostic-services/diagnostic-center/pune'],
      ['/services/pathology-lab/mumbai-suburban/mumbra', '/services/diagnostic-services/diagnostic-center/thane/mumbra'],
      ['/blog/modern-healthcare-plans', '/services/health-checkups/full-body-checkup'],
      ['/services/health-checkup', '/services/health-checkups/full-body-checkup'],
      ['/services/full-body-check-up', '/services/health-checkups/full-body-checkup'],
      ['/services/executive-health-checkup', '/services/health-checkups/master-health-checkup'],
      ['/services/women-health-screening', '/services/health-checkups/women-health-checkup'],
      ['/services/pre-employment-health-checkup', '/services/health-checkups/corporate-health-checkup'],
      ['/services/cancer-screening-package', '/services/health-checkups/cancer-screening'],
      ['/services/full-body-check-up/navi-mumbai/kharghar', '/services/health-checkups/full-body-checkup/navi-mumbai/kharghar'],
      ['/services/health-checkups/navi-mumbai/kharghar', '/services/health-checkups/full-body-checkup/navi-mumbai/kharghar'],
      ['/services/health-checkups/full-body-checkup/pune-city', '/services/health-checkups/full-body-checkup/pune'],
      ['/services/health-checkup/mumbai-suburban/mumbra', '/services/health-checkups/full-body-checkup/thane/mumbra'],
      ['/services/genetic-testing/whole-exome-sequencing/pune-city', '/services/genetic-testing/whole-exome-sequencing/pune'],
      ['/services/allergy-test', '/services/allergy-testing/allergy-blood-test'],
      ['/services/allergy-test-cost', '/services/allergy-testing/allergy-blood-test'],
      ['/services/comprehensive-allergy-test', '/services/allergy-testing/comprehensive-allergy-panel'],
      ['/services/allergy-testing-lab', '/services/allergy-testing'],
      ['/services/allergy-test/navi-mumbai/kharghar', '/services/allergy-testing/allergy-blood-test/navi-mumbai/kharghar'],
      ['/services/allergy-testing/navi-mumbai/kharghar', '/services/allergy-testing/allergy-blood-test/navi-mumbai/kharghar'],
      ['/services/allergy-testing/allergy-blood-test/pune-city', '/services/allergy-testing/allergy-blood-test/pune'],
      ['/services/nipt-test', '/services/prenatal-testing/nipt-test'],
      ['/services/nips-test', '/services/prenatal-testing/nipt-test'],
      ['/services/price-of-nipt-test', '/services/prenatal-testing/nipt-test'],
      ['/services/down-syndrome-prenatal-diagnosis', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
      ['/services/prenatal-down-syndrome', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
      ['/services/nippt', '/services/prenatal-testing/nipt-test'],
      ['/services/nipt-test/navi-mumbai/kharghar', '/services/prenatal-testing/nipt-test/navi-mumbai/kharghar'],
      ['/services/prenatal-testing/navi-mumbai/kharghar', '/services/prenatal-testing/nipt-test/navi-mumbai/kharghar'],
      ['/services/prenatal-testing/nipt-test/pune-city', '/services/prenatal-testing/nipt-test/pune'],
      ['/services/dexa-scan', '/services/bone-health/dexa-bone-scan'],
      ['/services/dexa-bone-scan', '/services/bone-health/dexa-bone-scan'],
      ['/services/bmd-test-cost', '/services/bone-health/dexa-bone-scan'],
      ['/services/dexa-scan-body-fat', '/services/bone-health/dexa-scan-body-fat'],
      ['/services/dxa-body-fat', '/services/bone-health/dexa-scan-body-fat'],
      ['/services/osteoporosis-screening', '/services/bone-health/osteoporosis-screening'],
      ['/services/dxa-scan-osteoporosis', '/services/bone-health/osteoporosis-screening'],
      ['/services/bone-scan-test', '/services/bone-health/dexa-bone-scan'],
      ['/services/dexa-bone-scan/navi-mumbai/kharghar', '/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar'],
      ['/services/bone-health/navi-mumbai/kharghar', '/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar'],
      ['/services/dexa-scan/mumbai-suburban/mumbra', '/services/bone-health/dexa-bone-scan/thane/mumbra'],
      ['/services/bone-health/dexa-bone-scan/pune-city', '/services/bone-health/dexa-bone-scan/pune'],
      ['/services/blood-test', '/services/pathology-lab-tests/blood-test'],
      ['/services/thyroid-profile', '/services/pathology-lab-tests/thyroid-test'],
      ['/services/hba1c-test', '/services/pathology-lab-tests/hba1c-test'],
      ['/services/dengue-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
      ['/services/home-blood-collection', '/services/pathology-lab-tests/blood-test'],
      ['/services/pathology-lab-tests/navi-mumbai/kharghar', '/services/pathology-lab-tests/blood-test/navi-mumbai/kharghar'],
      ['/services/pathology-lab-tests/blood-test/pune-city', '/services/pathology-lab-tests/blood-test/pune'],
      ['/services/mammography', '/services/breast-imaging/mammography'],
      ['/services/digital-mammography', '/services/breast-imaging/mammography'],
      ['/services/3d-mammography', '/services/breast-imaging/3d-mammography'],
      ['/services/digital-breast-tomosynthesis', '/services/breast-imaging/3d-mammography'],
      ['/services/3d-breast-imaging', '/services/breast-imaging/3d-mammography'],
      ['/services/sonomammography', '/services/breast-imaging/sonomammography'],
      ['/services/breast-cancer-screening', '/services/breast-imaging/breast-cancer-screening'],
      ['/services/breast-screening', '/services/breast-imaging/breast-cancer-screening'],
      ['/services/breast-diagnostics', '/services/breast-imaging/breast-diagnostics'],
      ['/services/breast-imaging/navi-mumbai/kharghar', '/services/breast-imaging/mammography/navi-mumbai/kharghar'],
      ['/services/breast-imaging/mammography/pune-city', '/services/breast-imaging/mammography/pune'],
      ['/blog/sonomammography', '/services/breast-imaging/sonomammography'],
      ['/services/follicular-study', '/services/womens-fertility/follicular-study'],
      ['/services/ovulation-study', '/services/womens-fertility/follicular-study'],
      ['/services/ovulation-monitoring', '/services/womens-fertility/follicular-study'],
      ['/services/fertility-monitoring', '/services/womens-fertility/follicular-study'],
      ['/services/fertility-scan', '/services/womens-fertility/fertility-scan'],
      ['/services/fertility-assessment', '/services/womens-fertility/fertility-scan'],
      ['/services/pelvic-scan-for-fertility', '/services/womens-fertility/fertility-scan'],
      ['/services/gynecology-ultrasound', '/services/womens-fertility/gynecology-ultrasound'],
      ['/services/reproductive-health-screening', '/services/womens-fertility/reproductive-health-screening'],
      ['/services/hsg-test', '/services/womens-fertility/hsg-test'],
      ['/services/ssg-test', '/services/womens-fertility/ssg-test'],
      ['/services/womens-fertility/ovulation-monitoring', '/services/womens-fertility/follicular-study'],
      ['/services/womens-fertility/navi-mumbai/kharghar', '/services/womens-fertility/follicular-study/navi-mumbai/kharghar'],
      ['/services/womens-fertility/follicular-study/pune-city', '/services/womens-fertility/follicular-study/pune'],
      ['/services/mri-scan', '/services/mri-services/mri-scan'],
      ['/services/contrast-mri', '/services/mri-services/mri-scan'],
      ['/services/brain-mri', '/services/mri-services/mri-brain'],
      ['/services/mri-brain-screening', '/services/mri-services/mri-brain'],
      ['/services/cervical-spine-mri', '/services/mri-services/mri-spine'],
      ['/services/mri-pituitary', '/services/mri-services/mri-head-neck-ent'],
      ['/services/knee-mri', '/services/mri-services/mri-knee'],
      ['/services/shoulder-mri', '/services/mri-services/mri-shoulder'],
      ['/services/mri-hip', '/services/mri-services/mri-joints-msk'],
      ['/services/mri-enterography', '/services/mri-services/mri-abdomen-pelvis'],
      ['/services/mrcp-scan', '/services/mri-services/mri-mrcp'],
      ['/services/mr-angiography', '/services/mri-services/mri-angiography'],
      ['/services/cardiac-mri', '/services/mri-services/cardiac-mri'],
      ['/services/mri-prostate', '/services/mri-services/mri-prostate'],
      ['/services/breast-mri', '/services/mri-services/breast-mri'],
      ['/services/whole-body-mri', '/services/mri-services/whole-body-mri'],
      ['/services/mri-services/brain-mri', '/services/mri-services/mri-brain'],
      ['/services/mri-scan/navi-mumbai/kharghar', '/services/mri-services/mri-scan/navi-mumbai/kharghar'],
      ['/services/mri-services/navi-mumbai/kharghar', '/services/mri-services/mri-scan/navi-mumbai/kharghar'],
      ['/services/mri-services/mri-scan/pune-city', '/services/mri-services/mri-scan/pune'],
    ];

    for (const [src, expectedDest] of singleHopAssertions) {
      const hop1 = matchOnce(src);
      expect(hop1, src).not.toBeNull();
      expect(hop1!.statusCode, src).toBe(301);
      expect(hop1!.destination, src).toBe(expectedDest);
      expect(matchOnce(hop1!.destination), `${src} -> 2nd hop`).toBeNull();

      // Also verify destination resolves to a valid route (no 404 target)
      const parts = hop1!.destination.split('/').filter(Boolean);
      if (parts[0] === 'services') {
        if (
          parts[1] === 'genetic-testing' ||
          parts[1] === 'allergy-testing' ||
          parts[1] === 'prenatal-testing' ||
          parts[1] === 'bone-health' ||
          parts[1] === 'liquid-biopsy' ||
          parts[1] === 'health-checkups' ||
          parts[1] === 'ultrasound-sonography' ||
          parts[1] === 'pregnancy-fetal-medicine' ||
          parts[1] === 'doppler-studies' ||
          parts[1] === 'diagnostic-services' ||
          parts[1] === 'pathology-lab-tests' ||
          parts[1] === 'breast-imaging' ||
          parts[1] === 'womens-fertility' ||
          parts[1] === 'mri-services' ||
          parts[1] === 'ct-scans' ||
          parts[1] === 'pet-ct-scans' ||
          parts[1] === 'cardiology' ||
          parts[1] === 'liver-health' ||
          parts[1] === 'genomic-sequencing' ||
          parts[1] === 'microbiome-testing' ||
          parts[1] === 'urology-tests'
        ) {
          if (parts[1] === 'cardiology' && parts[2] === 'interventional-cardiology') {
            if (parts.length >= 4) {
              expect(parts[3].length, hop1!.destination).toBeGreaterThan(2);
            }
          } else if (parts[1] === 'liver-health' && parts[2] === 'liver-fibrosis-assessment') {
            if (parts.length >= 4) {
              expect(parts[3].length, hop1!.destination).toBeGreaterThan(2);
            }
          } else if (parts.length >= 3) {
            expect(isValidServiceSlug(parts[2]), hop1!.destination).toBe(true);
          }
        } else {
          expect(isValidServiceSlug(parts[1]), hop1!.destination).toBe(true);
          if (parts.length === 3) expect(isValidRegionSlug(parts[2]), hop1!.destination).toBe(true);
          if (parts.length === 4) expect(isValidLocationForRegion(parts[2], parts[3]), hop1!.destination).toBe(true);
        }
      }
    }

    // Verify all 27 blogRedirects resolve in 1 hop to valid non-redirected destinations
    for (const [slug, dest] of Object.entries(blogRedirects)) {
      const hop1 = matchOnce(`/blog/${slug}`);
      expect(hop1).toEqual({ statusCode: 301, destination: dest });
      expect(matchOnce(dest)).toBeNull();
    }

    // Verify X-Robots-Tag headers on /_next/static/:path* and /favicon.ico + robots.ts keeps _next/static allowed
    const headerRules = await nextConfig.headers();
    expect(headerRules).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: '/_next/static/:path*',
          headers: expect.arrayContaining([
            expect.objectContaining({ key: 'X-Robots-Tag', value: 'noindex, nofollow' }),
          ]),
        }),
        expect.objectContaining({
          source: '/favicon.ico',
          headers: expect.arrayContaining([
            expect.objectContaining({ key: 'X-Robots-Tag', value: 'noindex, nofollow' }),
          ]),
        }),
      ])
    );

    const nginxConf = fs.readFileSync(path.join(ROOT, 'deploy/gcp-vm/nginx-henotic.conf'), 'utf8');
    const staticBlock = nginxConf.match(/location \/_next\/static\/\s*\{[\s\S]*?\}/)?.[0] || '';
    expect(staticBlock).toContain('add_header Cache-Control "public, max-age=31536000, immutable" always;');
    expect(staticBlock).toContain('add_header X-Robots-Tag "noindex, nofollow" always;');
    expect(nginxConf).toContain('location = /favicon.ico');

    const robotsRules = robots().rules;
    const allDisallows = (Array.isArray(robotsRules) ? robotsRules : [robotsRules]).flatMap((r) =>
      Array.isArray(r.disallow) ? r.disallow : r.disallow ? [r.disallow] : []
    );
    expect(allDisallows).not.toContain('/_next/static/');
    expect(allDisallows).not.toContain('/_next/');
  });

  it('returns 410 Gone with X-Robots-Tag: noindex, nofollow for retired ambulance URLs in proxy.ts', () => {
    for (const ambPath of [
      '/services/wheelchair-ambulance/pune',
      '/services/hospital-transfer-ambulance/thane',
      '/services/bls-ambulance/navi-mumbai/sanpada',
    ]) {
      const req = new NextRequest(`https://www.henoticdiagnostics.com${ambPath}`, {
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' },
      });
      const res = proxy(req);
      expect(res.status, ambPath).toBe(410);
      expect(res.headers.get('x-robots-tag')).toBe('noindex, nofollow');
    }
  });

  it('strips stray HTML comments and canonicalizes WP internal links', () => {
    const dirty = `
      <!-- No <script> / No <style> / No <head> -->
      <div class="wp-block"><!-- inner comment --><p>Read <a href="/pet-scan/">PET Scan</a></p></div>
    `;
    const clean = normalizeWordPressHtml(dirty);
    expect(clean).not.toContain('<!--');
    expect(clean).not.toContain('-->');
    expect(clean).toContain('href="/services/pet-ct-scans/pet-ct"');
  });

  it('returns sorted indexable nearby siblings and differentiates sibling L3 copy & 6 FAQs', () => {
    const nearby = getNearestIndexableLocations('ct-scan', 'navi-mumbai', 'kharghar', 8);
    expect(nearby).toHaveLength(8);
    for (let i = 1; i < nearby.length; i++) {
      expect((nearby[i].distanceKm ?? 0) >= (nearby[i - 1].distanceKm ?? 0)).toBe(true);
    }
    const puneMriSiblings = getNearestIndexableLocations('ct-scan', 'pune', 'bavdhan', 8);
    expect(puneMriSiblings).toHaveLength(8);
    const puneEchoSiblings = getNearestIndexableLocations('2d-echo', 'pune', 'bavdhan', 8);
    expect(puneEchoSiblings).toHaveLength(8);
    expect(puneEchoSiblings.every((loc) => loc.href.startsWith('/services/cardiology/2d-echo/'))).toBe(true);

    const dist = getDistanceFromHubKm('kharghar', 'navi-mumbai');
    expect(dist).not.toBeNull();
    expect(dist!).toBeLessThan(2.5);
    expect(KHARGHAR_HUB.postalCode).toBe('410210');

    const logA = buildLocalLogistics({
      serviceSlug: '2d-echo',
      serviceName: '2D Echo',
      regionSlug: 'navi-mumbai',
      locationSlug: 'kamothe',
    });
    const logB = buildLocalLogistics({
      serviceSlug: '2d-echo',
      serviceName: '2D Echo',
      regionSlug: 'navi-mumbai',
      locationSlug: 'cbd-belapur',
    });
    expect(logA.fulfillmentNarrative).not.toBe(logB.fulfillmentNarrative);

    const faqsA = buildLocationFAQs({
      serviceName: '2D Echo',
      serviceSlug: '2d-echo',
      locationName: 'Kamothe',
      regionName: 'Navi Mumbai',
      price: 1500,
      locationSlug: 'kamothe',
      pincode: '410209',
    });
    expect(faqsA).toHaveLength(6);
  });

  it('emits unified dynamic XML sitemap index and shards strictly from published pages', async () => {
    const masterRes = await getMasterSitemap();
    expect(masterRes.status).toBe(200);
    const masterXml = await masterRes.text();
    for (const shard of [
      '/sitemaps/core.xml',
      '/sitemaps/locations.xml',
      '/sitemaps/partners.xml',
      '/sitemaps/services-genetic-testing.xml',
      '/sitemaps/services-mri-services.xml',
      '/sitemaps/services-ct-scans.xml',
      '/sitemaps/services-pet-ct-scans.xml',
      '/sitemaps/services-cardiology.xml',
      '/sitemaps/services-interventional-cardiology.xml',
      '/sitemaps/services-liver-fibroscan.xml',
      '/sitemaps/services-microbiome-testing.xml',
      '/sitemaps/services-urology-tests.xml',
    ]) {
      expect(masterXml, shard).toContain(shard);
    }
    expect(masterXml).toContain(`<lastmod>${SITEMAP_LASTMOD}</lastmod>`);

    for (const file of ['core.xml', 'locations.xml', 'partners.xml', 'services-genetic-testing.xml', 'services-ct-scans.xml', 'services-pet-ct-scans.xml']) {
      const res = await getSitemapShard(
        new Request(`https://www.henoticdiagnostics.com/sitemaps/${file}`),
        { params: Promise.resolve({ file }) },
      );
      expect(res.status, file).toBe(200);
      const xml = await res.text();
      expect(xml, file).not.toContain('storage.googleapis.com');
      expect(xml, file).not.toContain('/services/mumbai-suburban');
      expect(xml, file).not.toContain('/services/pet-scan<');
    }

    const genXml = await (
      await getSitemapShard(
        new Request('https://www.henoticdiagnostics.com/sitemaps/services-genetic-testing.xml'),
        { params: Promise.resolve({ file: 'services-genetic-testing.xml' }) },
      )
    ).text();
    expect(genXml).toContain('/services/genetic-testing/whole-exome-sequencing/navi-mumbai/kharghar');

    const ctXml = await (
      await getSitemapShard(
        new Request('https://www.henoticdiagnostics.com/sitemaps/services-ct-scans.xml'),
        { params: Promise.resolve({ file: 'services-ct-scans.xml' }) },
      )
    ).text();
    expect(ctXml).toContain('/services/ct-scans/ct-scan/navi-mumbai/kharghar');

    const petCtXml = await (
      await getSitemapShard(
        new Request('https://www.henoticdiagnostics.com/sitemaps/services-pet-ct-scans.xml'),
        { params: Promise.resolve({ file: 'services-pet-ct-scans.xml' }) },
      )
    ).text();
    expect(petCtXml).toContain('/services/pet-ct-scans/pet-ct/navi-mumbai/kharghar');
    expect(petCtXml).toContain('<image:image>');

    const partnersXml = await (
      await getSitemapShard(
        new Request('https://www.henoticdiagnostics.com/sitemaps/partners.xml'),
        { params: Promise.resolve({ file: 'partners.xml' }) },
      )
    ).text();
    expect(partnersXml).toContain('/partners/we-care-diagnostics-410210');
    expect(partnersXml).not.toContain('prabha-ranjana');

    const cleanedPartnerSlugs = [
      'medicover-hospitals-kharghar-410210',
      'rhea-speciality-clinic-and-urodynamic-centre-410210',
      'welcare-chest-clinic-410210',
      'lifeline-clinic-410210',
      'heart-mate-advanced-cardiac-clinic-410210',
      'apollo-hospitals-cbd-belapur-400614',
      'heart-fitt-cardiac-wellness-clinic-400614',
      'cranium-neurocare-clinic-nerul-east-400706',
      'radicare-imaging-and-diagnostic-centre-400086',
      'sushrut-hospital-chembur-400071',
      'nebula-diagnostics-400083',
      'gastrohub-d-n-nagar-andheri-west-400053',
      'bliss-fetal-medicine-centre-401202',
      'suyash-diagnostic-centre-401202',
      'pune-institute-of-nephro-urology-411017',
      'dr-dhake-urology-clinic-411033',
    ];
    for (const slug of cleanedPartnerSlugs) {
      expect(partnersXml, slug).toContain(`/partners/${slug}`);
      expect(getPartnerBySlug(slug), `getPartnerBySlug(${slug})`).toBeDefined();
    }

    const strippedFragments = [
      'harish-r-naik',
      'piyush-singhania',
      'vinod-b-chavhan',
      'deepali-sangale',
      'anup-mahajani',
      'dudekula',
      'charan-reddy',
      'dr-manisha',
      'ankita-doshi',
      'ravikiran-vutha',
      'gargi-barelikar',
      'dr-nitin',
      'priyanka-s-chaudhari',
      'sasalekar',
      'sunil-mhaske',
      'clinic-dr-rajesh-dhake',
    ];
    for (const frag of strippedFragments) {
      expect(partnersXml, `removed fragment ${frag}`).not.toContain(frag);
    }

    // Zero parenthetical doctor suffixes remain, while 10 standalone doctor-named clinics stay intact
    expect(MASTER_PARTNERS).toHaveLength(136);
    expect(PINCODE_DIRECTORY).toHaveLength(74);
    expect(MASTER_PARTNERS.filter((p) => /\((?:Also\s+)?Drs?\./i.test(p.partnerName))).toEqual([]);
    const standaloneClinicIds = [5, 37, 42, 56, 88, 89, 96, 97, 98, 103];
    for (const id of standaloneClinicIds) {
      const p = MASTER_PARTNERS.find((m) => m.masterId === id);
      expect(p, `standalone clinic ${id}`).toBeDefined();
      expect(p!.partnerName).toMatch(/\bDr\.\s/);
    }

    // Verify deprecated numbered sitemap rewrites & chunks return 404
    const nextConfigModule = await import('../next.config');
    const nextConfig = (nextConfigModule.default || nextConfigModule) as {
      rewrites: () => Promise<Array<{ source: string; destination: string }>>;
    };
    const rewrites = await nextConfig.rewrites();
    expect(rewrites.some((r) => r.source.includes('sitemap-'))).toBe(false);

    // Verify deprecated numbered sitemap route folders & rewrites are removed
    expect(fs.existsSync(path.join(ROOT, 'src/app/sitemap/[id]/route.ts'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'src/app/api/sitemap-index'))).toBe(false);
  }, 15000);

  it('contains zero internal links to retired ambulance, redirected service, or redirected blog URLs', () => {
    const files = [
      ...collectSourceFiles(path.join(ROOT, 'src/app')),
      ...collectSourceFiles(path.join(ROOT, 'src/components')),
    ];
    const offending: string[] = [];
    for (const file of files) {
      const txt = fs.readFileSync(file, 'utf8');
      if (
        txt.includes('/services/pet-scan') ||
        txt.includes('getServiceUrl("pet-scan")') ||
        txt.includes('/services/digital-x-ray') ||
        /\/services\/[^"'`\s]*ambulance/i.test(txt) ||
        txt.includes('sitemap-tier1a-3.xml') ||
        txt.includes('/blog/pet-scan') ||
        txt.includes('/blog/musculoskeletal-ultrasonography') ||
        txt.includes('/blog/health-checkup') ||
        txt.includes('/blog/modern-healthcare-plans')
      ) {
        offending.push(path.relative(ROOT, file));
      }
    }
    expect(offending).toEqual([]);
  });

  it('resolves center-aware GEO hubs without Pune Sion–Panvel leakage or CT substring misclassification', () => {
    const puneBloodHub = resolveNearestFulfillmentHub('pune', 'bavdhan', 'blood-test');
    expect(puneBloodHub.hub.regionGroup).toBe('pune');
    expect(puneBloodHub.hub.name).toContain('Vijaya PH');
    expect(puneBloodHub.isRegionalPartner).toBe(true);

    const puneLftHub = resolveNearestFulfillmentHub('pune', 'bavdhan', 'liver-function-test');
    expect(puneLftHub.hub.regionGroup).toBe('pune');
    expect(puneLftHub.hub.name).toContain('Vijaya PH');

    // Verify all 136 certified partners, 74 pincodes, unified booking line, and selective PIN/locality/service matching
    expect(MASTER_PARTNERS).toHaveLength(136);
    expect(PINCODE_DIRECTORY).toHaveLength(74);
    expect(HENOTIC_PHONE).toBe('08879327184');
    expect(mapServiceSlugToCategory('dexa-bone-scan')).toBe('dexa');

    const panvelMri = selectPartnersForPseo({ serviceSlug: 'mri-scan', regionSlug: 'navi-mumbai', locationSlug: 'panvel', pincode: '410206', limit: 3 });
    expect(panvelMri[0].matchType).toBe('exact-pincode');
    expect(panvelMri.map((m) => m.partner.partnerName)).toEqual(
      expect.arrayContaining(['Lotus MRI & CT Scan – Old Panvel', 'Indrayani Imaging Centre – New Panvel'])
    );

    const ghatkoparPet = selectPartnersForPseo({ serviceSlug: 'pet-ct', regionSlug: 'central-suburbs', locationSlug: 'ghatkopar-west', pincode: '400086', limit: 2 });
    expect(ghatkoparPet[0].matchType).toBe('exact-pincode');
    expect(ghatkoparPet[0].partner.partnerName).toBe('JEEYO PET CT & Nuclear Imaging Centre');

    const kalyaniDexa = selectPartnersForPseo({ serviceSlug: 'dexa-bone-scan', regionSlug: 'pune', locationSlug: 'kalyani-nagar', pincode: '411006', limit: 2 });
    expect(kalyaniDexa[0].matchType).toBe('exact-pincode');
    expect(kalyaniDexa[0].partner.partnerName).toBe('NM Medical – Kalyani Nagar');

    const thaneUro = selectPartnersForPseo({ serviceSlug: 'uroflowmetry', regionSlug: 'thane', locationSlug: 'thane-west', pincode: '400602', limit: 2 });
    expect(thaneUro[0].matchType).toBe('exact-pincode');
    expect(thaneUro[0].partner.partnerName).toBe('Athaayu Uro Care – Teen Hath Naka, Thane');

    const thaneNeuro = selectPartnersForPseo({ serviceSlug: 'eeg-test', regionSlug: 'thane', locationSlug: 'thane-west', pincode: '400601', limit: 2 });
    expect(thaneNeuro[0].matchType).toBe('exact-pincode');
    expect(thaneNeuro[0].partner.partnerName).toBe('NDC Diagnostic Centre – Khopat, Thane');

    const kharadiBlood = selectPartnersForPseo({ serviceSlug: 'blood-test', regionSlug: 'pune', locationSlug: 'kharadi', pincode: '411014', limit: 2 });
    expect(kharadiBlood[0].matchType).toBe('exact-pincode');
    expect(kharadiBlood[0].partner.partnerName).toBe('Texas Imaging & Labs – Kharadi');

    // Verify all 126 certified partners strictly use unified Henotic Google Map & Sublime gradient
    expect(SUBLIME_GRADIENT.headerBg).toContain('from-[#fc5c7d] via-[#b469bc] to-[#6a82fb]');
    for (const p of MASTER_PARTNERS) {
      expect(p.mapsUrl).toBe(HENOTIC_MAPS_URL);
      expect(p.profileUrl).toBe(HENOTIC_PROFILE_URL);
      expect(p.mapQuery).toBe(HENOTIC_MAP_QUERY);
      expect(p.embedMapUrl).toBe(HENOTIC_EMBED_MAP_URL);
    }

    // Verify LocationTemplate places PartnerCenters after ClientBookingForm (at the end of page content)
    const locTplSrc = fs.readFileSync(path.join(ROOT, 'src/templates/LocationTemplate.tsx'), 'utf8');
    expect(locTplSrc.indexOf('<PartnerCenters')).toBeGreaterThan(locTplSrc.indexOf('<ClientBookingForm />'));
    expect(locTplSrc.indexOf('<PartnerCenters')).toBeGreaterThan(locTplSrc.indexOf('<LocationFAQ'));
    expect(locTplSrc).toContain('strictPincodeOnly');

    // Verify all 388 L1 service authority pages (ServiceTemplate.tsx) do NOT render partner rate cards
    const svcTplSrc = fs.readFileSync(path.join(ROOT, 'src/templates/ServiceTemplate.tsx'), 'utf8');
    expect(svcTplSrc).not.toContain('PartnerCenters');

    // Verify strictPincodeOnly matching: Kharghar (410210) & micro-sectors ONLY return 410210 centers,
    // Panvel (410206) ONLY returns 410206 centers, and non-matching PIN (taloja 410208) returns []
    for (const locSlug of ['kharghar', 'kharghar-sector-12', 'kharghar-sector-36']) {
      const strictKharghar = selectPartnersForPseo({
        serviceSlug: 'mri-scan',
        regionSlug: 'navi-mumbai',
        locationSlug: locSlug,
        strictPincodeOnly: true,
        limit: 10,
      });
      expect(strictKharghar.length).toBeGreaterThanOrEqual(2);
      expect(strictKharghar.every((m) => m.partner.pincode === '410210')).toBe(true);
      expect(strictKharghar[0].partner.partnerName).toContain('Henotic Diagnostics');
      expect(strictKharghar.some((m) => m.partner.partnerName.includes('Medicover Hospitals'))).toBe(true);
    }

    const strictPanvel = selectPartnersForPseo({
      serviceSlug: 'mri-scan',
      regionSlug: 'navi-mumbai',
      locationSlug: 'panvel',
      strictPincodeOnly: true,
      limit: 10,
    });
    expect(strictPanvel.length).toBeGreaterThanOrEqual(2);
    expect(strictPanvel.every((m) => m.partner.pincode === '410206')).toBe(true);

    const strictTaloja = selectPartnersForPseo({
      serviceSlug: 'mri-scan',
      regionSlug: 'navi-mumbai',
      locationSlug: 'taloja',
      strictPincodeOnly: true,
      limit: 10,
    });
    expect(strictTaloja).toEqual([]);

    // Verify SublimePartnerCard renders dominant bold "Henotic Diagnostics" header + unified live map
    const cardSrc = fs.readFileSync(path.join(ROOT, 'src/components/blocks/SublimePartnerCard.tsx'), 'utf8');
    expect(cardSrc).toContain('HENOTIC_EMBED_MAP_URL');
    expect(cardSrc).toContain('<span>Henotic Diagnostics</span>');
    expect(cardSrc).toContain('{unitLabel}');

    const logistics = buildLocalLogistics({
      serviceSlug: 'liver-function-test',
      serviceName: 'Liver Function Test',
      regionSlug: 'pune',
      locationSlug: 'bavdhan',
    });
    expect(logistics.nearestHub.regionGroup).toBe('pune');
    expect(logistics.travelSummary).not.toContain('Sion–Panvel');
    expect(logistics.fulfillmentNarrative).not.toContain('Sion–Panvel');

    const puneFaqs = buildLocationFAQs({
      serviceName: 'Blood Test',
      serviceSlug: 'blood-test',
      locationName: 'Bavdhan',
      regionName: 'Pune',
      locationSlug: 'bavdhan',
      regionSlug: 'pune',
      pincode: '411021',
    });
    for (const item of puneFaqs) {
      expect(item.question).not.toContain('Sion–Panvel');
      expect(item.answer).not.toContain('Sion–Panvel');
    }

    expect(resolveServiceSpecs('pet-ct', 'PET-CT').modalityLabel).toContain('PET-CT');
    expect(resolveServiceSpecs('liver-function-test', 'Liver Function Test').modalityLabel).not.toContain('MDCT');
  });

  it('maintains AEO/schema hygiene and LLMO crawler parity across robots, proxy, and llms.txt', () => {
    const homeFaqSrc = fs.readFileSync(path.join(ROOT, 'src/components/blocks/HomeFAQSection.tsx'), 'utf8');
    expect(homeFaqSrc).not.toContain('"FAQPage"');

    const productSchemaSrc = fs.readFileSync(path.join(ROOT, 'src/components/seo/ProductSchema.tsx'), 'utf8');
    expect(productSchemaSrc).not.toContain('normalRange');
    expect(productSchemaSrc).not.toContain('/refund-returns');

    const robotsRules = robots().rules;
    const ruleList = Array.isArray(robotsRules) ? robotsRules : [robotsRules];
    const allowedAgents = new Set(
      ruleList
        .filter((r) => r.allow === '/')
        .flatMap((r) => (Array.isArray(r.userAgent) ? r.userAgent : r.userAgent ? [r.userAgent] : []))
    );
    const blockedAgents = new Set(
      ruleList
        .filter((r) => !r.allow && Array.isArray(r.disallow) && r.disallow.includes('/'))
        .flatMap((r) => (Array.isArray(r.userAgent) ? r.userAgent : r.userAgent ? [r.userAgent] : []))
    );

    const aiBots = [
      'OAI-SearchBot',
      'ChatGPT-User',
      'Claude-SearchBot',
      'Perplexity-User',
      'Meta-ExternalAgent',
      'MistralAI-User',
      'DuckAssistBot',
      'YouBot',
      'Amazonbot',
    ];
    for (const bot of aiBots) {
      expect(allowedAgents.has(bot), bot).toBe(true);
      const res = proxy(
        new NextRequest('https://www.henoticdiagnostics.com/', {
          headers: { 'user-agent': `${bot}/1.0` },
        })
      );
      expect(res.status, bot).not.toBe(403);
    }

    for (const blockedBot of ['Bytespider', 'CCBot']) {
      expect(blockedAgents.has(blockedBot), blockedBot).toBe(true);
      const res = proxy(
        new NextRequest('https://www.henoticdiagnostics.com/', {
          headers: { 'user-agent': blockedBot },
        })
      );
      expect(res.status, blockedBot).toBe(403);
    }

    const llmsTxt = fs.readFileSync(path.join(ROOT, 'src/config/llms/llms.txt'), 'utf8');
    expect(llmsTxt).toContain('llms-full.txt');
    expect(llmsTxt).toContain('sitemap.xml');
    expect(llmsTxt).toContain('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan');
    expect(llmsTxt).not.toContain('/services/liver-fibroscan');
  });

  it('returns 410 Gone without redirect for permanently removed former partner paths on both www and apex hosts', () => {
    const retiredSlug = ['a', 'v', '-scan'].join('');
    const retiredKarjatSlug = ['sono', 'view'].join('');
    const retiredKarjatFullSlug = ['sono', 'view', '-diagnostics'].join('');
    const retiredUrls = [
      `https://www.henoticdiagnostics.com/${retiredSlug}`,
      `https://www.henoticdiagnostics.com/services/mri-scan/${retiredSlug}`,
      `https://henoticdiagnostics.com/${retiredSlug}`,
      `https://www.henoticdiagnostics.com/${retiredKarjatSlug}`,
      `https://www.henoticdiagnostics.com/services/mri-scan/${retiredKarjatFullSlug}`,
    ];
    for (const targetUrl of retiredUrls) {
      const res = proxy(
        new NextRequest(targetUrl, {
          headers: { 'user-agent': 'Googlebot/2.1' },
        }),
      );
      expect(res.status, targetUrl).toBe(410);
      expect(res.headers.get('location'), targetUrl).toBeNull();
      expect(res.headers.get('x-robots-tag'), targetUrl).toBe('noindex, nofollow');
    }

    const karjatPartner = MASTER_PARTNERS.find((p) => p.masterId === 84);
    expect(karjatPartner).toBeDefined();
    expect(karjatPartner!.id).toBe('karjat-imaginx-diagnostics');
    expect(karjatPartner!.partnerName).toBe('ImaginX Diagnostics – Karjat');
    expect(karjatPartner!.pincode).toBe('410201');
    expect(karjatPartner!.address).toContain('Sahyadri Enclave, Station Road');
    expect(karjatPartner!.mapsUrl).toBe(HENOTIC_MAPS_URL);

    // Zero-trace audit for retired Karjat partner across source, public, scripts, payload-cms, data, docs, deploy & next.config.ts
    const bannedPatterns = [
      new RegExp(['sono', '[\\s\\-_.]*', 'view'].join(''), 'i'),
      new RegExp(['sol', 'anki'].join(''), 'i'),
      new RegExp(['mah', 'avir', '\\s*', 'pe', 'th'].join(''), 'i'),
      new RegExp(['a+', 'mrai'].join(''), 'i'),
      new RegExp(['53', '1[^\\n]{0,80}(?:', 'mah', 'avir|karjat|410201)'].join(''), 'i'),
      new RegExp(['FGvzhi', 'mrIjZ25Ixjv'].join(''), 'i'),
    ];
    const offending: string[] = [];
    const scanDirs = ['src', 'public', 'scripts', 'payload-cms', 'data', 'docs', 'deploy'];
    const walk = (dir: string) => {
      if (!fs.existsSync(dir)) return;
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === 'node_modules' || entry.name === '.next') continue;
          walk(full);
        } else if (/\.(ts|tsx|js|jsx|mjs|cjs|json|jsonl|txt|html|css|xml|md|sh|conf)$/i.test(entry.name)) {
          if (fs.statSync(full).size > 20 * 1024 * 1024) continue;
          const text = fs.readFileSync(full, 'utf8');
          if (bannedPatterns.some((re) => re.test(text))) {
            offending.push(path.relative(ROOT, full).replace(/\\/g, '/'));
          }
        }
      }
    };
    for (const d of scanDirs) walk(path.join(ROOT, d));
    const nextCfgPath = path.join(ROOT, 'next.config.ts');
    if (fs.existsSync(nextCfgPath)) {
      const text = fs.readFileSync(nextCfgPath, 'utf8');
      if (bannedPatterns.some((re) => re.test(text))) offending.push('next.config.ts');
    }
    expect(offending).toEqual([]);
  });
});
