import type {
  LiquidBiopsyLocationContext,
  LiquidBiopsyPageContent,
  LiquidBiopsyPageData,
  LiquidBiopsyPanel,
} from './types';
import { STATIC_LIQUID_BIOPSY_PANELS } from './panels';
import { LIQUID_BIOPSY_PAGES_A } from './pages-a';
import { LIQUID_BIOPSY_PAGES_B } from './pages-b';

export * from './types';
export * from './panels';
export { STATIC_LIQUID_BIOPSY_TRUST_CONTENT } from './trust';

export const STATIC_LIQUID_BIOPSY_PAGES: LiquidBiopsyPageContent[] = [
  ...LIQUID_BIOPSY_PAGES_A,
  ...LIQUID_BIOPSY_PAGES_B,
];

const PAGE_MAP = new Map(STATIC_LIQUID_BIOPSY_PAGES.map((p) => [p.slug, p]));

/** Primary canonical service slug in Genomic Sequencing for Liquid Biopsy cluster. */
export const LIQUID_BIOPSY_LEGACY_SLUGS: string[] = ['liquid-biopsy-ngs'];

const LEGACY_SET = new Set(LIQUID_BIOPSY_LEGACY_SLUGS);

/** All 16 Liquid Biopsy NGS & ctDNA Oncology authority keyword slugs. */
export const LIQUID_BIOPSY_MULTI_TIER_SLUGS = new Set(STATIC_LIQUID_BIOPSY_PAGES.map((p) => p.slug));

/** Exact 15 newly added Liquid Biopsy authority keyword slugs. */
export const LIQUID_BIOPSY_NEW_AUTHORITY_SLUGS: string[] = STATIC_LIQUID_BIOPSY_PAGES
  .map((p) => p.slug)
  .filter((slug) => !LEGACY_SET.has(slug));

/** All 16 Liquid Biopsy slugs sorted by priority order. */
export const LIQUID_BIOPSY_AUTHORITY_SLUGS: string[] = STATIC_LIQUID_BIOPSY_PAGES.map((p) => p.slug);

/** O(1) check for the 15 newly added Liquid Biopsy slugs. */
export function isNewLiquidBiopsyAuthoritySlug(slug: string): boolean {
  return LIQUID_BIOPSY_MULTI_TIER_SLUGS.has(slug) && !LEGACY_SET.has(slug);
}

/** O(1) check used across Tier 1, Tier 2, and Tier 3 service routes (covers all 16 slugs). */
export function isLiquidBiopsyService(slug: string): boolean {
  return LIQUID_BIOPSY_MULTI_TIER_SLUGS.has(slug);
}

/** Alias helper mirroring isAllergyAuthoritySlug / isDexaAuthoritySlug. */
export function isLiquidBiopsyAuthoritySlug(slug: string): boolean {
  return LIQUID_BIOPSY_MULTI_TIER_SLUGS.has(slug);
}

/** Look up static Liquid Biopsy page content for any of the 16 slugs. */
export function getStaticLiquidBiopsyPage(slug: string): LiquidBiopsyPageContent | undefined {
  return PAGE_MAP.get(slug);
}

/** Format rupee amount with Indian digit grouping (e.g. 45000 -> "45,000"). */
export function formatLiquidBiopsyINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/**
 * Order panels so the page's featured codes come first (in the given order)
 * followed by any remaining panels in their original order.
 */
export function orderLiquidBiopsyPanelsForPage(
  panels: LiquidBiopsyPanel[],
  featuredCodes: string[],
): LiquidBiopsyPanel[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...panels].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return panels.indexOf(a) - panels.indexOf(b);
  });
}

/**
 * Resolve `{minPrice}`, `{targetedPrice}`, `{mrdPrice}`, `{cgpPrice}`, `{maxPrice}`,
 * `{panelCount}`, and `{maxDiscount}` tokens from live panel data so tariffs never drift
 * when updated in Payload CMS.
 */
