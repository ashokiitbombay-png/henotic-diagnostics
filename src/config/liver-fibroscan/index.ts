import type {
  LiverLocationContext,
  LiverPageContent,
  LiverPageData,
} from './types';
import {
  LIVER_CATALOG_MAX_PRICE,
  LIVER_CATALOG_MIN_PRICE,
  LIVER_FIBROSCAN_CATALOG,
  LIVER_SLUG_PRIMARY_ITEM,
} from './catalog';
import { LIVER_IMAGES, toAbsoluteLiverImageUrl } from './data';
import {
  LIVER_FIBROSIS_SUBHUB_CONTENT,
  STATIC_LIVER_FIBROSCAN_PAGES,
} from './pages';

export * from './types';
export * from './catalog';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_LIVER_TRUST_CONTENT } from './trust';
export {
  LIVER_CORE_PILLAR_LINKS,
  LIVER_FIBROSIS_SUBHUB_CONTENT,
  STATIC_LIVER_FIBROSCAN_PAGES,
} from './pages';

const PAGE_MAP = new Map<string, LiverPageContent>(
  STATIC_LIVER_FIBROSCAN_PAGES.map((p) => [p.slug, p]),
);

/** L2 Category Hub path. */
export const LIVER_HEALTH_HUB_PATH = '/services/liver-health';

/** Base URL path of the nested Liver Fibrosis Assessment & FibroScan® physical silo (L2.5). */
export const LIVER_SILO_BASE_PATH = '/services/liver-health/liver-fibrosis-assessment';

/** Primary L3 pillar slug owning all 9 Macro-Hubs & 349 canonical localities in XML sitemap. */
export const PRIMARY_LIVER_SLUG = 'liver-fibroscan';

/** All 10 canonical non-cannibalizing L3 Liver & FibroScan® pillar slugs. */
export const LIVER_CORE_PILLAR_SLUGS: string[] = STATIC_LIVER_FIBROSCAN_PAGES.map(
  (p) => p.slug,
);

const PILLAR_SET = new Set<string>(LIVER_CORE_PILLAR_SLUGS);

/**
 * Legacy, synonym & shorthand slugs redirecting 1-hop 301 to their canonical pillar
 * under `/services/liver-health/liver-fibrosis-assessment/`.
 */
export const LIVER_VARIANT_ALIAS_REDIRECT_MAP: Record<string, string> = {
  fibroscan: `${LIVER_SILO_BASE_PATH}/liver-fibroscan`,
  'fibroscan-test': `${LIVER_SILO_BASE_PATH}/liver-fibroscan`,
  'hepatic-elastography': `${LIVER_SILO_BASE_PATH}/liver-elastography`,
  'liver-fibrosis-assessment': LIVER_SILO_BASE_PATH,
  vcte: `${LIVER_SILO_BASE_PATH}/liver-elastography`,
  'cap-test': `${LIVER_SILO_BASE_PATH}/fatty-liver-assessment`,
  'masld-assessment': `${LIVER_SILO_BASE_PATH}/fatty-liver-assessment`,
  'nafld-scan': `${LIVER_SILO_BASE_PATH}/fatty-liver-scan`,
  'spleen-stiffness': `${LIVER_SILO_BASE_PATH}/cirrhosis-screening`,
  'cacld-screening': `${LIVER_SILO_BASE_PATH}/cirrhosis-screening`,
};

const ALIAS_TO_PILLAR: Record<string, string> = {
  fibroscan: 'liver-fibroscan',
  'fibroscan-test': 'liver-fibroscan',
  'liver-fibroscan': 'liver-fibroscan',
  'hepatic-elastography': 'liver-elastography',
  vcte: 'liver-elastography',
  'cap-test': 'fatty-liver-assessment',
  'masld-assessment': 'fatty-liver-assessment',
  'nafld-scan': 'fatty-liver-scan',
  'spleen-stiffness': 'cirrhosis-screening',
  'cacld-screening': 'cirrhosis-screening',
};

/** O(1) check for the 10 canonical L3 Liver & FibroScan® pillar slugs. */
export function isLiverPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** Check if slug is any Liver & FibroScan® pillar, sub-hub, or known alias. */
export function isAnyLiverSlug(slug: string): boolean {
  const s = slug.toLowerCase();
  return s === 'liver-fibrosis-assessment' || PILLAR_SET.has(s) || s in ALIAS_TO_PILLAR;
}

/** Resolves any canonical or alias slug to its canonical L3 pillar slug. */
export function resolveCanonicalLiverPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in ALIAS_TO_PILLAR) return ALIAS_TO_PILLAR[s];
  if (s === 'liver-fibrosis-assessment') return PRIMARY_LIVER_SLUG;
  return undefined;
}

