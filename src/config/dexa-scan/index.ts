import type {
  DexaLocationContext,
  DexaPageContent,
  DexaPageData,
  DexaPanel,
} from './types';
import { STATIC_DEXA_PANELS } from './panels';
import { DEXA_PAGES_A } from './pages-a';
import { DEXA_PAGES_B } from './pages-b';
import { DEXA_PAGES_C } from './pages-c';

export * from './types';
export * from './panels';
export { STATIC_DEXA_TRUST_CONTENT } from './trust';

/** Static fallback content for all 47 DEXA & Bone Health authority pages. */
export const STATIC_DEXA_PAGES: DexaPageContent[] = [
  ...DEXA_PAGES_A,
  ...DEXA_PAGES_B,
  ...DEXA_PAGES_C,
];

const PAGE_MAP = new Map(STATIC_DEXA_PAGES.map((p) => [p.slug, p]));

/** Legacy / existing canonical slugs in `bone-health` that also render the full DEXA suite. */
export const DEXA_LEGACY_SLUGS: string[] = ['dexa-bone-scan', 'osteoporosis-screening'];

const LEGACY_SET = new Set(DEXA_LEGACY_SLUGS);

/** Exact 45 newly requested DEXA & BMD authority keyword slugs. */
export const DEXA_AUTHORITY_SLUGS: string[] = STATIC_DEXA_PAGES
  .map((p) => p.slug)
  .filter((slug) => !LEGACY_SET.has(slug));

/** All 47 slugs routed to the DEXA authority suite across Tier 1, Tier 2 & Tier 3. */
export const DEXA_MULTI_TIER_SLUGS = new Set(STATIC_DEXA_PAGES.map((p) => p.slug));

/** O(1) check for exact 45 DEXA authority slugs. */
export function isDexaAuthoritySlug(slug: string): boolean {
  return DEXA_MULTI_TIER_SLUGS.has(slug) && !LEGACY_SET.has(slug);
}

/** O(1) check used across Tier 1, Tier 2, and Tier 3 service routes (covers all 47 slugs). */
export function isDexaService(slug: string): boolean {
  return DEXA_MULTI_TIER_SLUGS.has(slug);
}

/** Look up static DEXA page content for any of the 47 Bone Health & DEXA slugs. */
export function getStaticDexaPage(slug: string): DexaPageContent | undefined {
  return PAGE_MAP.get(slug);
}

/** Format rupee amount with Indian digit grouping (e.g. 4950 -> "4,950"). */
export function formatDexaINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/**
 * Order panels so the page's featured codes come first (in the given order)
 * followed by any remaining panels in their original order.
 */
export function orderDexaPanelsForPage(panels: DexaPanel[], featuredCodes: string[]): DexaPanel[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...panels].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return panels.indexOf(a) - panels.indexOf(b);
  });
}

/**
 * Resolve `{minPrice}`, `{threeSitePrice}`, `{wholeBodyPrice}`, `{maxPrice}`,
 * `{panelCount}`, and `{maxDiscount}` tokens from live panel data so tariffs
 * never drift when updated in Payload CMS.
 */
