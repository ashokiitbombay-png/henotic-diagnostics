import type {
  DiagnosticLocationContext,
  DiagnosticPageContent,
  DiagnosticPageData,
} from './types';
import {
  ALL_DIAGNOSTIC_SERVICES,
  DIAGNOSTIC_IMAGES,
  FEATURED_DIAGNOSTIC_PACKAGES,
  toAbsoluteDiagnosticImageUrl,
} from './data';
import { STATIC_DIAGNOSTIC_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_DIAGNOSTIC_TRUST_CONTENT } from './trust';
export {
  DIAGNOSTIC_HERO_SERP_IMAGE,
  DIAGNOSTIC_CORE_PILLAR_LINKS,
  STATIC_DIAGNOSTIC_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_DIAGNOSTIC_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Diagnostic Services physical silo. */
export const DIAGNOSTIC_SILO_BASE_PATH = '/services/diagnostic-services';

/** Primary Diagnostic pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_DIAGNOSTIC_SLUG = 'diagnostic-center';

/** All 5 canonical non-cannibalizing Diagnostic Services clinical pillar slugs. */
export const DIAGNOSTIC_CORE_PILLAR_SLUGS: string[] = STATIC_DIAGNOSTIC_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(DIAGNOSTIC_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 9 old flat Diagnostic Services URLs (excluding `diagnostic-services` itself, which IS
 * the 200 OK Category Silo Hub) 301-redirect in 1 single hop to their canonical 4-level
 * `/services/diagnostic-services/[pillar]` destination.
 */
export const DIAGNOSTIC_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Primary Pillar (2) -> diagnostic-center
  'diagnostic-center': '/services/diagnostic-services/diagnostic-center',
  'medical-diagnostics': '/services/diagnostic-services/diagnostic-center',
  // Radiology Center (2) -> radiology-center
  'radiology-center': '/services/diagnostic-services/radiology-center',
  'radiology-services': '/services/diagnostic-services/radiology-center',
  // Medical Imaging Center (3) -> medical-imaging-center
  'medical-imaging-center': '/services/diagnostic-services/medical-imaging-center',
  'diagnostic-imaging': '/services/diagnostic-services/medical-imaging-center',
  'medical-imaging': '/services/diagnostic-services/medical-imaging-center',
  // Pathology Lab (1) -> pathology-lab
  'pathology-lab': '/services/diagnostic-services/pathology-lab',
  // Diagnostic Lab (1) -> diagnostic-lab
  'diagnostic-lab': '/services/diagnostic-services/diagnostic-lab',
};

/** Union of the hub slug, all 5 canonical pillars, and all 9 redirected legacy slugs (10 total). */
export const DIAGNOSTIC_MULTI_TIER_SLUGS = new Set<string>([
  'diagnostic-services',
  ...DIAGNOSTIC_CORE_PILLAR_SLUGS,
  ...Object.keys(DIAGNOSTIC_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(DIAGNOSTIC_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${DIAGNOSTIC_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 5 canonical Diagnostic silo pillar slugs. */
export function isDiagnosticPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Diagnostic pillar slugs. */
export function isDiagnosticAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Diagnostic silo slug. */
export function isDiagnosticSiloService(slug: string): boolean {
  return DIAGNOSTIC_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Diagnostic slug to its canonical clinical pillar slug. */
export function resolveCanonicalDiagnosticPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'diagnostic-services') return PRIMARY_DIAGNOSTIC_SLUG;
  return undefined;
}

/** Look up static Diagnostic page content for any canonical pillar or legacy slug. */
export function getDiagnosticPageBySlug(slug: string): DiagnosticPageContent | undefined {
  const canonical = resolveCanonicalDiagnosticPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 1999 -> "1,999"). */
export function formatDiagnosticINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderDiagnosticPackagesForPage<T extends { code: string }>(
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
export function buildDiagnosticTokenResolver(
  packages: Array<{ offerPrice: number; mrpPrice: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 1200;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpPrice > 0 ? Math.round(((p.mrpPrice - p.offerPrice) / p.mrpPrice) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatDiagnosticINR(minPrice),
    serviceCount: String(ALL_DIAGNOSTIC_SERVICES.length),
    packageCount: String(packages.length || FEATURED_DIAGNOSTIC_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Diagnostic Center metadata, H1, quick answer, hybrid
 * (24/7 home pickup + walk-in imaging hub) section, and FAQs for the 9 Regional
 * Macro-Hubs and all 349 canonical Maharashtra localities.
 * Strictly zero Pune Sion–Panvel leakage.
 */
export function localizeDiagnosticPageData(
  data: DiagnosticPageData,
  locationContext?: DiagnosticLocationContext,
): DiagnosticPageData {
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
  const slotWindow = locationContext.coldChainEta || 'Home pickup: 45–75 min · Imaging same day';
  const nearestHub =
    locationContext.nearestPartnerHub ||
    'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified hub)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  const placeLabel = locationName
    ? `${locationName}${pincode ? ` (${pincode})` : ''}`
    : regionName;
  const placeShort = locationName || regionName;

  const rawTitle = `Diagnostic Center in ${placeShort} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `Diagnostic Center in ${placeShort}`.slice(0, 65);

  const metaDescription = `Book NABL Diagnostic Center in ${placeLabel}: MRI, CT, Ultrasound, Doppler, Pathology Lab & 24/7 home blood pickup. ${slotWindow}.`;

  const h1 = `Diagnostic Center, Radiology & Pathology Lab in ${placeLabel}`;
  const heroSubtitle = `Unified multi-specialty diagnostics serving ${placeLabel} — nearest hub: ${nearestHub}${distanceNote}. 24/7 home blood pickup & walk-in imaging suites. ${slotWindow}.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}NABL, AERB & PCPNDT Diagnostic Center`;

  const quickAnswer = `Book Henotic Diagnostics Diagnostic Center in ${placeLabel} for 3.0T MRI, 128-slice CT, Ultrasound, Color Doppler, Automated Pathology, Preventive Health Checkups, and NGS Genomics starting from ₹150. Enjoy 24/7 doorstep blood pickup and walk-in imaging coordinated via ${nearestHub}${distanceNote} — ${slotWindow}.`;

  const intro = `Families and physicians in ${placeLabel} receive integrated radiology, pathology, cardiac, and genomic diagnostics coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby catchments served include ${neighborhoods}.` : ''
  }`;

  const localSection = {
    heading: `Hybrid Diagnostic Center & 24/7 Home Pickup for ${placeLabel}`,
    body: `Henotic Diagnostics combines 24/7 sterile doorstep blood collection (CBC, HbA1c, Thyroid, Lipid, LFT, KFT, Allergy IgE, NGS) with walk-in AERB/PCPNDT-compliant imaging suites (X-Ray, Ultrasound, Color Doppler, CT, MRI, PET-CT) serving ${placeLabel} via ${nearestHub}${distanceNote}.${corridorNote}${
      neighborhoods ? ` Covered micro-localities: ${neighborhoods}.` : ''
    }`,
  };

  const localFaq = {
    question: `Where is the nearest Henotic Diagnostic Center or home blood pickup near ${placeShort}${pincode ? ` (${pincode})` : ''}?`,
    answer: `Henotic Diagnostics serves ${placeLabel} via ${nearestHub}${distanceNote} with 24/7 home phlebotomy for blood/urine/NGS tests and same-day walk-in imaging slots for X-Ray, Ultrasound, Doppler, CT, and MRI. ${slotWindow}. Call 08879327184 directly to book.`,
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
        url: toAbsoluteDiagnosticImageUrl(page.primaryImage.url || DIAGNOSTIC_IMAGES.flagshipAtrium),
        alt: `Henotic Diagnostics flagship Diagnostic Center serving ${placeLabel}`,
        caption: `Integrated Diagnostic Center, Radiology & Pathology Lab near ${placeShort} (${nearestHub}).`,
      },
    },
  };
}
