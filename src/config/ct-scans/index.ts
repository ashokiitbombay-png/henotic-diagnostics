import type { CtLocationContext, CtPageContent, CtPageData } from './types';
import { CT_SCAN_CATALOG } from './catalog';
import { CT_IMAGES, toAbsoluteCtImageUrl } from './data';
import { STATIC_CT_PAGES } from './pages';

export * from './types';
export * from './catalog';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_CT_TRUST_CONTENT } from './trust';
export {
  CT_HERO_SERP_IMAGE,
  CT_CORE_PILLAR_LINKS,
  STATIC_CT_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_CT_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 5-level CT Scan Services physical silo. */
export const CT_SILO_BASE_PATH = '/services/ct-scans';

/** Primary CT pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_CT_SLUG = 'ct-scan';

/** All 27 canonical non-cannibalizing CT Scan clinical pillar slugs. */
export const CT_CORE_PILLAR_SLUGS: string[] = STATIC_CT_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(CT_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map consolidating all 29 user-listed
 * CT Scan URLs + `ct-head` into the 27 canonical 5-level pillars.
 * NOTE: Bare `'ct-scans'` is the L2 Category Silo Hub (200 OK) and MUST NOT be here.
 */
export const CT_LEGACY_REDIRECT_MAP: Record<string, string> = {
  ...Object.fromEntries(CT_CORE_PILLAR_SLUGS.map((s) => [s, `${CT_SILO_BASE_PATH}/${s}`])),
  // 3 aliases -> canonical pillars
  'brain-ct-scan': `${CT_SILO_BASE_PATH}/ct-brain`,
  'ct-coronary-angiography': `${CT_SILO_BASE_PATH}/coronary-ct-angiography`,
  'ct-head': `${CT_SILO_BASE_PATH}/ct-brain`,
};

/** Alias variant slugs inside `/services/ct-scans/[alias]` that 301 to their canonical pillar. */
export const CT_VARIANT_ALIAS_REDIRECT_MAP: Record<string, string> = {
  'brain-ct-scan': `${CT_SILO_BASE_PATH}/ct-brain`,
  'ct-coronary-angiography': `${CT_SILO_BASE_PATH}/coronary-ct-angiography`,
  'ct-head': `${CT_SILO_BASE_PATH}/ct-brain`,
};

/** Union of hub slug, all 27 canonical pillars, and all 3 redirected alias slugs. */
export const CT_MULTI_TIER_SLUGS = new Set<string>([
  'ct-scans',
  ...CT_CORE_PILLAR_SLUGS,
  ...Object.keys(CT_VARIANT_ALIAS_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(CT_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${CT_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 27 canonical CT silo pillar slugs. */
export function isCtPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy CT silo slug. */
export function isCtSiloService(slug: string): boolean {
  return CT_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy CT slug to its canonical clinical pillar slug. */
export function resolveCanonicalCtPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'ct-scans') return PRIMARY_CT_SLUG;
  return undefined;
}

/** Look up static CT page content for any canonical pillar or legacy slug. */
export function getCtPageBySlug(slug: string): CtPageContent | undefined {
  const canonical = resolveCanonicalCtPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Lightweight token resolver for live Payload tariff/count substitutions. */
export function buildCtTokenResolver(catalog: Array<{ price: number }> = CT_SCAN_CATALOG) {
  const minPlain = 2500;
  const maxPrice = catalog.length ? Math.max(...catalog.map((c) => c.price)) : 26000;
  const tokens: Record<string, string> = {
    minPlain: new Intl.NumberFormat('en-IN').format(minPlain),
    maxPrice: new Intl.NumberFormat('en-IN').format(maxPrice),
    scanCount: String(catalog.length || CT_SCAN_CATALOG.length),
  };
  return (text: string): string =>
    text.replace(/\{(minPlain|maxPrice|scanCount)\}/g, (_, key: string) => tokens[key] ?? '');
}

/**
 * Dynamically localize 128-Slice CT Scan metadata, H1, quick answer,
 * in-center suite section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities/sectors/landmarks.
 * Strictly in-center (`collectionMode: 'center'`) and zero Pune Sion–Panvel leakage.
 */
export function localizeCtPageData(
  data: CtPageData,
  locationContext?: CtLocationContext,
): CtPageData {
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
    locationContext.coldChainEta || '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF';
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
  const activeKeyword = page.keyword;
  const priceLabel = page.startingPriceLabel || 'From ₹2,500';

  const rawTitle = `${activeKeyword} in ${placeShort} — ${priceLabel} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `${activeKeyword} in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book 128-slice low-dose ${activeKeyword} in ${placeLabel} (${priceLabel}). Open wide-ring gantry, ALARA dose safety & FRCR/MD radiologist reporting. ${slotWindow}.`;

  const h1 = `${activeKeyword} in ${placeLabel} — 128-Slice MDCT Rates & Booking`;
  const heroSubtitle = `AERB-aligned 128-slice low-dose ${activeKeyword} serving ${placeLabel} — nearest verified center: ${nearestHub}${distanceNote}. 89 official NCCT, CECT, HRCT & 3D CT protocols with same-day digital DICOM films.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}128-Slice MDCT · ALARA Low-Dose`;

  const quickAnswer = `Book a 128-slice low-dose ${activeKeyword} near ${placeLabel} at Henotic Diagnostics (${priceLabel}). Examinations are performed strictly in-center via ${nearestHub}${distanceNote}, with open-ring comfort, ACR 2024 contrast screening when indicated, and same-day 3D DICOM & MD radiologist PDF reporting.`;

  const intro = `Patients across ${placeLabel} access rapid 128-slice ${activeKeyword} imaging coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby sectors and neighborhoods covered include ${neighborhoods}.` : ''
  }`;

  const localizedImageUrl = toAbsoluteCtImageUrl(
    page.primaryImage.url || CT_IMAGES.heroWideBanner,
  );

  const localizedSections = [
    {
      heading: `Local 128-Slice ${activeKeyword} Access in ${placeShort}`,
      body: `Dedicated morning, afternoon, and evening MDCT slots serve ${placeLabel} through ${nearestHub}${distanceNote}.${corridorNote} Plain CT protocols require zero fasting; contrast studies verify Serum Creatinine/eGFR and allergy history prior to entering the lead-shielded suite.`,
    },
    ...page.sections,
  ];

  const localizedFaqs = [
    {
      question: `Where is the nearest 128-slice ${activeKeyword} center serving ${placeShort}?`,
      answer: `Patients in ${placeLabel} are served via ${nearestHub}${distanceNote}. All CT examinations are performed strictly in-center inside AERB-aligned radiation-shielded 128-slice MDCT suites.`,
    },
    {
      question: `What is the starting cost of ${activeKeyword} in ${placeShort}?`,
      answer: `${activeKeyword} starts at ${priceLabel} for patients in ${placeLabel}. All 89 official Plain (NCCT), Contrast (CECT), HRCT, Angiography, and 3D CT rates are listed transparently in the tariff directory above.`,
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
        alt: `128-slice low-dose ${activeKeyword} suite serving ${placeLabel}`,
      },
      sections: localizedSections,
      faqs: localizedFaqs,
    },
  };
}