export function buildDexaTokenResolver(panels: DexaPanel[], featuredCodes: string[]) {
  const featured = panels.filter((p) => featuredCodes.includes(p.code));
  const pool = featured.length > 0 ? featured : panels;
  const byCode = new Map(panels.map((p) => [p.code, p]));
  const minPrice = pool.length ? Math.min(...pool.map((p) => p.offerPrice)) : 4500;
  const maxPrice = pool.length ? Math.max(...pool.map((p) => p.offerPrice)) : 6000;
  const threeSitePrice = byCode.get('DEXA-3SITE')?.offerPrice ?? 4950;
  const wholeBodyPrice = byCode.get('DEXA-WHOLE')?.offerPrice ?? 6000;
  const maxDiscountPct = pool.reduce((max, p) => {
    const pct = p.mrp > 0 ? Math.round(((p.mrp - p.offerPrice) / p.mrp) * 100) : 0;
    return Math.max(max, pct);
  }, 0);

  const tokens: Record<string, string> = {
    minPrice: formatDexaINR(minPrice),
    threeSitePrice: formatDexaINR(threeSitePrice),
    wholeBodyPrice: formatDexaINR(wholeBodyPrice),
    maxPrice: formatDexaINR(maxPrice),
    panelCount: String(panels.length || STATIC_DEXA_PANELS.length),
    maxDiscount: `${maxDiscountPct}%`,
  };

  return (text: string): string =>
    text.replace(
      /\{(minPrice|threeSitePrice|wholeBodyPrice|maxPrice|panelCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/** Apply token resolver to every user-facing string field of a DEXA page. */
export function resolveDexaPageTokens(
  page: DexaPageContent,
  resolve: (text: string) => string,
): DexaPageContent {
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
export function localizeDexaPageData(
  data: DexaPageData,
  locationContext?: DexaLocationContext,
): DexaPageData {
  if (!locationContext?.regionName && !locationContext?.locationName) {
    return data;
  }

  const { page, panels } = data;
  const minPrice = panels.length ? formatDexaINR(Math.min(...panels.map((p) => p.offerPrice))) : '4,500';
  const threeSitePrice = formatDexaINR(
    panels.find((p) => p.code === 'DEXA-3SITE')?.offerPrice ?? 4950,
  );
  const wholeBodyPrice = formatDexaINR(
    panels.find((p) => p.code === 'DEXA-WHOLE')?.offerPrice ?? 6000,
  );

  const regionName = locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Flagship (Sector 15, Kharghar)';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 4).join(', ');

  if (locationName && regionName) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const locTitle = `Best ${page.keyword} in ${locationName}, ${regionName} | From ₹${minPrice}`;
    const shortTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const locDesc = `Book ${page.keyword} in ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (3-Site ₹${threeSitePrice}). Painless open-table BMD, WHO T-Score & FRAX® via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} Access & Open-Table Appointments for ${locationName}${pinClause}`,
      body: `Patients from ${locationName}${areaNote} in ${regionName} schedule priority open-table ${page.keyword} appointments coordinated via ${nearestHub}. Every examination takes 10–15 minutes with zero fasting required, ultra-low X-ray exposure, and same-day MD Radiologist WhatsApp PDF and printed T-Score/Z-Score delivery.`,
    };

    const localFaq = {
      question: `Where can ${locationName}${pinClause} residents get a ${page.keyword} done today?`,
      answer: `${locationName}, ${regionName}${pinClause} patients access priority ${page.keyword} slots through ${nearestHub} (${minPrice === '4,500' ? '₹4,500 Single-Site, ₹4,950 3 Body Parts, ₹6,000 Whole Body' : `starting at ₹${minPrice}`}), open 24/7 with no fasting required and same-day digital PDF reporting.`,
    };

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle: locTitle.length <= 68 ? locTitle : shortTitle.length <= 68 ? shortTitle : `${page.keyword} in ${locationName} – Henotic`,
        metaDescription: locDesc,
        h1: `Best ${page.keyword} in ${locationName}, ${regionName}`,
        heroSubtitle: `Open-table Dual-Energy X-Ray bone densitometry & body composition serving ${locationName}, ${regionName}${pinClause}. No fasting, 15-min scan, and same-day MD Radiologist reports.`,
        intro: `${page.intro} Residents across ${locationName}${areaNote}${pinClause} receive priority scheduling via ${nearestHub} with transparent ₹${minPrice}–₹${wholeBodyPrice} tariffs.`,
        quickAnswer: `${page.keyword} for patients in ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (3 Body Parts ₹${threeSitePrice}, Whole Body ₹${wholeBodyPrice}) via ${nearestHub}. Open-table DEXA takes 10–15 minutes, needs zero fasting, and delivers same-day MD-verified WHO T-Score and FRAX® reports.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} at Henotic Diagnostics`,
          caption: `Calibrated open-table ${page.keyword} serving ${locationName}, ${regionName}${pinClause}.`,
        },
        sections: [...page.sections, localSection],
        faqs: [localFaq, ...page.faqs],
      },
    };
  }

  if (regionName) {
    const regTitle = `Best ${page.keyword} in ${regionName} | From ₹${minPrice}`;
    const regDesc = `Book ${page.keyword} across ${regionName} starting at ₹${minPrice} (3 Body Parts ₹${threeSitePrice}). NABL & AERB certified Spine, Hip, Forearm BMD & Body Fat scan with same-day PDF.`;

    const regionSection = {
      heading: `${page.keyword} Coverage Across ${regionName} Neighbourhoods`,
      body: `Serving patients across ${regionName} through ${nearestHub}, our open-table DEXA service eliminates hospital waitlists with transparent ₹4,500 Single-Site, ₹4,950 3 Body Parts, and ₹6,000 Whole Body packages plus instant same-day WhatsApp reports.`,
    };

    const regionFaq = {
      question: `What is the ${page.keyword} cost across ${regionName} centers?`,
      answer: `Across ${regionName}, Henotic Diagnostics offers transparent all-inclusive rates: ₹4,500 for Single-Site BMD, ₹4,950 for 3 Body Parts (Lumbar Spine, Hip & Forearm + FRAX®), and ₹6,000 for Whole Body DEXA & Body Composition.`,
    };

    return {
      ...data,
      locationContext,
      page: {
        ...page,
        metaTitle: regTitle.length <= 68 ? regTitle : `${page.keyword} in ${regionName} – Henotic`,
        metaDescription: regDesc,
        h1: `Best ${page.keyword} Centers in ${regionName}`,
        heroSubtitle: `Access NABL & AERB-aligned ${page.keyword} across every neighbourhood in ${regionName}. Select your area below for priority slot booking and transparent ₹${minPrice}–₹${wholeBodyPrice} packages.`,
        intro: `${page.intro} Patients across ${regionName} enjoy priority open-table scheduling via ${nearestHub} with same-day MD Radiologist sign-off.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (3 Body Parts ₹${threeSitePrice}, Whole Body ₹${wholeBodyPrice}) at Henotic Diagnostics. Open 24/7 with no fasting required, painless 15-minute Spine, Hip & Forearm scanning, and same-day verified WHO T-Score reports.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} Centers across ${regionName} – Henotic Diagnostics`,
          caption: `Certified open-table ${page.keyword} serving all neighbourhoods in ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [regionFaq, ...page.faqs],
      },
    };
  }

  return data;
}
