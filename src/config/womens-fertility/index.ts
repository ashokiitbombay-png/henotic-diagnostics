import type {
  FertilityLocationContext,
  FertilityPageContent,
  FertilityPageData,
} from './types';
import {
  ALL_FERTILITY_SERVICES,
  FERTILITY_CARE_PACKAGES,
  FERTILITY_IMAGES,
  toAbsoluteFertilityImageUrl,
} from './data';
import { STATIC_FERTILITY_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_FERTILITY_TRUST_CONTENT } from './trust';
export {
  FERTILITY_HERO_SERP_IMAGE,
  FERTILITY_CORE_PILLAR_LINKS,
  STATIC_FERTILITY_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_FERTILITY_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Women's Health & Fertility physical silo. */
export const FERTILITY_SILO_BASE_PATH = '/services/womens-fertility';

/** Primary Fertility pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_FERTILITY_SLUG = 'follicular-study';

/** All 6 canonical non-cannibalizing Women's Health & Fertility clinical pillar slugs. */
export const FERTILITY_CORE_PILLAR_SLUGS: string[] = STATIC_FERTILITY_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(FERTILITY_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 11 flat Women's Health & Fertility slugs 301-redirect in 1 single hop to their
 * canonical 4-level `/services/womens-fertility/[pillar]` destination.
 * NOTE: Bare `'womens-fertility'` is the L2 Category Silo Hub (200 OK) and MUST NOT be here.
 */
export const FERTILITY_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Primary Pillar (4) -> follicular-study
  'follicular-study': '/services/womens-fertility/follicular-study',
  'ovulation-study': '/services/womens-fertility/follicular-study',
  'ovulation-monitoring': '/services/womens-fertility/follicular-study',
  'fertility-monitoring': '/services/womens-fertility/follicular-study',
  // Baseline Fertility Scan (3) -> fertility-scan
  'fertility-scan': '/services/womens-fertility/fertility-scan',
  'fertility-assessment': '/services/womens-fertility/fertility-scan',
  'pelvic-scan-for-fertility': '/services/womens-fertility/fertility-scan',
  // Gynecology Ultrasound (1)
  'gynecology-ultrasound': '/services/womens-fertility/gynecology-ultrasound',
  // Reproductive Health Screening (1)
  'reproductive-health-screening': '/services/womens-fertility/reproductive-health-screening',
  // HSG Test (1)
  'hsg-test': '/services/womens-fertility/hsg-test',
  // SSG Test (1)
  'ssg-test': '/services/womens-fertility/ssg-test',
};

/** Legacy alias variant slugs inside `/services/womens-fertility/[alias]` that 301 to their canonical pillar. */
export const FERTILITY_VARIANT_ALIAS_REDIRECT_MAP: Record<string, string> = {
  'ovulation-study': '/services/womens-fertility/follicular-study',
  'ovulation-monitoring': '/services/womens-fertility/follicular-study',
  'fertility-monitoring': '/services/womens-fertility/follicular-study',
  'fertility-assessment': '/services/womens-fertility/fertility-scan',
  'pelvic-scan-for-fertility': '/services/womens-fertility/fertility-scan',
};

/** Union of hub slug, all 6 canonical pillars, and all 11 redirected legacy slugs. */
export const FERTILITY_MULTI_TIER_SLUGS = new Set<string>([
  'womens-fertility',
  ...FERTILITY_CORE_PILLAR_SLUGS,
  ...Object.keys(FERTILITY_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(FERTILITY_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${FERTILITY_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 6 canonical Women's Health & Fertility silo pillar slugs. */
export function isFertilityPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Women's Health & Fertility pillar slugs. */
export function isFertilityAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Women's Health & Fertility silo slug. */
export function isFertilitySiloService(slug: string): boolean {
  return FERTILITY_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Women's Health & Fertility slug to its canonical clinical pillar slug. */
export function resolveCanonicalFertilityPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'womens-fertility') return PRIMARY_FERTILITY_SLUG;
  return undefined;
}

/** Look up static Women's Health & Fertility page content for any canonical pillar or legacy slug. */
export function getFertilityPageBySlug(slug: string): FertilityPageContent | undefined {
  const canonical = resolveCanonicalFertilityPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 2499 -> "2,499"). */
export function formatFertilityINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderFertilityPackagesForPage<T extends { code: string }>(
  packages: T[],
  featuredCodes: string[],
): T[] {
  const rank = new Map(featuredCodes.map((code, i) => [code, i]));
  return [...packages].sort((a, b) => {
    const ra = rank.has(a.code) ? (rank.get(a.code) as number) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return packages.indexOf(a) - packages.indexOf(b);
  });
}

/** Lightweight token resolver for live Payload tariff/count substitutions. */
export function buildFertilityTokenResolver(
  packages: Array<{ offerPrice: number; mrpPrice: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 2499;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpPrice > 0 ? Math.round(((p.mrpPrice - p.offerPrice) / p.mrpPrice) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatFertilityINR(minPrice),
    serviceCount: String(ALL_FERTILITY_SERVICES.length),
    packageCount: String(packages.length || FERTILITY_CARE_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Follicular Study & Women's Fertility metadata, H1, quick answer,
 * in-center female-led suite section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities.
 * Strictly in-center (`collectionMode: 'center'`) and zero Pune Sion–Panvel leakage.
 */
export function localizeFertilityPageData(
  data: FertilityPageData,
  locationContext?: FertilityLocationContext,
): FertilityPageData {
  if (
    !locationContext?.regionName &&
    !locationContext?.locationName &&
    !locationContext?.macroRegionName
  ) {
    return data;
  }

  const { page } = data;
  const regionName = locationContext.macroRegionName || locationContext.regionName;
  const locationName = locationContext.locationName;
  const pincode = locationContext.pincode;
  const slotWindow =
    locationContext.coldChainEta || 'In-center female-led suite · 15–30 min PDF relay';
  const nearestHub =
    locationContext.nearestPartnerHub ||
    'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified suite)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  const placeLabel = locationName
    ? `${locationName}${pincode ? ` (${pincode})` : ''}`
    : regionName;
  const placeShort = locationName || regionName;

  const rawTitle = `Follicular Study in ${placeShort} | Fertility & SSG | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `Follicular Study in ${placeShort}`.slice(0, 65);

  const metaDescription = `Book female-led Follicular Study, Ovulation Monitoring, Fertility Scan, HSG & SSG in ${placeLabel}. ${slotWindow}.`;

  const h1 = `Follicular Study & Fertility Scans in ${placeLabel}`;
  const heroSubtitle = `100% female-led private Women's Health & Fertility suites serving ${placeLabel} — nearest verified center: ${nearestHub}${distanceNote}. Serial Follicular Tracking, AFC + AMH, Gynecology USG, HSG & radiation-free SSG.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}Female-Led PCPNDT & AERB Suite`;

  const quickAnswer = `Book a radiation-free Follicular Study, Ovulation Monitoring, Baseline Fertility Scan, or Day 7–10 HSG/SSG near ${placeLabel} at Henotic Diagnostics starting from ₹700/visit (₹2,499 full cycle pack). All scans are performed strictly in-center by female MD Radiologists via ${nearestHub}${distanceNote}, with 15–30 min WhatsApp relay to your gynecologist or IVF clinic.`;

  const intro = `Women and couples across ${placeLabel} access dignified, female-led Follicular Tracking, AFC Fertility Assessments, Gynecology Ultrasound, and Day 7–10 HSG/SSG coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby neighborhoods served include ${neighborhoods}.` : ''
  }`;

  const localizedImageUrl = toAbsoluteFertilityImageUrl(
    page.primaryImage.url || FERTILITY_IMAGES.heroTvsSuite,
  );

  const localizedSections = [
    {
      heading: `Local Access & Private Suite Logistics in ${placeShort}`,
      body: `Dedicated morning slots (7:30–9:30 AM) serve ${placeLabel} through ${nearestHub}${distanceNote}.${corridorNote} Expect express 15–20 minute repeat follicular visits, same-visit AMH/hormone blood draw options, and encrypted WhatsApp PDF relay straight to your gynecologist or IVF clinic.`,
    },
    ...page.sections,
  ];

  const localizedFaqs = [
    {
      question: `Where is the nearest Follicular Study & Fertility Scan center serving ${placeShort}?`,
      answer: `Patients in ${placeLabel} are served via ${nearestHub}${distanceNote}. TVS follicular tracking, pelvic ultrasound, HSG, and SSG are performed strictly in-center inside 100% female-led private suites with priority morning slots.`,
    },
    {
      question: `How fast are Follicular Study reports shared with IVF clinics from ${placeShort}?`,
      answer: `Cumulative multi-visit follicle growth tables, endometrial Grade-A measurements, and Doppler stills are dispatched via WhatsApp and email within 15–30 minutes after completion.`,
    },
    ...page.faqs.slice(0, 4),
  ];

  return {
    ...data,
    locationContext,
    page: {
      ...page,
      metaTitle,
      metaDescription,
      h1,
      heroSubtitle,
      eyebrow,
      intro,
      quickAnswer,
      primaryImage: {
        ...page.primaryImage,
        url: localizedImageUrl,
        alt: `Female-led Follicular Study and Fertility Scan suite serving ${placeLabel}`,
      },
      sections: localizedSections,
      faqs: localizedFaqs,
    },
  };
}
