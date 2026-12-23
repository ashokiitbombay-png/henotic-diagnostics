import type {
  DexaLocationContext,
  DexaPageContent,
  DexaPageData,
  DexaPanel,
} from './types';
import { STATIC_DEXA_PANELS } from './panels';
import { STATIC_DEXA_PAGES } from './pages';

export * from './types';
export * from './panels';
export * from './regions';
export * from './guides';
export { STATIC_DEXA_TRUST_CONTENT } from './trust';
export { STATIC_DEXA_PAGES } from './pages';

const PAGE_MAP = new Map(STATIC_DEXA_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Bone Health & DEXA physical silo. */
export const DEXA_SILO_BASE_PATH = '/services/bone-health';

/** Primary DEXA pillar slug that owns the 9 macro-hubs & 349 canonical locality nodes. */
export const PRIMARY_DEXA_SLUG = 'dexa-bone-scan';

/** All 5 canonical non-cannibalizing DEXA clinical pillar slugs. */
export const DEXA_PILLAR_SLUGS: string[] = STATIC_DEXA_PAGES.map((p) => p.slug);

export const DEXA_PILLAR_SET = new Set<string>(DEXA_PILLAR_SLUGS);

/** Legacy canonical slugs preserved for helper compatibility. */
export const DEXA_LEGACY_SLUGS: string[] = ['dexa-bone-scan', 'osteoporosis-screening'];

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 47 old flat DEXA/BMD/DXA/Osteoporosis URLs 301-redirect in 1 single hop
 * to their canonical 4-level `/services/bone-health/[pillar]` destination.
 */
export const DEXA_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // General DEXA, BMD, cost, price & near-me slugs (34) -> primary pillar
  'dexa-bone-scan': '/services/bone-health/dexa-bone-scan',
  'bone-density-test': '/services/bone-health/dexa-bone-scan',
  'bmd-test': '/services/bone-health/dexa-bone-scan',
  'dexa-scan': '/services/bone-health/dexa-bone-scan',
  'bone-mineral-density-test': '/services/bone-health/dexa-bone-scan',
  'bone-density-scan': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-near-me': '/services/bone-health/dexa-bone-scan',
  'dexa-near-me': '/services/bone-health/dexa-bone-scan',
  'dxa-near-me': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-price': '/services/bone-health/dexa-bone-scan',
  'bone-density-test-cost': '/services/bone-health/dexa-bone-scan',
  'bone-density-test-price': '/services/bone-health/dexa-bone-scan',
  'bmd-test-price': '/services/bone-health/dexa-bone-scan',
  'bmd-test-cost': '/services/bone-health/dexa-bone-scan',
  'bone-mineral-density-test-price': '/services/bone-health/dexa-bone-scan',
  'bone-mineral-density-test-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-test-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-test-price': '/services/bone-health/dexa-bone-scan',
  'cost-of-dexa': '/services/bone-health/dexa-bone-scan',
  'cost-of-dxa-scan': '/services/bone-health/dexa-bone-scan',
  'dxa-cost': '/services/bone-health/dexa-bone-scan',
  'bone-densitometry-test-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-test': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-test': '/services/bone-health/dexa-bone-scan',
  'bone-densitometry-test': '/services/bone-health/dexa-bone-scan',
  'dexa-bone-density': '/services/bone-health/dexa-bone-scan',
  'dxa-bone-density': '/services/bone-health/dexa-bone-scan',
  'bmd-dexa-scan': '/services/bone-health/dexa-bone-scan',
  'bmd-dexa': '/services/bone-health/dexa-bone-scan',
  'bmd-dxa': '/services/bone-health/dexa-bone-scan',
  'dexa-bone-densitometry': '/services/bone-health/dexa-bone-scan',
  'bone-density-exam': '/services/bone-health/dexa-bone-scan',
  'bone-scan-test': '/services/bone-health/dexa-bone-scan',
  // Body fat & visceral fat slugs (6) -> dexa-scan-body-fat pillar
  'dexa-scan-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-scan-for-visceral-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-test-for-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-scan-and-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dxa-body-fat': '/services/bone-health/dexa-scan-body-fat',
  // Osteoporosis slugs (7) -> osteoporosis-screening pillar
  'osteoporosis-screening': '/services/bone-health/osteoporosis-screening',
  'dexa-scan-osteoporosis': '/services/bone-health/osteoporosis-screening',
  'dexa-for-osteoporosis': '/services/bone-health/osteoporosis-screening',
  'dexa-test-for-osteoporosis': '/services/bone-health/osteoporosis-screening',
  'osteoporosis-on-dexa-scan': '/services/bone-health/osteoporosis-screening',
  'osteoporosis-dxa-scan': '/services/bone-health/osteoporosis-screening',
  'dxa-scan-osteoporosis': '/services/bone-health/osteoporosis-screening',
};

