import type { PetCtLocationContext, PetCtPageContent, PetCtPageData } from './types';
import { PET_CT_SCAN_CATALOG } from './catalog';
import { PET_CT_IMAGES, toAbsolutePetCtImageUrl } from './data';
import { STATIC_PET_CT_PAGES } from './pages';

export * from './types';
export * from './catalog';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_PET_CT_TRUST_CONTENT } from './trust';
export {
  PET_CT_HERO_SERP_IMAGE,
  PET_CT_CORE_PILLAR_LINKS,
  STATIC_PET_CT_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_PET_CT_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 5-level PET CT & Nuclear Medicine physical silo. */
export const PET_CT_SILO_BASE_PATH = '/services/pet-ct-scans';

/** Primary PET-CT pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_PET_CT_SLUG = 'pet-ct';

/** All 28 canonical non-cannibalizing PET CT & Nuclear Medicine clinical pillar slugs. */
export const PET_CT_CORE_PILLAR_SLUGS: string[] = STATIC_PET_CT_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(PET_CT_CORE_PILLAR_SLUGS);

/** Alias variant slugs inside `/services/pet-ct-scans/[alias]` that 301 to their canonical pillar. */
export const PET_CT_VARIANT_ALIAS_REDIRECT_MAP: Record<string, string> = {
  'pet-scan': `${PET_CT_SILO_BASE_PATH}/pet-ct`,
  'whole-body-pet-scan': `${PET_CT_SILO_BASE_PATH}/whole-body-pet-ct`,
  'ec-renal-scan': `${PET_CT_SILO_BASE_PATH}/ec-scan`,
  'bone-scintigraphy': `${PET_CT_SILO_BASE_PATH}/bone-scan`,
  'thyroid-scintigraphy': `${PET_CT_SILO_BASE_PATH}/thyroid-scan`,
  'fapi-pet-scan': `${PET_CT_SILO_BASE_PATH}/fapi-pet-ct`,
  'dota-pet-scan': `${PET_CT_SILO_BASE_PATH}/dota-pet-ct`,
  'dopa-scan': `${PET_CT_SILO_BASE_PATH}/dopa-pet-ct`,
};

/**
 * Legacy flat `/services/[slug]` redirect map consolidating all 28 canonical pillars
 * + 8 alias slugs = 36 URLs into the 5-level `/services/pet-ct-scans/[pillar]` silo.
 * NOTE: Bare `'pet-ct-scans'` is the L2 Category Silo Hub (200 OK) and MUST NOT be here.
 */
export const PET_CT_LEGACY_REDIRECT_MAP: Record<string, string> = {
  ...Object.fromEntries(PET_CT_CORE_PILLAR_SLUGS.map((s) => [s, `${PET_CT_SILO_BASE_PATH}/${s}`])),
  ...PET_CT_VARIANT_ALIAS_REDIRECT_MAP,
};

/** Union of hub slug, all 28 canonical pillars, and all 8 redirected alias slugs. */
export const PET_CT_MULTI_TIER_SLUGS = new Set<string>([
  'pet-ct-scans',
  ...PET_CT_CORE_PILLAR_SLUGS,
  ...Object.keys(PET_CT_VARIANT_ALIAS_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(PET_CT_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${PET_CT_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 28 canonical PET-CT silo pillar slugs. */
export function isPetCtPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy PET-CT silo slug. */
export function isPetCtSiloService(slug: string): boolean {
  return PET_CT_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy PET-CT slug to its canonical clinical pillar slug. */
export function resolveCanonicalPetCtPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'pet-ct-scans') return PRIMARY_PET_CT_SLUG;
  return undefined;
}

/** Look up static PET-CT page content for any canonical pillar or legacy slug. */
export function getPetCtPageBySlug(slug: string): PetCtPageContent | undefined {
  const canonical = resolveCanonicalPetCtPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Lightweight token resolver for live Payload tariff/count substitutions. */
export function buildPetCtTokenResolver(catalog: Array<{ price: number }> = PET_CT_SCAN_CATALOG) {
  const minPrice = catalog.length ? Math.min(...catalog.map((c) => c.price)) : 5500;
  const maxPrice = catalog.length ? Math.max(...catalog.map((c) => c.price)) : 45000;
  const tokens: Record<string, string> = {
    minPrice: new Intl.NumberFormat('en-IN').format(minPrice),
    maxPrice: new Intl.NumberFormat('en-IN').format(maxPrice),
    scanCount: String(catalog.length || PET_CT_SCAN_CATALOG.length),
  };
  return (text: string): string =>
    text.replace(/\{(minPrice|maxPrice|scanCount)\}/g, (_, key: string) => tokens[key] ?? '');
}

/**
 * Dynamically localize PET CT & Nuclear Medicine metadata, H1, quick answer,
 * 3-image SERP captions/alts, in-center suite section, and FAQs for the 9 Macro-Hubs
 * and all 349 canonical Maharashtra localities/sectors/landmarks.
 * Strictly in-center (`collectionMode: 'center'`) and zero Pune Sion–Panvel leakage.
 */
export function localizePetCtPageData(
  data: PetCtPageData,
  locationContext?: PetCtLocationContext,
): PetCtPageData {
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
    locationContext.coldChainEta || 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report';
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
  const priceLabel = page.startingPriceLabel || 'From ₹18,000';

  const rawTitle = `${activeKeyword} in ${placeShort} — ${priceLabel} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `${activeKeyword} in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book ${activeKeyword} in ${placeLabel} (${priceLabel}). Digital ToF PET-CT & AERB-aligned Nuclear Medicine suites, dual-MD reporting. ${slotWindow}.`;

  const h1 = `${activeKeyword} in ${placeLabel} — Rates & Booking`;
  const heroSubtitle = `AERB-aligned ${activeKeyword} serving ${placeLabel} — nearest verified center: ${nearestHub}${distanceNote}. 63 verified PET-CT & Gamma SPECT protocols with 24–48 hr MD reporting.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}Digital ToF PET-CT · Nuclear Medicine`;

  const quickAnswer = `Book ${activeKeyword} near ${placeLabel} at Henotic Diagnostics (${priceLabel}). Scans are performed strictly in-center via ${nearestHub}${distanceNote}, with private lead-shielded uptake suites, ALARA tracer dosing, and dual-specialist MD PDF + DICOM reporting within 24–48 hours.`;

  const intro = `Patients across ${placeLabel} access ${activeKeyword} coordinated through ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby sectors and neighborhoods covered include ${neighborhoods}.` : ''
  }`;

  const localizedImageUrl = toAbsolutePetCtImageUrl(page.primaryImage.url || PET_CT_IMAGES.tofSuite);

  const localizedSerpGallery: PetCtPageContent['serpGallery'] = [
    {
      ...page.serpGallery[0],
      alt: `${page.serpGallery[0].alt} serving ${placeLabel}`,
      caption: `${activeKeyword} serving ${placeLabel} — ${page.serpGallery[0].caption}`,
    },
    {
      ...page.serpGallery[1],
      alt: `${page.serpGallery[1].alt} near ${placeShort}`,
      caption: `Private shielded uptake suites for ${placeShort} patients — ${page.serpGallery[1].caption}`,
    },
    {
      ...page.serpGallery[2],
      alt: `${page.serpGallery[2].alt} for ${placeShort}`,
      caption: `Dual-MD reporting for ${placeLabel} — ${page.serpGallery[2].caption}`,
    },
  ];

  const localizedSections = [
    {
      heading: `Local ${activeKeyword} Access in ${placeShort}`,
      body: `Dedicated morning and midday radiotracer batches serve ${placeLabel} through ${nearestHub}${distanceNote}.${corridorNote} Fasting rules depend on the prescribed tracer (4–6 hr fast for 18F-FDG; zero strict fast for plain PSMA, DOTANOC, FAPI, or DTPA/Bone scans).`,
    },
    ...page.sections,
  ];

  const localizedFaqs = [
    {
      question: `Where is the nearest ${activeKeyword} center serving ${placeShort}?`,
      answer: `Patients in ${placeLabel} are served via ${nearestHub}${distanceNote}. All PET-CT and Nuclear Medicine Gamma SPECT examinations are performed strictly in-center inside AERB-aligned radiation-shielded suites.`,
    },
    {
      question: `What is the starting cost of ${activeKeyword} in ${placeShort}?`,
      answer: `${activeKeyword} starts at ${priceLabel} for patients in ${placeLabel}. All 63 official PET-CT (₹18,000–₹45,000) and Gamma SPECT (₹5,500–₹10,500) rates are displayed transparently above.`,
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
        alt: `${activeKeyword} suite serving ${placeLabel}`,
      },
      serpGallery: localizedSerpGallery,
      sections: localizedSections,
      faqs: localizedFaqs,
    },
  };
}
