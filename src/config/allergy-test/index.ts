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
export { STATIC_ALLERGY_TRUST_CONTENT } from './trust';
export { STATIC_ALLERGY_PAGES } from './pages';

const PAGE_MAP = new Map(STATIC_ALLERGY_PAGES.map((p) => [p.slug, p]));

/** Primary canonical service slug in Pathology & Lab Tests for Allergy cluster. */
export const ALLERGY_LEGACY_SLUGS: string[] = ['allergy-test'];

const LEGACY_SET = new Set(ALLERGY_LEGACY_SLUGS);

/** All 12 Allergy Testing & Specific IgE authority keyword slugs. */
export const ALLERGY_MULTI_TIER_SLUGS = new Set(STATIC_ALLERGY_PAGES.map((p) => p.slug));

/** Exact 11 newly added Allergy Testing authority keyword slugs. */
export const ALLERGY_NEW_AUTHORITY_SLUGS: string[] = STATIC_ALLERGY_PAGES
  .map((p) => p.slug)
  .filter((slug) => !LEGACY_SET.has(slug));

/** All 12 Allergy slugs sorted by priority order. */
export const ALLERGY_AUTHORITY_SLUGS: string[] = STATIC_ALLERGY_PAGES.map((p) => p.slug);

/** O(1) check for the 11 newly added Allergy Testing slugs. */
export function isNewAllergyAuthoritySlug(slug: string): boolean {
  return ALLERGY_MULTI_TIER_SLUGS.has(slug) && !LEGACY_SET.has(slug);
}

/** O(1) check used across Tier 1, Tier 2, and Tier 3 service routes (covers all 12 slugs). */
export function isAllergyService(slug: string): boolean {
  return ALLERGY_MULTI_TIER_SLUGS.has(slug);
}

/** Alias helper mirroring isDexaAuthoritySlug for consistency. */
export function isAllergyAuthoritySlug(slug: string): boolean {
  return ALLERGY_MULTI_TIER_SLUGS.has(slug);
}

