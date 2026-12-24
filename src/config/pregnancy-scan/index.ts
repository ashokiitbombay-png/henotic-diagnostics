import type {
  PregnancyLocationContext,
  PregnancyPageContent,
  PregnancyPageData,
} from './types';
import {
  ALL_PREGNANCY_SERVICES,
  FEATURED_OBSTETRIC_PACKAGES,
  PREGNANCY_IMAGES,
  toAbsolutePregnancyImageUrl,
} from './data';
import { STATIC_PREGNANCY_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_PREGNANCY_TRUST_CONTENT } from './trust';
export {
  PREGNANCY_HERO_SERP_IMAGE,
  PREGNANCY_CORE_PILLAR_LINKS,
  STATIC_PREGNANCY_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_PREGNANCY_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Pregnancy & Fetal Medicine physical silo. */
export const PREGNANCY_SILO_BASE_PATH = '/services/pregnancy-fetal-medicine';

/** Primary Pregnancy pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_PREGNANCY_SLUG = 'pregnancy-sonography';

/** All 10 canonical non-cannibalizing Pregnancy & Fetal Medicine clinical pillar slugs. */
export const PREGNANCY_CORE_PILLAR_SLUGS: string[] = STATIC_PREGNANCY_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(PREGNANCY_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 31 old flat Pregnancy & Fetal Medicine URLs (30 requested + legacy `fetal-echo`)
 * 301-redirect in 1 single hop to their canonical 4-level destination.
 */
export const PREGNANCY_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Primary Pillar (6) -> pregnancy-sonography
  'pregnancy-sonography': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'obstetric-ultrasound': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'antenatal-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'first-trimester-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'second-trimester-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'third-trimester-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  // Early, Dating & Viability (4) -> early-pregnancy-dating-viability-scan
  'early-pregnancy-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'pregnancy-dating-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'dating-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'viability-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  // NT Scan (1) -> nt-scan
  'nt-scan': '/services/pregnancy-fetal-medicine/nt-scan',
  // Anomaly & Level 2 (4) -> anomaly-level-2-scan
  'anomaly-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'target-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'targeted-anomaly-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'level-2-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  // Fetal Growth, Wellbeing & Weight (4) -> fetal-growth-wellbeing-scan
  'growth-scan': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'fetal-growth-scan': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'fetal-wellbeing-scan': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'fetal-weight-estimation': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  // Cervical Length (1) -> cervical-length-scan
  'cervical-length-scan': '/services/pregnancy-fetal-medicine/cervical-length-scan',
  // Fetal Doppler (2) -> fetal-doppler-study
  'fetal-doppler': '/services/pregnancy-fetal-medicine/fetal-doppler-study',
  'fetal-doppler-study': '/services/pregnancy-fetal-medicine/fetal-doppler-study',
  // Fetal Echocardiography (2) -> fetal-echocardiography
  'fetal-echocardiography': '/services/pregnancy-fetal-medicine/fetal-echocardiography',
  'fetal-echo': '/services/pregnancy-fetal-medicine/fetal-echocardiography',
  // Biophysical Profile / BPP (3) -> biophysical-profile-bpp-scan
  'biophysical-profile': '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan',
  'fetal-bpp': '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan',
  'bpp-scan': '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan',
  // High-Risk, Twin / Multiple & Fetal Medicine (4) -> high-risk-twin-fetal-medicine-scan
  'high-risk-pregnancy-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
  'multiple-pregnancy-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
  'twin-pregnancy-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
  'fetal-medicine-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
};

/** Union of the hub slug, all 10 canonical pillars, and all 31 legacy redirected slugs. */
export const PREGNANCY_MULTI_TIER_SLUGS = new Set<string>([
  'pregnancy-fetal-medicine',
  ...PREGNANCY_CORE_PILLAR_SLUGS,
  ...Object.keys(PREGNANCY_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(PREGNANCY_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${PREGNANCY_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 10 canonical Pregnancy silo pillar slugs. */
export function isPregnancyPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Pregnancy pillar slugs. */
export function isPregnancyAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Pregnancy silo slug. */
export function isPregnancySiloService(slug: string): boolean {
  return PREGNANCY_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Pregnancy slug to its canonical clinical pillar slug. */
export function resolveCanonicalPregnancyPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'pregnancy-fetal-medicine') return PRIMARY_PREGNANCY_SLUG;
  return undefined;
}

/** Look up static Pregnancy page content for any canonical pillar or legacy slug. */
export function getPregnancyPageBySlug(slug: string): PregnancyPageContent | undefined {
  const canonical = resolveCanonicalPregnancyPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 2800 -> "2,800"). */
export function formatPregnancyINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderPregnancyPackagesForPage<T extends { code: string }>(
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
export function buildPregnancyTokenResolver(
  packages: Array<{ offerPrice: number; mrpPrice: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 1400;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpPrice > 0 ? Math.round(((p.mrpPrice - p.offerPrice) / p.mrpPrice) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatPregnancyINR(minPrice),
    serviceCount: String(ALL_PREGNANCY_SERVICES.length),
    packageCount: String(packages.length || FEATURED_OBSTETRIC_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Pregnancy & Fetal Medicine metadata, H1, quick answer,
 * in-center PCPNDT fetal medicine hub section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities.
 * Zero home-collection phrasing; strictly zero Pune Sion–Panvel leakage.
 */
export function localizePregnancyPageData(
  data: PregnancyPageData,
  locationContext?: PregnancyLocationContext,
): PregnancyPageData {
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
  const slotWindow = locationContext.coldChainEta || 'Same-day 20–45 min MD report';
  const nearestHub =
    locationContext.nearestPartnerHub || 'Henotic Diagnostics Flagship (Sector 15, Kharghar)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified fetal imaging suite)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  const placeLabel = locationName
    ? `${locationName}${pincode ? ` (${pincode})` : ''}`
    : regionName;
  const placeShort = locationName || regionName;

  const rawTitle = `Pregnancy Sonography in ${placeShort} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65
      ? rawTitle
      : `Pregnancy Scan in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book PCPNDT-compliant Pregnancy Sonography in ${placeLabel} from ₹1,400. NT Scan, Level 2 Anomaly, Growth, Fetal Doppler, Echo & BPP. ${slotWindow}.`;

  const h1 = `Pregnancy Sonography & Fetal Medicine in ${placeLabel}`;
  const heroSubtitle = `PCPNDT-compliant in-center obstetric imaging (30 prenatal scans) serving ${placeLabel} — nearest suite: ${nearestHub}${distanceNote}. ${slotWindow}.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}30 PCPNDT-Compliant Prenatal Scans`;

  const quickAnswer = `Book radiation-free Pregnancy Sonography & Fetal Medicine scans in ${placeLabel} at Henotic Diagnostics from ₹1,400. All 30 prenatal scans — Early Viability, Dating, FMF NT Scan, Level 2 Anomaly, Growth, Cervical Length, Fetal Doppler, Fetal Echo, BPP 8/8 & Twins — are performed strictly in-center near ${nearestHub}${distanceNote} under PCPNDT Form F with MD Radiologist reports in 20–45 minutes.`;

  const intro = `Expectant mothers in ${placeLabel} receive calm, ALARA-safe obstetric ultrasound and fetal medicine care coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby catchments served include ${neighborhoods}.` : ''
  }`;

  const localSection = {
    heading: `In-Center Fetal Medicine Access for ${placeLabel}`,
    body: `All pregnancy sonography and fetal medicine scans are performed strictly in-center at PCPNDT-registered suites with zero ionizing radiation, private rooms, warmed gel, and female radiologists on request. Original government photo ID and a signed OB/GYN prescription are required for Form F. Residents of ${placeLabel} are routed to ${nearestHub}${distanceNote}.${corridorNote}${
      neighborhoods ? ` Covered micro-localities: ${neighborhoods}.` : ''
    }`,
  };

  const localFaq = {
    question: `Where can I book a PCPNDT-compliant Pregnancy Sonography near ${placeShort}${pincode ? ` (${pincode})` : ''}?`,
    answer: `Henotic Diagnostics coordinates same-day in-center Pregnancy Sonography and Fetal Medicine scans for ${placeLabel} via ${nearestHub}${distanceNote}. Carry original government photo ID and your OB/GYN prescription for Form F. Printed plates and WhatsApp PDFs are ready in 20–45 minutes. Call 08879327184 to reserve your slot.`,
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
        url: toAbsolutePregnancyImageUrl(page.primaryImage.url || PREGNANCY_IMAGES.heroSuite),
        alt: `Pregnancy Sonography and Fetal Medicine suite serving ${placeLabel} — Henotic Diagnostics`,
        caption: `In-center Pregnancy Sonography & Fetal Medicine near ${placeShort} (${nearestHub}).`,
      },
    },
  };
}
