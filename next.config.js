const blogRedirects = require('./src/config/blog-redirects.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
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
    const NON_AMBULANCE_SERVICE = ':service((?!.*ambulance)(?!.*av[-_]?scan)[^/]+)';

    // 0. Allergy Testing 4-level physical silo consolidation -> 1-hop 301 (MUST precede regionLocationRedirects)
    const OLD_ALLERGY_SLUGS =
      ':oldAllergy(allergy-test|allergy-testing|allergy-blood-test|allergy-test-cost|allergy-test-price|allergy-test-near-me|allergy-testing-lab|allergy-profile-test|allergy-panel-test|comprehensive-allergy-test|allergy-screening-test|allergy-diagnosis-test)';

    const allergySiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const allergyLegacyCombinedL3Redirects = [
      ['pune/pune-city', 'pune'],
      ['mumbai-suburban/mumbra', 'mumbra'],
      ['mumbai-suburban/diva', 'diva'],
      ['mumbai-suburban/shahapur', 'shahapur'],
      ['mumbai-suburban/wada', 'wada'],
      ['mumbai-suburban/mira-bhayandar', 'mira-road'],
      ['western-suburbs/mira-bhayandar', 'mira-road'],
      ['mumbai-suburban/bhiwandi-town', 'bhiwandi'],
      ['mumbai-suburban/thane-city', 'thane-west'],
      ['mumbai-suburban/navi-mumbai-east', 'vashi'],
      ['raigad/old-panvel', 'old-panvel'],
      ['raigad/khandeshwar', 'khandeshwar'],
      ['raigad/karanjade', 'karanjade'],
    ].map(([oldRL, destLoc]) => ({
      source: `/services/${OLD_ALLERGY_SLUGS}/${oldRL}`,
      destination: `/services/allergy-testing/allergy-blood-test/${destLoc}`,
      statusCode: 301,
    }));

    const allergyLegacyRegionMap = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const allergyLegacyL3Redirects = allergyLegacyRegionMap.map(([oldRegion]) => ({
      source: `/services/${OLD_ALLERGY_SLUGS}/${oldRegion}/:location`,
      destination: '/services/allergy-testing/allergy-blood-test/:location',
      statusCode: 301,
    }));

    const allergyLegacyL2Redirects = allergyLegacyRegionMap.map(([oldRegion, macroHub]) => ({
      source: `/services/${OLD_ALLERGY_SLUGS}/${oldRegion}`,
      destination: `/services/allergy-testing/allergy-blood-test/${macroHub}`,
      statusCode: 301,
    }));

    const allergySiloAliasRedirects = allergySiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/allergy-testing/allergy-blood-test/${alias}`,
      destination: `/services/allergy-testing/allergy-blood-test/${canonical}`,
      statusCode: 301,
    }));

    const allergyLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const allergySiloRedirects = [
      ...allergyLegacyCombinedL3Redirects,
      ...allergyLegacyL3Redirects,
      ...allergyLegacyL2Redirects,
      ...allergySiloAliasRedirects,
      ...allergyLegacyL1Redirects,
    ];

    // 0b. NIPT & Prenatal Genetic Screening 4-level physical silo consolidation -> 1-hop 301
    // (MUST precede regionLocationRedirects and serviceRewrites; prenatal-testing matches ONLY 9 legacy region keys)
    const OLD_NIPT_SLUGS =
      ':oldNipt(nipt-test|nips-test|nips|nipt-non-invasive-prenatal-testing|blood-test-nipt|non-invasive-prenatal-diagnosis|price-of-nipt-test|nipt-lab-test|down-syndrome-prenatal-diagnosis|nipt-test-in-pregnancy-cost|non-invasive-prenatal-screening-nipt|non-invasive-prenatal-test-nipt|prenatal-down-syndrome|nipt-testing-cost|nipt-test-pregnancy|nipt-test-for-pregnancy|non-invasive-prenatal-screening-test|cost-for-nipt-test|pregnancy-test-nipt|nippt|nip-t-test|npt-test-pregnancy|prenatal-testing)';

    const niptSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const niptLegacyCombinedL3Redirects = [
      ['pune/pune-city', 'pune'],
      ['mumbai-suburban/mumbra', 'mumbra'],
      ['mumbai-suburban/diva', 'diva'],
      ['mumbai-suburban/shahapur', 'shahapur'],
      ['mumbai-suburban/wada', 'wada'],
      ['mumbai-suburban/mira-bhayandar', 'mira-road'],
      ['western-suburbs/mira-bhayandar', 'mira-road'],
      ['mumbai-suburban/bhiwandi-town', 'bhiwandi'],
      ['mumbai-suburban/thane-city', 'thane-west'],
      ['mumbai-suburban/navi-mumbai-east', 'vashi'],
      ['raigad/old-panvel', 'old-panvel'],
      ['raigad/khandeshwar', 'khandeshwar'],
      ['raigad/karanjade', 'karanjade'],
    ].map(([oldRL, destLoc]) => ({
      source: `/services/${OLD_NIPT_SLUGS}/${oldRL}`,
      destination: `/services/prenatal-testing/nipt-test/${destLoc}`,
      statusCode: 301,
    }));

    const niptLegacyRegionMap = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const niptLegacyL3Redirects = niptLegacyRegionMap.map(([oldRegion]) => ({
      source: `/services/${OLD_NIPT_SLUGS}/${oldRegion}/:location`,
      destination: '/services/prenatal-testing/nipt-test/:location',
      statusCode: 301,
    }));

    const niptLegacyL2Redirects = niptLegacyRegionMap.map(([oldRegion, macroHub]) => ({
      source: `/services/${OLD_NIPT_SLUGS}/${oldRegion}`,
      destination: `/services/prenatal-testing/nipt-test/${macroHub}`,
      statusCode: 301,
    }));

    const niptSiloAliasRedirects = niptSiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/prenatal-testing/nipt-test/${alias}`,
      destination: `/services/prenatal-testing/nipt-test/${canonical}`,
      statusCode: 301,
    }));

    const niptLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const niptSiloRedirects = [
      ...niptLegacyCombinedL3Redirects,
      ...niptLegacyL3Redirects,
      ...niptLegacyL2Redirects,
      ...niptSiloAliasRedirects,
      ...niptLegacyL1Redirects,
    ];

    // 0c. Bone Health & DEXA Scan 4-level physical silo consolidation -> 1-hop 301
    // (MUST precede regionLocationRedirects and serviceRewrites; bone-health matches ONLY 9 legacy region keys)
    const OLD_DEXA_SLUGS =
      ':oldDexa(dexa-bone-scan|bone-density-test|bmd-test|osteoporosis-screening|dexa-scan|bone-mineral-density-test|bone-density-scan|dexa-scan-near-me|dexa-near-me|dxa-near-me|dexa-scan-cost|dexa-scan-price|bone-density-test-cost|bone-density-test-price|bmd-test-price|bmd-test-cost|bone-mineral-density-test-price|bone-mineral-density-test-cost|dexa-test-cost|dexa-test-price|cost-of-dexa|cost-of-dxa-scan|dxa-cost|bone-densitometry-test-cost|dexa-scan-body-fat|dexa-body-fat|dexa-scan-for-visceral-fat|dexa-test-for-body-fat|dexa-scan-and-body-fat|dxa-body-fat|dexa-test|dexa-scan-test|bone-densitometry-test|dexa-bone-density|dxa-bone-density|bmd-dexa-scan|bmd-dexa|bmd-dxa|dexa-bone-densitometry|bone-density-exam|bone-scan-test|dexa-scan-osteoporosis|dexa-for-osteoporosis|dexa-test-for-osteoporosis|osteoporosis-on-dexa-scan|osteoporosis-dxa-scan|dxa-scan-osteoporosis|bone-health)';

    const dexaSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const dexaLegacyCombinedL3Redirects = [
      ['pune/pune-city', 'pune'],
      ['mumbai-suburban/mumbra', 'mumbra'],
      ['mumbai-suburban/diva', 'diva'],
      ['mumbai-suburban/shahapur', 'shahapur'],
      ['mumbai-suburban/wada', 'wada'],
      ['mumbai-suburban/mira-bhayandar', 'mira-road'],
      ['western-suburbs/mira-bhayandar', 'mira-road'],
      ['mumbai-suburban/bhiwandi-town', 'bhiwandi'],
      ['mumbai-suburban/thane-city', 'thane-west'],
      ['mumbai-suburban/navi-mumbai-east', 'vashi'],
      ['raigad/old-panvel', 'old-panvel'],
      ['raigad/khandeshwar', 'khandeshwar'],
      ['raigad/karanjade', 'karanjade'],
    ].map(([oldRL, destLoc]) => ({
      source: `/services/${OLD_DEXA_SLUGS}/${oldRL}`,
      destination: `/services/bone-health/dexa-bone-scan/${destLoc}`,
      statusCode: 301,
    }));

    const dexaLegacyRegionMap = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const dexaLegacyL3Redirects = dexaLegacyRegionMap.map(([oldRegion]) => ({
      source: `/services/${OLD_DEXA_SLUGS}/${oldRegion}/:location`,
      destination: '/services/bone-health/dexa-bone-scan/:location',
      statusCode: 301,
    }));

    const dexaLegacyL2Redirects = dexaLegacyRegionMap.map(([oldRegion, macroHub]) => ({
      source: `/services/${OLD_DEXA_SLUGS}/${oldRegion}`,
      destination: `/services/bone-health/dexa-bone-scan/${macroHub}`,
      statusCode: 301,
    }));

    const dexaSiloAliasRedirects = dexaSiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/bone-health/dexa-bone-scan/${alias}`,
      destination: `/services/bone-health/dexa-bone-scan/${canonical}`,
      statusCode: 301,
    }));

    const dexaLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const dexaSiloRedirects = [
      ...dexaLegacyCombinedL3Redirects,
      ...dexaLegacyL3Redirects,
      ...dexaLegacyL2Redirects,
      ...dexaSiloAliasRedirects,
      ...dexaLegacyL1Redirects,
    ];

    // Liquid Biopsy NGS & ctDNA 4-Level Physical Silo Redirects (1-hop 301s)
    // (MUST precede regionLocationRedirects and serviceRewrites; liquid-biopsy matches ONLY 9 legacy region keys)
    const oldLiquidBiopsyServicePattern =
      ':oldLiquidBiopsy(liquid-biopsy-ngs|liquid-biopsy-test|liquid-biopsy-test-cost|liquid-biopsy-test-price|liquid-biopsy-blood-test|liquid-biopsy-for-cancer|liquid-biopsy-testing-laboratory|liquid-biopsy-test-near-me|liquid-biopsy-diagnostic-services|advanced-liquid-biopsy-test|liquid-biopsy-test-booking|liquid-biopsy-cancer-test-price|liquid-biopsy-sample-collection|liquid-biopsy-test-centre|liquid-biopsy-molecular-testing|liquid-biopsy-lab-near-me)';

    const liquidBiopsySiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const liquidBiopsyLegacyRegionKeys =
      'mumbai|south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';

    const liquidBiopsyLegacyRegionToMacroPairs = [
      ['mumbai', 'mumbai'],
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const liquidBiopsyLegacyCombinedL3Redirects = liquidBiopsySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${oldLiquidBiopsyServicePattern}/:region(${liquidBiopsyLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/liquid-biopsy/liquid-biopsy-ngs/${destLoc}`,
        statusCode: 301,
      }),
    );

    const liquidBiopsyLegacyL3Redirects = [
      {
        source: `/services/${oldLiquidBiopsyServicePattern}/:region(${liquidBiopsyLegacyRegionKeys})/:location`,
        destination: '/services/liquid-biopsy/liquid-biopsy-ngs/:location',
        statusCode: 301,
      },
    ];

    const liquidBiopsyLegacyL2Redirects = liquidBiopsyLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${oldLiquidBiopsyServicePattern}/${legacyRegion}`,
        destination: `/services/liquid-biopsy/liquid-biopsy-ngs/${macroHub}`,
        statusCode: 301,
      }),
    );

    const liquidBiopsySiloAliasRedirects = liquidBiopsySiloAliasPairs.map(
      ([alias, canonical]) => ({
        source: `/services/liquid-biopsy/liquid-biopsy-ngs/${alias}`,
        destination: `/services/liquid-biopsy/liquid-biopsy-ngs/${canonical}`,
        statusCode: 301,
      }),
    );

    const liquidBiopsyLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const liquidBiopsySiloRedirects = [
      ...liquidBiopsyLegacyCombinedL3Redirects,
      ...liquidBiopsyLegacyL3Redirects,
      ...liquidBiopsyLegacyL2Redirects,
      ...liquidBiopsySiloAliasRedirects,
      ...liquidBiopsyLegacyL1Redirects,
    ];

    // Health Checkups & Preventive Screening 4-Level Physical Silo Redirects (1-hop 301s)
    // (MUST precede regionLocationRedirects and serviceRewrites; health-checkups matches ONLY 10 legacy region keys)
    const oldHealthCheckupServicePattern =
      ':oldHealthCheckup(health-checkup|full-body-check-up|full-body-checkup|preventive-health-checkup|preventive-health-screening|annual-health-checkup|wellness-screening|health-screening|family-health-checkup|master-health-checkup|executive-health-checkup|executive-health-screening|women-health-checkup|women-health-screening|men-health-checkup|men-health-screening|senior-citizen-health-checkup|senior-health-checkup|corporate-health-checkup|employee-health-checkup|pre-employment-health-checkup|heart-health-checkup|cardiac-health-checkup|diabetes-health-checkup|diabetes-health-screening|cancer-screening|cancer-screening-package)';

    const healthCheckupSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const healthCheckupLegacyRegionKeys =
      'mumbai|south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';

    const healthCheckupLegacyRegionToMacroPairs = [
      ['mumbai', 'mumbai'],
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const healthCheckupHubLegacyCombinedL3Redirects = healthCheckupSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/health-checkups/:region(${healthCheckupLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/health-checkups/full-body-checkup/${destLoc}`,
        statusCode: 301,
      }),
    );

    const healthCheckupHubLegacyL3Redirects = [
      {
        source: `/services/health-checkups/:region(${healthCheckupLegacyRegionKeys})/:location`,
        destination: '/services/health-checkups/full-body-checkup/:location',
        statusCode: 301,
      },
    ];

    const healthCheckupHubLegacyL2Redirects = healthCheckupLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/health-checkups/${legacyRegion}`,
        destination: `/services/health-checkups/full-body-checkup/${macroHub}`,
        statusCode: 301,
      }),
    );

    const healthCheckupLegacyCombinedL3Redirects = healthCheckupSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${oldHealthCheckupServicePattern}/:region(${healthCheckupLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/health-checkups/full-body-checkup/${destLoc}`,
        statusCode: 301,
      }),
    );

    const healthCheckupLegacyL3Redirects = [
      {
        source: `/services/${oldHealthCheckupServicePattern}/:region(${healthCheckupLegacyRegionKeys})/:location`,
        destination: '/services/health-checkups/full-body-checkup/:location',
        statusCode: 301,
      },
    ];

    const healthCheckupLegacyL2Redirects = healthCheckupLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${oldHealthCheckupServicePattern}/${legacyRegion}`,
        destination: `/services/health-checkups/full-body-checkup/${macroHub}`,
        statusCode: 301,
      }),
    );

    const healthCheckupSiloAliasRedirects = healthCheckupSiloAliasPairs.map(
      ([alias, canonical]) => ({
        source: `/services/health-checkups/full-body-checkup/${alias}`,
        destination: `/services/health-checkups/full-body-checkup/${canonical}`,
        statusCode: 301,
      }),
    );

    const healthCheckupLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const healthCheckupSiloRedirects = [
      ...healthCheckupHubLegacyCombinedL3Redirects,
      ...healthCheckupHubLegacyL3Redirects,
      ...healthCheckupHubLegacyL2Redirects,
      ...healthCheckupLegacyCombinedL3Redirects,
      ...healthCheckupLegacyL3Redirects,
      ...healthCheckupLegacyL2Redirects,
      ...healthCheckupSiloAliasRedirects,
      ...healthCheckupLegacyL1Redirects,
    ];

    // 0f. Ultrasound & Sonography 4-level physical silo consolidation -> 1-hop 301
    // (MUST precede regionLocationRedirects and serviceRewrites)
    const OLD_ULTRASOUND_SLUGS =
      ':oldUltrasound(ultrasound|sonography|usg-scan|whole-abdomen-ultrasound|whole-abdomen-sonography|abdominal-ultrasound|abdomen-pelvis-ultrasound|upper-abdomen-sonography|lower-abdomen-sonography|pelvic-ultrasound|transvaginal-ultrasound|transrectal-ultrasound|kub-ultrasound|kidney-ultrasound|prostate-ultrasound|scrotal-ultrasound|testicular-ultrasound|groin-ultrasound|inguinal-ultrasound|thyroid-ultrasound|neck-ultrasound|neck-sonography|parotid-ultrasound|salivary-gland-ultrasound|breast-ultrasound|axilla-ultrasound|musculoskeletal-ultrasound|soft-tissue-ultrasound|vascular-ultrasound|small-parts-ultrasound|guided-ultrasound|guided-fnac|guided-biopsy|ultrasound-guided-procedure)';

    const ultrasoundSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const ultrasoundLegacyRegionKeys =
      'mumbai|south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';

    const ultrasoundLegacyRegionToMacroPairs = [
      ['mumbai', 'mumbai'],
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const ultrasoundHubLegacyCombinedL3Redirects = ultrasoundSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/ultrasound-sonography/:region(${ultrasoundLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/ultrasound-sonography/ultrasound-scan/${destLoc}`,
        statusCode: 301,
      }),
    );

    const ultrasoundHubLegacyL3Redirects = [
      {
        source: `/services/ultrasound-sonography/:region(${ultrasoundLegacyRegionKeys})/:location`,
        destination: '/services/ultrasound-sonography/ultrasound-scan/:location',
        statusCode: 301,
      },
    ];

    const ultrasoundHubLegacyL2Redirects = ultrasoundLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/ultrasound-sonography/${legacyRegion}`,
        destination: `/services/ultrasound-sonography/ultrasound-scan/${macroHub}`,
        statusCode: 301,
      }),
    );

    const ultrasoundLegacyCombinedL3Redirects = ultrasoundSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_ULTRASOUND_SLUGS}/:region(${ultrasoundLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/ultrasound-sonography/ultrasound-scan/${destLoc}`,
        statusCode: 301,
      }),
    );

    const ultrasoundLegacyL3Redirects = [
      {
        source: `/services/${OLD_ULTRASOUND_SLUGS}/:region(${ultrasoundLegacyRegionKeys})/:location`,
        destination: '/services/ultrasound-sonography/ultrasound-scan/:location',
        statusCode: 301,
      },
    ];

    const ultrasoundLegacyL2Redirects = ultrasoundLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_ULTRASOUND_SLUGS}/${legacyRegion}`,
        destination: `/services/ultrasound-sonography/ultrasound-scan/${macroHub}`,
        statusCode: 301,
      }),
    );

    const ultrasoundSiloAliasRedirects = ultrasoundSiloAliasPairs.map(
      ([alias, canonical]) => ({
        source: `/services/ultrasound-sonography/ultrasound-scan/${alias}`,
        destination: `/services/ultrasound-sonography/ultrasound-scan/${canonical}`,
        statusCode: 301,
      }),
    );

    const ultrasoundLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const ultrasoundSiloRedirects = [
      ...ultrasoundHubLegacyCombinedL3Redirects,
      ...ultrasoundHubLegacyL3Redirects,
      ...ultrasoundHubLegacyL2Redirects,
      ...ultrasoundLegacyCombinedL3Redirects,
      ...ultrasoundLegacyL3Redirects,
      ...ultrasoundLegacyL2Redirects,
      ...ultrasoundSiloAliasRedirects,
      ...ultrasoundLegacyL1Redirects,
    ];

    // 0g. Pregnancy & Fetal Medicine 4-level physical silo consolidation -> 1-hop 301
    const OLD_PREGNANCY_SLUGS =
      ':oldPregnancy(pregnancy-sonography|obstetric-ultrasound|early-pregnancy-scan|pregnancy-dating-scan|dating-scan|viability-scan|first-trimester-scan|second-trimester-scan|third-trimester-scan|nt-scan|anomaly-scan|target-scan|targeted-anomaly-scan|level-2-scan|growth-scan|fetal-growth-scan|fetal-wellbeing-scan|fetal-weight-estimation|cervical-length-scan|fetal-doppler|fetal-doppler-study|fetal-echocardiography|fetal-echo|fetal-bpp|biophysical-profile|bpp-scan|high-risk-pregnancy-scan|multiple-pregnancy-scan|twin-pregnancy-scan|antenatal-scan|fetal-medicine-scan)';
    const pregnancySiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];
    const pregnancyLegacyRegionKeys =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const pregnancyLegacyRegionToMacroPairs = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const pregnancyHubLegacyCombinedL3Redirects = pregnancySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/pregnancy-fetal-medicine/:region(${pregnancyLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/pregnancy-fetal-medicine/pregnancy-sonography/${destLoc}`,
        statusCode: 301,
      }),
    );
    const pregnancyHubLegacyL3Redirects = [
      {
        source: `/services/pregnancy-fetal-medicine/:region(${pregnancyLegacyRegionKeys})/:location`,
        destination: '/services/pregnancy-fetal-medicine/pregnancy-sonography/:location',
        statusCode: 301,
      },
    ];
    const pregnancyHubLegacyL2Redirects = pregnancyLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/pregnancy-fetal-medicine/${legacyRegion}`,
        destination: `/services/pregnancy-fetal-medicine/pregnancy-sonography/${macroHub}`,
        statusCode: 301,
      }),
    );
    const pregnancyLegacyCombinedL3Redirects = pregnancySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_PREGNANCY_SLUGS}/:region(${pregnancyLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/pregnancy-fetal-medicine/pregnancy-sonography/${destLoc}`,
        statusCode: 301,
      }),
    );
    const pregnancyLegacyL3Redirects = [
      {
        source: `/services/${OLD_PREGNANCY_SLUGS}/:region(${pregnancyLegacyRegionKeys})/:location`,
        destination: '/services/pregnancy-fetal-medicine/pregnancy-sonography/:location',
        statusCode: 301,
      },
    ];
    const pregnancyLegacyL2Redirects = pregnancyLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_PREGNANCY_SLUGS}/${legacyRegion}`,
        destination: `/services/pregnancy-fetal-medicine/pregnancy-sonography/${macroHub}`,
        statusCode: 301,
      }),
    );
    const pregnancySiloAliasRedirects = pregnancySiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/pregnancy-fetal-medicine/pregnancy-sonography/${alias}`,
      destination: `/services/pregnancy-fetal-medicine/pregnancy-sonography/${canonical}`,
      statusCode: 301,
    }));
    const pregnancyLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const pregnancySiloRedirects = [
      ...pregnancyHubLegacyCombinedL3Redirects,
      ...pregnancyHubLegacyL3Redirects,
      ...pregnancyHubLegacyL2Redirects,
      ...pregnancyLegacyCombinedL3Redirects,
      ...pregnancyLegacyL3Redirects,
      ...pregnancyLegacyL2Redirects,
      ...pregnancySiloAliasRedirects,
      ...pregnancyLegacyL1Redirects,
    ];

    // 0h. Doppler Studies 4-level physical silo consolidation -> 1-hop 301
    // (MUST precede surgicalRedirects, regionLocationRedirects, and serviceRewrites)
    const OLD_DOPPLER_SLUGS =
      ':oldDoppler(color-doppler|doppler-scan|pregnancy-doppler|obstetric-doppler|arterial-doppler|venous-doppler|vascular-doppler|vascular-color-doppler|carotid-doppler|carotid-artery-doppler|renal-doppler|uterine-artery-doppler|uterine-doppler|umbilical-artery-doppler|middle-cerebral-artery-doppler|lower-limb-doppler|upper-limb-doppler|peripheral-arterial-doppler|venous-insufficiency-scan|deep-vein-thrombosis-scan|dvt-doppler)';

    const dopplerSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];

    const dopplerLegacyRegionKeys =
      'mumbai|south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';

    const dopplerLegacyRegionToMacroPairs = [
      ['mumbai', 'mumbai'],
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const dopplerHubLegacyCombinedL3Redirects = dopplerSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/doppler-studies/:region(${dopplerLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/doppler-studies/color-doppler/${destLoc}`,
        statusCode: 301,
      }),
    );
    const dopplerHubLegacyL3Redirects = [
      {
        source: `/services/doppler-studies/:region(${dopplerLegacyRegionKeys})/:location`,
        destination: '/services/doppler-studies/color-doppler/:location',
        statusCode: 301,
      },
    ];
    const dopplerHubLegacyL2Redirects = dopplerLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/doppler-studies/${legacyRegion}`,
        destination: `/services/doppler-studies/color-doppler/${macroHub}`,
        statusCode: 301,
      }),
    );
    const dopplerLegacyCombinedL3Redirects = dopplerSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_DOPPLER_SLUGS}/:region(${dopplerLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/doppler-studies/color-doppler/${destLoc}`,
        statusCode: 301,
      }),
    );
    const dopplerLegacyL3Redirects = [
      {
        source: `/services/${OLD_DOPPLER_SLUGS}/:region(${dopplerLegacyRegionKeys})/:location`,
        destination: '/services/doppler-studies/color-doppler/:location',
        statusCode: 301,
      },
    ];
    const dopplerLegacyL2Redirects = dopplerLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_DOPPLER_SLUGS}/${legacyRegion}`,
        destination: `/services/doppler-studies/color-doppler/${macroHub}`,
        statusCode: 301,
      }),
    );
    const dopplerSiloAliasRedirects = dopplerSiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/doppler-studies/color-doppler/${alias}`,
      destination: `/services/doppler-studies/color-doppler/${canonical}`,
      statusCode: 301,
    }));
    const dopplerLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const dopplerSiloRedirects = [
      ...dopplerHubLegacyCombinedL3Redirects,
      ...dopplerHubLegacyL3Redirects,
      ...dopplerHubLegacyL2Redirects,
      ...dopplerLegacyCombinedL3Redirects,
      ...dopplerLegacyL3Redirects,
      ...dopplerLegacyL2Redirects,
      ...dopplerSiloAliasRedirects,
      ...dopplerLegacyL1Redirects,
    ];

    // 0i. Diagnostic Services & Center 4-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/diagnostic-services (bare L1) is the 200 OK Category Silo Hub — do NOT redirect it!
    const OLD_DIAGNOSTIC_SLUGS =
      ':oldDiagnostic(diagnostic-center|medical-diagnostics|radiology-center|radiology-services|medical-imaging-center|diagnostic-imaging|medical-imaging|pathology-lab|diagnostic-lab)';
    const diagnosticLegacyRegionKeys =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const diagnosticSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];
    const diagnosticLegacyRegionToMacroPairs = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const diagnosticHubLegacyCombinedL3Redirects = diagnosticSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/diagnostic-services/:region(${diagnosticLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/diagnostic-services/diagnostic-center/${destLoc}`,
        statusCode: 301,
      }),
    );
    const diagnosticHubLegacyL3Redirects = [
      {
        source: `/services/diagnostic-services/:region(${diagnosticLegacyRegionKeys})/:location`,
        destination: '/services/diagnostic-services/diagnostic-center/:location',
        statusCode: 301,
      },
    ];
    const diagnosticHubLegacyL2Redirects = diagnosticLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/diagnostic-services/${legacyRegion}`,
        destination: `/services/diagnostic-services/diagnostic-center/${macroHub}`,
        statusCode: 301,
      }),
    );
    const diagnosticLegacyCombinedL3Redirects = diagnosticSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_DIAGNOSTIC_SLUGS}/:region(${diagnosticLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/diagnostic-services/diagnostic-center/${destLoc}`,
        statusCode: 301,
      }),
    );
    const diagnosticLegacyL3Redirects = [
      {
        source: `/services/${OLD_DIAGNOSTIC_SLUGS}/:region(${diagnosticLegacyRegionKeys})/:location`,
        destination: '/services/diagnostic-services/diagnostic-center/:location',
        statusCode: 301,
      },
    ];
    const diagnosticLegacyL2Redirects = diagnosticLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_DIAGNOSTIC_SLUGS}/${legacyRegion}`,
        destination: `/services/diagnostic-services/diagnostic-center/${macroHub}`,
        statusCode: 301,
      }),
    );
    const diagnosticSiloAliasRedirects = diagnosticSiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/diagnostic-services/diagnostic-center/${alias}`,
      destination: `/services/diagnostic-services/diagnostic-center/${canonical}`,
      statusCode: 301,
    }));
    const diagnosticLegacyL1Redirects = [
      ['diagnostic-center', '/services/diagnostic-services/diagnostic-center'],
      ['medical-diagnostics', '/services/diagnostic-services/diagnostic-center'],
      ['radiology-center', '/services/diagnostic-services/radiology-center'],
      ['radiology-services', '/services/diagnostic-services/radiology-center'],
      ['medical-imaging-center', '/services/diagnostic-services/medical-imaging-center'],
      ['diagnostic-imaging', '/services/diagnostic-services/medical-imaging-center'],
      ['medical-imaging', '/services/diagnostic-services/medical-imaging-center'],
      ['pathology-lab', '/services/diagnostic-services/pathology-lab'],
      ['diagnostic-lab', '/services/diagnostic-services/diagnostic-lab'],
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const diagnosticSiloRedirects = [
      ...diagnosticHubLegacyCombinedL3Redirects,
      ...diagnosticHubLegacyL3Redirects,
      ...diagnosticHubLegacyL2Redirects,
      ...diagnosticLegacyCombinedL3Redirects,
      ...diagnosticLegacyL3Redirects,
      ...diagnosticLegacyL2Redirects,
      ...diagnosticSiloAliasRedirects,
      ...diagnosticLegacyL1Redirects,
    ];

    // 0j. Pathology & Lab Tests 4-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/pathology-lab-tests (bare L1) is the 200 OK Category Silo Hub — do NOT redirect it!
    const OLD_PATHOLOGY_SLUGS =
      ':oldPathology(blood-test|lab-test|pathology-test|home-blood-collection|cbc-test|lipid-profile|thyroid-test|thyroid-profile|liver-function-test|kidney-function-test|hba1c-test|diabetes-test|vitamin-d-test|vitamin-b12-test|iron-profile|urine-test|stool-test|hormone-test|tumor-marker-test|infection-test|covid-test|dengue-test|malaria-test|typhoid-test)';
    const pathologyLegacyRegionKeys =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const pathologySiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];
    const pathologyLegacyRegionToMacroPairs = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const pathologyHubLegacyCombinedL3Redirects = pathologySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/pathology-lab-tests/:region(${pathologyLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/pathology-lab-tests/blood-test/${destLoc}`,
        statusCode: 301,
      }),
    );
    const pathologyHubLegacyL3Redirects = [
      {
        source: `/services/pathology-lab-tests/:region(${pathologyLegacyRegionKeys})/:location`,
        destination: '/services/pathology-lab-tests/blood-test/:location',
        statusCode: 301,
      },
    ];
    const pathologyHubLegacyL2Redirects = pathologyLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/pathology-lab-tests/${legacyRegion}`,
        destination: `/services/pathology-lab-tests/blood-test/${macroHub}`,
        statusCode: 301,
      }),
    );
    const pathologyLegacyCombinedL3Redirects = pathologySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_PATHOLOGY_SLUGS}/:region(${pathologyLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/pathology-lab-tests/blood-test/${destLoc}`,
        statusCode: 301,
      }),
    );
    const pathologyLegacyL3Redirects = [
      {
        source: `/services/${OLD_PATHOLOGY_SLUGS}/:region(${pathologyLegacyRegionKeys})/:location`,
        destination: '/services/pathology-lab-tests/blood-test/:location',
        statusCode: 301,
      },
    ];
    const pathologyLegacyL2Redirects = pathologyLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_PATHOLOGY_SLUGS}/${legacyRegion}`,
        destination: `/services/pathology-lab-tests/blood-test/${macroHub}`,
        statusCode: 301,
      }),
    );
    const pathologySiloAliasRedirects = pathologySiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/pathology-lab-tests/blood-test/${alias}`,
      destination: `/services/pathology-lab-tests/blood-test/${canonical}`,
      statusCode: 301,
    }));
    const pathologyLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const pathologySiloRedirects = [
      ...pathologyHubLegacyCombinedL3Redirects,
      ...pathologyHubLegacyL3Redirects,
      ...pathologyHubLegacyL2Redirects,
      ...pathologyLegacyCombinedL3Redirects,
      ...pathologyLegacyL3Redirects,
      ...pathologyLegacyL2Redirects,
      ...pathologySiloAliasRedirects,
      ...pathologyLegacyL1Redirects,
    ];

    // 0k. Breast Imaging & 3D Mammography 4-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/breast-imaging (bare L1) is the 200 OK Category Silo Hub — do NOT redirect it!
    const OLD_BREAST_SLUGS =
      ':oldBreast(mammography|digital-mammography|3d-mammography|digital-breast-tomosynthesis|3d-breast-imaging|sonomammography|breast-cancer-screening|breast-screening|breast-diagnostics)';
    const breastLegacyRegionKeys =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const breastSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ];
    const breastLegacyRegionToMacroPairs = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const breastHubLegacyCombinedL3Redirects = breastSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/breast-imaging/:region(${breastLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/breast-imaging/mammography/${destLoc}`,
        statusCode: 301,
      }),
    );
    const breastHubLegacyL3Redirects = [
      {
        source: `/services/breast-imaging/:region(${breastLegacyRegionKeys})/:location`,
        destination: '/services/breast-imaging/mammography/:location',
        statusCode: 301,
      },
    ];
    const breastHubLegacyL2Redirects = breastLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/breast-imaging/${legacyRegion}`,
        destination: `/services/breast-imaging/mammography/${macroHub}`,
        statusCode: 301,
      }),
    );
    const breastLegacyCombinedL3Redirects = breastSiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_BREAST_SLUGS}/:region(${breastLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/breast-imaging/mammography/${destLoc}`,
        statusCode: 301,
      }),
    );
    const breastLegacyL3Redirects = [
      {
        source: `/services/${OLD_BREAST_SLUGS}/:region(${breastLegacyRegionKeys})/:location`,
        destination: '/services/breast-imaging/mammography/:location',
        statusCode: 301,
      },
    ];
    const breastLegacyL2Redirects = breastLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_BREAST_SLUGS}/${legacyRegion}`,
        destination: `/services/breast-imaging/mammography/${macroHub}`,
        statusCode: 301,
      }),
    );
    const breastSiloAliasRedirects = breastSiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/breast-imaging/mammography/${alias}`,
      destination: `/services/breast-imaging/mammography/${canonical}`,
      statusCode: 301,
    }));
    const breastLegacyL1Redirects = [
      ['mammography', '/services/breast-imaging/mammography'],
      ['digital-mammography', '/services/breast-imaging/mammography'],
      ['3d-mammography', '/services/breast-imaging/3d-mammography'],
      ['digital-breast-tomosynthesis', '/services/breast-imaging/3d-mammography'],
      ['3d-breast-imaging', '/services/breast-imaging/3d-mammography'],
      ['sonomammography', '/services/breast-imaging/sonomammography'],
      ['breast-cancer-screening', '/services/breast-imaging/breast-cancer-screening'],
      ['breast-screening', '/services/breast-imaging/breast-cancer-screening'],
      ['breast-diagnostics', '/services/breast-imaging/breast-diagnostics'],
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const breastSiloRedirects = [
      ...breastHubLegacyCombinedL3Redirects,
      ...breastHubLegacyL3Redirects,
      ...breastHubLegacyL2Redirects,
      ...breastLegacyCombinedL3Redirects,
      ...breastLegacyL3Redirects,
      ...breastLegacyL2Redirects,
      ...breastSiloAliasRedirects,
      ...breastLegacyL1Redirects,
    ];

    // 0l. Women's Health & Fertility Services 4-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/womens-fertility (bare L1) is the 200 OK Category Silo Hub — do NOT redirect it!
    const OLD_FERTILITY_SLUGS =
      ':oldFertility(follicular-study|fertility-scan|fertility-assessment|fertility-monitoring|ovulation-study|ovulation-monitoring|reproductive-health-screening|gynecology-ultrasound|pelvic-scan-for-fertility|hsg-test|ssg-test)';
    const fertilityLegacyRegionKeys =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const fertilitySiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['south-central-mumbai', 'south-mumbai'],
    ];
    const fertilityLegacyRegionToMacroPairs = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'thane'],
    ];

    const fertilityHubLegacyCombinedL3Redirects = fertilitySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/womens-fertility/:region(${fertilityLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/womens-fertility/follicular-study/${destLoc}`,
        statusCode: 301,
      }),
    );
    const fertilityHubLegacyL3Redirects = [
      {
        source: `/services/womens-fertility/:region(${fertilityLegacyRegionKeys})/:location`,
        destination: '/services/womens-fertility/follicular-study/:location',
        statusCode: 301,
      },
    ];
    const fertilityHubLegacyL2Redirects = fertilityLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/womens-fertility/${legacyRegion}`,
        destination: `/services/womens-fertility/follicular-study/${macroHub}`,
        statusCode: 301,
      }),
    );
    const fertilityLegacyCombinedL3Redirects = fertilitySiloAliasPairs.map(
      ([oldLoc, destLoc]) => ({
        source: `/services/${OLD_FERTILITY_SLUGS}/:region(${fertilityLegacyRegionKeys})/${oldLoc}`,
        destination: `/services/womens-fertility/follicular-study/${destLoc}`,
        statusCode: 301,
      }),
    );
    const fertilityLegacyL3Redirects = [
      {
        source: `/services/${OLD_FERTILITY_SLUGS}/:region(${fertilityLegacyRegionKeys})/:location`,
        destination: '/services/womens-fertility/follicular-study/:location',
        statusCode: 301,
      },
    ];
    const fertilityLegacyL2Redirects = fertilityLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_FERTILITY_SLUGS}/${legacyRegion}`,
        destination: `/services/womens-fertility/follicular-study/${macroHub}`,
        statusCode: 301,
      }),
    );
    const fertilitySiloAliasRedirects = fertilitySiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/womens-fertility/follicular-study/${alias}`,
      destination: `/services/womens-fertility/follicular-study/${canonical}`,
      statusCode: 301,
    }));
    const fertilityVariantAliasRedirects = [
      ['ovulation-study', '/services/womens-fertility/follicular-study'],
      ['ovulation-monitoring', '/services/womens-fertility/follicular-study'],
      ['fertility-monitoring', '/services/womens-fertility/follicular-study'],
      ['fertility-assessment', '/services/womens-fertility/fertility-scan'],
      ['pelvic-scan-for-fertility', '/services/womens-fertility/fertility-scan'],
    ].map(([alias, destination]) => ({
      source: `/services/womens-fertility/${alias}`,
      destination,
      statusCode: 301,
    }));
    const fertilityLegacyL1Redirects = [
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
    ].map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const fertilitySiloRedirects = [
      ...fertilityHubLegacyCombinedL3Redirects,
      ...fertilityHubLegacyL3Redirects,
      ...fertilityHubLegacyL2Redirects,
      ...fertilityLegacyCombinedL3Redirects,
      ...fertilityLegacyL3Redirects,
      ...fertilityLegacyL2Redirects,
      ...fertilitySiloAliasRedirects,
      ...fertilityVariantAliasRedirects,
      ...fertilityLegacyL1Redirects,
    ];

    // 0m. MRI Services 4-level physical silo consolidation -> 1-hop 301
    // NOTE: /services/mri-services (bare L1) is the 200 OK Category Silo Hub — do NOT redirect it!
    const OLD_MRI_SLUGS =
      ':oldMri(mri-scan|mri-brain|brain-mri|mri-spine|spine-mri|cervical-spine-mri|lumbar-spine-mri|whole-spine-mri|mri-neck|mri-shoulder|shoulder-mri|mri-elbow|mri-wrist|mri-hand|mri-hip|mri-thigh|mri-knee|knee-mri|mri-ankle|mri-foot|mri-joint|pelvis-mri|abdominal-mri|mri-whole-abdomen|breast-mri|cardiac-mri|mri-pituitary|mri-orbit|mri-face|mri-paranasal-sinus|mri-prostate|mri-enterography|mri-mrcp|mrcp-scan|mr-angiography|mri-angiography|whole-body-mri|contrast-mri|mri-brain-screening)';
    const mriLegacyRegionKeys =
      'south-mumbai|central-suburbs|western-suburbs|eastern-suburbs|navi-mumbai|thane|pune|raigad|mumbai-suburban';
    const mriSiloAliasPairs = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'western-suburbs-mumbai'],
    ];
    const mriLegacyRegionToMacroPairs = [
      ['south-mumbai', 'south-mumbai'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['navi-mumbai', 'navi-mumbai'],
      ['thane', 'thane'],
      ['pune', 'pune'],
      ['raigad', 'raigad'],
      ['mumbai-suburban', 'western-suburbs-mumbai'],
    ];
    const mriLegacyLocationRewrites = [
      ['mumbai-suburban', 'mira-bhayandar', 'mira-road'],
      ['western-suburbs', 'mira-bhayandar', 'mira-road'],
      ['mumbai-suburban', 'mumbra', 'mumbra'],
      ['mumbai-suburban', 'diva', 'diva'],
      ['mumbai-suburban', 'shahapur', 'shahapur'],
      ['mumbai-suburban', 'wada', 'wada'],
      ['mumbai-suburban', 'bhiwandi-town', 'bhiwandi'],
      ['mumbai-suburban', 'thane-city', 'thane-west'],
      ['mumbai-suburban', 'navi-mumbai-east', 'vashi'],
      ['raigad', 'old-panvel', 'old-panvel'],
      ['raigad', 'khandeshwar', 'khandeshwar'],
      ['raigad', 'karanjade', 'karanjade'],
    ];

    const mriHubLegacySpecialL3Redirects = mriLegacyLocationRewrites.map(
      ([oldReg, oldLoc, destLoc]) => ({
        source: `/services/mri-services/${oldReg}/${oldLoc}`,
        destination: `/services/mri-services/mri-scan/${destLoc}`,
        statusCode: 301,
      }),
    );
    const mriHubLegacyCombinedL3Redirects = mriSiloAliasPairs.map(([oldLoc, destLoc]) => ({
      source: `/services/mri-services/:region(${mriLegacyRegionKeys})/${oldLoc}`,
      destination: `/services/mri-services/mri-scan/${destLoc}`,
      statusCode: 301,
    }));
    const mriHubLegacyL3Redirects = [
      {
        source: `/services/mri-services/:region(${mriLegacyRegionKeys})/:location`,
        destination: '/services/mri-services/mri-scan/:location',
        statusCode: 301,
      },
    ];
    const mriHubLegacyL2Redirects = mriLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/mri-services/${legacyRegion}`,
        destination: `/services/mri-services/mri-scan/${macroHub}`,
        statusCode: 301,
      }),
    );
    const mriLegacySpecialL3Redirects = mriLegacyLocationRewrites.map(
      ([oldReg, oldLoc, destLoc]) => ({
        source: `/services/${OLD_MRI_SLUGS}/${oldReg}/${oldLoc}`,
        destination: `/services/mri-services/mri-scan/${destLoc}`,
        statusCode: 301,
      }),
    );
    const mriLegacyCombinedL3Redirects = mriSiloAliasPairs.map(([oldLoc, destLoc]) => ({
      source: `/services/${OLD_MRI_SLUGS}/:region(${mriLegacyRegionKeys})/${oldLoc}`,
      destination: `/services/mri-services/mri-scan/${destLoc}`,
      statusCode: 301,
    }));
    const mriLegacyL3Redirects = [
      {
        source: `/services/${OLD_MRI_SLUGS}/:region(${mriLegacyRegionKeys})/:location`,
        destination: '/services/mri-services/mri-scan/:location',
        statusCode: 301,
      },
    ];
    const mriLegacyL2Redirects = mriLegacyRegionToMacroPairs.map(
      ([legacyRegion, macroHub]) => ({
        source: `/services/${OLD_MRI_SLUGS}/${legacyRegion}`,
        destination: `/services/mri-services/mri-scan/${macroHub}`,
        statusCode: 301,
      }),
    );
    const mriSiloAliasRedirects = mriSiloAliasPairs.map(([alias, canonical]) => ({
      source: `/services/mri-services/mri-scan/${alias}`,
      destination: `/services/mri-services/mri-scan/${canonical}`,
      statusCode: 301,
    }));
    const mriLegacyPairs = [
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
    const mriVariantAliasRedirects = mriLegacyPairs
      .filter(([slug]) => !mriCanonicalSet.has(slug))
      .map(([alias, destination]) => ({
        source: `/services/mri-services/${alias}`,
        destination,
        statusCode: 301,
      }));
    const mriLegacyL1Redirects = mriLegacyPairs.map(([oldSlug, destination]) => ({
      source: `/services/${oldSlug}`,
      destination,
      statusCode: 301,
    }));

    const mriSiloRedirects = [
      ...mriHubLegacySpecialL3Redirects,
      ...mriHubLegacyCombinedL3Redirects,
      ...mriHubLegacyL3Redirects,
      ...mriHubLegacyL2Redirects,
      ...mriLegacySpecialL3Redirects,
      ...mriLegacyCombinedL3Redirects,
      ...mriLegacyL3Redirects,
      ...mriLegacyL2Redirects,
      ...mriSiloAliasRedirects,
      ...mriVariantAliasRedirects,
      ...mriLegacyL1Redirects,
    ];

    // 1. Inpatient hospital surgical procedures: L2 & L3 redirect in 1 hop directly to main L1 guide
    const surgicalRedirects = ['angioplasty', 'tavr', 'cardiac-catheterization'].map((slug) => ({
      source: `/services/${slug}/:path+`,
      destination: `/services/${slug}`,
      statusCode: 301,
    }));

    // Synonym + pure typo service rewrites
    const serviceRewrites = [
      ['ecg-test', 'ecg'],
      ['electrocardiogram', 'ecg'],
      ['2d-echo-test', '2d-echo'],
      ['echo-test', '2d-echo'],
      ['echocardiography', '2d-echo'],
      ['whole-body-pet-scan', 'whole-body-pet-ct'],
      ['pet-scan', 'pet-ct'],
    ];

    // Legacy region & location rewrites (specific sub-paths must precede bare region rule)
    const regionLocationRewrites = [
      ['mumbai-suburban/mumbra', 'thane/mumbra'],
      ['mumbai-suburban/diva', 'thane/diva'],
      ['mumbai-suburban/shahapur', 'thane/shahapur'],
      ['mumbai-suburban/wada', 'thane/wada'],
      ['mumbai-suburban/mira-bhayandar', 'thane/mira-road'],
      ['western-suburbs/mira-bhayandar', 'thane/mira-road'],
      ['mumbai-suburban/bhiwandi-town', 'thane/bhiwandi'],
      ['mumbai-suburban/thane-city', 'thane/thane-west'],
      ['mumbai-suburban/navi-mumbai-east', 'navi-mumbai/vashi'],
      ['mumbai-suburban', 'thane'],
      ['raigad/old-panvel', 'navi-mumbai/old-panvel'],
      ['raigad/khandeshwar', 'navi-mumbai/khandeshwar'],
      ['raigad/karanjade', 'navi-mumbai/karanjade'],
    ];

    // 2. Combined service + region/location rewrites -> 1-hop 301 directly to canonical L2/L3
    const combinedRedirects = [];
    for (const [oldSvc, newSvc] of serviceRewrites) {
      for (const [oldRL, newRL] of regionLocationRewrites) {
        combinedRedirects.push({
          source: `/services/${oldSvc}/${oldRL}`,
          destination: `/services/${newSvc}/${newRL}`,
          statusCode: 301,
        });
      }
    }

    // 3. Single-axis region/location consolidation (skipping retired ambulance routes -> 410 Gone)
    const regionLocationRedirects = regionLocationRewrites.map(([oldRL, newRL]) => ({
      source: `/services/${NON_AMBULANCE_SERVICE}/${oldRL}`,
      destination: '/services/:service/' + newRL,
      statusCode: 301,
    }));

    // 4. Single-axis synonym & NIPT typo service redirects -> 1-hop 301
    const singleServiceRedirects = serviceRewrites.map(([oldSvc, newSvc]) => ({
      source: `/services/${oldSvc}/:path*`,
      destination: `/services/${newSvc}/:path*`,
      statusCode: 301,
    }));

    // 5. Duplicate WordPress /blog/* -> canonical /services/* 301 redirects
    const blogToServiceRedirects = Object.entries(blogRedirects).map(([slug, destination]) => ({
      source: `/blog/${slug}`,
      destination,
      statusCode: 301,
    }));

    // 6. Legal page consolidation -> 1-hop 301
    const legalRedirects = [
      { source: '/refund-returns', destination: '/refund-policy', statusCode: 301 },
      { source: '/return-policy', destination: '/refund-policy', statusCode: 301 },
      { source: '/disclaimers', destination: '/medical-disclaimer', statusCode: 301 },
    ];

    // 7. Genetic Testing -> WES 4-level physical silo location aliases -> 1-hop 301
    const geneticSiloRedirects = [
      ['pune-city', 'pune'],
      ['central-suburbs', 'central-suburbs-mumbai'],
      ['western-suburbs', 'western-suburbs-mumbai'],
      ['eastern-suburbs', 'eastern-suburbs-mumbai'],
      ['mumbai-suburban', 'thane'],
    ].map(([alias, canonical]) => ({
      source: `/services/genetic-testing/whole-exome-sequencing/${alias}`,
      destination: `/services/genetic-testing/whole-exome-sequencing/${canonical}`,
      statusCode: 301,
    }));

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
      ...surgicalRedirects,
      ...combinedRedirects,
      ...regionLocationRedirects,
      ...singleServiceRedirects,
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

module.exports = nextConfig;
