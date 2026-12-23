import type {
  LiquidBiopsyLocationContext,
  LiquidBiopsyPageContent,
  LiquidBiopsyPageData,
  LiquidBiopsyPanel,
} from './types';
import { STATIC_LIQUID_BIOPSY_PANELS } from './panels';
import { STATIC_LIQUID_BIOPSY_PAGES } from './pages';
import {
  LIQUID_BIOPSY_MACRO_REGIONS,
  getAllCanonicalLiquidBiopsyLocalities,
  getLiquidBiopsyMacroRegion,
  getLiquidBiopsyMacroRegionForLocality,
} from './regions';

export * from './types';
export * from './panels';
export * from './regions';
export * from './guides';
export { STATIC_LIQUID_BIOPSY_TRUST_CONTENT } from './trust';
export { STATIC_LIQUID_BIOPSY_PAGES } from './pages';

const PAGE_MAP = new Map(STATIC_LIQUID_BIOPSY_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Liquid Biopsy NGS & ctDNA physical silo. */
export const LIQUID_BIOPSY_SILO_BASE_PATH = '/services/liquid-biopsy';

/** Primary Liquid Biopsy pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_LIQUID_BIOPSY_SLUG = 'liquid-biopsy-ngs';

/** All 5 canonical non-cannibalizing Liquid Biopsy clinical pillar slugs. */
export const LIQUID_BIOPSY_CORE_PILLAR_SLUGS: string[] = STATIC_LIQUID_BIOPSY_PAGES.map(
  (p) => p.slug,
);

export const LIQUID_BIOPSY_PILLAR_SLUGS = LIQUID_BIOPSY_CORE_PILLAR_SLUGS;

const PILLAR_SET = new Set<string>(LIQUID_BIOPSY_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 16 old flat Liquid Biopsy URLs 301-redirect in 1 single hop to their canonical
 * 4-level `/services/liquid-biopsy/[pillar]` destination.
 */
export const LIQUID_BIOPSY_LEGACY_REDIRECT_MAP: Record<string, string> = {
  'liquid-biopsy-ngs': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-cost': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-price': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-blood-test': '/services/liquid-biopsy/targeted-liquid-biopsy-panel',
  'liquid-biopsy-for-cancer': '/services/liquid-biopsy/liquid-biopsy-for-cancer',
  'liquid-biopsy-testing-laboratory': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-near-me': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-diagnostic-services': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'advanced-liquid-biopsy-test': '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp',
  'liquid-biopsy-test-booking': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-cancer-test-price': '/services/liquid-biopsy/liquid-biopsy-for-cancer',
  'liquid-biopsy-sample-collection': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-centre': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-molecular-testing': '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp',
  'liquid-biopsy-lab-near-me': '/services/liquid-biopsy/liquid-biopsy-ngs',
};

/** Legacy synonym slugs (excluding the primary pillar & cancer-type pillar). */
export const LIQUID_BIOPSY_LEGACY_SLUGS: string[] = ['liquid-biopsy-ngs'];

/** All 16 legacy redirected slugs plus the hub and 3 new canonical pillars. */
export const LIQUID_BIOPSY_MULTI_TIER_SLUGS = new Set<string>([
  'liquid-biopsy',
  ...LIQUID_BIOPSY_CORE_PILLAR_SLUGS,
  ...Object.keys(LIQUID_BIOPSY_LEGACY_REDIRECT_MAP),
]);

/** Canonical 5 pillar slugs list (compatible with legacy callers). */
export const LIQUID_BIOPSY_AUTHORITY_SLUGS: string[] = [...LIQUID_BIOPSY_CORE_PILLAR_SLUGS];

/** Newly introduced non-primary pillar slugs. */
export const LIQUID_BIOPSY_NEW_AUTHORITY_SLUGS: string[] = LIQUID_BIOPSY_CORE_PILLAR_SLUGS.filter(
  (slug) => slug !== PRIMARY_LIQUID_BIOPSY_SLUG && slug !== 'liquid-biopsy-for-cancer',
);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = {
  'liquid-biopsy-blood-test': 'targeted-liquid-biopsy-panel',
  'advanced-liquid-biopsy-test': 'comprehensive-liquid-biopsy-cgp',
  'liquid-biopsy-molecular-testing': 'comprehensive-liquid-biopsy-cgp',
  'liquid-biopsy-for-cancer': 'liquid-biopsy-for-cancer',
  'liquid-biopsy-cancer-test-price': 'liquid-biopsy-for-cancer',
};

/** O(1) check for the 5 canonical Liquid Biopsy silo pillar slugs. */
export function isLiquidBiopsyPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Liquid Biopsy authority pillar slugs. */
export function isLiquidBiopsyAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for newly added Liquid Biopsy slugs. */
export function isNewLiquidBiopsyAuthoritySlug(slug: string): boolean {
  const s = slug.toLowerCase();
  return PILLAR_SET.has(s) && s !== PRIMARY_LIQUID_BIOPSY_SLUG && s !== 'liquid-biopsy-for-cancer';
}

/** O(1) check used across App Router routes & data helpers. */
export function isLiquidBiopsyService(slug: string): boolean {
  return LIQUID_BIOPSY_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Liquid Biopsy slug to its canonical clinical pillar slug. */
export function resolveCanonicalLiquidBiopsyPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s in LIQUID_BIOPSY_LEGACY_REDIRECT_MAP || s === 'liquid-biopsy') {
    return PRIMARY_LIQUID_BIOPSY_SLUG;
  }
  return undefined;
}

/** Look up static Liquid Biopsy page content for any canonical pillar or legacy alias. */
export function getLiquidBiopsyPageBySlug(slug: string): LiquidBiopsyPageContent | undefined {
  const canonical = resolveCanonicalLiquidBiopsyPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Legacy alias for getLiquidBiopsyPageBySlug. */
export function getStaticLiquidBiopsyPage(slug: string): LiquidBiopsyPageContent | undefined {
  return getLiquidBiopsyPageBySlug(slug);
}

/** Return all 5 canonical Liquid Biopsy clinical pillar pages. */
export function getAllLiquidBiopsyPages(): LiquidBiopsyPageContent[] {
  return STATIC_LIQUID_BIOPSY_PAGES;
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
export function buildLiquidBiopsyTokenResolver(
  panels: LiquidBiopsyPanel[],
  featuredCodes: string[],
) {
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
 * for the 9 Regional Macro-Hubs and all 349 canonical Maharashtra locality pages
 * at `/services/liquid-biopsy/liquid-biopsy-ngs/[locationSlug]`.
 *
 * Ensures Pune localities route through Pune Molecular Dispatch Hub with zero
 * `Sion–Panvel` references.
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
  const isPune =
    locationContext.regionSlug?.toLowerCase() === 'pune' ||
    locationContext.macroRegionSlug?.toLowerCase() === 'pune' ||
    regionName?.toLowerCase().includes('pune');
  const macroHub =
    (locationContext.macroRegionSlug && getLiquidBiopsyMacroRegion(locationContext.macroRegionSlug)) ||
    (isPune ? getLiquidBiopsyMacroRegion('pune') : undefined);

  const defaultHubName = isPune
    ? 'Henotic Diagnostics Pune & PCMC Molecular Dispatch Hub'
    : macroHub?.dispatchHubName || 'Henotic Diagnostics Molecular Hub (Sector 15, Kharghar)';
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
      ? 'Dedicated Pune & PCMC ambient cfDNA (18–25°C) home blood collection via Mumbai–Bengaluru Highway (NH 48), Paud Road, and Nagar Road.'
      : 'Barcoded ambient 18–25°C Streck/PAXgene tube dispatch to our Sector 15 Kharghar NGS cleanroom.');
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 4).join(', ');
  const targetLocSlug = locationContext.locationSlug || locationContext.regionSlug;
  const canonicalPath =
    locationContext.canonicalPath ||
    (targetLocSlug
      ? `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${targetLocSlug}`
      : `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}`);

  if (locationName && regionName && !locationContext.isMacroHub) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const locTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const shortTitle = `${page.keyword} – ${locationName} | ₹${minPrice}`;
    const locDesc = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (500+ CGP ₹${cgpPrice}). CAP/NABL-aligned ctDNA NGS with 24/7 ambient cfDNA pickup (${etaMinutes}) via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} 24/7 Ambient cfDNA Sample Collection in ${locationName}${pinClause}`,
      body: `Patients across ${locationName}${areaNote} in ${regionName} can schedule 24/7 doorstep ${page.keyword} blood draws (${etaMinutes}${distanceNote}) in validated Streck/PAXgene ambient tubes (18–25°C, never frozen) routed via ${nearestHub}. ${corridorNote} Targeted 50+ Gene NGS starts at ₹${minPrice}, ctDNA MRD Monitoring is ₹${mrdPrice}, and the 500+ Gene Pan-Cancer CGP Panel is ₹${cgpPrice}—delivered with dual MD Molecular Genetics & Pathology sign-off in 7–14 days.`,
    };

    const localFaq = {
      question: `Is 24/7 ambient cfDNA home blood collection available for ${page.keyword} in ${locationName}${pinClause}?`,
      answer: `Yes. ${locationName}, ${regionName}${pinClause} residents receive free 24/7 doorstep cfDNA phlebotomy (${etaMinutes}${distanceNote}) in temperature-controlled Streck/PAXgene tubes (18–25°C ambient, never frozen) coordinated via ${nearestHub}. Panels start at ₹${minPrice} (Targeted 50+ Genes) to ₹${cgpPrice} (500+ Gene CGP) with zero fasting required.`,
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
        heroSubtitle: `CAP/NABL-aligned ctDNA Next-Generation Sequencing (50+ to 500+ genes & MRD) with 24/7 ambient doorstep collection in ${locationName}, ${regionName}${pinClause}.`,
        intro: `${page.intro} Patients across ${locationName}${areaNote}${pinClause} receive 24/7 ambient Streck tube pickup via ${nearestHub} with transparent ₹${minPrice}–₹${cgpPrice} tariffs.`,
        quickAnswer: `${page.keyword} in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (MRD ₹${mrdPrice}, 500+ Gene CGP ₹${cgpPrice}) with 24/7 ambient cfDNA blood pickup (${etaMinutes}) via ${nearestHub}. No fasting is needed, samples travel at 18–25°C (never frozen), and MD-verified reports arrive in 7–14 days.`,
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
    const regDesc = `Book CAP/NABL-aligned ${page.keyword} across ${regionName} from ₹${minPrice} (500+ CGP ₹${cgpPrice}). Targeted 50+, Pan-Cancer CGP & ctDNA MRD with 24/7 ambient pickup (${etaMinutes}).`;

    const regionSection = {
      heading: `${page.keyword} Coverage & 24/7 Ambient cfDNA Pickup Across ${regionName}`,
      body: `Across all neighbourhoods in ${regionName}, Henotic Diagnostics provides barcoded 2 × 10 mL Streck/PAXgene doorstep sample collection (${etaMinutes}) coordinated via ${nearestHub}. ${corridorNote} Choose Targeted 50+ Gene NGS (₹${minPrice}), Minimal Residual Disease MRD (₹${mrdPrice}), or 500+ Gene Pan-Cancer CGP (₹${cgpPrice}).`,
    };

    const regionFaq = {
      question: `What is the ${page.keyword} cost & home cfDNA pickup availability in ${regionName}?`,
      answer: `Across ${regionName}, Henotic Diagnostics offers Targeted 50+ Gene Liquid Biopsy NGS at ₹${minPrice}, ctDNA MRD Monitoring at ₹${mrdPrice}, and 500+ Gene Pan-Cancer CGP at ₹${cgpPrice}—all including 24/7 ambient Streck tube home collection (${etaMinutes}) and dual MD Molecular Genetics & Pathology sign-off.`,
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
        h1: `${page.keyword} Centres & 24/7 Pickup in ${regionName}`,
        heroSubtitle: `Access CAP/NABL-aligned ctDNA ${page.keyword} across every neighbourhood in ${regionName}. Select your locality below for PIN-matched partner hubs & ₹${minPrice}–₹${cgpPrice} panels.`,
        intro: `${page.intro} Patients across ${regionName} receive 24/7 ambient cfDNA phlebotomy coordinated via ${nearestHub} with 7–14 day dual MD reporting.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (MRD ₹${mrdPrice}, 500+ Gene CGP ₹${cgpPrice}) at Henotic Diagnostics. 24/7 ambient Streck tube doorstep pickup (${etaMinutes}) covers every locality in ${regionName} with zero fasting and FDA/NCCN therapy matching in 7–14 days.`,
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

/** Build a summary descriptor of the Liquid Biopsy 4-level silo for sitemaps/APIs. */
export function getLiquidBiopsySiloSummary() {
  return {
    basePath: LIQUID_BIOPSY_SILO_BASE_PATH,
    primaryPillar: PRIMARY_LIQUID_BIOPSY_SLUG,
    pillarCount: LIQUID_BIOPSY_CORE_PILLAR_SLUGS.length,
    macroRegionCount: LIQUID_BIOPSY_MACRO_REGIONS.length,
    canonicalLocalityCount: getAllCanonicalLiquidBiopsyLocalities().length,
    legacyRedirectCount: Object.keys(LIQUID_BIOPSY_LEGACY_REDIRECT_MAP).length,
    resolveMacroRegionForLocality: getLiquidBiopsyMacroRegionForLocality,
  };
}
