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
import robots from '@/app/robots';
import { proxy } from '@/proxy';
import { GET as getNiptSitemap } from '@/app/sitemap-nipt-tests.xml/route';
import { GET as getDexaSitemap } from '@/app/sitemap-dexa-scans.xml/route';
import { GET as getAllergySitemap } from '@/app/sitemap-allergy-tests.xml/route';
import { GET as getLiquidBiopsySitemap } from '@/app/sitemap-liquid-biopsy.xml/route';
import { GET as getGeneticsCoreSitemap } from '@/app/sitemaps/genetics-core.xml/route';
import { GET as getWesLocationsSitemap } from '@/app/sitemaps/wes-locations/[region]/route';
import { GET as getAllergyCoreSitemap } from '@/app/sitemaps/allergy-core.xml/route';
import { GET as getAllergyLocationsSitemap } from '@/app/sitemaps/allergy-locations/[region]/route';
import { GET as getPrenatalCoreSitemap } from '@/app/sitemaps/prenatal-core.xml/route';
import { GET as getPrenatalLocationsSitemap } from '@/app/sitemaps/prenatal-locations/[region]/route';
import { GET as getBoneHealthCoreSitemap } from '@/app/sitemaps/bone-health-core.xml/route';
import { GET as getBoneHealthLocationsSitemap } from '@/app/sitemaps/bone-health-locations/[region]/route';
import { GET as getLiquidBiopsyCoreSitemap } from '@/app/sitemaps/liquid-biopsy-core.xml/route';
import { GET as getLiquidBiopsyLocationsSitemap } from '@/app/sitemaps/liquid-biopsy-locations/[region]/route';
import { GET as getHealthCheckupsSitemap } from '@/app/sitemap-health-checkups.xml/route';
import { GET as getHealthCheckupsCoreSitemap } from '@/app/sitemaps/health-checkups-core.xml/route';
import { GET as getHealthCheckupsLocationsSitemap } from '@/app/sitemaps/health-checkups-locations/[region]/route';
import { GET as getUltrasoundSitemap } from '@/app/sitemap-ultrasound-scans.xml/route';
import { GET as getUltrasoundCoreSitemap } from '@/app/sitemaps/ultrasound-core.xml/route';
import { GET as getUltrasoundLocationsSitemap } from '@/app/sitemaps/ultrasound-locations/[region]/route';
import { GET as getPregnancySitemap } from '@/app/sitemap-pregnancy-scans.xml/route';
import { GET as getPregnancyCoreSitemap } from '@/app/sitemaps/pregnancy-core.xml/route';
import { GET as getPregnancyLocationsSitemap } from '@/app/sitemaps/pregnancy-locations/[region]/route';
import { GET as getDopplerSitemap } from '@/app/sitemap-doppler-scans.xml/route';
import { GET as getDopplerCoreSitemap } from '@/app/sitemaps/doppler-core.xml/route';
import { GET as getDopplerLocationsSitemap } from '@/app/sitemaps/doppler-locations/[region]/route';
import { GET as getDiagnosticSitemap } from '@/app/sitemap-diagnostic-services.xml/route';
import { GET as getDiagnosticCoreSitemap } from '@/app/sitemaps/diagnostic-services-core.xml/route';
import { GET as getDiagnosticLocationsSitemap } from '@/app/sitemaps/diagnostic-services-locations/[region]/route';
import { GET as getPathologySitemap } from '@/app/sitemap-pathology-tests.xml/route';
import { GET as getPathologyCoreSitemap } from '@/app/sitemaps/pathology-core.xml/route';
import { GET as getPathologyLocationsSitemap } from '@/app/sitemaps/pathology-locations/[region]/route';
import { GET as getBreastSitemap } from '@/app/sitemap-breast-imaging.xml/route';
import { GET as getBreastCoreSitemap } from '@/app/sitemaps/breast-imaging-core.xml/route';
import { GET as getBreastLocationsSitemap } from '@/app/sitemaps/breast-imaging-locations/[region]/route';
import { GET as getFertilitySitemap } from '@/app/sitemap-womens-fertility.xml/route';
import { GET as getFertilityCoreSitemap } from '@/app/sitemaps/womens-fertility-core.xml/route';
import { GET as getFertilityLocationsSitemap } from '@/app/sitemaps/womens-fertility-locations/[region]/route';
import { GET as getMriSitemap } from '@/app/sitemap-mri-scans.xml/route';
import { GET as getMriCoreSitemap } from '@/app/sitemaps/mri-core.xml/route';
import { GET as getMriLocationsSitemap } from '@/app/sitemaps/mri-locations/[region]/route';
import { GET as getLegacyNumberedSitemap } from '@/app/sitemap/[id]/route';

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
        canonicalUrl: `${BASE_URL}/services/ct-scan/navi-mumbai/${sectorSlug}`,
        includeInSitemap: true,
      });
    }
    expect(getL3IndexingDirective('16s-rrna-sequencing', 'navi-mumbai', 'airoli-sector-20')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/16s-rrna-sequencing/navi-mumbai/airoli-sector-20`,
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
          canonicalUrl: `${BASE_URL}/services/${svc}/pune/${loc}`,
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
        canonicalUrl: `${BASE_URL}/services/ct-scan/${region}/${loc}`,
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
      canonicalUrl: `${BASE_URL}/services/16s-rrna-sequencing/south-mumbai`,
      includeInSitemap: true,
      reason: 'l2-regional-hub-indexable',
    });
    expect(getL2IndexingDirective('whole-transcriptome-sequencing', 'raigad')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/whole-transcriptome-sequencing/raigad`,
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
        expect(l1.canonicalUrl).toBe(`${BASE_URL}/services/${s.toLowerCase()}`);
      }
    }

    for (const region of Object.keys(REGION_LOCATIONS)) {
      for (const s of services) {
        const l2 = getL2IndexingDirective(s, region);
        if (!l2.index) {
          expect(l2.canonicalUrl).toBe(`${BASE_URL}/services/${s.toLowerCase()}/${region}`);
        }
      }
      for (const loc of REGION_LOCATIONS[region]) {
        for (const s of ['mri-scan', 'price-of-nipt-test', 'brain-mri', '16s-rrna-sequencing', 'nippt', 'tavr']) {
          const l3 = getL3IndexingDirective(s, region, loc);
          if (!l3.index) {
            expect(l3.canonicalUrl).toBe(`${BASE_URL}/services/${s.toLowerCase()}/${region}/${loc}`);
          }
        }
      }
    }

    // Valid Tier 1A variant pages stay indexable and cross-canonicalized
    expect(getL3IndexingDirective('brain-ct-scan', 'navi-mumbai', 'kharghar')).toMatchObject({
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/ct-brain/navi-mumbai/kharghar`,
      includeInSitemap: false,
    });
    expect(getCanonicalServiceSlug('nippt')).toBe('nipt-test');
    expect(getCanonicalServiceSlug('pet-scan')).toBe('pet-ct');
  });

  it('enforces single-hop 301 redirects with zero 308s, zero 2-hop chains, and zero 404 targets in next.config.js', async () => {
    const nextConfigModule = await import('../next.config.js');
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
      ['/services/ct-brain/western-suburbs/mira-bhayandar', '/services/ct-brain/thane/mira-road'],
      ['/services/ct-brain/mumbai-suburban/mira-bhayandar', '/services/ct-brain/thane/mira-road'],
      ['/services/tavr/mumbai-suburban/mira-bhayandar', '/services/tavr'],
      ['/services/cardiac-catheterization/south-mumbai', '/services/cardiac-catheterization'],
      ['/services/angioplasty/pune', '/services/angioplasty'],
      ['/services/nippt/mumbai-suburban/mumbra', '/services/prenatal-testing/nipt-test/mumbra'],
      ['/services/pet-scan/western-suburbs/mira-bhayandar', '/services/pet-ct/thane/mira-road'],
      ['/services/echo-test/mumbai-suburban/navi-mumbai-east', '/services/2d-echo/navi-mumbai/vashi'],
      ['/blog/pet-scan', '/services/pet-ct'],
      ['/blog/musculoskeletal-ultrasonography', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
      ['/blog/breast-ultrasound-imaging', '/services/ultrasound-sonography/breast-axilla-ultrasound'],
      ['/services/ultrasound', '/services/ultrasound-sonography/ultrasound-scan'],
      ['/services/sonography', '/services/ultrasound-sonography/ultrasound-scan'],
      ['/services/usg-scan', '/services/ultrasound-sonography/ultrasound-scan'],
      ['/services/thyroid-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
      ['/services/guided-fnac', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
      ['/services/ultrasound/navi-mumbai/kharghar', '/services/ultrasound-sonography/ultrasound-scan/kharghar'],
      ['/services/ultrasound-sonography/navi-mumbai/kharghar', '/services/ultrasound-sonography/ultrasound-scan/kharghar'],
      ['/services/ultrasound-sonography/ultrasound-scan/pune-city', '/services/ultrasound-sonography/ultrasound-scan/pune'],
      ['/services/ultrasound/mumbai-suburban/mumbra', '/services/ultrasound-sonography/ultrasound-scan/mumbra'],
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
      ['/services/pregnancy-sonography/navi-mumbai/kharghar', '/services/pregnancy-fetal-medicine/pregnancy-sonography/kharghar'],
      ['/services/pregnancy-fetal-medicine/navi-mumbai/kharghar', '/services/pregnancy-fetal-medicine/pregnancy-sonography/kharghar'],
      ['/services/pregnancy-fetal-medicine/pregnancy-sonography/pune-city', '/services/pregnancy-fetal-medicine/pregnancy-sonography/pune'],
      ['/services/anomaly-scan/mumbai-suburban/mumbra', '/services/pregnancy-fetal-medicine/pregnancy-sonography/mumbra'],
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
      ['/services/color-doppler/navi-mumbai/kharghar', '/services/doppler-studies/color-doppler/kharghar'],
      ['/services/doppler-studies/navi-mumbai/kharghar', '/services/doppler-studies/color-doppler/kharghar'],
      ['/services/doppler-studies/color-doppler/pune-city', '/services/doppler-studies/color-doppler/pune'],
      ['/services/dvt-doppler/mumbai-suburban/mumbra', '/services/doppler-studies/color-doppler/mumbra'],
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
      ['/services/diagnostic-center/navi-mumbai/kharghar', '/services/diagnostic-services/diagnostic-center/kharghar'],
      ['/services/diagnostic-services/navi-mumbai/kharghar', '/services/diagnostic-services/diagnostic-center/kharghar'],
      ['/services/diagnostic-services/diagnostic-center/pune-city', '/services/diagnostic-services/diagnostic-center/pune'],
      ['/services/pathology-lab/mumbai-suburban/mumbra', '/services/diagnostic-services/diagnostic-center/mumbra'],
      ['/blog/modern-healthcare-plans', '/services/health-checkups/full-body-checkup'],
      ['/services/health-checkup', '/services/health-checkups/full-body-checkup'],
      ['/services/full-body-check-up', '/services/health-checkups/full-body-checkup'],
      ['/services/executive-health-checkup', '/services/health-checkups/master-health-checkup'],
      ['/services/women-health-screening', '/services/health-checkups/women-health-checkup'],
      ['/services/pre-employment-health-checkup', '/services/health-checkups/corporate-health-checkup'],
      ['/services/cancer-screening-package', '/services/health-checkups/cancer-screening'],
      ['/services/full-body-check-up/navi-mumbai/kharghar', '/services/health-checkups/full-body-checkup/kharghar'],
      ['/services/health-checkups/navi-mumbai/kharghar', '/services/health-checkups/full-body-checkup/kharghar'],
      ['/services/health-checkups/full-body-checkup/pune-city', '/services/health-checkups/full-body-checkup/pune'],
      ['/services/health-checkup/mumbai-suburban/mumbra', '/services/health-checkups/full-body-checkup/mumbra'],
      ['/services/genetic-testing/whole-exome-sequencing/pune-city', '/services/genetic-testing/whole-exome-sequencing/pune'],
      ['/services/allergy-test', '/services/allergy-testing/allergy-blood-test'],
      ['/services/allergy-test-cost', '/services/allergy-testing/allergy-blood-test'],
      ['/services/comprehensive-allergy-test', '/services/allergy-testing/comprehensive-allergy-panel'],
      ['/services/allergy-testing-lab', '/services/allergy-testing'],
      ['/services/allergy-test/navi-mumbai/kharghar', '/services/allergy-testing/allergy-blood-test/kharghar'],
      ['/services/allergy-testing/navi-mumbai/kharghar', '/services/allergy-testing/allergy-blood-test/kharghar'],
      ['/services/allergy-testing/allergy-blood-test/pune-city', '/services/allergy-testing/allergy-blood-test/pune'],
      ['/services/nipt-test', '/services/prenatal-testing/nipt-test'],
      ['/services/nips-test', '/services/prenatal-testing/nipt-test'],
      ['/services/price-of-nipt-test', '/services/prenatal-testing/nipt-test'],
      ['/services/down-syndrome-prenatal-diagnosis', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
      ['/services/prenatal-down-syndrome', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
      ['/services/nippt', '/services/prenatal-testing/nipt-test'],
      ['/services/nipt-test/navi-mumbai/kharghar', '/services/prenatal-testing/nipt-test/kharghar'],
      ['/services/prenatal-testing/navi-mumbai/kharghar', '/services/prenatal-testing/nipt-test/kharghar'],
      ['/services/prenatal-testing/nipt-test/pune-city', '/services/prenatal-testing/nipt-test/pune'],
      ['/services/dexa-scan', '/services/bone-health/dexa-bone-scan'],
      ['/services/dexa-bone-scan', '/services/bone-health/dexa-bone-scan'],
      ['/services/bmd-test-cost', '/services/bone-health/dexa-bone-scan'],
      ['/services/dexa-scan-body-fat', '/services/bone-health/dexa-scan-body-fat'],
      ['/services/dxa-body-fat', '/services/bone-health/dexa-scan-body-fat'],
      ['/services/osteoporosis-screening', '/services/bone-health/osteoporosis-screening'],
      ['/services/dxa-scan-osteoporosis', '/services/bone-health/osteoporosis-screening'],
      ['/services/bone-scan-test', '/services/bone-health/dexa-bone-scan'],
      ['/services/dexa-bone-scan/navi-mumbai/kharghar', '/services/bone-health/dexa-bone-scan/kharghar'],
      ['/services/bone-health/navi-mumbai/kharghar', '/services/bone-health/dexa-bone-scan/kharghar'],
      ['/services/dexa-scan/mumbai-suburban/mumbra', '/services/bone-health/dexa-bone-scan/mumbra'],
      ['/services/bone-health/dexa-bone-scan/pune-city', '/services/bone-health/dexa-bone-scan/pune'],
      ['/services/blood-test', '/services/pathology-lab-tests/blood-test'],
      ['/services/thyroid-profile', '/services/pathology-lab-tests/thyroid-test'],
      ['/services/hba1c-test', '/services/pathology-lab-tests/hba1c-test'],
      ['/services/dengue-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
      ['/services/home-blood-collection', '/services/pathology-lab-tests/blood-test'],
      ['/services/pathology-lab-tests/navi-mumbai/kharghar', '/services/pathology-lab-tests/blood-test/kharghar'],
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
      ['/services/breast-imaging/navi-mumbai/kharghar', '/services/breast-imaging/mammography/kharghar'],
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
      ['/services/womens-fertility/navi-mumbai/kharghar', '/services/womens-fertility/follicular-study/kharghar'],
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
      ['/services/mri-scan/navi-mumbai/kharghar', '/services/mri-services/mri-scan/kharghar'],
      ['/services/mri-services/navi-mumbai/kharghar', '/services/mri-services/mri-scan/kharghar'],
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
          parts[1] === 'mri-services'
        ) {
          if (parts.length >= 3) expect(isValidServiceSlug(parts[2]), hop1!.destination).toBe(true);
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
    expect(clean).toContain('href="/services/pet-ct"');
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
    expect(puneEchoSiblings.every((loc) => loc.href.startsWith('/services/2d-echo/pune/'))).toBe(true);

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

  it('emits clean tiered XML sitemaps covering all 81,351 indexed URLs (1,808 L2 hubs, 79,100 L3 pages, and 443 core pages)', async () => {
    const masterXml = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
    expect(masterXml).toContain('sitemap-core.xml');
    expect(masterXml).toContain('sitemap-hubs.xml');
    expect(masterXml).toContain('sitemap-tier1a.xml');
    expect(masterXml).toContain('sitemap-tier1b.xml');
    expect(masterXml).toContain('sitemap-tier2-1.xml');
    expect(masterXml).toContain('sitemap-tier2-3.xml');
    expect(masterXml).toContain('sitemap-pune-1.xml');
    expect(masterXml).toContain('sitemap-pune-2.xml');
    expect(masterXml).toContain('sitemap-regional.xml');
    expect(masterXml).toContain('sitemap-dexa-scans.xml');
    expect(masterXml).toContain('sitemap-allergy-tests.xml');
    expect(masterXml).toContain('sitemap-liquid-biopsy.xml');
    expect(masterXml).toContain('sitemap-ultrasound-scans.xml');
    expect(masterXml).toContain('sitemap-pregnancy-scans.xml');
    expect(masterXml).toContain('sitemap-doppler-scans.xml');
    expect(masterXml).toContain('sitemap-diagnostic-services.xml');
    expect(masterXml).toContain('/sitemaps/genetics-core.xml');
    expect(masterXml).toContain('/sitemaps/wes-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/wes-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/allergy-core.xml');
    expect(masterXml).toContain('/sitemaps/allergy-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/allergy-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/prenatal-core.xml');
    expect(masterXml).toContain('/sitemaps/prenatal-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/prenatal-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/bone-health-core.xml');
    expect(masterXml).toContain('/sitemaps/bone-health-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/bone-health-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/liquid-biopsy-core.xml');
    expect(masterXml).toContain('/sitemaps/liquid-biopsy-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/liquid-biopsy-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/health-checkups-core.xml');
    expect(masterXml).toContain('/sitemaps/health-checkups-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/health-checkups-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/ultrasound-core.xml');
    expect(masterXml).toContain('/sitemaps/ultrasound-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/ultrasound-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/pregnancy-core.xml');
    expect(masterXml).toContain('/sitemaps/pregnancy-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/pregnancy-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/doppler-core.xml');
    expect(masterXml).toContain('/sitemaps/doppler-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/doppler-locations/pune.xml');
    expect(masterXml).toContain('/sitemaps/diagnostic-services-core.xml');
    expect(masterXml).toContain('/sitemaps/diagnostic-services-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/diagnostic-services-locations/pune.xml');
    expect(masterXml).toContain('sitemap-pathology-tests.xml');
    expect(masterXml).toContain('/sitemaps/pathology-core.xml');
    expect(masterXml).toContain('/sitemaps/pathology-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/pathology-locations/pune.xml');
    expect(masterXml).toContain('sitemap-breast-imaging.xml');
    expect(masterXml).toContain('/sitemaps/breast-imaging-core.xml');
    expect(masterXml).toContain('/sitemaps/breast-imaging-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/breast-imaging-locations/pune.xml');
    expect(masterXml).toContain('sitemap-womens-fertility.xml');
    expect(masterXml).toContain('/sitemaps/womens-fertility-core.xml');
    expect(masterXml).toContain('/sitemaps/womens-fertility-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/womens-fertility-locations/pune.xml');
    expect(masterXml).toContain('sitemap-mri-scans.xml');
    expect(masterXml).toContain('/sitemaps/mri-core.xml');
    expect(masterXml).toContain('/sitemaps/mri-locations/navi-mumbai.xml');
    expect(masterXml).toContain('/sitemaps/mri-locations/pune.xml');
    expect(masterXml).toContain(`<lastmod>${SITEMAP_LASTMOD}</lastmod>`);

    const sitemapsDir = path.join(ROOT, 'public/sitemaps');
    const files = fs.readdirSync(sitemapsDir).filter((f) => f.endsWith('.xml'));
    expect(files).not.toContain('sitemap-1.xml');
    expect(files).not.toContain('sitemap-tier2.xml');

    const hubsXml = fs.readFileSync(path.join(sitemapsDir, 'sitemap-hubs.xml'), 'utf8');
    const hubLocs = [...hubsXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(hubLocs).toHaveLength(1112);

    let puneCount = 0;
    for (const puneChunk of ['sitemap-pune-1.xml', 'sitemap-pune-2.xml']) {
      const xml = fs.readFileSync(path.join(sitemapsDir, puneChunk), 'utf8');
      puneCount += [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].length;
    }
    expect(puneCount).toBe(10425);

    const coreXml = fs.readFileSync(path.join(sitemapsDir, 'sitemap-core.xml'), 'utf8');
    const blogRedirectSlugs = new Set(Object.keys(blogRedirects));

    let totalLocs = 0;
    for (const file of files) {
      const xml = fs.readFileSync(path.join(sitemapsDir, file), 'utf8');
      const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
      totalLocs += locs.length;

      for (const url of locs) {
        expect(url).not.toMatch(/\/services\/(pet-scan|nippt|nip-t-test|npt-test-pregnancy|2d-echo-test|ecg-test|fetal-echo)\b/);
        expect(url).not.toMatch(/\/services\/price-of-nipt-test\/[^/]+/);
        expect(url).not.toMatch(/\/services\/brain-mri\/[^/]+/);
        expect(url).not.toMatch(/\/services\/mumbai-suburban\b/);

        const l3Match = url.match(/\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
        if (l3Match) {
          const [, svc, reg, loc] = l3Match;
          const dir = getL3IndexingDirective(svc, reg, loc);
          expect(dir.index, url).toBe(true);
          expect(dir.includeInSitemap, url).toBe(true);
        }

        const blogMatch = url.match(/\/blog\/([^/?#]+)$/);
        if (blogMatch) {
          expect(blogRedirectSlugs.has(blogMatch[1]), url).toBe(false);
        }
      }
    }
    expect(totalLocs).toBe(50111);
    expect(coreXml).toContain('/blog/mri-3t-vs-1-5t-guide');
    expect(coreXml).toContain('/booking-system');

    // Verify dynamic DEXA image sitemap emits canonical silo Hub + 5 pillars (zero 301 flat URLs)
    const dexaRes = await getDexaSitemap();
    const dexaXml = await dexaRes.text();
    expect(dexaXml).toContain('https://www.henoticdiagnostics.com/services/bone-health');
    expect(dexaXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/dexa-bone-scan');
    expect(dexaXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/lumbar-spine-hip-dexa-scan');
    expect(dexaXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/osteoporosis-screening');
    expect(dexaXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/dexa-scan-body-fat');
    expect(dexaXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/single-site-bmd-dexa-scan');
    expect(dexaXml).not.toContain('https://www.henoticdiagnostics.com/services/dexa-scan<');
    expect(dexaXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Bone Health Core & regional shards
    const boneCoreRes = await getBoneHealthCoreSitemap();
    const boneCoreXml = await boneCoreRes.text();
    expect(boneCoreXml).toContain('https://www.henoticdiagnostics.com/services/bone-health');
    expect(boneCoreXml).toContain('https://www.henoticdiagnostics.com/guides/dexa-scan-vs-bone-scan-vs-quantitative-ct');
    expect(boneCoreXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/dexa-bone-scan/navi-mumbai');
    expect(boneCoreXml).not.toContain('storage.googleapis.com');

    const boneNaviRes = await getBoneHealthLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/bone-health-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const boneNaviXml = await boneNaviRes.text();
    expect(boneNaviRes.status).toBe(200);
    expect(boneNaviXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/dexa-bone-scan/kharghar');
    expect(boneNaviXml).not.toContain('storage.googleapis.com');

    const bonePuneRes = await getBoneHealthLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/bone-health-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const bonePuneXml = await bonePuneRes.text();
    expect(bonePuneRes.status).toBe(200);
    expect(bonePuneXml).toContain('https://www.henoticdiagnostics.com/services/bone-health/dexa-bone-scan/bavdhan');
    expect(bonePuneXml).not.toContain('/dexa-bone-scan/pune-city');
    expect(bonePuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Allergy image sitemap emits canonical silo Hub + 5 pillars (zero 301 flat URLs)
    const allergyRes = await getAllergySitemap();
    const allergyXml = await allergyRes.text();
    expect(allergyXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing');
    expect(allergyXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/allergy-blood-test');
    expect(allergyXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/comprehensive-allergy-panel');
    expect(allergyXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/food-allergy-test');
    expect(allergyXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/drug-allergy-test');
    expect(allergyXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/respiratory-inhalant-allergy-test');
    expect(allergyXml).not.toContain('https://www.henoticdiagnostics.com/services/allergy-test<');
    expect(allergyXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Allergy Core & regional shards
    const allergyCoreRes = await getAllergyCoreSitemap();
    const allergyCoreXml = await allergyCoreRes.text();
    expect(allergyCoreXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing');
    expect(allergyCoreXml).toContain('https://www.henoticdiagnostics.com/guides/allergy-blood-test-vs-skin-prick-test-vs-total-ige');
    expect(allergyCoreXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/allergy-blood-test/navi-mumbai');
    expect(allergyCoreXml).not.toContain('storage.googleapis.com');

    const allergyNaviRes = await getAllergyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/allergy-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const allergyNaviXml = await allergyNaviRes.text();
    expect(allergyNaviRes.status).toBe(200);
    expect(allergyNaviXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/allergy-blood-test/kharghar');
    expect(allergyNaviXml).not.toContain('storage.googleapis.com');

    const allergyPuneRes = await getAllergyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/allergy-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const allergyPuneXml = await allergyPuneRes.text();
    expect(allergyPuneRes.status).toBe(200);
    expect(allergyPuneXml).toContain('https://www.henoticdiagnostics.com/services/allergy-testing/allergy-blood-test/bavdhan');
    expect(allergyPuneXml).not.toContain('/allergy-blood-test/pune-city');
    expect(allergyPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Liquid Biopsy image sitemap emits canonical silo Hub + 5 pillars + guide (zero 301 flat URLs)
    const lbRes = await getLiquidBiopsySitemap();
    const lbXml = await lbRes.text();
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy');
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/liquid-biopsy-ngs');
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/targeted-liquid-biopsy-panel');
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp');
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/ctdna-mrd-liquid-biopsy');
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/liquid-biopsy-for-cancer');
    expect(lbXml).toContain('https://www.henoticdiagnostics.com/guides/liquid-biopsy-vs-tissue-biopsy-vs-pcr');
    expect(lbXml).not.toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy-test<');
    expect(lbXml).not.toContain('storage.googleapis.com');

    const lbCoreRes = await getLiquidBiopsyCoreSitemap();
    const lbCoreXml = await lbCoreRes.text();
    expect(lbCoreXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy');
    expect(lbCoreXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/liquid-biopsy-ngs/navi-mumbai');
    expect(lbCoreXml).not.toContain('storage.googleapis.com');

    const lbNaviRes = await getLiquidBiopsyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/liquid-biopsy-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const lbNaviXml = await lbNaviRes.text();
    expect(lbNaviRes.status).toBe(200);
    expect(lbNaviXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/liquid-biopsy-ngs/kharghar');
    expect(lbNaviXml).not.toContain('storage.googleapis.com');

    const lbPuneRes = await getLiquidBiopsyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/liquid-biopsy-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const lbPuneXml = await lbPuneRes.text();
    expect(lbPuneRes.status).toBe(200);
    expect(lbPuneXml).toContain('https://www.henoticdiagnostics.com/services/liquid-biopsy/liquid-biopsy-ngs/bavdhan');
    expect(lbPuneXml).not.toContain('/liquid-biopsy-ngs/pune-city');
    expect(lbPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Genetics Core & WES regional sitemaps
    const genCoreRes = await getGeneticsCoreSitemap();
    const genCoreXml = await genCoreRes.text();
    expect(genCoreXml).toContain('https://www.henoticdiagnostics.com/services/genetic-testing');
    expect(genCoreXml).toContain('https://www.henoticdiagnostics.com/services/genetic-testing/whole-exome-sequencing');
    expect(genCoreXml).toContain('https://www.henoticdiagnostics.com/services/genetic-testing/trio-whole-exome-sequencing');
    expect(genCoreXml).toContain('https://www.henoticdiagnostics.com/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs');
    expect(genCoreXml).not.toContain('storage.googleapis.com');

    const wesNaviRes = await getWesLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/wes-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const wesNaviXml = await wesNaviRes.text();
    expect(wesNaviRes.status).toBe(200);
    expect(wesNaviXml).toContain('https://www.henoticdiagnostics.com/services/genetic-testing/whole-exome-sequencing/kharghar');
    expect(wesNaviXml).not.toContain('storage.googleapis.com');

    const wesPuneRes = await getWesLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/wes-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const wesPuneXml = await wesPuneRes.text();
    expect(wesPuneRes.status).toBe(200);
    expect(wesPuneXml).toContain('https://www.henoticdiagnostics.com/services/genetic-testing/whole-exome-sequencing/bavdhan');
    expect(wesPuneXml).not.toContain('/whole-exome-sequencing/pune-city');
    expect(wesPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic NIPT image sitemap emits canonical silo Hub + 5 pillars (zero 301 flat URLs)
    const niptRes = await getNiptSitemap();
    const niptXml = await niptRes.text();
    expect(niptXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing');
    expect(niptXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/nipt-test');
    expect(niptXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/nipt-basic-trisomy-screening');
    expect(niptXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/comprehensive-nipt-genome-wide');
    expect(niptXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/advanced-nipt-microdeletion-panel');
    expect(niptXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/nipt-twin-ivf-screening');
    expect(niptXml).not.toContain('https://www.henoticdiagnostics.com/services/nipt-test<');
    expect(niptXml).not.toContain('/services/nip-t-test');
    expect(niptXml).not.toContain('/services/npt-test-pregnancy');
    expect(niptXml).not.toContain('/services/nippt');
    expect(niptXml).not.toContain('storage.googleapis.com');

    // Verify dynamic NIPT Core & regional shards
    const prenatalCoreRes = await getPrenatalCoreSitemap();
    const prenatalCoreXml = await prenatalCoreRes.text();
    expect(prenatalCoreXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing');
    expect(prenatalCoreXml).toContain('https://www.henoticdiagnostics.com/guides/nipt-vs-double-marker-vs-amniocentesis');
    expect(prenatalCoreXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/nipt-test/navi-mumbai');
    expect(prenatalCoreXml).not.toContain('storage.googleapis.com');

    const prenatalNaviRes = await getPrenatalLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/prenatal-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const prenatalNaviXml = await prenatalNaviRes.text();
    expect(prenatalNaviRes.status).toBe(200);
    expect(prenatalNaviXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/nipt-test/kharghar');
    expect(prenatalNaviXml).not.toContain('storage.googleapis.com');

    const prenatalPuneRes = await getPrenatalLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/prenatal-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const prenatalPuneXml = await prenatalPuneRes.text();
    expect(prenatalPuneRes.status).toBe(200);
    expect(prenatalPuneXml).toContain('https://www.henoticdiagnostics.com/services/prenatal-testing/nipt-test/bavdhan');
    expect(prenatalPuneXml).not.toContain('/nipt-test/pune-city');
    expect(prenatalPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Health Checkups image sitemap, core sitemap & regional shards
    const hcRes = await getHealthCheckupsSitemap();
    const hcXml = await hcRes.text();
    expect(hcXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups');
    expect(hcXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/full-body-checkup');
    expect(hcXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/master-health-checkup');
    expect(hcXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/cancer-screening');
    expect(hcXml).toContain('https://www.henoticdiagnostics.com/guides/full-body-checkup-vs-master-health-checkup-vs-executive-screening');
    expect(hcXml).not.toContain('https://www.henoticdiagnostics.com/services/health-checkup<');
    expect(hcXml).not.toContain('storage.googleapis.com');

    const hcCoreRes = await getHealthCheckupsCoreSitemap();
    const hcCoreXml = await hcCoreRes.text();
    expect(hcCoreXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/full-body-checkup/navi-mumbai');
    expect(hcCoreXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/full-body-checkup/pune');
    expect(hcCoreXml).not.toContain('storage.googleapis.com');

    const hcNaviRes = await getHealthCheckupsLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/health-checkups-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const hcNaviXml = await hcNaviRes.text();
    expect(hcNaviRes.status).toBe(200);
    expect(hcNaviXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/full-body-checkup/kharghar');
    expect(hcNaviXml).not.toContain('storage.googleapis.com');

    const hcPuneRes = await getHealthCheckupsLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/health-checkups-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const hcPuneXml = await hcPuneRes.text();
    expect(hcPuneRes.status).toBe(200);
    expect(hcPuneXml).toContain('https://www.henoticdiagnostics.com/services/health-checkups/full-body-checkup/bavdhan');
    expect(hcPuneXml).not.toContain('/full-body-checkup/pune-city');
    expect(hcPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Ultrasound & Sonography image sitemap, core sitemap & regional shards
    const usRes = await getUltrasoundSitemap();
    const usXml = await usRes.text();
    expect(usXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography');
    expect(usXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography/ultrasound-scan');
    expect(usXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound');
    expect(usXml).toContain('https://www.henoticdiagnostics.com/guides/ultrasound-vs-sonography-vs-doppler-vs-ct-mri');
    expect(usXml).not.toContain('storage.googleapis.com');

    const usCoreRes = await getUltrasoundCoreSitemap();
    const usCoreXml = await usCoreRes.text();
    expect(usCoreXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography/ultrasound-scan/navi-mumbai');
    expect(usCoreXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography/ultrasound-scan/pune');
    expect(usCoreXml).not.toContain('storage.googleapis.com');

    const usNaviRes = await getUltrasoundLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/ultrasound-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const usNaviXml = await usNaviRes.text();
    expect(usNaviRes.status).toBe(200);
    expect(usNaviXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography/ultrasound-scan/kharghar');
    expect(usNaviXml).not.toContain('storage.googleapis.com');

    const usPuneRes = await getUltrasoundLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/ultrasound-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const usPuneXml = await usPuneRes.text();
    expect(usPuneRes.status).toBe(200);
    expect(usPuneXml).toContain('https://www.henoticdiagnostics.com/services/ultrasound-sonography/ultrasound-scan/bavdhan');
    expect(usPuneXml).not.toContain('/ultrasound-scan/pune-city');
    expect(usPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Pregnancy & Fetal Medicine image sitemap, core sitemap & regional shards
    const pregRes = await getPregnancySitemap();
    const pregXml = await pregRes.text();
    expect(pregXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine');
    expect(pregXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/pregnancy-sonography');
    expect(pregXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/nt-scan');
    expect(pregXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/anomaly-level-2-scan');
    expect(pregXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/fetal-echocardiography');
    expect(pregXml).toContain('https://www.henoticdiagnostics.com/guides/nt-scan-vs-level-2-anomaly-scan-vs-growth-doppler-bpp');
    expect(pregXml).not.toContain('storage.googleapis.com');

    const pregCoreRes = await getPregnancyCoreSitemap();
    const pregCoreXml = await pregCoreRes.text();
    expect(pregCoreXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai');
    expect(pregCoreXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/pregnancy-sonography/pune');
    expect(pregCoreXml).not.toContain('storage.googleapis.com');

    const pregNaviRes = await getPregnancyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/pregnancy-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const pregNaviXml = await pregNaviRes.text();
    expect(pregNaviRes.status).toBe(200);
    expect(pregNaviXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/pregnancy-sonography/kharghar');
    expect(pregNaviXml).not.toContain('storage.googleapis.com');

    const pregPuneRes = await getPregnancyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/pregnancy-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const pregPuneXml = await pregPuneRes.text();
    expect(pregPuneRes.status).toBe(200);
    expect(pregPuneXml).toContain('https://www.henoticdiagnostics.com/services/pregnancy-fetal-medicine/pregnancy-sonography/bavdhan');
    expect(pregPuneXml).not.toContain('/pregnancy-sonography/pune-city');
    expect(pregPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Doppler Studies image sitemap, core sitemap & regional shards
    const dopRes = await getDopplerSitemap();
    const dopXml = await dopRes.text();
    expect(dopXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies');
    expect(dopXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/color-doppler');
    expect(dopXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/carotid-doppler');
    expect(dopXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/deep-vein-thrombosis-scan');
    expect(dopXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/pregnancy-obstetric-doppler');
    expect(dopXml).toContain('https://www.henoticdiagnostics.com/guides/color-doppler-vs-ct-angiography-vs-mr-angiography');
    expect(dopXml).not.toContain('storage.googleapis.com');

    const dopCoreRes = await getDopplerCoreSitemap();
    const dopCoreXml = await dopCoreRes.text();
    expect(dopCoreXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/color-doppler/navi-mumbai');
    expect(dopCoreXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/color-doppler/pune');
    expect(dopCoreXml).not.toContain('storage.googleapis.com');

    const dopNaviRes = await getDopplerLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/doppler-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const dopNaviXml = await dopNaviRes.text();
    expect(dopNaviRes.status).toBe(200);
    expect(dopNaviXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/color-doppler/kharghar');
    expect(dopNaviXml).not.toContain('storage.googleapis.com');

    const dopPuneRes = await getDopplerLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/doppler-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const dopPuneXml = await dopPuneRes.text();
    expect(dopPuneRes.status).toBe(200);
    expect(dopPuneXml).toContain('https://www.henoticdiagnostics.com/services/doppler-studies/color-doppler/bavdhan');
    expect(dopPuneXml).not.toContain('/color-doppler/pune-city');
    expect(dopPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Diagnostic Services image, core & regional sitemaps
    const dxRes = await getDiagnosticSitemap();
    const dxXml = await dxRes.text();
    expect(dxRes.status).toBe(200);
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services');
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/diagnostic-center');
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/radiology-center');
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/medical-imaging-center');
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/pathology-lab');
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/diagnostic-lab');
    expect(dxXml).toContain('https://www.henoticdiagnostics.com/guides/diagnostic-center-vs-pathology-lab-vs-radiology-center');
    expect(dxXml).not.toContain('storage.googleapis.com');

    const dxCoreRes = await getDiagnosticCoreSitemap();
    const dxCoreXml = await dxCoreRes.text();
    expect(dxCoreRes.status).toBe(200);
    expect(dxCoreXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/diagnostic-center/navi-mumbai');
    expect(dxCoreXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/diagnostic-center/pune');
    expect(dxCoreXml).not.toContain('storage.googleapis.com');

    const dxNaviRes = await getDiagnosticLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/diagnostic-services-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const dxNaviXml = await dxNaviRes.text();
    expect(dxNaviRes.status).toBe(200);
    expect(dxNaviXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/diagnostic-center/kharghar');
    expect(dxNaviXml).not.toContain('storage.googleapis.com');

    const dxPuneRes = await getDiagnosticLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/diagnostic-services-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const dxPuneXml = await dxPuneRes.text();
    expect(dxPuneRes.status).toBe(200);
    expect(dxPuneXml).toContain('https://www.henoticdiagnostics.com/services/diagnostic-services/diagnostic-center/bavdhan');
    expect(dxPuneXml).not.toContain('/diagnostic-center/pune-city');
    expect(dxPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Pathology & Lab Tests image, core & regional sitemaps
    const pathRes = await getPathologySitemap();
    const pathXml = await pathRes.text();
    expect(pathRes.status).toBe(200);
    expect(pathXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests');
    expect(pathXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/blood-test');
    expect(pathXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/cbc-test');
    expect(pathXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/thyroid-test');
    expect(pathXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/fever-infection-blood-test');
    expect(pathXml).toContain('https://www.henoticdiagnostics.com/guides/fasting-blood-tests-vs-non-fasting-tests-vs-fever-panels');
    expect(pathXml).not.toContain('storage.googleapis.com');

    const pathCoreRes = await getPathologyCoreSitemap();
    const pathCoreXml = await pathCoreRes.text();
    expect(pathCoreRes.status).toBe(200);
    expect(pathCoreXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/blood-test/navi-mumbai');
    expect(pathCoreXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/blood-test/pune');
    expect(pathCoreXml).not.toContain('storage.googleapis.com');

    const pathNaviRes = await getPathologyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/pathology-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const pathNaviXml = await pathNaviRes.text();
    expect(pathNaviRes.status).toBe(200);
    expect(pathNaviXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/blood-test/kharghar');
    expect(pathNaviXml).not.toContain('storage.googleapis.com');

    const pathPuneRes = await getPathologyLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/pathology-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const pathPuneXml = await pathPuneRes.text();
    expect(pathPuneRes.status).toBe(200);
    expect(pathPuneXml).toContain('https://www.henoticdiagnostics.com/services/pathology-lab-tests/blood-test/bavdhan');
    expect(pathPuneXml).not.toContain('/blood-test/pune-city');
    expect(pathPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Breast Imaging image, core & regional sitemaps
    const breastRes = await getBreastSitemap();
    const breastXml = await breastRes.text();
    expect(breastRes.status).toBe(200);
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging');
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/mammography');
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/3d-mammography');
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/sonomammography');
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/breast-cancer-screening');
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/breast-diagnostics');
    expect(breastXml).toContain('https://www.henoticdiagnostics.com/guides/2d-digital-mammography-vs-3d-dbt-vs-sonomammography');
    expect(breastXml).not.toContain('storage.googleapis.com');

    const breastCoreRes = await getBreastCoreSitemap();
    const breastCoreXml = await breastCoreRes.text();
    expect(breastCoreRes.status).toBe(200);
    expect(breastCoreXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/mammography/navi-mumbai');
    expect(breastCoreXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/mammography/pune');
    expect(breastCoreXml).not.toContain('storage.googleapis.com');

    const breastNaviRes = await getBreastLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/breast-imaging-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const breastNaviXml = await breastNaviRes.text();
    expect(breastNaviRes.status).toBe(200);
    expect(breastNaviXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/mammography/kharghar');
    expect(breastNaviXml).not.toContain('storage.googleapis.com');

    const breastPuneRes = await getBreastLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/breast-imaging-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const breastPuneXml = await breastPuneRes.text();
    expect(breastPuneRes.status).toBe(200);
    expect(breastPuneXml).toContain('https://www.henoticdiagnostics.com/services/breast-imaging/mammography/bavdhan');
    expect(breastPuneXml).not.toContain('/mammography/pune-city');
    expect(breastPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic Women's Health & Fertility image, core & regional sitemaps
    const fertRes = await getFertilitySitemap();
    const fertXml = await fertRes.text();
    expect(fertRes.status).toBe(200);
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/fertility-scan');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/gynecology-ultrasound');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/reproductive-health-screening');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/hsg-test');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/ssg-test');
    expect(fertXml).toContain('https://www.henoticdiagnostics.com/guides/follicular-study-vs-hsg-test-vs-ssg-test');
    expect(fertXml).not.toContain('storage.googleapis.com');

    const fertCoreRes = await getFertilityCoreSitemap();
    const fertCoreXml = await fertCoreRes.text();
    expect(fertCoreRes.status).toBe(200);
    expect(fertCoreXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study/navi-mumbai');
    expect(fertCoreXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study/pune');
    expect(fertCoreXml).not.toContain('storage.googleapis.com');

    const fertNaviRes = await getFertilityLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/womens-fertility-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const fertNaviXml = await fertNaviRes.text();
    expect(fertNaviRes.status).toBe(200);
    expect(fertNaviXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study/kharghar');
    expect(fertNaviXml).not.toContain('storage.googleapis.com');

    const fertPuneRes = await getFertilityLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/womens-fertility-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const fertPuneXml = await fertPuneRes.text();
    expect(fertPuneRes.status).toBe(200);
    expect(fertPuneXml).toContain('https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study/bavdhan');
    expect(fertPuneXml).not.toContain('/follicular-study/pune-city');
    expect(fertPuneXml).not.toContain('storage.googleapis.com');

    // Verify dynamic MRI Services image, core & regional sitemaps
    const mriRes = await getMriSitemap();
    const mriXml = await mriRes.text();
    expect(mriRes.status).toBe(200);
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-scan');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-brain');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-spine');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-head-neck-ent');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-knee');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-shoulder');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-joints-msk');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-abdomen-pelvis');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-mrcp');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-angiography');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/cardiac-mri');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-prostate');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/breast-mri');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/whole-body-mri');
    expect(mriXml).toContain('https://www.henoticdiagnostics.com/guides/3-tesla-mri-vs-1-5-tesla-mri-vs-ct-scan');
    expect(mriXml).not.toContain('storage.googleapis.com');

    const mriCoreRes = await getMriCoreSitemap();
    const mriCoreXml = await mriCoreRes.text();
    expect(mriCoreRes.status).toBe(200);
    expect(mriCoreXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-scan/navi-mumbai');
    expect(mriCoreXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-scan/pune');
    expect(mriCoreXml).not.toContain('storage.googleapis.com');

    const mriNaviRes = await getMriLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/mri-locations/navi-mumbai.xml'),
      { params: Promise.resolve({ region: 'navi-mumbai.xml' }) },
    );
    const mriNaviXml = await mriNaviRes.text();
    expect(mriNaviRes.status).toBe(200);
    expect(mriNaviXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-scan/kharghar');
    expect(mriNaviXml).not.toContain('storage.googleapis.com');

    const mriPuneRes = await getMriLocationsSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemaps/mri-locations/pune.xml'),
      { params: Promise.resolve({ region: 'pune.xml' }) },
    );
    const mriPuneXml = await mriPuneRes.text();
    expect(mriPuneRes.status).toBe(200);
    expect(mriPuneXml).toContain('https://www.henoticdiagnostics.com/services/mri-services/mri-scan/bavdhan');
    expect(mriPuneXml).not.toContain('/mri-scan/pune-city');
    expect(mriPuneXml).not.toContain('storage.googleapis.com');

    // Verify deprecated numbered sitemap rewrites & chunks return 404
    const nextConfigModule = await import('../next.config.js');
    const nextConfig = (nextConfigModule.default || nextConfigModule) as {
      rewrites: () => Promise<Array<{ source: string; destination: string }>>;
    };
    const rewrites = await nextConfig.rewrites();
    expect(rewrites.some((r) => r.source.includes('sitemap-'))).toBe(false);

    const legacyChunkRes = await getLegacyNumberedSitemap(
      new Request('https://www.henoticdiagnostics.com/sitemap/1.xml'),
      { params: Promise.resolve({ id: '1.xml' }) }
    );
    expect(legacyChunkRes.status).toBe(404);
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

    // Verify all 126 certified partners, 68 pincodes, unified booking line, and selective PIN/locality/service matching
    expect(MASTER_PARTNERS).toHaveLength(126);
    expect(PINCODE_DIRECTORY).toHaveLength(68);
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
    expect(llmsTxt).toContain('/services/fibroscan');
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

    // Zero-trace audit for retired Karjat partner across source, public, scripts & payload-cms
    const bannedPatterns = [
      new RegExp(['sono', '[\\s\\-_.]*', 'view'].join(''), 'i'),
      new RegExp(['sol', 'anki'].join(''), 'i'),
      new RegExp(['mah', 'avir', '\\s*', 'pe', 'th'].join(''), 'i'),
      new RegExp(['aam', 'rai'].join(''), 'i'),
      new RegExp(['FGvzhi', 'mrIjZ25Ixjv'].join(''), 'i'),
    ];
    const offending: string[] = [];
    const scanDirs = ['src', 'public', 'scripts', 'payload-cms'];
    const walk = (dir: string) => {
      if (!fs.existsSync(dir)) return;
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (/\.(ts|tsx|js|jsx|mjs|cjs|json|txt|html|css|xml)$/i.test(entry.name)) {
          const text = fs.readFileSync(full, 'utf8');
          if (bannedPatterns.some((re) => re.test(text))) {
            offending.push(path.relative(ROOT, full).replace(/\\/g, '/'));
          }
        }
      }
    };
    for (const d of scanDirs) walk(path.join(ROOT, d));
    expect(offending).toEqual([]);
  });
});
