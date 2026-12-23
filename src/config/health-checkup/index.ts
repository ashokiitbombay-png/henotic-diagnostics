import type {
  HealthCheckupLocationContext,
  HealthCheckupPageContent,
  HealthCheckupPageData,
  HealthPackage,
} from './types';
import { STATIC_HEALTH_PACKAGES } from './packages';
import { STATIC_HEALTH_CHECKUP_PAGES } from './pages';
import {
  HEALTH_CHECKUP_MACRO_REGIONS,
  getAllCanonicalHealthCheckupLocalities,
  getHealthCheckupMacroRegion,
  getHealthCheckupMacroRegionForLocality,
} from './regions';

export * from './types';
export * from './regions';
export * from './guides';
export { STATIC_HEALTH_PACKAGES, MIN_PACKAGE_PRICE } from './packages';
export {
  STATIC_TRUST_CONTENT,
  EXACT_SPECTRUM_CSS,
  LAB_PHONE_DISPLAY,
  LAB_PHONE_TEL,
  LAB_WHATSAPP_NUMBER,
} from './trust';
export {
  HC_IMAGES,
  HEALTH_CHECKUP_HERO_SERP_IMAGE,
  HEALTH_CHECKUP_CORE_PILLAR_LINKS,
  STATIC_HEALTH_CHECKUP_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_HEALTH_CHECKUP_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Health Checkups & Preventive Screening physical silo. */
export const HEALTH_CHECKUP_SILO_BASE_PATH = '/services/health-checkups';

/** Primary Health Checkup pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_HEALTH_CHECKUP_SLUG = 'full-body-checkup';

/** All 9 canonical non-cannibalizing Health Checkup clinical pillar slugs. */
export const HEALTH_CHECKUP_CORE_PILLAR_SLUGS: string[] = STATIC_HEALTH_CHECKUP_PAGES.map(
  (p) => p.slug,
);

/** Alias list of the 9 canonical slugs. */
export const HEALTH_CHECKUP_SLUGS: string[] = [...HEALTH_CHECKUP_CORE_PILLAR_SLUGS];

const PILLAR_SET = new Set<string>(HEALTH_CHECKUP_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 26 old flat Health Checkup URLs 301-redirect in 1 single hop to their canonical
 * 4-level `/services/health-checkups/[pillar]` destination.
 */
export const HEALTH_CHECKUP_LEGACY_REDIRECT_MAP: Record<string, string> = {
  'health-checkup': '/services/health-checkups/full-body-checkup',
  'full-body-check-up': '/services/health-checkups/full-body-checkup',
  'preventive-health-checkup': '/services/health-checkups/full-body-checkup',
  'preventive-health-screening': '/services/health-checkups/full-body-checkup',
  'annual-health-checkup': '/services/health-checkups/full-body-checkup',
  'wellness-screening': '/services/health-checkups/full-body-checkup',
  'health-screening': '/services/health-checkups/full-body-checkup',
  'family-health-checkup': '/services/health-checkups/full-body-checkup',
  'master-health-checkup': '/services/health-checkups/master-health-checkup',
  'executive-health-checkup': '/services/health-checkups/master-health-checkup',
  'executive-health-screening': '/services/health-checkups/master-health-checkup',
  'women-health-checkup': '/services/health-checkups/women-health-checkup',
  'women-health-screening': '/services/health-checkups/women-health-checkup',
  'men-health-checkup': '/services/health-checkups/men-health-checkup',
  'men-health-screening': '/services/health-checkups/men-health-checkup',
  'senior-citizen-health-checkup': '/services/health-checkups/senior-citizen-health-checkup',
  'senior-health-checkup': '/services/health-checkups/senior-citizen-health-checkup',
  'corporate-health-checkup': '/services/health-checkups/corporate-health-checkup',
  'employee-health-checkup': '/services/health-checkups/corporate-health-checkup',
  'pre-employment-health-checkup': '/services/health-checkups/corporate-health-checkup',
  'heart-health-checkup': '/services/health-checkups/heart-health-checkup',
  'cardiac-health-checkup': '/services/health-checkups/heart-health-checkup',
  'diabetes-health-checkup': '/services/health-checkups/diabetes-health-checkup',
  'diabetes-health-screening': '/services/health-checkups/diabetes-health-checkup',
  'cancer-screening': '/services/health-checkups/cancer-screening',
  'cancer-screening-package': '/services/health-checkups/cancer-screening',
};

/** Union of the hub slug, all 9 canonical pillars, and all 26 legacy redirected slugs. */
export const HEALTH_CHECKUP_MULTI_TIER_SLUGS = new Set<string>([
  'health-checkups',
  ...HEALTH_CHECKUP_CORE_PILLAR_SLUGS,
  ...Object.keys(HEALTH_CHECKUP_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(HEALTH_CHECKUP_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${HEALTH_CHECKUP_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 9 canonical Health Checkup silo pillar slugs. */
export function isHealthCheckupPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical pillar slugs. */
export function isHealthCheckupAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Health Checkup silo slug. */
export function isHealthCheckupSiloService(slug: string): boolean {
  return HEALTH_CHECKUP_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Health Checkup slug to its canonical clinical pillar slug. */
export function resolveCanonicalHealthCheckupPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'health-checkups') return PRIMARY_HEALTH_CHECKUP_SLUG;
  return undefined;
}

export function getHealthCheckupPageBySlug(slug: string): HealthCheckupPageContent | undefined {
  const canonical = resolveCanonicalHealthCheckupPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

export function getStaticHealthCheckupPage(slug: string): HealthCheckupPageContent | undefined {
  return getHealthCheckupPageBySlug(slug);
}

export function getAllHealthCheckupPages(): HealthCheckupPageContent[] {
  return STATIC_HEALTH_CHECKUP_PAGES;
}

export function getHealthCheckupKeyword(slug: string): string | undefined {
  return getHealthCheckupPageBySlug(slug)?.keyword;
}

/** Format a rupee amount with Indian digit grouping (e.g. 12500 → "12,500"). */
export function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/**
 * Order packages so the page's featured codes come first (in the given order)
 * followed by the remaining packages in their original order.
 */
export function orderPackagesForPage(
  packages: HealthPackage[],
  featuredCodes: string[],
): HealthPackage[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...packages].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return packages.indexOf(a) - packages.indexOf(b);
  });
}

/**
 * Resolve `{minPrice}`, `{packageCount}` and `{maxDiscount}` tokens in copy
 * from live package data so prices in titles/descriptions never go stale.
 */
export function buildTokenResolver(packages: HealthPackage[], featuredCodes: string[]) {
  const featured = packages.filter((p) => featuredCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : packages;
  const minPrice = pool.length ? Math.min(...pool.map((p) => p.offerPrice)) : 0;
  const maxDiscountPct = pool.reduce((max, p) => {
    const pct = p.mrp > 0 ? Math.round(((p.mrp - p.offerPrice) / p.mrp) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatINR(minPrice),
    packageCount: String(packages.length || STATIC_HEALTH_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(/\{(minPrice|packageCount|maxDiscount)\}/g, (_, key: string) => tokens[key] ?? '');
}

/** Apply the token resolver to every user-facing string field of a page. */
export function resolvePageTokens(
  page: HealthCheckupPageContent,
  resolve: (text: string) => string,
): HealthCheckupPageContent {
  return {
    ...page,
    metaTitle: resolve(page.metaTitle),
    metaDescription: resolve(page.metaDescription),
    h1: resolve(page.h1),
    eyebrow: resolve(page.eyebrow),
    heroSubtitle: page.heroSubtitle ? resolve(page.heroSubtitle) : undefined,
    intro: resolve(page.intro),
    quickAnswer: resolve(page.quickAnswer),
    whoShouldBook: page.whoShouldBook.map(resolve),
    sections: page.sections.map((s) => ({ heading: resolve(s.heading), body: resolve(s.body) })),
    preparation: page.preparation.map(resolve),
    faqs: page.faqs.map((f) => ({ question: resolve(f.question), answer: resolve(f.answer) })),
  };
}

/**
 * Adapt page metadata, H1, quick answer, sections, and local FAQs dynamically
 * for the 9 Regional Macro-Hubs and all 349 canonical Maharashtra locality pages
 * at `/services/health-checkups/full-body-checkup/[locationSlug]`.
 *
 * Ensures Pune localities route strictly through Pune & PCMC Phlebotomy Dispatch Hub
 * with zero `Sion–Panvel` references.
 */
export function localizeHealthCheckupPageData(
  data: HealthCheckupPageData,
  locationContext?: HealthCheckupLocationContext,
): HealthCheckupPageData {
  if (!locationContext?.regionName && !locationContext?.locationName) {
    return data;
  }

  const { page, packages } = data;
  const featured = packages.filter((p) => page.featuredPackageCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : packages;
  const minPrice = pool.length ? formatINR(Math.min(...pool.map((p) => p.offerPrice))) : '2,500';
  const seniorPrice = formatINR(packages.find((p) => p.code === 'SNR-100')?.offerPrice ?? 3800);
  const premPrice = formatINR(packages.find((p) => p.code === 'PREM-RAD')?.offerPrice ?? 9999);

  const regionName = locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const isPune =
    locationContext.regionSlug?.toLowerCase() === 'pune' ||
    locationContext.macroRegionSlug?.toLowerCase() === 'pune' ||
    regionName?.toLowerCase().includes('pune');
  const macroHub =
    (locationContext.macroRegionSlug && getHealthCheckupMacroRegion(locationContext.macroRegionSlug)) ||
    (isPune ? getHealthCheckupMacroRegion('pune') : undefined);

  const defaultHubName = isPune
    ? 'Henotic Diagnostics Pune & PCMC Phlebotomy Dispatch Hub'
    : macroHub?.dispatchHubName || 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Lab)';
  const nearestHub =
    locationContext.nearestHubName || locationContext.nearestPartnerHub || defaultHubName;
  const etaMinutes =
    locationContext.coldChainEtaMinutes ||
    locationContext.homeCollectionTurnaround ||
    macroHub?.coldChainEta ||
    '45–90 mins';
  const distanceNote =
    typeof locationContext.nearestHubDistanceKm === 'number'
      ? ` (~${locationContext.nearestHubDistanceKm.toFixed(1)} km to hub)`
      : '';
  const corridorNote =
    locationContext.corridorSummary ||
    macroHub?.corridorSummary ||
    (isPune
      ? 'Dedicated Pune & PCMC fasting home blood & urine collection via Mumbai–Bengaluru Highway (NH 48), Paud Road, and Nagar Road.'
      : 'Barcoded 24/7 fasting home sample pickup routed directly to our automated NABL-aligned pathology laboratory.');
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 4).join(', ');
  const targetLocSlug = locationContext.locationSlug || locationContext.regionSlug;
  const canonicalPath =
    locationContext.canonicalPath ||
    (targetLocSlug
      ? `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${targetLocSlug}`
      : `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}`);

  if (locationName && regionName && !locationContext.isMacroHub) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const locTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const shortTitle = `${page.keyword} – ${locationName} | ₹${minPrice}`;
    const locDesc = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (85–110 tests). Free 24/7 fasting home pickup (${etaMinutes}) via ${nearestHub}. Reports in 8–12 hrs.`;

    const localSection = {
      heading: `${page.keyword} 24/7 Home Sample Collection in ${locationName}${pinClause}`,
      body: `Residents across ${locationName}${areaNote} in ${regionName} can schedule free 24/7 doorstep blood & urine sample collection (${etaMinutes}${distanceNote}) routed via ${nearestHub}. ${corridorNote} Comprehensive Profile (85 tests) starts at ₹${minPrice}, Seniors Saver / Women & Men Advanced (98–100 tests) are ₹${seniorPrice}, and Master Premium Profile with imaging is ₹${premPrice} — delivered with MD pathologist sign-off in 8–12 hours.`,
    };

    const localFaq = {
      question: `Is free 24/7 home blood sample collection available for ${page.keyword} in ${locationName}${pinClause}?`,
      answer: `Yes. ${locationName}, ${regionName}${pinClause} households receive free 24/7 doorstep fasting blood & urine pickup (${etaMinutes}${distanceNote}) coordinated via ${nearestHub}. Packages start at ₹${minPrice} (85 tests) to ₹${premPrice} (Premium with ECG, 2D Echo & USG) with digital MD reports in 8–12 hours.`,
    };

    return {
      ...data,
      locationContext: {
        ...locationContext,
        canonicalPath,
        nearestHubName: nearestHub,
        coldChainEtaMinutes: etaMinutes,
      },
      page: {
        ...page,
        metaTitle:
          locTitle.length <= 68
            ? locTitle
            : shortTitle.length <= 68
              ? shortTitle
              : `${page.keyword} in ${locationName}`,
        metaDescription: locDesc,
        h1: `${page.keyword} in ${locationName}, ${regionName}`,
        heroSubtitle: `NABL-aligned 72–110 test ${page.keyword} packages with free 24/7 fasting home sample collection in ${locationName}, ${regionName}${pinClause}.`,
        intro: `${page.intro} Households across ${locationName}${areaNote}${pinClause} receive free 24/7 fasting home pickup via ${nearestHub} with transparent ₹${minPrice}–₹${premPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (85 tests, Seniors/Advanced ₹${seniorPrice}, Master Premium ₹${premPrice}) with free 24/7 fasting home pickup (${etaMinutes}) via ${nearestHub}. Fast 8–12 hours overnight (water allowed) and receive MD pathologist-verified reports in 8–12 hours.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} at Henotic Diagnostics`,
          caption: `NABL-aligned ${page.keyword} with free 24/7 home blood collection in ${locationName}, ${regionName}${pinClause}.`,
        },
        sections: [...page.sections, localSection],
        faqs: [localFaq, ...page.faqs],
      },
    };
  }

  if (regionName) {
    const regTitle = `${page.keyword} in ${regionName} | From ₹${minPrice}`;
    const regDesc = `Book NABL-aligned ${page.keyword} across ${regionName} from ₹${minPrice} (85–110 tests). Free 24/7 fasting home blood pickup (${etaMinutes}) & reports in 8–12 hrs.`;

    const regionSection = {
      heading: `${page.keyword} Coverage & 24/7 Home Pickup Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides free 24/7 fasting blood & urine sample collection (${etaMinutes}) coordinated via ${nearestHub}. ${corridorNote} Compare 17 transparent packages from Comprehensive Profile (₹${minPrice}) to Seniors Saver (₹${seniorPrice}) and Master Premium Profile with ECG, 2D Echo & USG (₹${premPrice}).`,
    };

    const regionFaq = {
      question: `What is the ${page.keyword} price & home collection ETA in ${regionName}?`,
      answer: `Across ${regionName}, Henotic Diagnostics offers Full Body Checkup (85 tests) from ₹${minPrice}, Women/Men Advanced & Seniors Saver (98–100 tests) at ₹${seniorPrice}, and Master Premium Profile (with ECG, 2D Echo, X-ray & USG) at ₹${premPrice} — including free 24/7 home sample pickup (${etaMinutes}).`,
    };

    return {
      ...data,
      locationContext: {
        ...locationContext,
        canonicalPath,
        isMacroHub: true,
        nearestHubName: nearestHub,
        coldChainEtaMinutes: etaMinutes,
      },
      page: {
        ...page,
        metaTitle: regTitle.length <= 68 ? regTitle : `${page.keyword} in ${regionName} – Henotic`,
        metaDescription: regDesc,
        h1: `${page.keyword} Packages & 24/7 Home Pickup in ${regionName}`,
        heroSubtitle: `Access NABL-aligned ${page.keyword} packages across every locality in ${regionName}. Select your neighbourhood below for PIN-matched partner hubs & ₹${minPrice}–₹${premPrice} tariffs.`,
        intro: `${page.intro} Households across ${regionName} receive free 24/7 fasting home sample collection coordinated via ${nearestHub} with 8–12 hour MD pathologist reports.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (85 tests, Advanced/Seniors ₹${seniorPrice}, Master Premium ₹${premPrice}) at Henotic Diagnostics. Free 24/7 doorstep fasting collection (${etaMinutes}) covers every locality in ${regionName} with MD-verified digital reports in 8–12 hours.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} – Henotic Diagnostics`,
          caption: `NABL-aligned ${page.keyword} packages serving all neighbourhoods in ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [regionFaq, ...page.faqs],
      },
    };
  }

  return data;
}

/** Build a summary descriptor of the Health Checkup 4-level silo for sitemaps/APIs. */
export function getHealthCheckupSiloSummary() {
  return {
    basePath: HEALTH_CHECKUP_SILO_BASE_PATH,
    primaryPillar: PRIMARY_HEALTH_CHECKUP_SLUG,
    pillarCount: HEALTH_CHECKUP_CORE_PILLAR_SLUGS.length,
    macroRegionCount: HEALTH_CHECKUP_MACRO_REGIONS.length,
    canonicalLocalityCount: getAllCanonicalHealthCheckupLocalities().length,
    legacyRedirectCount: Object.keys(HEALTH_CHECKUP_LEGACY_REDIRECT_MAP).length,
    resolveMacroRegionForLocality: getHealthCheckupMacroRegionForLocality,
  };
}