/** Legacy synonym set retained for helper compatibility. */
export const DEXA_SYNONYM_SLUGS = new Set(
  Object.keys(DEXA_LEGACY_REDIRECT_MAP).filter((s) => !DEXA_PILLAR_SET.has(s)),
);

/** Canonical 5 pillar slugs list (compatible with legacy callers). */
export const DEXA_AUTHORITY_SLUGS: string[] = [...DEXA_PILLAR_SLUGS];

/** All slugs recognized by DEXA data/service helpers. */
export const DEXA_MULTI_TIER_SLUGS = new Set<string>([
  ...DEXA_PILLAR_SLUGS,
  ...Object.keys(DEXA_LEGACY_REDIRECT_MAP),
  'bone-health',
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = {
  'dexa-scan-body-fat': 'dexa-scan-body-fat',
  'dexa-body-fat': 'dexa-scan-body-fat',
  'dexa-scan-for-visceral-fat': 'dexa-scan-body-fat',
  'dexa-test-for-body-fat': 'dexa-scan-body-fat',
  'dexa-scan-and-body-fat': 'dexa-scan-body-fat',
  'dxa-body-fat': 'dexa-scan-body-fat',
  'osteoporosis-screening': 'osteoporosis-screening',
  'dexa-scan-osteoporosis': 'osteoporosis-screening',
  'dexa-for-osteoporosis': 'osteoporosis-screening',
  'dexa-test-for-osteoporosis': 'osteoporosis-screening',
  'osteoporosis-on-dexa-scan': 'osteoporosis-screening',
  'osteoporosis-dxa-scan': 'osteoporosis-screening',
  'dxa-scan-osteoporosis': 'osteoporosis-screening',
};

/** O(1) check for the 5 canonical DEXA silo pillar slugs. */
export function isDexaPillarSlug(slug: string): boolean {
  return DEXA_PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical DEXA authority pillar slugs. */
export function isDexaAuthoritySlug(slug: string): boolean {
  return DEXA_PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check used across App Router routes & data helpers. */
export function isDexaService(slug: string): boolean {
  return DEXA_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves a canonical or legacy DEXA slug to its canonical clinical pillar slug. */
export function resolveCanonicalDexaPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (DEXA_PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s in DEXA_LEGACY_REDIRECT_MAP || s === 'bone-health') return PRIMARY_DEXA_SLUG;
  return undefined;
}

/** Look up static DEXA page content for any canonical pillar or legacy alias. */
export function getStaticDexaPage(slug: string): DexaPageContent | undefined {
  const canonical = resolveCanonicalDexaPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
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
 * Dynamically localize DEXA metadata, H1, quick answer, IN-CENTER open-table scanner
 * access section, and FAQs for the 9 Regional Macro-Hubs and all 349 canonical
 * Maharashtra localities.
 *
 * NOTE: DEXA is strictly an IN-CENTER imaging procedure (zero home-collection claims).
 */
export function localizeDexaPageData(
  data: DexaPageData,
  locationContext?: DexaLocationContext,
): DexaPageData {
  if (!locationContext?.regionName && !locationContext?.locationName && !locationContext?.macroRegionName) {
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

  const regionName = locationContext.macroRegionName || locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const slotWindow = locationContext.coldChainEta || 'Same-day 15-min slot';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Flagship (Sector 15, Kharghar)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified DEXA scanner hub)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  if (locationName && regionName) {
    const pinClause = pincode ? ` (PIN ${pincode})` : '';
    const areaNote = neighborhoods ? ` including ${neighborhoods}` : '';
    const candidateTitle = `${page.keyword} in ${locationName} | From ₹${minPrice}`;
    const shortTitle = `DEXA Scan – ${locationName} | From ₹${minPrice}`;
    const metaTitle =
      candidateTitle.length <= 65
        ? candidateTitle
        : shortTitle.length <= 65
        ? shortTitle
        : `DEXA Bone Scan in ${locationName} | ₹${minPrice}`;
    const metaDescription = `Book in-center open-table ${page.keyword} for ${locationName}, ${regionName}${pinClause} from ₹${minPrice} (3-Site ₹${threeSitePrice}). Zero fasting, 15-min scan via ${nearestHub}.`;

    const localSection = {
      heading: `${page.keyword} In-Center Scanner Access & Slot Booking for ${locationName}${pinClause}`,
      body: `Patients from ${locationName}${areaNote} in ${regionName} schedule priority in-center open-table ${page.keyword} appointments (${slotWindow}) via ${nearestHub}${distanceNote}.${corridorNote} Because Dual-Energy X-Ray Absorptiometry requires a stationary, AERB-calibrated scanner, scans are performed strictly in-center—taking just 10–15 minutes with zero fasting (pause calcium tablets 24h prior) and same-day MD Radiologist WhatsApp PDF and printed reports.`,
    };

    const localFaqs = [
      {
        question: `What is the ${page.keyword} cost for ${locationName}, ${regionName}${pinClause} residents?`,
        answer: `For ${locationName}${pinClause} patients, Henotic Diagnostics offers transparent all-inclusive in-center rates: ₹${minPrice} for Single-Site BMD, ₹${threeSitePrice} for 3 Body Parts (Lumbar Spine, Dual Hip & Forearm + FRAX®), and ₹${wholeBodyPrice} for Whole Body DEXA with Body Fat & Visceral Fat (VAT) analysis.`,
      },
      {
        question: `Where can ${locationName}${pinClause} residents get an open-table ${page.keyword} done today?`,
        answer: `${locationName}, ${regionName}${pinClause} patients book priority in-center ${page.keyword} slots (${slotWindow}) through ${nearestHub}${distanceNote}. No fasting is required, radiation is ultra-low (less than a chest X-ray), and MD-verified T-Score/Z-Score reports arrive the same day.`,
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
        heroSubtitle: `Open-table in-center Dual-Energy X-Ray bone densitometry & body composition serving ${locationName}, ${regionName}${pinClause}. No fasting, 15-min scan (${slotWindow}) & same-day MD Radiologist PDFs.`,
        intro: `${page.intro} Patients from ${locationName}${areaNote}${pinClause} receive priority in-center scheduling via ${nearestHub}${distanceNote} with transparent ₹${minPrice}–₹${wholeBodyPrice} tariffs.`,
        quickAnswer: `${page.keyword} for ${locationName}, ${regionName}${pinClause} starts at ₹${minPrice} (3 Body Parts ₹${threeSitePrice} · Whole Body ₹${wholeBodyPrice}) as an in-center open-table scan via ${nearestHub}${distanceNote}. Completed in 10–15 minutes with zero fasting and ultra-low X-ray dose, verified WHO T-Score and FRAX® reports arrive the same day.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} in ${locationName}, ${regionName} — Henotic Diagnostics`,
          caption: `Calibrated open-table in-center ${page.keyword} serving ${locationName}, ${regionName}${pinClause}.`,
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
        : `DEXA Bone Scan in ${regionName} | From ₹${minPrice}`;
    const metaDescription = `Book NABL & AERB-aligned in-center ${page.keyword} across ${regionName} from ₹${minPrice} (3-Site ₹${threeSitePrice}). Spine, Hip, Forearm BMD & Body Fat scan with same-day PDF.`;

    const regionSection = {
      heading: `${page.keyword} In-Center Coverage Across ${regionName}`,
      body: `Across every locality in ${regionName}, Henotic Diagnostics coordinates priority in-center open-table DEXA Bone Densitometry (${slotWindow}) via ${nearestHub}.${corridorNote} Select your neighbourhood below for PIN-matched certified DEXA partner centers, Haversine distance estimates, and instant slot booking.`,
    };

    const regionFaqs = [
      {
        question: `What is the ${page.keyword} cost across ${regionName} centers?`,
        answer: `Across ${regionName}, Henotic Diagnostics offers transparent all-inclusive in-center rates: ₹${minPrice} for Single-Site BMD, ₹${threeSitePrice} for 3 Body Parts (Lumbar Spine, Hip & Forearm + FRAX®), and ₹${wholeBodyPrice} for Whole Body DEXA & Body Composition.`,
      },
      {
        question: `Is a home visit available or is ${page.keyword} done in-center in ${regionName}?`,
        answer: `DEXA scanning requires a stationary, AERB-calibrated Dual-Energy X-Ray Absorptiometry machine and is performed strictly in-center across ${regionName} via ${nearestHub}. Each appointment takes only 10–15 minutes with zero fasting and same-day verified PDF reports.`,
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
        heroSubtitle: `Access NABL & AERB-aligned in-center open-table ${page.keyword} across every locality in ${regionName}. Select your neighbourhood below for PIN-matched partner centers & ₹${minPrice}–₹${wholeBodyPrice} packages.`,
        intro: `${page.intro} Every locality across ${regionName} receives priority in-center slot booking (${slotWindow}) coordinated via ${nearestHub}.`,
        quickAnswer: `${page.keyword} across ${regionName} starts at ₹${minPrice} (3 Body Parts ₹${threeSitePrice} · Whole Body ₹${wholeBodyPrice}) at Henotic Diagnostics. Performed in-center on a calibrated open-table DXA scanner via ${nearestHub}, each 10–15 minute scan requires zero fasting and delivers same-day MD-verified WHO T-Score and FRAX® reports.`,
        primaryImage: {
          ...page.primaryImage,
          alt: `${page.keyword} across ${regionName} — Henotic Diagnostics`,
          caption: `NABL & AERB-aligned open-table ${page.keyword} serving all localities across ${regionName}.`,
        },
        sections: [...page.sections, regionSection],
        faqs: [...regionFaqs, ...page.faqs],
      },
    };
  }

  return data;
}
