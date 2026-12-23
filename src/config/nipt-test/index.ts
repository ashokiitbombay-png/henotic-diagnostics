import type {
  NiptLocationContext,
  NiptPageContent,
  NiptPageData,
  NiptPanel,
} from './types';
import { STATIC_NIPT_PANELS } from './panels';
import { STATIC_NIPT_PAGES } from './pages';

export * from './types';
export * from './panels';
export * from './regions';
export * from './guides';
export { STATIC_NIPT_TRUST_CONTENT } from './trust';
export { STATIC_NIPT_PAGES } from './pages';

const PAGE_MAP = new Map(STATIC_NIPT_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level NIPT & Prenatal Genetic Screening physical silo. */
export const NIPT_SILO_BASE_PATH = '/services/prenatal-testing';

/** Primary NIPT pillar slug that owns the 9 macro-hubs & 349 canonical locality nodes. */
export const PRIMARY_NIPT_SLUG = 'nipt-test';

/** All 5 canonical non-cannibalizing NIPT clinical pillar slugs. */
export const NIPT_PILLAR_SLUGS: string[] = STATIC_NIPT_PAGES.map((p) => p.slug);

export const NIPT_PILLAR_SET = new Set<string>(NIPT_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 22 old flat NIPT/NIPS/typo URLs 301-redirect in 1 single hop to their canonical silo pillar.
 */
export const NIPT_LEGACY_REDIRECT_MAP: Record<string, string> = {
  'nipt-test': '/services/prenatal-testing/nipt-test',
  'nips-test': '/services/prenatal-testing/nipt-test',
  nips: '/services/prenatal-testing/nipt-test',
  'nipt-non-invasive-prenatal-testing': '/services/prenatal-testing/nipt-test',
  'blood-test-nipt': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-diagnosis': '/services/prenatal-testing/nipt-test',
  'price-of-nipt-test': '/services/prenatal-testing/nipt-test',
  'nipt-lab-test': '/services/prenatal-testing/nipt-test',
  'down-syndrome-prenatal-diagnosis': '/services/prenatal-testing/nipt-basic-trisomy-screening',
  'nipt-test-in-pregnancy-cost': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-screening-nipt': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-test-nipt': '/services/prenatal-testing/nipt-test',
  'prenatal-down-syndrome': '/services/prenatal-testing/nipt-basic-trisomy-screening',
  'nipt-testing-cost': '/services/prenatal-testing/nipt-test',
  'nipt-test-pregnancy': '/services/prenatal-testing/nipt-test',
  'nipt-test-for-pregnancy': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-screening-test': '/services/prenatal-testing/nipt-test',
  'cost-for-nipt-test': '/services/prenatal-testing/nipt-test',
  'pregnancy-test-nipt': '/services/prenatal-testing/nipt-test',
  nippt: '/services/prenatal-testing/nipt-test',
  'nip-t-test': '/services/prenatal-testing/nipt-test',
  'npt-test-pregnancy': '/services/prenatal-testing/nipt-test',
};

/** Legacy synonym set retained for helper compatibility. */
export const NIPT_SYNONYM_SLUGS = new Set(
  Object.keys(NIPT_LEGACY_REDIRECT_MAP).filter((s) => s !== PRIMARY_NIPT_SLUG),
);

/** Canonical 5 pillar slugs list (compatible with legacy callers). */
export const NIPT_AUTHORITY_SLUGS: string[] = [...NIPT_PILLAR_SLUGS];

/** All slugs recognized by NIPT data/service helpers. */
export const NIPT_MULTI_TIER_SLUGS = new Set<string>([
  ...NIPT_PILLAR_SLUGS,
  ...Object.keys(NIPT_LEGACY_REDIRECT_MAP),
  'prenatal-testing',
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = {
  'down-syndrome-prenatal-diagnosis': 'nipt-basic-trisomy-screening',
  'prenatal-down-syndrome': 'nipt-basic-trisomy-screening',
};

/** O(1) check for the 5 canonical NIPT silo pillar slugs. */
export function isNiptPillarSlug(slug: string): boolean {
  return NIPT_PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical NIPT authority pillar slugs. */
export function isNiptAuthoritySlug(slug: string): boolean {
  return NIPT_PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check used across App Router routes & data helpers. */
export function isNiptService(slug: string): boolean {
  return NIPT_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves a canonical or legacy NIPT slug to its canonical clinical pillar slug. */
export function resolveCanonicalNiptPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (NIPT_PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s in NIPT_LEGACY_REDIRECT_MAP || s === 'prenatal-testing') return PRIMARY_NIPT_SLUG;
  return undefined;
}

/** Look up static NIPT page content for any canonical pillar or legacy alias. */
export function getStaticNiptPage(slug: string): NiptPageContent | undefined {
  const canonical = resolveCanonicalNiptPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 10000 -> "10,000"). */
export function formatNiptINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/**
 * Order panels so the page's featured codes come first (in the given order)
 * followed by any remaining panels in their original order.
 */
export function orderPanelsForPage(panels: NiptPanel[], featuredCodes: string[]): NiptPanel[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...panels].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return panels.indexOf(a) - panels.indexOf(b);
  });
}

/**
 * Resolve `{minPrice}`, `{basicPrice}`, `{compPrice}`, `{advPrice}`, `{panelCount}` and
 * `{maxDiscount}` tokens in copy from live panel data so tariffs never drift.
 */
export function buildNiptTokenResolver(panels: NiptPanel[], featuredCodes: string[]) {
  const featured = panels.filter((p) => featuredCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : panels;
  const byCode = new Map(panels.map((p) => [p.code, p]));
  const minPrice = pool.length ? Math.min(...pool.map((p) => p.offerPrice)) : 10000;
  const basicPrice = byCode.get('NIPT-BASIC')?.offerPrice ?? 10000;
  const compPrice = byCode.get('NIPT-COMP')?.offerPrice ?? 12500;
  const advPrice = byCode.get('NIPT-ADV')?.offerPrice ?? 15000;
  const maxDiscountPct = pool.reduce((max, p) => {
    const pct = p.mrp > 0 ? Math.round(((p.mrp - p.offerPrice) / p.mrp) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatNiptINR(minPrice),
    basicPrice: formatNiptINR(basicPrice),
    compPrice: formatNiptINR(compPrice),
    advPrice: formatNiptINR(advPrice),
    panelCount: String(panels.length || STATIC_NIPT_PANELS.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|basicPrice|compPrice|advPrice|panelCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/** Apply token resolver to every user-facing string field of an NIPT page. */
export function resolveNiptPageTokens(
  page: NiptPageContent,
  resolve: (text: string) => string,
): NiptPageContent {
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
 * Dynamically localize NIPT metadata, H1, quick answer, Streck cfDNA logistics section,
 * and FAQs for the 9 Regional Macro-Hubs and all 349 canonical Maharashtra localities.
 */
export function localizeNiptPageData(
  data: NiptPageData,
  locationContext?: NiptLocationContext,
): NiptPageData {
  if (!locationContext?.regionName && !locationContext?.locationName && !locationContext?.macroRegionName) {
    return data;
  }

  const { page, panels } = data;
  const minPrice = panels.length ? formatNiptINR(Math.min(...panels.map((p) => p.offerPrice))) : '10,000';
  const maxPrice = panels.length ? formatNiptINR(Math.max(...panels.map((p) => p.offerPrice))) : '15,000';
  const regionName = locationContext.macroRegionName || locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const eta =
    locationContext.coldChainEta ||
    locationContext.homeCollectionTurnaround ||
    '45–90 min doorstep pickup';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Kharghar NGS Wing';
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
    const shortTitle = `NIPT Test – ${locationName} | ₹${minPrice}`;
    const metaTitle =
      candidateTitle.length <= 65
        ? candidateTitle
        : shortTitle.length <= 65
        ? shortTitle
        : `NIPT Test in ${locationName}${pinClause} | ₹${minPrice}`;
    const metaDescription = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice}. Home maternal cfDNA pickup (${eta}) via ${nearestHub}, zero fetal risk, 7–10 day MD report.`;

    const localSection = {
      heading: `${page.keyword} Home cfDNA Pickup & Hub Access in ${locationName}${pinClause}`,
      body: `Expectant mothers across ${locationName}${areaNote} in ${regionName} can schedule zero-risk doorstep maternal blood collection (${eta}) in Streck cfDNA BCT tubes routed via ${nearestHub}${distanceNote}.${corridorNote} No fasting is required from 10+ weeks gestation—packages cover Basic T21/18/13 (₹${minPrice}), Comprehensive Genome-Wide (₹12,500), and Advanced Microdeletions (₹${maxPrice}) with MD Molecular Genetics PDFs in 7–10 days.`,
    };

    const localFaqs = [
      {
        question: `What is the ${page.keyword} cost in ${locationName}, ${regionName}${pinClause}?`,
        answer: `In ${locationName}${pinClause}, Henotic Diagnostics offers NIPT Basic (T21/18/13) at ₹${minPrice}, Comprehensive Genome-Wide at ₹12,500, and Advanced Microdeletions at ₹${maxPrice}—including doorstep Streck cfDNA BCT blood collection and MD Molecular Genetics PDF reports.`,
      },
      {
        question: `Is free home blood collection available for ${page.keyword} in ${locationName}${pinClause}?`,
        answer: `Yes. Expectant mothers in ${locationName}, ${regionName}${pinClause} receive doorstep phlebotomy (${eta}) coordinated via ${nearestHub}${distanceNote}. No fasting is needed from 10+ weeks gestation, zero fetal risk applies, and signed reports arrive in 7–10 days.`,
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
        heroSubtitle: `Safe, non-invasive maternal blood cfDNA screening (Basic, Comprehensive & Microdeletions) with ${eta} home pickup in ${locationName}${pinClause}. Zero fetal risk & 7–10 day MD Genetics PDFs.`,
        intro: `${page.intro} Expectant mothers in ${locationName}${areaNote}${pinClause} receive priority doorstep Streck BCT cfDNA collection via ${nearestHub}${distanceNote} with transparent ₹${minPrice}–₹${maxPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (₹12,500 Comprehensive · ₹${maxPrice} Advanced) with doorstep maternal blood pickup (${eta}) via ${nearestHub}${distanceNote}. From 10+ weeks gestation with no fasting and zero fetal risk, NGS screening delivers MD-signed reports in 7–10 days.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} — Henotic Diagnostics`,
          caption: `Non-invasive maternal cfDNA ${page.keyword} with home collection in ${locationName}, ${regionName}${pinClause}.`,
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
        : `NIPT Test in ${regionName} | From ₹${minPrice}`;
    const metaDescription = `Book NABL-aligned ${page.keyword} across ${regionName} from ₹${minPrice}. Safe 10+ week cfDNA Down syndrome & microdeletion screening with home pickup & 7–10 day MD reports.`;

    const regionSection = {
      heading: `${page.keyword} Coverage & Doorstep cfDNA Pickup Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides barcoded Streck cfDNA BCT maternal blood collection (${eta}) coordinated via ${nearestHub}.${corridorNote} Select your locality below for PIN-matched certified partner hubs, Haversine distance estimates, and instant appointment booking.`,
    };

    const regionFaqs = [
      {
        question: `What is the ${page.keyword} cost & home pickup availability in ${regionName}?`,
        answer: `Across ${regionName}, Henotic Diagnostics offers NIPT Basic at ₹${minPrice}, Comprehensive Genome-Wide at ₹12,500, and Advanced Microdeletions at ₹${maxPrice}—including doorstep Streck BCT blood collection (${eta}) and MD Molecular Genetics verified reports.`,
      },
      {
        question: `Which neighbourhoods in ${regionName} have doorstep blood pickup for ${page.keyword}?`,
        answer: `Henotic Diagnostics offers doorstep maternal cfDNA pickup (${eta}) across every locality in ${regionName}, dispatched via ${nearestHub} with ambient DNA stabilization tubes, zero fasting from 10+ weeks, and 7–10 day reporting.`,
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
        heroSubtitle: `Access NABL & CAP-aligned ${page.keyword} across every locality in ${regionName}. Select your neighbourhood below for PIN-matched partner hubs & ₹${minPrice}–₹${maxPrice} panels.`,
        intro: `${page.intro} Every locality across ${regionName} receives doorstep Streck cfDNA BCT collection (${eta}) coordinated via ${nearestHub}.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (₹12,500 Comprehensive · ₹${maxPrice} Advanced) at Henotic Diagnostics. Doorstep maternal blood pickup (${eta}) serves all localities in ${regionName} via ${nearestHub}, with zero fetal risk, no fasting from 10+ weeks, and MD-signed reports in 7–10 days.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} — Henotic Diagnostics`,
          caption: `NABL & CAP-aligned ${page.keyword} serving all localities across ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [...regionFaqs, ...page.faqs],
      },
    };
  }

  return data;
}
