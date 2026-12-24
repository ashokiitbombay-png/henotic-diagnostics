import type {
  BreastLocationContext,
  BreastPageContent,
  BreastPageData,
} from './types';
import {
  ALL_BREAST_SERVICES,
  BREAST_CARE_PACKAGES,
  BREAST_IMAGES,
  toAbsoluteBreastImageUrl,
} from './data';
import { STATIC_BREAST_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_BREAST_TRUST_CONTENT } from './trust';
export {
  BREAST_HERO_SERP_IMAGE,
  BREAST_CORE_PILLAR_LINKS,
  STATIC_BREAST_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_BREAST_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Breast Imaging physical silo. */
export const BREAST_SILO_BASE_PATH = '/services/breast-imaging';

/** Primary Breast Imaging pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_BREAST_SLUG = 'mammography';

/** All 5 canonical non-cannibalizing Breast Imaging clinical pillar slugs. */
export const BREAST_CORE_PILLAR_SLUGS: string[] = STATIC_BREAST_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(BREAST_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 9 flat Breast Imaging slugs 301-redirect in 1 single hop to their canonical
 * 4-level `/services/breast-imaging/[pillar]` destination.
 * NOTE: Bare `'breast-imaging'` is the L2 Category Silo Hub (200 OK) and MUST NOT be here.
 */
export const BREAST_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Primary Pillar (2) -> mammography
  mammography: '/services/breast-imaging/mammography',
  'digital-mammography': '/services/breast-imaging/mammography',
  // 3D Mammography / DBT (3) -> 3d-mammography
  '3d-mammography': '/services/breast-imaging/3d-mammography',
  'digital-breast-tomosynthesis': '/services/breast-imaging/3d-mammography',
  '3d-breast-imaging': '/services/breast-imaging/3d-mammography',
  // Sonomammography (1)
  sonomammography: '/services/breast-imaging/sonomammography',
  // Breast Cancer Screening (2)
  'breast-cancer-screening': '/services/breast-imaging/breast-cancer-screening',
  'breast-screening': '/services/breast-imaging/breast-cancer-screening',
  // Breast Diagnostics (1)
  'breast-diagnostics': '/services/breast-imaging/breast-diagnostics',
};

/** Union of hub slug, all 5 canonical pillars, and all 9 redirected legacy slugs. */
export const BREAST_MULTI_TIER_SLUGS = new Set<string>([
  'breast-imaging',
  ...BREAST_CORE_PILLAR_SLUGS,
  ...Object.keys(BREAST_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(BREAST_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${BREAST_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 5 canonical Breast Imaging silo pillar slugs. */
export function isBreastPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Breast Imaging pillar slugs. */
export function isBreastAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Breast Imaging silo slug. */
export function isBreastSiloService(slug: string): boolean {
  return BREAST_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Breast Imaging slug to its canonical clinical pillar slug. */
export function resolveCanonicalBreastPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'breast-imaging') return PRIMARY_BREAST_SLUG;
  return undefined;
}

/** Look up static Breast Imaging page content for any canonical pillar or legacy slug. */
export function getBreastPageBySlug(slug: string): BreastPageContent | undefined {
  const canonical = resolveCanonicalBreastPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 2499 -> "2,499"). */
export function formatBreastINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderBreastPackagesForPage<T extends { code: string }>(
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
export function buildBreastTokenResolver(
  packages: Array<{ offerPrice: number; mrpPrice: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 1699;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpPrice > 0 ? Math.round(((p.mrpPrice - p.offerPrice) / p.mrpPrice) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatBreastINR(minPrice),
    serviceCount: String(ALL_BREAST_SERVICES.length),
    packageCount: String(packages.length || BREAST_CARE_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Digital Mammography & Breast Imaging metadata, H1, quick answer,
 * in-center female-led suite section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities.
 * Strictly in-center (`collectionMode: 'center'`) and zero Pune Sion–Panvel leakage.
 */
export function localizeBreastPageData(
  data: BreastPageData,
  locationContext?: BreastLocationContext,
): BreastPageData {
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
    locationContext.coldChainEta || 'In-center female-led suite · Same-day BI-RADS PDF';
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

  const rawTitle = `Mammography in ${placeShort} | 3D DBT & Sono | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `Mammography in ${placeShort}`.slice(0, 65);

  const metaDescription = `Book AERB low-dose Digital Mammography, 3D DBT & Sonomammography in ${placeLabel}. 100% female-led private suites. ${slotWindow}.`;

  const h1 = `Digital Mammography, 3D DBT & Breast Imaging in ${placeLabel}`;
  const heroSubtitle = `100% female-led private Breast Imaging suites serving ${placeLabel} — nearest verified center: ${nearestHub}${distanceNote}. AERB low-dose FFDM, 3D Tomosynthesis & radiation-free Sonomammography.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}Female-Led AERB & ACR BI-RADS Suite`;

  const quickAnswer = `Book Digital Mammography (FFDM), 3D Tomosynthesis (DBT), and radiation-free Sonomammography near ${placeLabel} at Henotic Diagnostics starting from ₹1,699. All scans are performed strictly in-center by female technologists and interpreted by female MD Radiologists via ${nearestHub}${distanceNote}, with same-day ACR BI-RADS PDF reports.`;

  const intro = `Women across ${placeLabel} access dignified, female-led Mammography, 3D DBT, and Sonomammography coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby neighborhoods served include ${neighborhoods}.` : ''
  }`;

  const localSection = {
    heading: `In-Center Female-Led Mammography & Breast Suite near ${placeLabel}`,
    body: `Appointments for ${placeLabel} are scheduled strictly inside shielded AERB-compliant women’s breast imaging suites via ${nearestHub}${distanceNote}. Home collection is not offered for X-ray Mammography or 3D DBT; every exam includes curved-paddle comfort, female staff privacy, and official ACR BI-RADS reporting.${corridorNote}${
      neighborhoods ? ` Served catchments: ${neighborhoods}.` : ''
    }`,
  };

  const localFaq = {
    question: `Where can I book Digital Mammography or 3D DBT near ${placeShort}${pincode ? ` (${pincode})` : ''}?`,
    answer: `Henotic Diagnostics serves ${placeLabel} via ${nearestHub}${distanceNote} inside 100% female-led private suites. Mammography and 3D DBT are performed strictly in-center (no home visit). ${slotWindow}. Call 08879327184 directly to reserve a private morning slot.`,
  };

  return {
    ...data,
    locationContext,
    page: {
      ...page,
      metaTitle,
      metaDescription:
        metaDescription.length <= 175 ? metaDescription : metaDescription.slice(0, 172) + '...',
      h1,
      heroSubtitle,
      eyebrow,
      intro,
      quickAnswer,
      collectionMode: 'center',
      sections: [localSection, ...page.sections],
      faqs: [localFaq, ...page.faqs],
      primaryImage: {
        ...page.primaryImage,
        url: toAbsoluteBreastImageUrl(page.primaryImage.url || BREAST_IMAGES.heroMammography),
        alt: `Henotic Diagnostics female-led Digital Mammography & 3D DBT suite serving ${placeLabel}`,
        caption: `AERB low-dose Mammography & Sonomammography near ${placeShort} (${nearestHub}).`,
      },
    },
  };
}
