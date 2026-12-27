import type { NextConfig } from 'next';
import blogRedirects from './src/config/blog-redirects.json';
import { buildUnifiedRedirects } from './src/config/taxonomy/unified-redirects';

type RedirectRule = { source: string; destination: string; statusCode: 301 };

const IDENTITY_REGIONS = 'south-mumbai|navi-mumbai|thane|pune|raigad';
const IDENTITY_REGIONS_WITH_MUMBAI = 'mumbai|south-mumbai|navi-mumbai|thane|pune|raigad';
const SUBURB_REGIONS = 'central-suburbs|western-suburbs|eastern-suburbs';

const r301 = (source: string, destination: string): RedirectRule => ({
  source,
  destination,
  statusCode: 301,
});

/** Groups [slug, destination] pairs sharing the same destination into a single path-to-regexp rule. */
function groupByDest(pairs: Array<[string, string]>, sourcePrefix = '/services'): RedirectRule[] {
  const grouped = new Map<string, string[]>();
  for (const [slug, dest] of pairs) {
    const list = grouped.get(dest) ?? [];
    list.push(slug);
    grouped.set(dest, list);
  }
  const out: RedirectRule[] = [];
  for (const [dest, slugs] of grouped.entries()) {
    const srcSlug = slugs.length === 1 ? slugs[0] : `:s(${slugs.join('|')})`;
    out.push(r301(`${sourcePrefix}/${srcSlug}`, dest));
  }
  return out;
}

interface SiloRedirectOptions {
  /** Regex param name for the legacy service + hub slug list (unique per rule). */
  param: string;
  /** Pipe-separated legacy service slugs (+ optional hub slug — L2/L3 ONLY, never L1!). */
  legacySlugs: string;
  /** Canonical primary pillar path, e.g. `/services/mri-services/mri-scan`. */
  primaryDest: string;
  /** Include `mumbai` in L2 identity regions. */
  includeMumbaiInL2?: boolean;
  /** Legacy region keys permitted in combined alias L3 rules. */
  combinedRegionKeys: string;
  /** Preserve `pune/pune-city`, `mumbai-suburban/*`, `western-suburbs/mira-bhayandar`, and `raigad/*` rewrites. */
  specialLocationRewrites?: boolean;
  /** Destination macro for `mumbai-suburban` in L2 & primary alias (default: `thane`). */
  mumbaiSuburbanL2Macro?: 'thane' | 'western-suburbs-mumbai';
  /** Extra alias pair (used by Women's Fertility: `south-central-mumbai` -> `south-mumbai`). */
  extraAliasPair?: [string, string];
  /** Legacy L1 `[oldSlug, destination]` pairs (never include bare 200-OK Category Silo Hub slugs!). */
  l1Pairs: Array<[string, string]>;
  /** Optional variant alias `[alias, destination]` pairs inside the silo category. */
  variantAliasPairs?: Array<[string, string]>;
  variantAliasPrefix?: string;
}

function buildSiloRedirects(opts: SiloRedirectOptions): RedirectRule[] {
  const {
    param,
    legacySlugs,
    primaryDest,
    includeMumbaiInL2 = false,
    combinedRegionKeys,
    specialLocationRewrites = false,
    mumbaiSuburbanL2Macro = 'thane',
    extraAliasPair,
    l1Pairs,
    variantAliasPairs,
    variantAliasPrefix,
  } = opts;

  const srcBase = `/services/:${param}(${legacySlugs})`;
  const idRegsL2 = includeMumbaiInL2 ? IDENTITY_REGIONS_WITH_MUMBAI : IDENTITY_REGIONS;
  const out: RedirectRule[] = [];

  if (specialLocationRewrites) {
    out.push(r301(`${srcBase}/pune/pune-city`, `${primaryDest}/pune`));
    out.push(r301(`${srcBase}/mumbai-suburban/:mLoc(mumbra|diva|shahapur|wada)`, `${primaryDest}/thane/:mLoc`));
    out.push(r301(`${srcBase}/:mrReg(mumbai-suburban|western-suburbs)/mira-bhayandar`, `${primaryDest}/thane/mira-road`));
    out.push(r301(`${srcBase}/mumbai-suburban/bhiwandi-town`, `${primaryDest}/thane/bhiwandi`));
    out.push(r301(`${srcBase}/mumbai-suburban/thane-city`, `${primaryDest}/thane/thane-west`));
    out.push(r301(`${srcBase}/mumbai-suburban/navi-mumbai-east`, `${primaryDest}/navi-mumbai/vashi`));
    out.push(r301(`${srcBase}/raigad/:rLoc(old-panvel|khandeshwar|karanjade)`, `${primaryDest}/navi-mumbai/:rLoc`));
  } else {
    out.push(r301(`${srcBase}/:cReg(${combinedRegionKeys})/pune-city`, `${primaryDest}/pune`));
    out.push(r301(`${srcBase}/:cReg(${combinedRegionKeys})/:cSub(${SUBURB_REGIONS})`, `${primaryDest}/:cSub-mumbai`));
    out.push(
      r301(
        `${srcBase}/:cReg(${combinedRegionKeys})/${extraAliasPair ? extraAliasPair[0] : 'mumbai-suburban'}`,
        `${primaryDest}/${extraAliasPair ? extraAliasPair[1] : mumbaiSuburbanL2Macro}`,
      ),
    );
  }

  // L3 legacy regions -> canonical 5-segment path
  out.push(r301(`${srcBase}/:idReg(${IDENTITY_REGIONS})/:location`, `${primaryDest}/:idReg/:location`));
  out.push(r301(`${srcBase}/:subReg(${SUBURB_REGIONS})/:location`, `${primaryDest}/:subReg-mumbai/:location`));
  out.push(r301(`${srcBase}/mumbai-suburban/:location`, `${primaryDest}/thane/:location`));

  // L2 legacy regions -> canonical 4-segment macro-hub
  out.push(r301(`${srcBase}/:idReg(${idRegsL2})`, `${primaryDest}/:idReg`));
  out.push(r301(`${srcBase}/:subReg(${SUBURB_REGIONS})`, `${primaryDest}/:subReg-mumbai`));
  out.push(r301(`${srcBase}/mumbai-suburban`, `${primaryDest}/${mumbaiSuburbanL2Macro}`));

  // Primary-pillar direct region aliases
  out.push(r301(`${primaryDest}/pune-city`, `${primaryDest}/pune`));
  out.push(r301(`${primaryDest}/:subReg(${SUBURB_REGIONS})`, `${primaryDest}/:subReg-mumbai`));
  if (extraAliasPair) {
    out.push(r301(`${primaryDest}/${extraAliasPair[0]}`, `${primaryDest}/${extraAliasPair[1]}`));
  } else {
    out.push(r301(`${primaryDest}/mumbai-suburban`, `${primaryDest}/${mumbaiSuburbanL2Macro}`));
  }

  if (variantAliasPairs && variantAliasPairs.length > 0 && variantAliasPrefix) {
    out.push(...groupByDest(variantAliasPairs, variantAliasPrefix));
  }

  out.push(...groupByDest(l1Pairs, '/services'));
  return out;
}

