import type {
  WesLocationContext,
  WesPageContent,
  WesPageData,
  WesPanel,
} from './types';
import { STATIC_WES_PANELS } from './panels';
import { STATIC_WES_PAGES } from './pages';

export * from './types';
export * from './panels';
export * from './regions';
export * from './guides';
export { STATIC_WES_PAGES } from './pages';
export { STATIC_WES_TRUST_CONTENT } from './trust';

const PAGE_MAP = new Map(STATIC_WES_PAGES.map((p) => [p.slug, p]));

/** All 5 core Whole Exome Sequencing clinical pillar slugs. */
export const WES_PILLAR_SLUGS: string[] = STATIC_WES_PAGES.map((p) => p.slug);

export const WES_PILLAR_SET = new Set<string>(WES_PILLAR_SLUGS);

/** Primary WES pillar slug that owns the 9 macro-hubs & 350 locality nodes. */
export const PRIMARY_WES_SLUG = 'whole-exome-sequencing';

/** O(1) check for the 5 WES pillar slugs. */
export function isWesPillarSlug(slug: string): boolean {
  return WES_PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check used across App Router service routes. */
export function isWesService(slug: string): boolean {
  return WES_PILLAR_SET.has(slug.toLowerCase());
}

/** Look up static WES pillar page content. */
export function getStaticWesPage(slug: string): WesPageContent | undefined {
  return PAGE_MAP.get(slug.toLowerCase());
}

/** Format rupee amount with Indian digit grouping (e.g. 40000 -> "40,000"). */
export function formatWesINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/**
 * Order WES panels so the page's featured codes come first (preserving order),
 * followed by any remaining panels.
 */
export function orderWesPanelsForPage(panels: WesPanel[], featuredCodes: string[]): WesPanel[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...panels].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return panels.indexOf(a) - panels.indexOf(b);
  });
}

/**
 * Resolve `{singletonPrice}`, `{extendedPrice}`, `{trioPrice}`, `{minPrice}`,
 * `{maxPrice}`, `{panelCount}`, and `{maxDiscount}` tokens dynamically from live panels.
 */