/** Look up static L3 pillar or L2.5 sub-hub page content. */
export function getLiverPageBySlug(slug: string): LiverPageContent | undefined {
  const clean = slug.toLowerCase();
  if (clean === 'liver-fibrosis-assessment') return LIVER_FIBROSIS_SUBHUB_CONTENT;
  const canonical = resolveCanonicalLiverPillarSlug(clean);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Return pricing metadata shape for PartnerCenters & Schema.org offers. */
export function getLiverPricingForSlug(slug: string) {
  const clean = slug.toLowerCase();
  const canonical =
    clean === 'liver-fibrosis-assessment'
      ? clean
      : (resolveCanonicalLiverPillarSlug(clean) ?? PRIMARY_LIVER_SLUG);
  const item =
    LIVER_SLUG_PRIMARY_ITEM.get(canonical) ??
    LIVER_SLUG_PRIMARY_ITEM.get(PRIMARY_LIVER_SLUG)!;
  return {
    serviceSlug: canonical,
    serviceName: item?.shortLabel ?? 'Liver FibroScan®',
    henoticPrice: item?.price ?? 7500,
    marketPrice: item?.mrp ?? 10500,
    savings: item?.discountPct ?? 29,
    currency: 'INR' as const,
    category: 'Liver & FibroScan®',
  };
}

/** Format Indian Rupees for localized strings. */
export function formatLiverInr(amount: number): string {
  return new Intl.NumberFormat('en-IN').format(amount);
}

/**
 * Dynamically localize Liver & FibroScan® metadata, H1, quick answer,
 * 3-image SERP captions/alts, local hub section, and FAQs for all 9 Macro-Hubs
 * and 349 canonical Maharashtra localities/sectors/landmarks.
 * Strictly zero Pune Sion–Panvel corridor leakage.
 */
export function localizeLiverPageData(
  data: LiverPageData,
  locationContext?: LiverLocationContext,
): LiverPageData {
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
    locationContext.coldChainEta || '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF';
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
  const activeKeyword = page.keyword;
  const priceLabel = page.startingPriceLabel || `From ₹${formatLiverInr(LIVER_CATALOG_MIN_PRICE)}`;

  const rawTitle = `${activeKeyword} in ${placeShort} — ${priceLabel} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65
      ? rawTitle
      : `${activeKeyword} in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book ${activeKeyword} in ${placeLabel} (${priceLabel}). Painless VCTE (kPa) + CAP™ fatty liver scan, XL & 100 Hz SSM probes. ${slotWindow}.`.slice(
    0,
    158,
  );

  const h1 = `${activeKeyword} in ${placeLabel}`;
  const heroSubtitle = `Painless ${activeKeyword} serving ${placeLabel} — nearest verified hub: ${nearestHub}${distanceNote}. 107 transparent protocols (₹${formatLiverInr(LIVER_CATALOG_MIN_PRICE)}–₹${formatLiverInr(LIVER_CATALOG_MAX_PRICE)}) with ~2 hr MD-signed PDF.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}Liver & FibroScan® · Zero Biopsy`;

  const quickAnswer = `Book ${activeKeyword} near ${placeLabel} via Henotic Diagnostics (${priceLabel}). Scans are performed in-center through ${nearestHub}${distanceNote} using calibrated S, M, XL & 100 Hz Spleen SSM probes, ≥10 valid shots, IQR/median ≤30% gating, and ~2 hr WhatsApp PDF delivery.`;

  const intro = `Patients across ${placeLabel} access painless ${activeKeyword} coordinated through ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby sectors and neighborhoods covered include ${neighborhoods}.` : ''
  }`;

  const localizedImageUrl = toAbsoluteLiverImageUrl(
    page.primaryImage.url || LIVER_IMAGES.facilitySuite,
  );

  const localizedSerpGallery: LiverPageContent['serpGallery'] = [
    {
      ...page.serpGallery[0],
      alt: `${page.serpGallery[0].alt} serving ${placeLabel}`,
      caption: `${activeKeyword} serving ${placeLabel} — ${page.serpGallery[0].caption}`,
    },
    {
      ...page.serpGallery[1],
      alt: `${page.serpGallery[1].alt} near ${placeShort}`,
      caption: `Calibrated probes for ${placeShort} patients — ${page.serpGallery[1].caption}`,
    },
    {
      ...page.serpGallery[2],
      alt: `${page.serpGallery[2].alt} for ${placeShort}`,
      caption: `Same-day reporting for ${placeLabel} — ${page.serpGallery[2].caption}`,
    },
  ];

  const localizedSections = [
    {
      heading: `Local ${activeKeyword} Access in ${placeShort}`,
      body: `Patients in ${placeLabel} are served through ${nearestHub}${distanceNote}.${corridorNote} Fast lightly for 3 hours (3–4 hrs for 100 Hz Spleen SSM; plain water allowed), bring prior LFT or ultrasound reports, and receive MD-signed PDF reports within ~2 hours.`,
    },
    ...page.sections,
  ];

  const localizedFaqs = [
    {
      question: `Where is the nearest ${activeKeyword} center serving ${placeShort}?`,
      answer: `Patients in ${placeLabel} are coordinated through ${nearestHub}${distanceNote} and verified PIN-matched partner imaging centers listed below.`,
    },
    {
      question: `What is the starting cost of ${activeKeyword} in ${placeShort}?`,
      answer: `${activeKeyword} starts at ${priceLabel} for patients in ${placeLabel}. All ${LIVER_FIBROSCAN_CATALOG.length} verified Liver & FibroScan® tariffs (₹${formatLiverInr(LIVER_CATALOG_MIN_PRICE)}–₹${formatLiverInr(LIVER_CATALOG_MAX_PRICE)}) are published transparently above.`,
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
