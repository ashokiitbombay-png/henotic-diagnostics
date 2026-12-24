import type {
  PathologyLocationContext,
  PathologyPageContent,
  PathologyPageData,
} from './types';
import {
  ALL_PATHOLOGY_SERVICES,
  FEATURED_LAB_PACKAGES,
  PATHOLOGY_IMAGES,
  toAbsolutePathologyImageUrl,
} from './data';
import { STATIC_PATHOLOGY_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_PATHOLOGY_TRUST_CONTENT } from './trust';
export {
  PATHOLOGY_HERO_SERP_IMAGE,
  PATHOLOGY_CORE_PILLAR_LINKS,
  STATIC_PATHOLOGY_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_PATHOLOGY_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Pathology & Lab Tests physical silo. */
export const PATHOLOGY_SILO_BASE_PATH = '/services/pathology-lab-tests';

/** Primary Pathology pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_PATHOLOGY_SLUG = 'blood-test';

/** All 11 canonical non-cannibalizing Pathology & Lab Tests clinical pillar slugs. */
export const PATHOLOGY_CORE_PILLAR_SLUGS: string[] = STATIC_PATHOLOGY_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(PATHOLOGY_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 24 flat Pathology & Lab Tests slugs 301-redirect in 1 single hop to their canonical
 * 4-level `/services/pathology-lab-tests/[pillar]` destination.
 */
export const PATHOLOGY_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Primary Pillar (4) -> blood-test
  'blood-test': '/services/pathology-lab-tests/blood-test',
  'lab-test': '/services/pathology-lab-tests/blood-test',
  'pathology-test': '/services/pathology-lab-tests/blood-test',
  'home-blood-collection': '/services/pathology-lab-tests/blood-test',
  // CBC (1)
  'cbc-test': '/services/pathology-lab-tests/cbc-test',
  // Lipid (1)
  'lipid-profile': '/services/pathology-lab-tests/lipid-profile',
  // Thyroid (2)
  'thyroid-test': '/services/pathology-lab-tests/thyroid-test',
  'thyroid-profile': '/services/pathology-lab-tests/thyroid-test',
  // Liver (1)
  'liver-function-test': '/services/pathology-lab-tests/liver-function-test',
  // Kidney (1)
  'kidney-function-test': '/services/pathology-lab-tests/kidney-function-test',
  // Diabetes / HbA1c (2)
  'hba1c-test': '/services/pathology-lab-tests/hba1c-test',
  'diabetes-test': '/services/pathology-lab-tests/hba1c-test',
  // Vitamins & Iron (3)
  'vitamin-d-test': '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
  'vitamin-b12-test': '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
  'iron-profile': '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
  // Urine & Stool Microscopy (2)
  'urine-test': '/services/pathology-lab-tests/urine-stool-microscopy-test',
  'stool-test': '/services/pathology-lab-tests/urine-stool-microscopy-test',
  // Hormone & Tumor Markers (2)
  'hormone-test': '/services/pathology-lab-tests/hormone-tumor-marker-test',
  'tumor-marker-test': '/services/pathology-lab-tests/hormone-tumor-marker-test',
  // Fever & Infection (5)
  'infection-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'covid-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'dengue-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'malaria-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'typhoid-test': '/services/pathology-lab-tests/fever-infection-blood-test',
};

/** Union of hub slug, all 11 canonical pillars, and all 24 redirected legacy slugs. */
export const PATHOLOGY_MULTI_TIER_SLUGS = new Set<string>([
  'pathology-lab-tests',
  ...PATHOLOGY_CORE_PILLAR_SLUGS,
  ...Object.keys(PATHOLOGY_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(PATHOLOGY_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${PATHOLOGY_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 11 canonical Pathology silo pillar slugs. */
export function isPathologyPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Pathology pillar slugs. */
export function isPathologyAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Pathology silo slug. */
export function isPathologySiloService(slug: string): boolean {
  return PATHOLOGY_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Pathology slug to its canonical clinical pillar slug. */
export function resolveCanonicalPathologyPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'pathology-lab-tests') return PRIMARY_PATHOLOGY_SLUG;
  return undefined;
}

/** Look up static Pathology page content for any canonical pillar or legacy slug. */
export function getPathologyPageBySlug(slug: string): PathologyPageContent | undefined {
  const canonical = resolveCanonicalPathologyPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 1499 -> "1,499"). */
export function formatPathologyINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderPathologyPackagesForPage<T extends { code: string }>(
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
export function buildPathologyTokenResolver(
  packages: Array<{ offerPrice: number; mrpPrice: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 1299;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpPrice > 0 ? Math.round(((p.mrpPrice - p.offerPrice) / p.mrpPrice) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatPathologyINR(minPrice),
    serviceCount: String(ALL_PATHOLOGY_SERVICES.length),
    packageCount: String(packages.length || FEATURED_LAB_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Blood Test & Pathology Lab metadata, H1, quick answer,
 * cold-chain home collection section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities.
 * Strictly zero Pune Sion–Panvel leakage.
 */
export function localizePathologyPageData(
  data: PathologyPageData,
  locationContext?: PathologyLocationContext,
): PathologyPageData {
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
  const slotWindow = locationContext.coldChainEta || 'Home pickup: 30–60 min · Reports same day';
  const nearestHub =
    locationContext.nearestPartnerHub ||
    'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified lab)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  const placeLabel = locationName
    ? `${locationName}${pincode ? ` (${pincode})` : ''}`
    : regionName;
  const placeShort = locationName || regionName;

  const rawTitle = `Blood Test & Lab in ${placeShort} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `Blood Test in ${placeShort}`.slice(0, 65);

  const metaDescription = `Book NABL Blood Test & Lab Test in ${placeLabel}: CBC, Lipid, Thyroid, LFT, KFT, HbA1c, Vitamins & Fever Panels. ${slotWindow}.`;

  const h1 = `Blood Test, Pathology Lab & Home Collection in ${placeLabel}`;
  const heroSubtitle = `NABL/ISO 15189 blood testing serving ${placeLabel} — nearest lab hub: ${nearestHub}${distanceNote}. 24/7 sterile home blood pickup & walk-in labs. ${slotWindow}.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}NABL & ISO 15189 Pathology Lab`;

  const quickAnswer = `Book NABL/ISO 15189 Blood Test and Pathology Lab tests in ${placeLabel} at Henotic Diagnostics starting from ₹180 — covering CBC, Lipid Profile, Thyroid, LFT, KFT, HbA1c, Vitamin D/B12, Iron, Urine/Stool, Hormones & STAT Fever Panels. Enjoy 24/7 cold-chain doorstep collection via ${nearestHub}${distanceNote} — ${slotWindow}.`;

  const intro = `Residents and physicians in ${placeLabel} receive barcode-tracked automated pathology testing coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby catchments served include ${neighborhoods}.` : ''
  }`;

  const localSection = {
    heading: `24/7 Cold-Chain Home Blood Collection & Walk-In Lab in ${placeLabel}`,
    body: `Certified Henotic Diagnostics phlebotomists serve ${placeLabel} with single-use sterile vacutainers, bedside 2D barcode LIMS labeling, and 2–8°C cold-chain transport routed to ${nearestHub}${distanceNote}.${corridorNote}${
      neighborhoods ? ` Covered micro-localities: ${neighborhoods}.` : ''
    }`,
  };

  const localFaq = {
    question: `How do I book Home Blood Collection or a walk-in Blood Test in ${placeShort}${pincode ? ` (${pincode})` : ''}?`,
    answer: `Henotic Diagnostics serves ${placeLabel} via ${nearestHub}${distanceNote} with 24/7 doorstep blood pickup and walk-in NABL lab access. ${slotWindow}. Routine reports arrive in 4–8 hours on WhatsApp; acute fever panels in 2–4 hours STAT. Call 08879327184 directly.`,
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
      sections: [localSection, ...page.sections],
      faqs: [localFaq, ...page.faqs],
      primaryImage: {
        ...page.primaryImage,
        url: toAbsolutePathologyImageUrl(page.primaryImage.url || PATHOLOGY_IMAGES.homePhlebotomy),
        alt: `Henotic Diagnostics sterile Blood Test & Home Collection serving ${placeLabel}`,
        caption: `NABL/ISO 15189 Blood Test & Home Collection near ${placeShort} (${nearestHub}).`,
      },
    },
  };
}
