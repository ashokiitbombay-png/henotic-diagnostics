import type {
  UltrasoundLocationContext,
  UltrasoundPageContent,
  UltrasoundPageData,
} from './types';
import { ALL_SONOGRAPHY_SERVICES, FEATURED_SONOGRAPHY_PACKAGES } from './data';
import { STATIC_ULTRASOUND_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_ULTRASOUND_TRUST_CONTENT } from './trust';
export {
  ULTRASOUND_HERO_SERP_IMAGE,
  ULTRASOUND_CORE_PILLAR_LINKS,
  STATIC_ULTRASOUND_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_ULTRASOUND_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Ultrasound & Sonography physical silo. */
export const ULTRASOUND_SILO_BASE_PATH = '/services/ultrasound-sonography';

/** Primary Ultrasound pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_ULTRASOUND_SLUG = 'ultrasound-scan';

/** All 9 canonical non-cannibalizing Ultrasound & Sonography clinical pillar slugs. */
export const ULTRASOUND_CORE_PILLAR_SLUGS: string[] = STATIC_ULTRASOUND_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(ULTRASOUND_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 34 old flat Ultrasound & Sonography URLs 301-redirect in 1 single hop
 * to their canonical 4-level `/services/ultrasound-sonography/[pillar]` destination.
 */
export const ULTRASOUND_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Core Ultrasound (3) -> ultrasound-scan
  ultrasound: '/services/ultrasound-sonography/ultrasound-scan',
  sonography: '/services/ultrasound-sonography/ultrasound-scan',
  'usg-scan': '/services/ultrasound-sonography/ultrasound-scan',
  // Abdomen (6) -> whole-abdomen-ultrasound
  'whole-abdomen-ultrasound': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'whole-abdomen-sonography': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'abdominal-ultrasound': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'abdomen-pelvis-ultrasound': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'upper-abdomen-sonography': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'lower-abdomen-sonography': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  // Pelvis & Endocavitary (3) -> pelvic-ultrasound
  'pelvic-ultrasound': '/services/ultrasound-sonography/pelvic-ultrasound',
  'transvaginal-ultrasound': '/services/ultrasound-sonography/pelvic-ultrasound',
  'transrectal-ultrasound': '/services/ultrasound-sonography/pelvic-ultrasound',
  // KUB, Kidney & Prostate (3) -> kub-kidney-prostate-ultrasound
  'kub-ultrasound': '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound',
  'kidney-ultrasound': '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound',
  'prostate-ultrasound': '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound',
  // Scrotal, Testicular, Groin & Inguinal (4) -> scrotal-groin-hernia-ultrasound
  'scrotal-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'testicular-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'groin-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'inguinal-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  // Thyroid, Neck, Parotid & Salivary (5) -> thyroid-neck-parotid-ultrasound
  'thyroid-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'neck-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'neck-sonography': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'parotid-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'salivary-gland-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  // Breast & Axilla (2) -> breast-axilla-ultrasound
  'breast-ultrasound': '/services/ultrasound-sonography/breast-axilla-ultrasound',
  'axilla-ultrasound': '/services/ultrasound-sonography/breast-axilla-ultrasound',
  // MSK, Soft Tissue, Vascular & Small Parts (4) -> msk-soft-tissue-vascular-ultrasound
  'musculoskeletal-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'soft-tissue-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'vascular-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'small-parts-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  // Guided Interventional Procedures (4) -> ultrasound-guided-fnac-biopsy
  'guided-ultrasound': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
  'guided-fnac': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
  'guided-biopsy': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
  'ultrasound-guided-procedure': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
};

/** Union of the hub slug, all 9 canonical pillars, and all 34 legacy redirected slugs. */
export const ULTRASOUND_MULTI_TIER_SLUGS = new Set<string>([
  'ultrasound-sonography',
  ...ULTRASOUND_CORE_PILLAR_SLUGS,
  ...Object.keys(ULTRASOUND_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(ULTRASOUND_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${ULTRASOUND_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 9 canonical Ultrasound silo pillar slugs. */
export function isUltrasoundPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Ultrasound pillar slugs. */
export function isUltrasoundAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Ultrasound silo slug. */
export function isUltrasoundSiloService(slug: string): boolean {
  return ULTRASOUND_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Ultrasound slug to its canonical clinical pillar slug. */
export function resolveCanonicalUltrasoundPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'ultrasound-sonography') return PRIMARY_ULTRASOUND_SLUG;
  return undefined;
}

/** Look up static Ultrasound page content for any canonical pillar or legacy slug. */
export function getStaticUltrasoundPage(slug: string): UltrasoundPageContent | undefined {
  const canonical = resolveCanonicalUltrasoundPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 1800 -> "1,800"). */
export function formatUltrasoundINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderUltrasoundPackagesForPage<T extends { code: string }>(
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
export function buildUltrasoundTokenResolver(
  packages: Array<{ offerPrice: number; mrpNumeric: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 1200;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpNumeric > 0 ? Math.round(((p.mrpNumeric - p.offerPrice) / p.mrpNumeric) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatUltrasoundINR(minPrice),
    serviceCount: String(ALL_SONOGRAPHY_SERVICES.length),
    packageCount: String(packages.length || FEATURED_SONOGRAPHY_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Ultrasound & Sonography metadata, H1, quick answer,
 * in-center PCPNDT imaging hub section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities.
 */
export function localizeUltrasoundPageData(
  data: UltrasoundPageData,
  locationContext?: UltrasoundLocationContext,
): UltrasoundPageData {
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
  const slotWindow = locationContext.coldChainEta || 'Same-day 20–45 min report';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Flagship (Sector 15, Kharghar)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified ultrasound suite)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  const placeLabel = locationName
    ? `${locationName}${pincode ? ` (${pincode})` : ''}`
    : regionName;
  const placeShort = locationName || regionName;

  const rawTitle = `Ultrasound Scan in ${placeShort} | Henotic Diagnostics`;
  const metaTitle =
    rawTitle.length <= 65
      ? rawTitle
      : `Ultrasound in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book same-day Ultrasound Scan & Sonography in ${placeLabel} from ₹1,200. Abdomen, Pelvis, KUB, Thyroid (TI-RADS), Breast (BI-RADS) & Guided FNAC. ${slotWindow}.`;

  const h1 = `Ultrasound Scan & Sonography in ${placeLabel}`;
  const heroSubtitle = `PCPNDT-compliant in-center Ultrasound (34 scans) serving ${placeLabel} — nearest hub: ${nearestHub}${distanceNote}. ${slotWindow}.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}34 Diagnostic & Guided USG Scans`;

  const quickAnswer = `Book a radiation-free Ultrasound Scan & Sonography in ${placeLabel} at Henotic Diagnostics from ₹1,200. All 34 scans — Whole Abdomen, Pelvis, KUB, Thyroid (TI-RADS), Breast (BI-RADS), MSK, Doppler, TVS/TRUS & Guided FNAC — are performed in-center near ${nearestHub}${distanceNote} with MD Radiologist reports in 20–45 minutes.`;

  const intro = `Patients in ${placeLabel} receive direct access to calibrated multi-frequency (2–18 MHz) Ultrasound, Color Doppler, and interventional FNAC/biopsy imaging coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby catchments served include ${neighborhoods}.` : ''
  }`;

  const localSection = {
    heading: `In-Center Ultrasound Access for ${placeLabel}`,
    body: `Diagnostic sonography and USG-guided procedures are performed strictly in-center at PCPNDT-registered suites with zero ionizing radiation, private rooms, and female radiologists available on request. Residents of ${placeLabel} are routed to ${nearestHub}${distanceNote}.${corridorNote}${
      neighborhoods ? ` Covered micro-localities: ${neighborhoods}.` : ''
    }`,
  };

  const localFaq = {
    question: `Where can I get a same-day Ultrasound Scan near ${placeShort}${pincode ? ` (${pincode})` : ''}?`,
    answer: `Henotic Diagnostics coordinates same-day in-center Ultrasound & Sonography for ${placeLabel} via ${nearestHub}${distanceNote}. Standard reports are delivered as printed plates and WhatsApp PDFs within 20–45 minutes. Call 08879327184 to reserve your slot.`,
  };

  return {
    ...data,
    locationContext,
    page: {
      ...page,
      metaTitle,
      metaDescription: metaDescription.length <= 175 ? metaDescription : metaDescription.slice(0, 172) + '...',
      h1,
      heroSubtitle,
      eyebrow,
      intro,
      quickAnswer,
      sections: [localSection, ...page.sections],
      faqs: [localFaq, ...page.faqs],
      primaryImage: {
        ...page.primaryImage,
        alt: `Ultrasound Scan and Sonography suite serving ${placeLabel} — Henotic Diagnostics`,
        caption: `In-center Ultrasound Scan & Sonography near ${placeShort} (${nearestHub}).`,
      },
    },
  };
}