const nextConfig: NextConfig = {
  output: 'standalone',
  serverExternalPackages: ['ioredis'],
  // Disables per-process in-memory ISR cache so PM2 cluster workers share consistent disk ISR entries after /api/revalidate webhooks
  cacheMaxMemorySize: 0,
  outputFileTracingIncludes: {
    '/*': ['./src/lib/wordpress/failsafe-cache.json', './src/config/llms/*'],
  },
  trailingSlash: false,
  // Disable streaming metadata for all requests so crawlers & Nginx micro-cache receive blocking <head> metadata cleanly.
  htmlLimitedBots: /.*/,
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  images: {
    unoptimized: true, // Prevents CPU/RAM spikes on the GCP VM during 500k Googlebot crawls
    minimumCacheTTL: 2678400, // 31 days persistent edge cache for optimized images
    formats: ['image/webp'],
    qualities: [75],
    // Optimized responsive device and icon breakpoints
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [32, 64, 128, 256],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.henoticdiagnostics.com',
        port: '',
        pathname: '/**',
      },
      // Keep GCS listed temporarily during transition
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        pathname: '/wp-media-henoticbucket/**',
      },
      {
        protocol: 'https',
        hostname: 'secure.gravatar.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    webpackBuildWorker: true,
    optimizePackageImports: ['lucide-react', '@apollo/client'],
  },
  turbopack: {},
  async redirects() {
    const REGIONS_9 =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const REGIONS_10 =
      'mumbai|south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';

    // 0. Allergy Testing 5-level physical silo consolidation -> 1-hop 301
    const allergySiloRedirects = buildSiloRedirects({
      param: 'oldAllergy',
      legacySlugs:
        'allergy-test|allergy-testing|allergy-blood-test|allergy-test-cost|allergy-test-price|allergy-test-near-me|allergy-testing-lab|allergy-profile-test|allergy-panel-test|comprehensive-allergy-test|allergy-screening-test|allergy-diagnosis-test',
      primaryDest: '/services/allergy-testing/allergy-blood-test',
      combinedRegionKeys: REGIONS_9,
      specialLocationRewrites: true,
      l1Pairs: [
        ['allergy-test', '/services/allergy-testing/allergy-blood-test'],
        ['allergy-blood-test', '/services/allergy-testing/allergy-blood-test'],
        ['allergy-test-cost', '/services/allergy-testing/allergy-blood-test'],
        ['allergy-test-price', '/services/allergy-testing/allergy-blood-test'],
        ['allergy-test-near-me', '/services/allergy-testing/allergy-blood-test'],
        ['allergy-screening-test', '/services/allergy-testing/allergy-blood-test'],
        ['allergy-diagnosis-test', '/services/allergy-testing/allergy-blood-test'],
        ['comprehensive-allergy-test', '/services/allergy-testing/comprehensive-allergy-panel'],
        ['allergy-panel-test', '/services/allergy-testing/comprehensive-allergy-panel'],
        ['allergy-profile-test', '/services/allergy-testing/comprehensive-allergy-panel'],
        ['allergy-testing-lab', '/services/allergy-testing'],
        ['comprehensive-allergy-panel', '/services/allergy-testing/comprehensive-allergy-panel'],
        ['food-allergy-test', '/services/allergy-testing/food-allergy-test'],
        ['drug-allergy-test', '/services/allergy-testing/drug-allergy-test'],
        ['respiratory-inhalant-allergy-test', '/services/allergy-testing/respiratory-inhalant-allergy-test'],
      ],
    });

    // 0b. NIPT & Prenatal Genetic Screening 5-level physical silo consolidation -> 1-hop 301
    const niptSiloRedirects = buildSiloRedirects({
      param: 'oldNipt',
      legacySlugs:
        'nipt-test|nips-test|nips|nipt-non-invasive-prenatal-testing|blood-test-nipt|non-invasive-prenatal-diagnosis|price-of-nipt-test|nipt-lab-test|down-syndrome-prenatal-diagnosis|nipt-test-in-pregnancy-cost|non-invasive-prenatal-screening-nipt|non-invasive-prenatal-test-nipt|prenatal-down-syndrome|nipt-testing-cost|nipt-test-pregnancy|nipt-test-for-pregnancy|non-invasive-prenatal-screening-test|cost-for-nipt-test|pregnancy-test-nipt|nippt|nip-t-test|npt-test-pregnancy|prenatal-testing',
      primaryDest: '/services/prenatal-testing/nipt-test',
      combinedRegionKeys: REGIONS_9,
      specialLocationRewrites: true,
      l1Pairs: [
        ['nipt-test', '/services/prenatal-testing/nipt-test'],
        ['nips-test', '/services/prenatal-testing/nipt-test'],
        ['nips', '/services/prenatal-testing/nipt-test'],
        ['nipt-non-invasive-prenatal-testing', '/services/prenatal-testing/nipt-test'],
        ['blood-test-nipt', '/services/prenatal-testing/nipt-test'],
        ['non-invasive-prenatal-diagnosis', '/services/prenatal-testing/nipt-test'],
        ['price-of-nipt-test', '/services/prenatal-testing/nipt-test'],
        ['nipt-lab-test', '/services/prenatal-testing/nipt-test'],
        ['down-syndrome-prenatal-diagnosis', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
        ['nipt-test-in-pregnancy-cost', '/services/prenatal-testing/nipt-test'],
        ['non-invasive-prenatal-screening-nipt', '/services/prenatal-testing/nipt-test'],
        ['non-invasive-prenatal-test-nipt', '/services/prenatal-testing/nipt-test'],
        ['prenatal-down-syndrome', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
        ['nipt-testing-cost', '/services/prenatal-testing/nipt-test'],
        ['nipt-test-pregnancy', '/services/prenatal-testing/nipt-test'],
        ['nipt-test-for-pregnancy', '/services/prenatal-testing/nipt-test'],
        ['non-invasive-prenatal-screening-test', '/services/prenatal-testing/nipt-test'],
        ['cost-for-nipt-test', '/services/prenatal-testing/nipt-test'],
        ['pregnancy-test-nipt', '/services/prenatal-testing/nipt-test'],
        ['nippt', '/services/prenatal-testing/nipt-test'],
        ['nip-t-test', '/services/prenatal-testing/nipt-test'],
        ['npt-test-pregnancy', '/services/prenatal-testing/nipt-test'],
        ['nipt-basic-trisomy-screening', '/services/prenatal-testing/nipt-basic-trisomy-screening'],
        ['comprehensive-nipt-genome-wide', '/services/prenatal-testing/comprehensive-nipt-genome-wide'],
        ['advanced-nipt-microdeletion-panel', '/services/prenatal-testing/advanced-nipt-microdeletion-panel'],
        ['nipt-twin-ivf-screening', '/services/prenatal-testing/nipt-twin-ivf-screening'],
      ],
    });

    // 0c. Bone Health & DEXA Scan 5-level physical silo consolidation -> 1-hop 301
    const dexaSiloRedirects = buildSiloRedirects({
      param: 'oldDexa',
      legacySlugs:
        'dexa-bone-scan|bone-density-test|bmd-test|osteoporosis-screening|dexa-scan|bone-mineral-density-test|bone-density-scan|dexa-scan-near-me|dexa-near-me|dxa-near-me|dexa-scan-cost|dexa-scan-price|bone-density-test-cost|bone-density-test-price|bmd-test-price|bmd-test-cost|bone-mineral-density-test-price|bone-mineral-density-test-cost|dexa-test-cost|dexa-test-price|cost-of-dexa|cost-of-dxa-scan|dxa-cost|bone-densitometry-test-cost|dexa-scan-body-fat|dexa-body-fat|dexa-scan-for-visceral-fat|dexa-test-for-body-fat|dexa-scan-and-body-fat|dxa-body-fat|dexa-test|dexa-scan-test|bone-densitometry-test|dexa-bone-density|dxa-bone-density|bmd-dexa-scan|bmd-dexa|bmd-dxa|dexa-bone-densitometry|bone-density-exam|bone-scan-test|dexa-scan-osteoporosis|dexa-for-osteoporosis|dexa-test-for-osteoporosis|osteoporosis-on-dexa-scan|osteoporosis-dxa-scan|dxa-scan-osteoporosis|bone-health',
      primaryDest: '/services/bone-health/dexa-bone-scan',
      combinedRegionKeys: REGIONS_9,
      specialLocationRewrites: true,
      l1Pairs: [
        ['dexa-bone-scan', '/services/bone-health/dexa-bone-scan'],
        ['bone-density-test', '/services/bone-health/dexa-bone-scan'],
        ['bmd-test', '/services/bone-health/dexa-bone-scan'],
        ['dexa-scan', '/services/bone-health/dexa-bone-scan'],
        ['bone-mineral-density-test', '/services/bone-health/dexa-bone-scan'],
        ['bone-density-scan', '/services/bone-health/dexa-bone-scan'],
        ['dexa-scan-near-me', '/services/bone-health/dexa-bone-scan'],
        ['dexa-near-me', '/services/bone-health/dexa-bone-scan'],
        ['dxa-near-me', '/services/bone-health/dexa-bone-scan'],
        ['dexa-scan-cost', '/services/bone-health/dexa-bone-scan'],
        ['dexa-scan-price', '/services/bone-health/dexa-bone-scan'],
        ['bone-density-test-cost', '/services/bone-health/dexa-bone-scan'],
        ['bone-density-test-price', '/services/bone-health/dexa-bone-scan'],
        ['bmd-test-price', '/services/bone-health/dexa-bone-scan'],
        ['bmd-test-cost', '/services/bone-health/dexa-bone-scan'],
        ['bone-mineral-density-test-price', '/services/bone-health/dexa-bone-scan'],
        ['bone-mineral-density-test-cost', '/services/bone-health/dexa-bone-scan'],
        ['dexa-test-cost', '/services/bone-health/dexa-bone-scan'],
        ['dexa-test-price', '/services/bone-health/dexa-bone-scan'],
        ['cost-of-dexa', '/services/bone-health/dexa-bone-scan'],
        ['cost-of-dxa-scan', '/services/bone-health/dexa-bone-scan'],
        ['dxa-cost', '/services/bone-health/dexa-bone-scan'],
        ['bone-densitometry-test-cost', '/services/bone-health/dexa-bone-scan'],
        ['dexa-test', '/services/bone-health/dexa-bone-scan'],
        ['dexa-scan-test', '/services/bone-health/dexa-bone-scan'],
        ['bone-densitometry-test', '/services/bone-health/dexa-bone-scan'],
        ['dexa-bone-density', '/services/bone-health/dexa-bone-scan'],
        ['dxa-bone-density', '/services/bone-health/dexa-bone-scan'],
        ['bmd-dexa-scan', '/services/bone-health/dexa-bone-scan'],
        ['bmd-dexa', '/services/bone-health/dexa-bone-scan'],
        ['bmd-dxa', '/services/bone-health/dexa-bone-scan'],
        ['dexa-bone-densitometry', '/services/bone-health/dexa-bone-scan'],
        ['bone-density-exam', '/services/bone-health/dexa-bone-scan'],
        ['bone-scan-test', '/services/bone-health/dexa-bone-scan'],
        ['dexa-scan-body-fat', '/services/bone-health/dexa-scan-body-fat'],
        ['dexa-body-fat', '/services/bone-health/dexa-scan-body-fat'],
        ['dexa-scan-for-visceral-fat', '/services/bone-health/dexa-scan-body-fat'],
        ['dexa-test-for-body-fat', '/services/bone-health/dexa-scan-body-fat'],
        ['dexa-scan-and-body-fat', '/services/bone-health/dexa-scan-body-fat'],
        ['dxa-body-fat', '/services/bone-health/dexa-scan-body-fat'],
        ['osteoporosis-screening', '/services/bone-health/osteoporosis-screening'],
        ['dexa-scan-osteoporosis', '/services/bone-health/osteoporosis-screening'],
        ['dexa-for-osteoporosis', '/services/bone-health/osteoporosis-screening'],
        ['dexa-test-for-osteoporosis', '/services/bone-health/osteoporosis-screening'],
        ['osteoporosis-on-dexa-scan', '/services/bone-health/osteoporosis-screening'],
        ['osteoporosis-dxa-scan', '/services/bone-health/osteoporosis-screening'],
        ['dxa-scan-osteoporosis', '/services/bone-health/osteoporosis-screening'],
        ['lumbar-spine-hip-dexa-scan', '/services/bone-health/lumbar-spine-hip-dexa-scan'],
        ['single-site-bmd-dexa-scan', '/services/bone-health/single-site-bmd-dexa-scan'],
      ],
    });

    // 0d. Liquid Biopsy NGS & ctDNA 5-level physical silo consolidation -> 1-hop 301
    const liquidBiopsySiloRedirects = buildSiloRedirects({
      param: 'oldLiquidBiopsy',
      legacySlugs:
        'liquid-biopsy-ngs|liquid-biopsy-test|liquid-biopsy-test-cost|liquid-biopsy-test-price|liquid-biopsy-blood-test|liquid-biopsy-for-cancer|liquid-biopsy-testing-laboratory|liquid-biopsy-test-near-me|liquid-biopsy-diagnostic-services|advanced-liquid-biopsy-test|liquid-biopsy-test-booking|liquid-biopsy-cancer-test-price|liquid-biopsy-sample-collection|liquid-biopsy-test-centre|liquid-biopsy-molecular-testing|liquid-biopsy-lab-near-me',
      primaryDest: '/services/liquid-biopsy/liquid-biopsy-ngs',
      includeMumbaiInL2: true,
      combinedRegionKeys: REGIONS_10,
      l1Pairs: [
        ['liquid-biopsy-ngs', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-test', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-test-cost', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-test-price', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-blood-test', '/services/liquid-biopsy/targeted-liquid-biopsy-panel'],
        ['liquid-biopsy-for-cancer', '/services/liquid-biopsy/liquid-biopsy-for-cancer'],
        ['liquid-biopsy-testing-laboratory', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-test-near-me', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-diagnostic-services', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['advanced-liquid-biopsy-test', '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp'],
        ['liquid-biopsy-test-booking', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-cancer-test-price', '/services/liquid-biopsy/liquid-biopsy-for-cancer'],
        ['liquid-biopsy-sample-collection', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-test-centre', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['liquid-biopsy-molecular-testing', '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp'],
        ['liquid-biopsy-lab-near-me', '/services/liquid-biopsy/liquid-biopsy-ngs'],
        ['targeted-liquid-biopsy-panel', '/services/liquid-biopsy/targeted-liquid-biopsy-panel'],
        ['comprehensive-liquid-biopsy-cgp', '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp'],
        ['ctdna-mrd-liquid-biopsy', '/services/liquid-biopsy/ctdna-mrd-liquid-biopsy'],
      ],
    });

    // 0e. Health Checkups & Preventive Screening 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/health-checkups (bare L1) is the 200 OK Category Silo Hub — do NOT add it to l1Pairs!
    const healthCheckupSiloRedirects = buildSiloRedirects({
      param: 'oldHealthCheckup',
      legacySlugs:
        'health-checkups|health-checkup|full-body-check-up|full-body-checkup|preventive-health-checkup|preventive-health-screening|annual-health-checkup|wellness-screening|health-screening|family-health-checkup|master-health-checkup|executive-health-checkup|executive-health-screening|women-health-checkup|women-health-screening|men-health-checkup|men-health-screening|senior-citizen-health-checkup|senior-health-checkup|corporate-health-checkup|employee-health-checkup|pre-employment-health-checkup|heart-health-checkup|cardiac-health-checkup|diabetes-health-checkup|diabetes-health-screening|cancer-screening|cancer-screening-package',
      primaryDest: '/services/health-checkups/full-body-checkup',
      includeMumbaiInL2: true,
      combinedRegionKeys: REGIONS_10,
      l1Pairs: [
        ['health-checkup', '/services/health-checkups/full-body-checkup'],
        ['full-body-check-up', '/services/health-checkups/full-body-checkup'],
        ['full-body-checkup', '/services/health-checkups/full-body-checkup'],
        ['preventive-health-checkup', '/services/health-checkups/full-body-checkup'],
        ['preventive-health-screening', '/services/health-checkups/full-body-checkup'],
        ['annual-health-checkup', '/services/health-checkups/full-body-checkup'],
        ['wellness-screening', '/services/health-checkups/full-body-checkup'],
        ['health-screening', '/services/health-checkups/full-body-checkup'],
        ['family-health-checkup', '/services/health-checkups/full-body-checkup'],
        ['master-health-checkup', '/services/health-checkups/master-health-checkup'],
        ['executive-health-checkup', '/services/health-checkups/master-health-checkup'],
        ['executive-health-screening', '/services/health-checkups/master-health-checkup'],
        ['women-health-checkup', '/services/health-checkups/women-health-checkup'],
        ['women-health-screening', '/services/health-checkups/women-health-checkup'],
        ['men-health-checkup', '/services/health-checkups/men-health-checkup'],
        ['men-health-screening', '/services/health-checkups/men-health-checkup'],
        ['senior-citizen-health-checkup', '/services/health-checkups/senior-citizen-health-checkup'],
        ['senior-health-checkup', '/services/health-checkups/senior-citizen-health-checkup'],
        ['corporate-health-checkup', '/services/health-checkups/corporate-health-checkup'],
        ['employee-health-checkup', '/services/health-checkups/corporate-health-checkup'],
        ['pre-employment-health-checkup', '/services/health-checkups/corporate-health-checkup'],
        ['heart-health-checkup', '/services/health-checkups/heart-health-checkup'],
        ['cardiac-health-checkup', '/services/health-checkups/heart-health-checkup'],
        ['diabetes-health-checkup', '/services/health-checkups/diabetes-health-checkup'],
        ['diabetes-health-screening', '/services/health-checkups/diabetes-health-checkup'],
        ['cancer-screening', '/services/health-checkups/cancer-screening'],
        ['cancer-screening-package', '/services/health-checkups/cancer-screening'],
      ],
    });

    // 0f. Ultrasound & Sonography 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/ultrasound-sonography (bare L1) is the 200 OK Category Silo Hub!
    const ultrasoundSiloRedirects = buildSiloRedirects({
      param: 'oldUltrasound',
      legacySlugs:
        'ultrasound-sonography|ultrasound|sonography|usg-scan|whole-abdomen-ultrasound|whole-abdomen-sonography|abdominal-ultrasound|abdomen-pelvis-ultrasound|upper-abdomen-sonography|lower-abdomen-sonography|pelvic-ultrasound|transvaginal-ultrasound|transrectal-ultrasound|kub-ultrasound|kidney-ultrasound|prostate-ultrasound|scrotal-ultrasound|testicular-ultrasound|groin-ultrasound|inguinal-ultrasound|thyroid-ultrasound|neck-ultrasound|neck-sonography|parotid-ultrasound|salivary-gland-ultrasound|breast-ultrasound|axilla-ultrasound|musculoskeletal-ultrasound|soft-tissue-ultrasound|vascular-ultrasound|small-parts-ultrasound|guided-ultrasound|guided-fnac|guided-biopsy|ultrasound-guided-procedure',
      primaryDest: '/services/ultrasound-sonography/ultrasound-scan',
      includeMumbaiInL2: true,
      combinedRegionKeys: REGIONS_10,
      l1Pairs: [
        ['ultrasound', '/services/ultrasound-sonography/ultrasound-scan'],
        ['sonography', '/services/ultrasound-sonography/ultrasound-scan'],
        ['usg-scan', '/services/ultrasound-sonography/ultrasound-scan'],
        ['ultrasound-scan', '/services/ultrasound-sonography/ultrasound-scan'],
        ['whole-abdomen-ultrasound', '/services/ultrasound-sonography/whole-abdomen-ultrasound'],
        ['whole-abdomen-sonography', '/services/ultrasound-sonography/whole-abdomen-ultrasound'],
        ['abdominal-ultrasound', '/services/ultrasound-sonography/whole-abdomen-ultrasound'],
        ['abdomen-pelvis-ultrasound', '/services/ultrasound-sonography/whole-abdomen-ultrasound'],
        ['upper-abdomen-sonography', '/services/ultrasound-sonography/whole-abdomen-ultrasound'],
        ['lower-abdomen-sonography', '/services/ultrasound-sonography/whole-abdomen-ultrasound'],
        ['pelvic-ultrasound', '/services/ultrasound-sonography/pelvic-ultrasound'],
        ['transvaginal-ultrasound', '/services/ultrasound-sonography/pelvic-ultrasound'],
        ['transrectal-ultrasound', '/services/ultrasound-sonography/pelvic-ultrasound'],
        ['kub-ultrasound', '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound'],
        ['kidney-ultrasound', '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound'],
        ['prostate-ultrasound', '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound'],
        ['kub-kidney-prostate-ultrasound', '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound'],
        ['scrotal-ultrasound', '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound'],
        ['testicular-ultrasound', '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound'],
        ['groin-ultrasound', '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound'],
        ['inguinal-ultrasound', '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound'],
        ['scrotal-groin-hernia-ultrasound', '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound'],
        ['thyroid-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
        ['neck-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
        ['neck-sonography', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
        ['parotid-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
        ['salivary-gland-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
        ['thyroid-neck-parotid-ultrasound', '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound'],
        ['breast-ultrasound', '/services/ultrasound-sonography/breast-axilla-ultrasound'],
        ['axilla-ultrasound', '/services/ultrasound-sonography/breast-axilla-ultrasound'],
        ['breast-axilla-ultrasound', '/services/ultrasound-sonography/breast-axilla-ultrasound'],
        ['musculoskeletal-ultrasound', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
        ['soft-tissue-ultrasound', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
        ['vascular-ultrasound', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
        ['small-parts-ultrasound', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
        ['msk-soft-tissue-vascular-ultrasound', '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound'],
        ['guided-ultrasound', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
        ['guided-fnac', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
        ['guided-biopsy', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
        ['ultrasound-guided-procedure', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
        ['ultrasound-guided-fnac-biopsy', '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy'],
      ],
    });

    // 0g. Pregnancy & Fetal Medicine 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/pregnancy-fetal-medicine (bare L1) is the 200 OK Category Silo Hub!
    const pregnancySiloRedirects = buildSiloRedirects({
      param: 'oldPregnancy',
      legacySlugs:
        'pregnancy-fetal-medicine|pregnancy-sonography|obstetric-ultrasound|early-pregnancy-scan|pregnancy-dating-scan|dating-scan|viability-scan|first-trimester-scan|second-trimester-scan|third-trimester-scan|nt-scan|anomaly-scan|target-scan|targeted-anomaly-scan|level-2-scan|growth-scan|fetal-growth-scan|fetal-wellbeing-scan|fetal-weight-estimation|cervical-length-scan|fetal-doppler|fetal-doppler-study|fetal-echocardiography|fetal-echo|fetal-bpp|biophysical-profile|bpp-scan|high-risk-pregnancy-scan|multiple-pregnancy-scan|twin-pregnancy-scan|antenatal-scan|fetal-medicine-scan',
      primaryDest: '/services/pregnancy-fetal-medicine/pregnancy-sonography',
      combinedRegionKeys: REGIONS_9,
      l1Pairs: [
        ['pregnancy-sonography', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
        ['obstetric-ultrasound', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
        ['antenatal-scan', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
        ['first-trimester-scan', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
        ['second-trimester-scan', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
        ['third-trimester-scan', '/services/pregnancy-fetal-medicine/pregnancy-sonography'],
        ['early-pregnancy-scan', '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan'],
        ['pregnancy-dating-scan', '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan'],
        ['dating-scan', '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan'],
        ['viability-scan', '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan'],
        ['early-pregnancy-dating-viability-scan', '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan'],
        ['nt-scan', '/services/pregnancy-fetal-medicine/nt-scan'],
        ['anomaly-scan', '/services/pregnancy-fetal-medicine/anomaly-level-2-scan'],
        ['target-scan', '/services/pregnancy-fetal-medicine/anomaly-level-2-scan'],
        ['targeted-anomaly-scan', '/services/pregnancy-fetal-medicine/anomaly-level-2-scan'],
        ['level-2-scan', '/services/pregnancy-fetal-medicine/anomaly-level-2-scan'],
        ['anomaly-level-2-scan', '/services/pregnancy-fetal-medicine/anomaly-level-2-scan'],
        ['growth-scan', '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan'],
        ['fetal-growth-scan', '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan'],
        ['fetal-wellbeing-scan', '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan'],
        ['fetal-weight-estimation', '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan'],
        ['fetal-growth-wellbeing-scan', '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan'],
        ['cervical-length-scan', '/services/pregnancy-fetal-medicine/cervical-length-scan'],
        ['fetal-doppler', '/services/pregnancy-fetal-medicine/fetal-doppler-study'],
        ['fetal-doppler-study', '/services/pregnancy-fetal-medicine/fetal-doppler-study'],
        ['fetal-echocardiography', '/services/pregnancy-fetal-medicine/fetal-echocardiography'],
        ['fetal-echo', '/services/pregnancy-fetal-medicine/fetal-echocardiography'],
        ['biophysical-profile', '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan'],
        ['fetal-bpp', '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan'],
        ['bpp-scan', '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan'],
        ['biophysical-profile-bpp-scan', '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan'],
        ['high-risk-pregnancy-scan', '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan'],
        ['multiple-pregnancy-scan', '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan'],
        ['twin-pregnancy-scan', '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan'],
        ['fetal-medicine-scan', '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan'],
        ['high-risk-twin-fetal-medicine-scan', '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan'],
      ],
    });

    // 0h. Doppler Studies 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/doppler-studies (bare L1) is the 200 OK Category Silo Hub!
    const dopplerSiloRedirects = buildSiloRedirects({
      param: 'oldDoppler',
      legacySlugs:
        'doppler-studies|color-doppler|doppler-scan|pregnancy-doppler|obstetric-doppler|arterial-doppler|venous-doppler|vascular-doppler|vascular-color-doppler|carotid-doppler|carotid-artery-doppler|renal-doppler|uterine-artery-doppler|uterine-doppler|umbilical-artery-doppler|middle-cerebral-artery-doppler|lower-limb-doppler|upper-limb-doppler|peripheral-arterial-doppler|venous-insufficiency-scan|deep-vein-thrombosis-scan|dvt-doppler',
      primaryDest: '/services/doppler-studies/color-doppler',
      includeMumbaiInL2: true,
      combinedRegionKeys: REGIONS_10,
      l1Pairs: [
        ['color-doppler', '/services/doppler-studies/color-doppler'],
        ['doppler-scan', '/services/doppler-studies/color-doppler'],
        ['vascular-doppler', '/services/doppler-studies/color-doppler'],
        ['vascular-color-doppler', '/services/doppler-studies/color-doppler'],
        ['carotid-doppler', '/services/doppler-studies/carotid-doppler'],
        ['carotid-artery-doppler', '/services/doppler-studies/carotid-doppler'],
        ['renal-doppler', '/services/doppler-studies/renal-doppler'],
        ['arterial-doppler', '/services/doppler-studies/arterial-peripheral-doppler'],
        ['peripheral-arterial-doppler', '/services/doppler-studies/arterial-peripheral-doppler'],
        ['arterial-peripheral-doppler', '/services/doppler-studies/arterial-peripheral-doppler'],
        ['lower-limb-doppler', '/services/doppler-studies/lower-limb-doppler'],
        ['upper-limb-doppler', '/services/doppler-studies/upper-limb-doppler'],
        ['deep-vein-thrombosis-scan', '/services/doppler-studies/deep-vein-thrombosis-scan'],
        ['dvt-doppler', '/services/doppler-studies/deep-vein-thrombosis-scan'],
        ['venous-doppler', '/services/doppler-studies/venous-doppler-insufficiency'],
        ['venous-insufficiency-scan', '/services/doppler-studies/venous-doppler-insufficiency'],
        ['venous-doppler-insufficiency', '/services/doppler-studies/venous-doppler-insufficiency'],
        ['pregnancy-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
        ['obstetric-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
        ['uterine-artery-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
        ['uterine-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
        ['umbilical-artery-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
        ['middle-cerebral-artery-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
        ['pregnancy-obstetric-doppler', '/services/doppler-studies/pregnancy-obstetric-doppler'],
      ],
    });

    // 0i. Diagnostic Services & Center 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/diagnostic-services (bare L1) is the 200 OK Category Silo Hub!
    const diagnosticSiloRedirects = buildSiloRedirects({
      param: 'oldDiagnostic',
      legacySlugs:
        'diagnostic-services|diagnostic-center|medical-diagnostics|radiology-center|radiology-services|medical-imaging-center|diagnostic-imaging|medical-imaging|pathology-lab|diagnostic-lab',
      primaryDest: '/services/diagnostic-services/diagnostic-center',
      combinedRegionKeys: REGIONS_9,
      l1Pairs: [
        ['diagnostic-center', '/services/diagnostic-services/diagnostic-center'],
        ['medical-diagnostics', '/services/diagnostic-services/diagnostic-center'],
        ['radiology-center', '/services/diagnostic-services/radiology-center'],
        ['radiology-services', '/services/diagnostic-services/radiology-center'],
        ['medical-imaging-center', '/services/diagnostic-services/medical-imaging-center'],
        ['diagnostic-imaging', '/services/diagnostic-services/medical-imaging-center'],
        ['medical-imaging', '/services/diagnostic-services/medical-imaging-center'],
        ['pathology-lab', '/services/diagnostic-services/pathology-lab'],
        ['diagnostic-lab', '/services/diagnostic-services/diagnostic-lab'],
      ],
    });

    // 0j. Pathology & Lab Tests 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/pathology-lab-tests (bare L1) is the 200 OK Category Silo Hub!
    const pathologySiloRedirects = buildSiloRedirects({
      param: 'oldPathology',
      legacySlugs:
        'pathology-lab-tests|blood-test|lab-test|pathology-test|home-blood-collection|cbc-test|lipid-profile|thyroid-test|thyroid-profile|liver-function-test|kidney-function-test|hba1c-test|diabetes-test|vitamin-d-test|vitamin-b12-test|iron-profile|urine-test|stool-test|hormone-test|tumor-marker-test|infection-test|covid-test|dengue-test|malaria-test|typhoid-test',
      primaryDest: '/services/pathology-lab-tests/blood-test',
      combinedRegionKeys: REGIONS_9,
      l1Pairs: [
        ['blood-test', '/services/pathology-lab-tests/blood-test'],
        ['lab-test', '/services/pathology-lab-tests/blood-test'],
        ['pathology-test', '/services/pathology-lab-tests/blood-test'],
        ['home-blood-collection', '/services/pathology-lab-tests/blood-test'],
        ['cbc-test', '/services/pathology-lab-tests/cbc-test'],
        ['lipid-profile', '/services/pathology-lab-tests/lipid-profile'],
        ['thyroid-test', '/services/pathology-lab-tests/thyroid-test'],
        ['thyroid-profile', '/services/pathology-lab-tests/thyroid-test'],
        ['liver-function-test', '/services/pathology-lab-tests/liver-function-test'],
        ['kidney-function-test', '/services/pathology-lab-tests/kidney-function-test'],
        ['hba1c-test', '/services/pathology-lab-tests/hba1c-test'],
        ['diabetes-test', '/services/pathology-lab-tests/hba1c-test'],
        ['vitamin-d-test', '/services/pathology-lab-tests/vitamin-d-b12-iron-profile'],
        ['vitamin-b12-test', '/services/pathology-lab-tests/vitamin-d-b12-iron-profile'],
        ['iron-profile', '/services/pathology-lab-tests/vitamin-d-b12-iron-profile'],
        ['urine-test', '/services/pathology-lab-tests/urine-stool-microscopy-test'],
        ['stool-test', '/services/pathology-lab-tests/urine-stool-microscopy-test'],
        ['hormone-test', '/services/pathology-lab-tests/hormone-tumor-marker-test'],
        ['tumor-marker-test', '/services/pathology-lab-tests/hormone-tumor-marker-test'],
        ['infection-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
        ['covid-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
        ['dengue-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
        ['malaria-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
        ['typhoid-test', '/services/pathology-lab-tests/fever-infection-blood-test'],
      ],
    });

    // 0k. Breast Imaging & 3D Mammography 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/breast-imaging (bare L1) is the 200 OK Category Silo Hub!
    const breastSiloRedirects = buildSiloRedirects({
      param: 'oldBreast',
      legacySlugs:
        'breast-imaging|mammography|digital-mammography|3d-mammography|digital-breast-tomosynthesis|3d-breast-imaging|sonomammography|breast-cancer-screening|breast-screening|breast-diagnostics',
      primaryDest: '/services/breast-imaging/mammography',
      combinedRegionKeys: REGIONS_9,
      l1Pairs: [
        ['mammography', '/services/breast-imaging/mammography'],
        ['digital-mammography', '/services/breast-imaging/mammography'],
        ['3d-mammography', '/services/breast-imaging/3d-mammography'],
        ['digital-breast-tomosynthesis', '/services/breast-imaging/3d-mammography'],
        ['3d-breast-imaging', '/services/breast-imaging/3d-mammography'],
        ['sonomammography', '/services/breast-imaging/sonomammography'],
        ['breast-cancer-screening', '/services/breast-imaging/breast-cancer-screening'],
        ['breast-screening', '/services/breast-imaging/breast-cancer-screening'],
        ['breast-diagnostics', '/services/breast-imaging/breast-diagnostics'],
      ],
    });

    // 0l. Women's Health & Fertility Services 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/womens-fertility (bare L1) is the 200 OK Category Silo Hub!
    const fertilitySiloRedirects = buildSiloRedirects({
      param: 'oldFertility',
      legacySlugs:
        'womens-fertility|follicular-study|fertility-scan|fertility-assessment|fertility-monitoring|ovulation-study|ovulation-monitoring|reproductive-health-screening|gynecology-ultrasound|pelvic-scan-for-fertility|hsg-test|ssg-test',
      primaryDest: '/services/womens-fertility/follicular-study',
      combinedRegionKeys: REGIONS_9,
      extraAliasPair: ['south-central-mumbai', 'south-mumbai'],
      variantAliasPrefix: '/services/womens-fertility',
      variantAliasPairs: [
        ['ovulation-study', '/services/womens-fertility/follicular-study'],
        ['ovulation-monitoring', '/services/womens-fertility/follicular-study'],
        ['fertility-monitoring', '/services/womens-fertility/follicular-study'],
        ['fertility-assessment', '/services/womens-fertility/fertility-scan'],
        ['pelvic-scan-for-fertility', '/services/womens-fertility/fertility-scan'],
      ],
      l1Pairs: [
        ['follicular-study', '/services/womens-fertility/follicular-study'],
        ['ovulation-study', '/services/womens-fertility/follicular-study'],
        ['ovulation-monitoring', '/services/womens-fertility/follicular-study'],
        ['fertility-monitoring', '/services/womens-fertility/follicular-study'],
        ['fertility-scan', '/services/womens-fertility/fertility-scan'],
        ['fertility-assessment', '/services/womens-fertility/fertility-scan'],
        ['pelvic-scan-for-fertility', '/services/womens-fertility/fertility-scan'],
        ['gynecology-ultrasound', '/services/womens-fertility/gynecology-ultrasound'],
        ['reproductive-health-screening', '/services/womens-fertility/reproductive-health-screening'],
        ['hsg-test', '/services/womens-fertility/hsg-test'],
        ['ssg-test', '/services/womens-fertility/ssg-test'],
      ],
    });

    // 0m. MRI Services 5-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/mri-services (bare L1) is the 200 OK Category Silo Hub!
    const mriLegacyPairs: Array<[string, string]> = [
      ['mri-scan', '/services/mri-services/mri-scan'],
      ['contrast-mri', '/services/mri-services/mri-scan'],
      ['mri-brain', '/services/mri-services/mri-brain'],
      ['brain-mri', '/services/mri-services/mri-brain'],
      ['mri-brain-screening', '/services/mri-services/mri-brain'],
      ['mri-spine', '/services/mri-services/mri-spine'],
      ['spine-mri', '/services/mri-services/mri-spine'],
      ['cervical-spine-mri', '/services/mri-services/mri-spine'],
      ['lumbar-spine-mri', '/services/mri-services/mri-spine'],
      ['whole-spine-mri', '/services/mri-services/mri-spine'],
      ['mri-neck', '/services/mri-services/mri-head-neck-ent'],
      ['mri-pituitary', '/services/mri-services/mri-head-neck-ent'],
      ['mri-orbit', '/services/mri-services/mri-head-neck-ent'],
      ['mri-face', '/services/mri-services/mri-head-neck-ent'],
      ['mri-paranasal-sinus', '/services/mri-services/mri-head-neck-ent'],
      ['mri-knee', '/services/mri-services/mri-knee'],
      ['knee-mri', '/services/mri-services/mri-knee'],
      ['mri-shoulder', '/services/mri-services/mri-shoulder'],
      ['shoulder-mri', '/services/mri-services/mri-shoulder'],
      ['mri-joint', '/services/mri-services/mri-joints-msk'],
      ['mri-hip', '/services/mri-services/mri-joints-msk'],
      ['mri-thigh', '/services/mri-services/mri-joints-msk'],
      ['mri-ankle', '/services/mri-services/mri-joints-msk'],
      ['mri-foot', '/services/mri-services/mri-joints-msk'],
      ['mri-elbow', '/services/mri-services/mri-joints-msk'],
      ['mri-wrist', '/services/mri-services/mri-joints-msk'],
      ['mri-hand', '/services/mri-services/mri-joints-msk'],
      ['abdominal-mri', '/services/mri-services/mri-abdomen-pelvis'],
      ['mri-whole-abdomen', '/services/mri-services/mri-abdomen-pelvis'],
      ['pelvis-mri', '/services/mri-services/mri-abdomen-pelvis'],
      ['mri-enterography', '/services/mri-services/mri-abdomen-pelvis'],
      ['mri-mrcp', '/services/mri-services/mri-mrcp'],
      ['mrcp-scan', '/services/mri-services/mri-mrcp'],
      ['mri-angiography', '/services/mri-services/mri-angiography'],
      ['mr-angiography', '/services/mri-services/mri-angiography'],
      ['cardiac-mri', '/services/mri-services/cardiac-mri'],
      ['mri-prostate', '/services/mri-services/mri-prostate'],
      ['breast-mri', '/services/mri-services/breast-mri'],
      ['whole-body-mri', '/services/mri-services/whole-body-mri'],
    ];
    const mriCanonicalSet = new Set([
      'mri-scan', 'mri-brain', 'mri-spine', 'mri-head-neck-ent', 'mri-knee',
      'mri-shoulder', 'mri-joints-msk', 'mri-abdomen-pelvis', 'mri-mrcp',
      'mri-angiography', 'cardiac-mri', 'mri-prostate', 'breast-mri', 'whole-body-mri',
    ]);
    const mriSiloRedirects = buildSiloRedirects({
      param: 'oldMri',
      legacySlugs:
        'mri-services|mri-scan|mri-brain|brain-mri|mri-spine|spine-mri|cervical-spine-mri|lumbar-spine-mri|whole-spine-mri|mri-neck|mri-shoulder|shoulder-mri|mri-elbow|mri-wrist|mri-hand|mri-hip|mri-thigh|mri-knee|knee-mri|mri-ankle|mri-foot|mri-joint|pelvis-mri|abdominal-mri|mri-whole-abdomen|breast-mri|cardiac-mri|mri-pituitary|mri-orbit|mri-face|mri-paranasal-sinus|mri-prostate|mri-enterography|mri-mrcp|mrcp-scan|mr-angiography|mri-angiography|whole-body-mri|contrast-mri|mri-brain-screening',
      primaryDest: '/services/mri-services/mri-scan',
      combinedRegionKeys: REGIONS_9,
      specialLocationRewrites: true,
      mumbaiSuburbanL2Macro: 'western-suburbs-mumbai',
      variantAliasPrefix: '/services/mri-services',
      variantAliasPairs: mriLegacyPairs.filter(([slug]) => !mriCanonicalSet.has(slug)),
      l1Pairs: mriLegacyPairs,
    });

    // 1-4. Unified 5-level engine redirects (flat L1/L2/L3, variants, synonyms, WES, CT, category hubs, retired sitemaps & schema catalogs)
    const unifiedRedirects = buildUnifiedRedirects();

    // 5. Duplicate WordPress /blog/* -> canonical /services/* 301 redirects
    const blogToServiceRedirects = Object.entries(blogRedirects as Record<string, string>).map(
      ([slug, destination]) => r301(`/blog/${slug}`, destination),
    );

    // 6. Legal page consolidation -> 1-hop 301
    const legalRedirects: RedirectRule[] = [
      r301('/refund-returns', '/refund-policy'),
      r301('/return-policy', '/refund-policy'),
      r301('/disclaimers', '/medical-disclaimer'),
    ];

    // 7. Genetic Testing -> WES 5-level physical silo location aliases -> 1-hop 301
    const geneticSiloRedirects: RedirectRule[] = [
      r301('/services/genetic-testing/whole-exome-sequencing/pune-city', '/services/genetic-testing/whole-exome-sequencing/pune'),
      r301(`/services/genetic-testing/whole-exome-sequencing/:subReg(${SUBURB_REGIONS})`, '/services/genetic-testing/whole-exome-sequencing/:subReg-mumbai'),
      r301('/services/genetic-testing/whole-exome-sequencing/mumbai-suburban', '/services/genetic-testing/whole-exome-sequencing/thane'),
    ];

    return [
      ...allergySiloRedirects,
      ...niptSiloRedirects,
      ...liquidBiopsySiloRedirects,
      ...dexaSiloRedirects,
      ...healthCheckupSiloRedirects,
      ...ultrasoundSiloRedirects,
      ...pregnancySiloRedirects,
      ...dopplerSiloRedirects,
      ...diagnosticSiloRedirects,
      ...pathologySiloRedirects,
      ...breastSiloRedirects,
      ...fertilitySiloRedirects,
      ...mriSiloRedirects,
      ...unifiedRedirects,
      ...blogToServiceRedirects,
      ...legalRedirects,
      ...geneticSiloRedirects,
    ];
  },
  async rewrites() {
    return [
      {
        source: '/booking-system',
        destination: '/booking-system/index.html',
      },
      {
        source: '/booking-system/',
        destination: '/booking-system/index.html',
      },
      {
        source: '/seo-image-optimizer',
        destination: '/seo-image-optimizer/index.html',
      },
      {
        source: '/seo-image-optimizer/',
        destination: '/seo-image-optimizer/index.html',
      },
    ];
  },
  async headers() {
    const isProd = process.env.NODE_ENV === 'production';
    const staticHeaders = [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://*.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://www.google.com https://checkout.razorpay.com https://connect.facebook.net https://embed.tawk.to https://cdn.jsdelivr.net https://cdn.tailwindcss.com https://cdnjs.cloudflare.com https://apis.google.com https://www.gstatic.com https://www.clarity.ms https://scripts.clarity.ms https://pagead2.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com https://cdn.tailwindcss.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; img-src 'self' data: blob: https://cdn.henoticdiagnostics.com https://storage.googleapis.com https://secure.gravatar.com https://www.facebook.com https://*.google.com https://*.google.co.in https://*.gstatic.com https://*.googleapis.com https://*.google-analytics.com https://*.googleadservices.com https://*.doubleclick.net https://pagead2.googlesyndication.com https://*.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://*.clarity.ms; media-src 'self' https://cdn.henoticdiagnostics.com https://storage.googleapis.com; connect-src 'self' https://cdn.henoticdiagnostics.com https://storage.googleapis.com https://api.razorpay.com https://www.google.com https://*.google.com https://*.google.co.in https://*.google-analytics.com https://www.googleadservices.com https://*.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://*.doubleclick.net https://pagead2.googlesyndication.com https://*.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://*.clarity.ms https://www.clarity.ms https://scripts.clarity.ms https://www.googletagmanager.com https://*.facebook.com https://connect.facebook.net wss://*.tawk.to https://*.tawk.to; frame-src 'self' https://api.razorpay.com https://embed.tawk.to https://www.google.com https://maps.google.com https://*.google.com https://*.gstatic.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://tpc.googlesyndication.com https://*.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://storage.googleapis.com https://cdn.henoticdiagnostics.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self), payment=(self), usb=()' }
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      {
        source: '/booking-system/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
        ],
      },
      {
        source: '/seo-image-optimizer/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/sitemaps/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
    ];

    // SEO Image Optimizer + No-Background Studio: scoped CSP extension so the optional,
    // on-demand AI background-removal engine (ONNX model + WASM, executed 100% in-browser)
    // can be fetched. Applies ONLY to the noindex internal tool path; site-wide CSP is unchanged.
    const baseCsp =
      staticHeaders[0].headers.find((h) => h.key === 'Content-Security-Policy')?.value || '';
    const toolHeaderEntry = staticHeaders.find((h) => h.source === '/seo-image-optimizer/:path*');
    if (baseCsp && toolHeaderEntry) {
      const toolCsp = baseCsp
        .replace("script-src 'self'", "script-src 'self' 'wasm-unsafe-eval' blob: https://staticimgly.com")
        .replace("connect-src 'self'", "connect-src 'self' blob: data: https://cdn.jsdelivr.net https://staticimgly.com https://huggingface.co https://*.hf.co https://*.huggingface.co")
        .replace("object-src 'none'", "worker-src 'self' blob:; object-src 'none'");
      toolHeaderEntry.headers.push({ key: 'Content-Security-Policy', value: toolCsp });
    }

    if (isProd) {
      staticHeaders.push(
        {
          source: '/(.*)\\.woff2',
          headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
        }
      );
    }

    return staticHeaders;
  },
};

export default nextConfig;
