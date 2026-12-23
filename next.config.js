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
      ['fetal-echo', 'fetal-echocardiography'],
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