/** Look up static Allergy page content for any of the 12 Allergy slugs. */
export function getStaticAllergyPage(slug: string): AllergyPageContent | undefined {
  return PAGE_MAP.get(slug);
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
 * Adapt page metadata, H1, quick answer, sections, and local FAQs dynamically
 * for Tier 2 Region Hubs (8 regions) and all Tier 3 micro-city pages (350+ locations).
 */
export function localizeAllergyPageData(
  data: AllergyPageData,
  locationContext?: AllergyLocationContext,
): AllergyPageData {
  if (!locationContext?.regionName && !locationContext?.locationName) {
    return data;
  }

  const { page, panels } = data;
  const minPrice = panels.length ? formatAllergyINR(Math.min(...panels.map((p) => p.offerPrice))) : '7,500';
  const compPrice = formatAllergyINR(
    panels.find((p) => p.code === 'ALLERGY-COMP200')?.offerPrice ?? 12500,
  );

  const regionName = locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const turnaround = locationContext.homeCollectionTurnaround || '60–90 min doorstep pickup';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Flagship (Sector 15, Kharghar)';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 4).join(', ');

  if (locationName && regionName) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const locTitle = `Best ${page.keyword} in ${locationName}, ${regionName} | From ₹${minPrice}`;
    const shortTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const locDesc = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (200+ Panel ₹${compPrice}). Quantitative Specific IgE blood test with free home pickup via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} Home Sample Collection & Lab Access in ${locationName}${pinClause}`,
      body: `Residents across ${locationName}${areaNote} in ${regionName} can book free doorstep ${page.keyword} blood sample pickup (${turnaround}) or walk into our network coordinated by ${nearestHub}. Fasting and antihistamine pause are unnecessary—barcoded serum samples are processed for Veg Foods (₹${minPrice}), Non-Veg Foods (₹${minPrice}), Drug IgE (₹${minPrice}), and 200+ Comprehensive Allergens (₹${compPrice}) with MD Pathologist PDFs in 24–72 hours.`,
    };

    const localFaq = {
      question: `Is free home blood collection available for ${page.keyword} in ${locationName}${pinClause}?`,
      answer: `Yes. ${locationName}, ${regionName}${pinClause} residents enjoy free home phlebotomy collection (${turnaround}) coordinated via ${nearestHub}. Food, Drug & 200+ Specific IgE Allergy Panels start at ₹${minPrice} with no fasting required and digital MD reports in 24–72 hours.`,
    };

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle: locTitle.length <= 68 ? locTitle : shortTitle.length <= 68 ? shortTitle : `${page.keyword} in ${locationName} – Henotic`,
        metaDescription: locDesc,
        h1: `Best ${page.keyword} in ${locationName}, ${regionName}`,
        heroSubtitle: `Quantitative Specific IgE blood testing (40+ to 200+ allergens) with free doorstep collection in ${locationName}, ${regionName}${pinClause}. No skin pricks, no fasting & MD Pathologist PDFs.`,
        intro: `${page.intro} Patients in ${locationName}${areaNote}${pinClause} receive free doorstep phlebotomy via ${nearestHub} with transparent ₹${minPrice}–₹${compPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (200+ Comprehensive Panel ₹${compPrice}) with free home blood sample pickup (${turnaround}) via ${nearestHub}. No fasting or antihistamine break is needed, zero skin pricks are performed, and MD-signed Class 0–6 reports arrive in 24–72 hours.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} at Henotic Diagnostics`,
          caption: `Quantitative Specific IgE ${page.keyword} with free home collection in ${locationName}, ${regionName}${pinClause}.`,
        },
        sections: [...page.sections, localSection],
        faqs: [localFaq, ...page.faqs],
      },
    };
  }

  if (regionName) {
    const regTitle = `Best ${page.keyword} in ${regionName} | From ₹${minPrice}`;
    const regDesc = `Book NABL-aligned ${page.keyword} across ${regionName} from ₹${minPrice} (200+ Panel ₹${compPrice}). Veg, Non-Veg, Drug & 200+ Specific IgE blood tests with free home sample pickup.`;

    const regionSection = {
      heading: `${page.keyword} Coverage & Doorstep Phlebotomy Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides barcoded doorstep sample pickup and center support via ${nearestHub}. Choose Vegetarian Food (₹${minPrice}), Non-Veg Food (₹${minPrice}), Drug Safety (₹${minPrice}), or Advanced 200+ Comprehensive (₹${compPrice}) Specific IgE testing with Class 0–6 grading.`,
    };

    const regionFaq = {
      question: `What is the ${page.keyword} cost & home pickup availability in ${regionName}?`,
      answer: `Across ${regionName}, Henotic Diagnostics offers Veg Food, Non-Veg Food, and Drug Allergy Panels at ₹${minPrice}, and the 200+ Comprehensive Allergy Panel at ₹${compPrice}—all including free doorstep sample collection and MD Pathologist verified PDF reports.`,
    };

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle: regTitle.length <= 68 ? regTitle : `${page.keyword} in ${regionName} – Henotic`,
        metaDescription: regDesc,
        h1: `Best ${page.keyword} Labs & Home Visit in ${regionName}`,
        heroSubtitle: `Access NABL-aligned Specific IgE ${page.keyword} across every neighbourhood in ${regionName}. Select your area below for free doorstep blood collection & ₹${minPrice}–₹${compPrice} panels.`,
        intro: `${page.intro} Patients across ${regionName} receive free home phlebotomy coordinated via ${nearestHub} with 24–72 hr MD Pathologist sign-off.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (200+ Comprehensive Panel ₹${compPrice}) at Henotic Diagnostics. Free doorstep sample pickup is available across all ${regionName} localities with zero fasting, no antihistamine stop, and quantitative Class 0–6 PDF reporting in 24–72 hours.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} – Henotic Diagnostics`,
          caption: `NABL-aligned Specific IgE ${page.keyword} serving all neighbourhoods in ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [regionFaq, ...page.faqs],
      },
    };
  }

  return data;
}
