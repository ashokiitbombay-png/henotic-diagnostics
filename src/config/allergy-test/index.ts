import type {
  AllergyLocationContext,
  AllergyPageContent,
  AllergyPageData,
  AllergyPanel,
} from './types';
import { STATIC_ALLERGY_PANELS } from './panels';
import { STATIC_ALLERGY_PAGES } from './pages';

export * from './types';
export * from './panels';
export * from './regions';
export * from './guides';
export { STATIC_ALLERGY_TRUST_CONTENT } from './trust';
export { STATIC_ALLERGY_PAGES } from './pages';

const PAGE_MAP = new Map(STATIC_ALLERGY_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Allergy Testing physical silo. */
export const ALLERGY_SILO_BASE_PATH = '/services/allergy-testing';

/** Primary Allergy pillar slug that owns the 9 macro-hubs & 349 canonical locality nodes. */
export const PRIMARY_ALLERGY_SLUG = 'allergy-blood-test';

/** All 5 canonical non-cannibalizing Allergy Testing clinical pillar slugs. */
export const ALLERGY_PILLAR_SLUGS: string[] = STATIC_ALLERGY_PAGES.map((p) => p.slug);

export const ALLERGY_PILLAR_SET = new Set<string>(ALLERGY_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 11 old flat keyword URLs 301-redirect in 1 single hop to their canonical silo destination.
 * (`/services/allergy-testing` itself is the live 200 OK Level-2 Category Silo Hub.)
 */
export const ALLERGY_LEGACY_REDIRECT_MAP: Record<string, string> = {
  'allergy-test': '/services/allergy-testing/allergy-blood-test',
  'allergy-blood-test': '/services/allergy-testing/allergy-blood-test',
  'allergy-test-cost': '/services/allergy-testing/allergy-blood-test',
  'allergy-test-price': '/services/allergy-testing/allergy-blood-test',
  'allergy-test-near-me': '/services/allergy-testing/allergy-blood-test',
  'allergy-screening-test': '/services/allergy-testing/allergy-blood-test',
  'allergy-diagnosis-test': '/services/allergy-testing/allergy-blood-test',
  'comprehensive-allergy-test': '/services/allergy-testing/comprehensive-allergy-panel',
  'allergy-panel-test': '/services/allergy-testing/comprehensive-allergy-panel',
  'allergy-profile-test': '/services/allergy-testing/comprehensive-allergy-panel',
  'allergy-testing-lab': '/services/allergy-testing',
};

/** Legacy slug list retained for helper compatibility. */
export const ALLERGY_LEGACY_SLUGS: string[] = ['allergy-test'];

/** Union of canonical 5 pillar slugs + legacy alias slugs (for data/service helpers). */
export const ALLERGY_AUTHORITY_SLUGS: string[] = [...ALLERGY_PILLAR_SLUGS];

export const ALLERGY_MULTI_TIER_SLUGS = new Set<string>([
  ...ALLERGY_PILLAR_SLUGS,
  ...Object.keys(ALLERGY_LEGACY_REDIRECT_MAP),
  'allergy-testing',
]);

export const ALLERGY_NEW_AUTHORITY_SLUGS: string[] = ALLERGY_PILLAR_SLUGS.filter(
  (slug) => slug !== PRIMARY_ALLERGY_SLUG,
);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = {
  'allergy-test': 'allergy-blood-test',
  'allergy-testing': 'allergy-blood-test',
  'allergy-testing-lab': 'allergy-blood-test',
  'allergy-test-cost': 'allergy-blood-test',
  'allergy-test-price': 'allergy-blood-test',
  'allergy-test-near-me': 'allergy-blood-test',
  'allergy-screening-test': 'allergy-blood-test',
  'allergy-diagnosis-test': 'allergy-blood-test',
  'comprehensive-allergy-test': 'comprehensive-allergy-panel',
  'allergy-panel-test': 'comprehensive-allergy-panel',
  'allergy-profile-test': 'comprehensive-allergy-panel',
};

/** O(1) check for the 5 canonical Allergy silo pillar slugs. */
export function isAllergyPillarSlug(slug: string): boolean {
  return ALLERGY_PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check across canonical Allergy silo pillars and legacy redirected aliases. */
export function isAllergyService(slug: string): boolean {
  return ALLERGY_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Alias helper mirroring isWesPillarSlug / isDexaAuthoritySlug. */
export function isAllergyAuthoritySlug(slug: string): boolean {
  return ALLERGY_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves a canonical or legacy allergy slug to its canonical clinical pillar slug. */
export function resolveCanonicalAllergyPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (ALLERGY_PILLAR_SET.has(s)) return s;
  return LEGACY_PILLAR_FALLBACK[s];
}

export function isNewAllergyAuthoritySlug(slug: string): boolean {
  const s = slug.toLowerCase();
  return ALLERGY_PILLAR_SET.has(s) && s !== PRIMARY_ALLERGY_SLUG;
}

/** Look up static Allergy page content for any canonical pillar or legacy alias. */
export function getStaticAllergyPage(slug: string): AllergyPageContent | undefined {
  const canonical = resolveCanonicalAllergyPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 7500 -> "7,500"). */
export function formatAllergyINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/**
 * Order panels so the page's featured codes come first (in the given order)
 * followed by any remaining panels in their original order.
 */
export function orderAllergyPanelsForPage(panels: AllergyPanel[], featuredCodes: string[]): AllergyPanel[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...panels].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return panels.indexOf(a) - panels.indexOf(b);
  });
}

/**
 * Resolve `{minPrice}`, `{vegPrice}`, `{nonVegPrice}`, `{drugPrice}`, `{compPrice}`,
 * `{maxPrice}`, `{panelCount}`, and `{maxDiscount}` tokens from live panel data so tariffs
 * never drift when updated in Payload CMS.
 */
export function buildAllergyTokenResolver(panels: AllergyPanel[], featuredCodes: string[]) {
  const featured = panels.filter((p) => featuredCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : panels;
  const byCode = new Map(panels.map((p) => [p.code, p]));
  const minPrice = pool.length ? Math.min(...pool.map((p) => p.offerPrice)) : 7500;
  const maxPrice = pool.length ? Math.max(...pool.map((p) => p.offerPrice)) : 12500;
  const vegPrice = byCode.get('ALLERGY-VEG')?.offerPrice ?? 7500;
  const nonVegPrice = byCode.get('ALLERGY-NONVEG')?.offerPrice ?? 7500;
  const drugPrice = byCode.get('ALLERGY-DRUG')?.offerPrice ?? 7500;
  const compPrice = byCode.get('ALLERGY-COMP200')?.offerPrice ?? 12500;
  const maxDiscountPct = pool.reduce((max, p) => {
    const pct = p.mrp > 0 ? Math.round(((p.mrp - p.offerPrice) / p.mrp) * 100) : 0;
    return Math.max(max, pct);
  }, 0);

  const tokens: Record<string, string> = {
    minPrice: formatAllergyINR(minPrice),
    vegPrice: formatAllergyINR(vegPrice),
    nonVegPrice: formatAllergyINR(nonVegPrice),
    drugPrice: formatAllergyINR(drugPrice),
    compPrice: formatAllergyINR(compPrice),
    maxPrice: formatAllergyINR(maxPrice),
    panelCount: String(panels.length || STATIC_ALLERGY_PANELS.length),
    maxDiscount: `${maxDiscountPct}%`,
  };

  return (text: string): string =>
    text.replace(
      /\{(minPrice|vegPrice|nonVegPrice|drugPrice|compPrice|maxPrice|panelCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/** Apply token resolver to every user-facing string field of an Allergy page. */
export function resolveAllergyPageTokens(
  page: AllergyPageContent,
  resolve: (text: string) => string,
): AllergyPageContent {
  return {
    ...page,
    metaTitle: resolve(page.metaTitle),
    metaDescription: resolve(page.metaDescription),
    h1: resolve(page.h1),
    heroSubtitle: resolve(page.heroSubtitle),
    eyebrow: resolve(page.eyebrow),
    intro: resolve(page.intro),
    quickAnswer: resolve(page.quickAnswer),
    whoShouldBook: page.whoShouldBook.map(resolve),
    sections: page.sections.map((s) => ({ heading: resolve(s.heading), body: resolve(s.body) })),
    faqs: page.faqs.map((f) => ({ question: resolve(f.question), answer: resolve(f.answer) })),
  };
}

/**
 * Dynamically localize Allergy metadata, H1, quick answer, clinical logistics section,
 * and FAQs for the 9 Regional Macro-Hubs and all 349 canonical Maharashtra localities.
 */
export function localizeAllergyPageData(
  data: AllergyPageData,
  locationContext?: AllergyLocationContext,
): AllergyPageData {
  if (!locationContext?.regionName && !locationContext?.locationName && !locationContext?.macroRegionName) {
    return data;
  }

  const { page, panels } = data;
  const minPrice = panels.length ? formatAllergyINR(Math.min(...panels.map((p) => p.offerPrice))) : '7,500';
  const compPrice = formatAllergyINR(
    panels.find((p) => p.code === 'ALLERGY-COMP200')?.offerPrice ?? 12500,
  );

  const locationName = locationContext.locationName;
  const regionName = locationContext.macroRegionName || locationContext.regionName;
  const pincode = locationContext.pincode;
  const eta =
    locationContext.coldChainEta ||
    locationContext.homeCollectionTurnaround ||
    '45–90 min doorstep pickup';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Flagship (Sector 15, Kharghar)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified hub)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  if (locationName && regionName) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const candidateTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const shortTitle = `${page.keyword} – ${locationName} | ₹${minPrice}`;
    const metaTitle =
      candidateTitle.length <= 65
        ? candidateTitle
        : shortTitle.length <= 65
        ? shortTitle
        : `Allergy Test in ${locationName}${pinClause} | ₹${minPrice}`;
    const metaDescription = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (200+ Panel ₹${compPrice}). Free home serum pickup (${eta}) via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} Home Sample Collection & Hub Access in ${locationName}${pinClause}`,
      body: `Residents across ${locationName}${areaNote} in ${regionName} can schedule free doorstep SST serum blood draws (${eta}) routed via ${nearestHub}${distanceNote}.${corridorNote} Fasting and antihistamine pause are unnecessary—barcoded samples cover Veg Foods (₹${minPrice}), Non-Veg Foods (₹${minPrice}), Drug IgE (₹${minPrice}), and 200+ Comprehensive Allergens (₹${compPrice}) with MD Pathologist PDFs in 24–72 hours.`,
    };

    const localFaqs = [
      {
        question: `What is the ${page.keyword} cost in ${locationName}, ${regionName}${pinClause}?`,
        answer: `In ${locationName}${pinClause}, Henotic Diagnostics offers Vegetarian Food (60+ allergens), Non-Vegetarian Food (65+ allergens), and Drug Allergy (40+ medicines) panels at ₹${minPrice} each, and the 200+ Comprehensive Allergy Panel at ₹${compPrice}—including free doorstep sample pickup and Total IgE + AEC.`,
      },
      {
        question: `Is free home blood collection available for ${page.keyword} in ${locationName}${pinClause}?`,
        answer: `Yes. ${locationName}, ${regionName}${pinClause} residents enjoy free doorstep phlebotomy collection (${eta}) coordinated via ${nearestHub}${distanceNote}. No fasting or antihistamine break is needed, zero skin pricks are performed, and MD-signed Class 0–6 PDF reports arrive in 24–72 hours.`,
      },
    ];

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle,
        metaDescription,
        h1: `${page.keyword} in ${locationName}, ${regionName}`,
        heroSubtitle: `Quantitative Specific IgE blood testing (40+ to 200+ allergens) with ${eta} free doorstep collection in ${locationName}${pinClause}. No skin pricks, no fasting & MD Pathologist PDFs.`,
        intro: `${page.intro} Patients across ${locationName}${areaNote}${pinClause} receive free doorstep phlebotomy via ${nearestHub}${distanceNote} with transparent ₹${minPrice}–₹${compPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (200+ Comprehensive Panel ₹${compPrice}) with free home blood sample pickup (${eta}) via ${nearestHub}${distanceNote}. No fasting or antihistamine break is needed, zero skin pricks are performed, and MD-signed Class 0–6 reports arrive in 24–72 hours.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} — Henotic Diagnostics`,
          caption: `Quantitative Specific IgE ${page.keyword} with free home collection in ${locationName}, ${regionName}${pinClause}.`,
        },
        sections: [...page.sections, localSection],
        faqs: [...localFaqs, ...page.faqs],
      },
    };
  }

  if (regionName) {
    const regTitleCandidate = `${page.keyword} in ${regionName} | From ₹${minPrice}`;
    const metaTitle =
      regTitleCandidate.length <= 65
        ? regTitleCandidate
        : `Allergy Test in ${regionName} | From ₹${minPrice}`;
    const metaDescription = `Book NABL-aligned ${page.keyword} across ${regionName} from ₹${minPrice} (200+ Panel ₹${compPrice}). Veg, Non-Veg, Drug & 200+ Specific IgE panels with free home pickup.`;

    const regionSection = {
      heading: `${page.keyword} Coverage & Doorstep Phlebotomy Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides barcoded SST serum doorstep sample pickup (${eta}) and center support via ${nearestHub}.${corridorNote} Select your locality below for PIN-matched certified partner hubs, Haversine distance estimates, and instant appointment booking.`,
    };

    const regionFaqs = [
      {
        question: `What is the ${page.keyword} cost & home pickup availability in ${regionName}?`,
        answer: `Across ${regionName}, Henotic Diagnostics offers Veg Food, Non-Veg Food, and Drug Allergy Panels at ₹${minPrice}, and the 200+ Comprehensive Allergy Panel at ₹${compPrice}—all including free doorstep sample collection (${eta}) and MD Pathologist verified PDF reports.`,
      },
      {
        question: `Which neighbourhoods in ${regionName} have doorstep blood pickup for ${page.keyword}?`,
        answer: `Henotic Diagnostics offers free doorstep phlebotomy (${eta}) across every locality in ${regionName}, dispatched via ${nearestHub} with barcoded SST gel serum transit, no fasting required, and Class 0–6 reporting in 24–72 hours.`,
      },
    ];

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle,
        metaDescription,
        h1: `${page.keyword} in ${regionName}`,
        heroSubtitle: `Access NABL-aligned Specific IgE ${page.keyword} across every locality in ${regionName}. Select your neighbourhood below for PIN-matched partner hubs & ₹${minPrice}–₹${compPrice} panels.`,
        intro: `${page.intro} Every locality across ${regionName} receives free doorstep phlebotomy (${eta}) coordinated via ${nearestHub}.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (200+ Comprehensive Panel ₹${compPrice}) at Henotic Diagnostics. Free doorstep sample pickup (${eta}) serves all localities in ${regionName} via ${nearestHub}, with zero fasting, no antihistamine stop, and quantitative Class 0–6 PDF reports in 24–72 hours.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} — Henotic Diagnostics`,
          caption: `NABL-aligned Specific IgE ${page.keyword} serving all localities across ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [...regionFaqs, ...page.faqs],
      },
    };
  }

  return data;
}