export function buildLiquidBiopsyTokenResolver(panels: LiquidBiopsyPanel[], featuredCodes: string[]) {
  const featured = panels.filter((p) => featuredCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : panels;
  const byCode = new Map(panels.map((p) => [p.code, p]));
  const minPrice = pool.length ? Math.min(...pool.map((p) => p.offerPrice)) : 45000;
  const maxPrice = pool.length ? Math.max(...pool.map((p) => p.offerPrice)) : 90000;
  const targetedPrice = byCode.get('LB-TARGETED-50')?.offerPrice ?? 45000;
  const cgpPrice = byCode.get('LB-CGP-500')?.offerPrice ?? 90000;
  const mrdPrice = byCode.get('LB-MRD-DEEP')?.offerPrice ?? 75000;
  const maxDiscountPct = pool.reduce((max, p) => {
    const pct = p.mrp > 0 ? Math.round(((p.mrp - p.offerPrice) / p.mrp) * 100) : 0;
    return Math.max(max, pct);
  }, 0);

  const tokens: Record<string, string> = {
    minPrice: formatLiquidBiopsyINR(minPrice),
    targetedPrice: formatLiquidBiopsyINR(targetedPrice),
    mrdPrice: formatLiquidBiopsyINR(mrdPrice),
    cgpPrice: formatLiquidBiopsyINR(cgpPrice),
    maxPrice: formatLiquidBiopsyINR(maxPrice),
    panelCount: String(panels.length || STATIC_LIQUID_BIOPSY_PANELS.length),
    maxDiscount: `${maxDiscountPct}%`,
  };

  return (text: string): string =>
    text.replace(
      /\{(minPrice|targetedPrice|mrdPrice|cgpPrice|maxPrice|panelCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/** Apply token resolver to every user-facing string field of a Liquid Biopsy page. */
export function resolveLiquidBiopsyPageTokens(
  page: LiquidBiopsyPageContent,
  resolve: (text: string) => string,
): LiquidBiopsyPageContent {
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
 * for Tier 2 Region Hubs (8 regions) and all Tier 3 micro-city pages (350/361 locations).
 */
export function localizeLiquidBiopsyPageData(
  data: LiquidBiopsyPageData,
  locationContext?: LiquidBiopsyLocationContext,
): LiquidBiopsyPageData {
  if (!locationContext?.regionName && !locationContext?.locationName) {
    return data;
  }

  const { page, panels } = data;
  const minPrice = panels.length
    ? formatLiquidBiopsyINR(Math.min(...panels.map((p) => p.offerPrice)))
    : '45,000';
  const cgpPrice = formatLiquidBiopsyINR(
    panels.find((p) => p.code === 'LB-CGP-500')?.offerPrice ?? 90000,
  );
  const mrdPrice = formatLiquidBiopsyINR(
    panels.find((p) => p.code === 'LB-MRD-DEEP')?.offerPrice ?? 75000,
  );

  const regionName = locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const turnaround = locationContext.homeCollectionTurnaround || '60–90 min doorstep ambient pickup';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Molecular Hub (Sector 15, Kharghar)';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 4).join(', ');

  if (locationName && regionName) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const locTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const shortTitle = `${page.keyword} – ${locationName} | ₹${minPrice}`;
    const locDesc = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (500+ CGP ₹${cgpPrice}). CAP/NABL-aligned ctDNA NGS with 24/7 ambient cfDNA pickup via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} 24/7 Ambient cfDNA Sample Collection in ${locationName}${pinClause}`,
      body: `Patients across ${locationName}${areaNote} in ${regionName} can schedule 24/7 doorstep ${page.keyword} blood draws (${turnaround}) in validated Streck/PAXgene ambient tubes or coordinate via ${nearestHub}. Targeted 50+ Gene NGS starts at ₹${minPrice}, ctDNA MRD Monitoring is ₹${mrdPrice}, and the 500+ Gene Pan-Cancer CGP Panel is ₹${cgpPrice}—delivered with dual MD Molecular Genetics & Pathology sign-off in 7–14 days.`,
    };

    const localFaq = {
      question: `Is 24/7 ambient cfDNA home blood collection available for ${page.keyword} in ${locationName}${pinClause}?`,
      answer: `Yes. ${locationName}, ${regionName}${pinClause} residents receive free 24/7 doorstep cfDNA phlebotomy (${turnaround}) in temperature-controlled Streck/PAXgene tubes coordinated via ${nearestHub}. Panels start at ₹${minPrice} (Targeted 50+ Genes) to ₹${cgpPrice} (500+ Gene CGP) with zero fasting required.`,
    };

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle: locTitle.length <= 68 ? locTitle : shortTitle.length <= 68 ? shortTitle : `${page.keyword} in ${locationName}`,
        metaDescription: locDesc,
        h1: `${page.keyword} in ${locationName}, ${regionName}`,
        heroSubtitle: `CAP/NABL-aligned ctDNA Next-Generation Sequencing (50+ to 500+ genes & MRD) with 24/7 ambient doorstep collection in ${locationName}, ${regionName}${pinClause}.`,
        intro: `${page.intro} Patients across ${locationName}${areaNote}${pinClause} receive 24/7 ambient Streck tube pickup via ${nearestHub} with transparent ₹${minPrice}–₹${cgpPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (MRD ₹${mrdPrice}, 500+ Gene CGP ₹${cgpPrice}) with 24/7 home cfDNA blood pickup (${turnaround}) via ${nearestHub}. No fasting is needed, samples travel at 18–25°C ambient temperature, and MD-verified reports arrive in 7–14 days.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} at Henotic Diagnostics`,
          caption: `CAP/NABL-aligned ${page.keyword} with 24/7 ambient cfDNA home pickup in ${locationName}, ${regionName}${pinClause}.`,
        },
        sections: [...page.sections, localSection],
        faqs: [localFaq, ...page.faqs],
      },
    };
  }

  if (regionName) {
    const regTitle = `${page.keyword} in ${regionName} | From ₹${minPrice}`;
    const regDesc = `Book CAP/NABL-aligned ${page.keyword} across ${regionName} from ₹${minPrice} (500+ CGP ₹${cgpPrice}). Targeted 50+, Pan-Cancer CGP & ctDNA MRD with 24/7 ambient pickup.`;

    const regionSection = {
      heading: `${page.keyword} Coverage & 24/7 Ambient cfDNA Pickup Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides barcoded 2 × 10 mL Streck/PAXgene doorstep sample collection and center support coordinated via ${nearestHub}. Choose Targeted 50+ Gene NGS (₹${minPrice}), Minimal Residual Disease MRD (₹${mrdPrice}), or 500+ Gene Pan-Cancer CGP (₹${cgpPrice}).`,
    };

    const regionFaq = {
      question: `What is the ${page.keyword} cost & home cfDNA pickup availability in ${regionName}?`,
      answer: `Across ${regionName}, Henotic Diagnostics offers Targeted 50+ Gene Liquid Biopsy NGS at ₹${minPrice}, ctDNA MRD Monitoring at ₹${mrdPrice}, and 500+ Gene Pan-Cancer CGP at ₹${cgpPrice}—all including 24/7 ambient Streck tube home collection and dual MD Molecular Genetics & Pathology sign-off.`,
    };

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle: regTitle.length <= 68 ? regTitle : `${page.keyword} in ${regionName} – Henotic`,
        metaDescription: regDesc,
        h1: `${page.keyword} Centres & 24/7 Pickup in ${regionName}`,
        heroSubtitle: `Access CAP/NABL-aligned ctDNA ${page.keyword} across every neighbourhood in ${regionName}. Select your locality below for PIN-matched partner hubs & ₹${minPrice}–₹${cgpPrice} panels.`,
        intro: `${page.intro} Patients across ${regionName} receive 24/7 ambient cfDNA phlebotomy coordinated via ${nearestHub} with 7–14 day dual MD reporting.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (MRD ₹${mrdPrice}, 500+ Gene CGP ₹${cgpPrice}) at Henotic Diagnostics. 24/7 ambient Streck tube doorstep pickup covers every locality in ${regionName} with zero fasting and FDA/NCCN therapy matching in 7–14 days.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} – Henotic Diagnostics`,
          caption: `CAP/NABL-aligned ctDNA ${page.keyword} serving all neighbourhoods in ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [regionFaq, ...page.faqs],
      },
    };
  }

  return data;
}
