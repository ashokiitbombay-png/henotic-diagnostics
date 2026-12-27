import type {
  InterventionalLocationContext,
  InterventionalPageContent,
  InterventionalPageData,
} from './types';
import { INTERVENTIONAL_CARDIOLOGY_CATALOG, INTERVENTIONAL_SLUG_PRIMARY_ITEM } from './catalog';
import { INTERVENTIONAL_IMAGES, toAbsoluteInterventionalImageUrl } from './data';
import { STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES } from './pages';

export * from './types';
export * from './catalog';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_INTERVENTIONAL_TRUST_CONTENT } from './trust';
export {
  INTERVENTIONAL_HERO_SERP_IMAGE,
  INTERVENTIONAL_CORE_PILLAR_LINKS,
  STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the nested Interventional Cardiology physical silo. */
export const INTERVENTIONAL_SILO_BASE_PATH = '/services/cardiology/interventional-cardiology';

/** Primary pillar slug owning all 9 Macro-Hubs & 349 canonical localities in XML sitemap. */
export const PRIMARY_INTERVENTIONAL_SLUG = 'coronary-angioplasty';

/** All 26 canonical non-cannibalizing Interventional Cardiology clinical procedure slugs. */
export const INTERVENTIONAL_CORE_PILLAR_SLUGS: string[] = STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES.map(
  (p) => p.slug,
);

const PILLAR_SET = new Set<string>(INTERVENTIONAL_CORE_PILLAR_SLUGS);

/** Legacy/shorthand variant slugs redirecting 1-hop 301 to canonical procedures. */
export const INTERVENTIONAL_VARIANT_ALIAS_REDIRECT_MAP: Record<string, string> = {
  angioplasty: `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-angioplasty`,
  ptca: `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-angioplasty`,
  tavr: `${INTERVENTIONAL_SILO_BASE_PATH}/transcatheter-aortic-valve-replacement`,
  tavi: `${INTERVENTIONAL_SILO_BASE_PATH}/transcatheter-aortic-valve-replacement`,
  angiography: `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-angiography`,
  'cardiac-catheterization': `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-angiography`,
  tmvr: `${INTERVENTIONAL_SILO_BASE_PATH}/transcatheter-mitral-valve-repair`,
  laac: `${INTERVENTIONAL_SILO_BASE_PATH}/left-atrial-appendage-closure`,
  ivus: `${INTERVENTIONAL_SILO_BASE_PATH}/intravascular-ultrasound`,
  oct: `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-oct`,
  ffr: `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-ffr`,
  ifr: `${INTERVENTIONAL_SILO_BASE_PATH}/coronary-ifr`,
  rotablation: `${INTERVENTIONAL_SILO_BASE_PATH}/rotational-atherectomy`,
  ivl: `${INTERVENTIONAL_SILO_BASE_PATH}/intravascular-lithotripsy`,
  bmv: `${INTERVENTIONAL_SILO_BASE_PATH}/balloon-mitral-valvotomy`,
  bav: `${INTERVENTIONAL_SILO_BASE_PATH}/aortic-balloon-valvuloplasty`,
  bpv: `${INTERVENTIONAL_SILO_BASE_PATH}/pulmonary-balloon-valvuloplasty`,
  iabp: `${INTERVENTIONAL_SILO_BASE_PATH}/intra-aortic-balloon-pump`,
  impella: `${INTERVENTIONAL_SILO_BASE_PATH}/impella-device-insertion`,
};

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(INTERVENTIONAL_VARIANT_ALIAS_REDIRECT_MAP).map(([alias, dest]) => [
    alias,
    dest.replace(`${INTERVENTIONAL_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 26 canonical Interventional Cardiology procedure slugs. */
export function isInterventionalPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** Resolves any canonical or alias slug to its canonical procedure pillar slug. */
export function resolveCanonicalInterventionalPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'interventional-cardiology') return PRIMARY_INTERVENTIONAL_SLUG;
  return undefined;
}

/** Look up static procedure page content by canonical or alias slug. */
export function getInterventionalPageBySlug(slug: string): InterventionalPageContent | undefined {
  const canonical = resolveCanonicalInterventionalPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Return pricing metadata shape for PartnerCenters & Schema offers. */
export function getInterventionalPricingForSlug(slug: string) {
  const canonical = resolveCanonicalInterventionalPillarSlug(slug) ?? PRIMARY_INTERVENTIONAL_SLUG;
  const item = INTERVENTIONAL_SLUG_PRIMARY_ITEM.get(canonical);
  const price = item?.price ?? 195000;
  const mrp = item?.mrp ?? 240000;
  const savings = item?.discountPct ?? 19;
  return {
    serviceSlug: canonical,
    serviceName: item?.shortLabel ?? 'Interventional Cardiology',
    henoticPrice: price,
    marketPrice: mrp,
    savings,
    currency: 'INR' as const,
    category: 'Interventional Cardiology',
  };
}

/** Lightweight token resolver for catalog tariff/count substitutions. */
export function buildInterventionalTokenResolver(
  catalog: Array<{ price: number }> = INTERVENTIONAL_CARDIOLOGY_CATALOG,
) {
  const minPrice = catalog.length ? Math.min(...catalog.map((c) => c.price)) : 40000;
  const maxPrice = catalog.length ? Math.max(...catalog.map((c) => c.price)) : 500000;
  const tokens: Record<string, string> = {
    minPrice: new Intl.NumberFormat('en-IN').format(minPrice),
    maxPrice: new Intl.NumberFormat('en-IN').format(maxPrice),
    procedureCount: String(catalog.length || INTERVENTIONAL_CARDIOLOGY_CATALOG.length),
  };
  return (text: string): string =>
    text.replace(/\{(minPrice|maxPrice|procedureCount)\}/g, (_, key: string) => tokens[key] ?? '');
}

/**
 * Dynamically localize Interventional Cardiology metadata, H1, quick answer,
 * 3-image SERP captions/alts, local cath hub section, and FAQs for all 9 Macro-Hubs
 * and 349 canonical Maharashtra localities/sectors/landmarks.
 * Zero Pune Sion–Panvel corridor leakage.
 */
export function localizeInterventionalPageData(
  data: InterventionalPageData,
  locationContext?: InterventionalLocationContext,
): InterventionalPageData {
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
    locationContext.coldChainEta || '24/7 Cath Lab & Transradial Day-Care · Same-Day Report';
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
  const priceLabel = page.startingPriceLabel || 'From ₹1,95,000';

  const rawTitle = `${activeKeyword} in ${placeShort} — ${priceLabel} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `${activeKeyword} in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book ${activeKeyword} in ${placeLabel} (${priceLabel}). DM Cardiology FSCAI cath lab coordination, transradial access & transparent billing. ${slotWindow}.`;

  const h1 = `${activeKeyword} in ${placeLabel} — Cost & Care`;
  const heroSubtitle = `DM-led ${activeKeyword} serving ${placeLabel} — nearest verified cardiac hub: ${nearestHub}${distanceNote}. Transparent tariffs across 28 cath lab protocols with same-day DICOM report.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}Interventional Cardiology · Cath Lab`;

  const quickAnswer = `Book ${activeKeyword} near ${placeLabel} via Henotic Diagnostics (${priceLabel}). Procedures are coordinated strictly in-center through ${nearestHub}${distanceNote}, with DM Cardiology FSCAI oversight, low-dose flat-panel fluoroscopy, and structured Heart-Team follow-up.`;

  const intro = `Patients across ${placeLabel} access ${activeKeyword} coordinated through ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby sectors and neighborhoods covered include ${neighborhoods}.` : ''
  }`;

  const localizedImageUrl = toAbsoluteInterventionalImageUrl(
    page.primaryImage.url || INTERVENTIONAL_IMAGES.facilityAdvancedLab,
  );

  const localizedSerpGallery: InterventionalPageContent['serpGallery'] = [
    {
      ...page.serpGallery[0],
      alt: `${page.serpGallery[0].alt} serving ${placeLabel}`,
      caption: `${activeKeyword} serving ${placeLabel} — ${page.serpGallery[0].caption}`,
    },
    {
      ...page.serpGallery[1],
      alt: `${page.serpGallery[1].alt} near ${placeShort}`,
      caption: `DM Cardiology care for ${placeShort} patients — ${page.serpGallery[1].caption}`,
    },
    {
      ...page.serpGallery[2],
      alt: `${page.serpGallery[2].alt} for ${placeShort}`,
      caption: `Structured recovery for ${placeLabel} — ${page.serpGallery[2].caption}`,
    },
  ];

  const localizedSections = [
    {
      heading: `Local ${activeKeyword} Access in ${placeShort}`,
      body: `Patients in ${placeLabel} are coordinated directly through ${nearestHub}${distanceNote}.${corridorNote} Elective admissions follow 6–8 hr fasting with recent Serum Creatinine/eGFR and ECG/Echo clearance; acute chest pain activates 24/7 STAT emergency pathways immediately.`,
    },
    ...page.sections,
  ];

  const localizedFaqs = [
    {
      question: `Where is the nearest ${activeKeyword} hub serving ${placeShort}?`,
      answer: `Patients in ${placeLabel} are coordinated through ${nearestHub}${distanceNote} and verified PIN-matched partner cardiac centers listed below.`,
    },
    {
      question: `What is the starting cost of ${activeKeyword} in ${placeShort}?`,
      answer: `${activeKeyword} starts at ${priceLabel} for patients in ${placeLabel}. All 28 indicative interventional cardiology tariffs (₹40,000–₹5,00,000) are shown transparently above.`,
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