export function buildWesTokenResolver(panels: WesPanel[], featuredCodes: string[]) {
  const featured = panels.filter((p) => featuredCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : panels;
  const byCode = new Map(panels.map((p) => [p.code, p]));

  const singletonPrice = byCode.get('WES-SINGLETON')?.offerPrice ?? 40000;
  const extendedPrice = byCode.get('WES-MTDNA-CNV')?.offerPrice ?? 60000;
  const trioPrice = byCode.get('WES-TRIO-FAMILY')?.offerPrice ?? 85000;
  const minPrice = pool.length ? Math.min(...pool.map((p) => p.offerPrice)) : 40000;
  const maxPrice = pool.length ? Math.max(...pool.map((p) => p.offerPrice)) : 85000;
  const maxDiscountPct = pool.reduce((max, p) => {
    const pct = p.mrp > 0 ? Math.round(((p.mrp - p.offerPrice) / p.mrp) * 100) : 0;
    return Math.max(max, pct);
  }, 0);

  const tokens: Record<string, string> = {
    singletonPrice: formatWesINR(singletonPrice),
    extendedPrice: formatWesINR(extendedPrice),
    trioPrice: formatWesINR(trioPrice),
    minPrice: formatWesINR(minPrice),
    maxPrice: formatWesINR(maxPrice),
    panelCount: String(panels.length || STATIC_WES_PANELS.length),
    maxDiscount: `${maxDiscountPct}%`,
  };

  return (text: string): string =>
    text.replace(
      /\{(singletonPrice|extendedPrice|trioPrice|minPrice|maxPrice|panelCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/** Apply token resolver to every user-facing field of a WES page. */
export function resolveWesPageTokens(
  page: WesPageContent,
  resolve: (text: string) => string,
): WesPageContent {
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
 * Dynamically localize WES metadata, H1, quick answer, clinical logistics section,
 * and FAQs for the 9 Regional Macro-Hubs and all 350 Maharashtra localities.
 */
export function localizeWesPageData(
  data: WesPageData,
  locationContext?: WesLocationContext,
): WesPageData {
  if (!locationContext?.regionName && !locationContext?.locationName && !locationContext?.macroRegionName) {
    return data;
  }

  const { page, panels } = data;
  const singletonPrice = formatWesINR(panels.find((p) => p.code === 'WES-SINGLETON')?.offerPrice ?? 40000);
  const extendedPrice = formatWesINR(panels.find((p) => p.code === 'WES-MTDNA-CNV')?.offerPrice ?? 60000);
  const trioPrice = formatWesINR(panels.find((p) => p.code === 'WES-TRIO-FAMILY')?.offerPrice ?? 85000);

  const locationName = locationContext.locationName;
  const regionName = locationContext.macroRegionName || locationContext.regionName;
  const pincode = locationContext.pincode;
  const eta =
    locationContext.coldChainEta ||
    locationContext.homeCollectionTurnaround ||
    '45–90 mins cold-chain EDTA pickup';
  const nearestHub =
    locationContext.nearestPartnerHub ||
    'Henotic Diagnostics Molecular Genetics Lab (Sector 15, Kharghar)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified hub)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  if (locationName && regionName) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const candidateTitle = `${page.keyword} in ${locationName} | From ₹${singletonPrice}`;
    const shortTitle = `${page.keyword} – ${locationName} | ₹${singletonPrice}`;
    const metaTitle =
      candidateTitle.length <= 65
        ? candidateTitle
        : shortTitle.length <= 65
        ? shortTitle
        : `WES Test in ${locationName}${pinClause} | ₹${singletonPrice}`;
    const metaDescription = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${singletonPrice} (WES+mtDNA ₹${extendedPrice}, Trio ₹${trioPrice}). Cold-chain EDTA pickup (${eta}) via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} Cold-Chain EDTA Pickup & Hub Access in ${locationName}${pinClause}`,
      body: `Families and referring specialists across ${locationName}${areaNote} in ${regionName} can schedule 24/7 doorstep K2-EDTA blood draws (${eta}) routed under 2–8°C temperature-logged custody via ${nearestHub}${distanceNote}.${corridorNote} Choose Singleton WES (₹${singletonPrice}), WES + Mitochondrial DNA & CNV (₹${extendedPrice}), or Trio WES (₹${trioPrice}) with dual MD Molecular Genetics & Pathology sign-off in 3–4 weeks.`,
    };

    const localFaqs = [
      {
        question: `What is the ${page.keyword} cost in ${locationName}, ${regionName}${pinClause}?`,
        answer: `In ${locationName}${pinClause}, Henotic Diagnostics offers transparent Whole Exome Sequencing pricing: Singleton WES (20,000+ genes) at ₹${singletonPrice}, WES + Mitochondrial DNA (37 genes) & Exon CNVs at ₹${extendedPrice}, and Family Trio WES (proband + both parents) at ₹${trioPrice}. Zero fasting is needed and GST medical invoicing is included.`,
      },
      {
        question: `Is 24/7 cold-chain home EDTA blood collection available for ${page.keyword} in ${locationName}${pinClause}?`,
        answer: `Yes. ${locationName}, ${regionName}${pinClause} residents receive doorstep K2-EDTA blood or saliva kit collection within ${eta}, coordinated via ${nearestHub}${distanceNote}. Samples travel in 2–8°C stability-logged transport with end-to-end LIMS barcode tracking.`,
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
        heroSubtitle: `CAP/NABL-aligned 20,000+ gene DNA sequencing (Singleton, WES + mtDNA & CNV, Trio WES) with ${eta} cold-chain EDTA home collection in ${locationName}${pinClause}.`,
        intro: `${page.intro} Patients across ${locationName}${areaNote}${pinClause} are supported via ${nearestHub}${distanceNote} with transparent ₹${singletonPrice}–₹${trioPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${singletonPrice} for Singleton WES, ₹${extendedPrice} for WES + mtDNA & CNV, and ₹${trioPrice} for Trio WES. 24/7 home K2-EDTA blood collection arrives in ${eta} via ${nearestHub}${distanceNote}, with zero fasting required and dual MD ACMG-classified reports in 3–4 weeks.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} — Henotic Diagnostics`,
          caption: `CAP/NABL-aligned ${page.keyword} with ${eta} cold-chain EDTA pickup in ${locationName}, ${regionName}${pinClause}.`,
        },
        sections: [...page.sections, localSection],
        faqs: [...localFaqs, ...page.faqs],
      },
    };
  }

  if (regionName) {
    const regTitleCandidate = `${page.keyword} in ${regionName} | From ₹${singletonPrice}`;
    const metaTitle =
      regTitleCandidate.length <= 65
        ? regTitleCandidate
        : `WES Test in ${regionName} | From ₹${singletonPrice}`;
    const metaDescription = `Book CAP/NABL-aligned ${page.keyword} across ${regionName} from ₹${singletonPrice} (WES+mtDNA ₹${extendedPrice}, Trio ₹${trioPrice}). 24/7 cold-chain home EDTA pickup & MD sign-off.`;

    const regionSection = {
      heading: `${page.keyword} Coverage & Cold-Chain EDTA Logistics Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides barcoded 3–5 mL K2-EDTA home blood collection and saliva kits (${eta}) coordinated via ${nearestHub}.${corridorNote} Select your locality below for PIN-matched certified partner hubs, Haversine distance estimates, and instant appointment booking.`,
    };

    const regionFaqs = [
      {
        question: `What is the ${page.keyword} cost in ${regionName}?`,
        answer: `Across ${regionName}, Singleton WES (20,000+ genes) is ₹${singletonPrice}, WES + Mitochondrial DNA (mtDNA) & CNV is ₹${extendedPrice}, and Trio Whole Exome Sequencing (proband + mother + father) is ₹${trioPrice}, including 24/7 cold-chain home EDTA collection and ACMG/AMP 5-tier reporting.`,
      },
      {
        question: `Which neighbourhoods in ${regionName} have doorstep EDTA pickup for ${page.keyword}?`,
        answer: `Henotic Diagnostics offers 24/7 doorstep K2-EDTA blood draws (${eta}) across every locality in ${regionName}, dispatched via ${nearestHub} with 2–8°C stability-logged transit and dual MD Molecular Genetics & Pathology sign-off.`,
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
        heroSubtitle: `Access CAP/NABL-aligned 20,000+ gene ${page.keyword} across every locality in ${regionName}. Select your neighbourhood below for PIN-matched partner hubs & ₹${singletonPrice}–₹${trioPrice} panels.`,
        intro: `${page.intro} Every locality across ${regionName} receives 24/7 cold-chain EDTA doorstep phlebotomy (${eta}) coordinated via ${nearestHub}.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${singletonPrice} (WES + mtDNA & CNV ₹${extendedPrice}, Trio WES ₹${trioPrice}) at Henotic Diagnostics. 24/7 cold-chain K2-EDTA doorstep pickup (${eta}) serves all localities in ${regionName} via ${nearestHub}, delivering dual MD ACMG-classified reports in 3–4 weeks.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} — Henotic Diagnostics`,
          caption: `CAP/NABL-aligned ${page.keyword} serving all localities across ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [...regionFaqs, ...page.faqs],
      },
    };
  }

  return data;
}
