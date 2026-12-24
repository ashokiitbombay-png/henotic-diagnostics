import type {
  DopplerLocationContext,
  DopplerPageContent,
  DopplerPageData,
} from './types';
import {
  ALL_DOPPLER_SERVICES,
  DOPPLER_IMAGES,
  FEATURED_DOPPLER_PACKAGES,
  toAbsoluteDopplerImageUrl,
} from './data';
import { STATIC_DOPPLER_PAGES } from './pages';

export * from './types';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_DOPPLER_TRUST_CONTENT } from './trust';
export {
  DOPPLER_HERO_SERP_IMAGE,
  DOPPLER_CORE_PILLAR_LINKS,
  STATIC_DOPPLER_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_DOPPLER_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level Doppler Studies physical silo. */
export const DOPPLER_SILO_BASE_PATH = '/services/doppler-studies';

/** Primary Doppler pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_DOPPLER_SLUG = 'color-doppler';

/** All 9 canonical non-cannibalizing Doppler Studies clinical pillar slugs. */
export const DOPPLER_CORE_PILLAR_SLUGS: string[] = STATIC_DOPPLER_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(DOPPLER_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * All 21 old flat Doppler Studies URLs 301-redirect in 1 single hop to their canonical
 * 4-level `/services/doppler-studies/[pillar]` destination.
 */
export const DOPPLER_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Primary Pillar (4) -> color-doppler
  'color-doppler': '/services/doppler-studies/color-doppler',
  'doppler-scan': '/services/doppler-studies/color-doppler',
  'vascular-doppler': '/services/doppler-studies/color-doppler',
  'vascular-color-doppler': '/services/doppler-studies/color-doppler',
  // Carotid & Vertebral (2) -> carotid-doppler
  'carotid-doppler': '/services/doppler-studies/carotid-doppler',
  'carotid-artery-doppler': '/services/doppler-studies/carotid-doppler',
  // Renal Artery Duplex (1) -> renal-doppler
  'renal-doppler': '/services/doppler-studies/renal-doppler',
  // Arterial & Peripheral PAD (2) -> arterial-peripheral-doppler
  'arterial-doppler': '/services/doppler-studies/arterial-peripheral-doppler',
  'peripheral-arterial-doppler': '/services/doppler-studies/arterial-peripheral-doppler',
  // Lower Limb (1) -> lower-limb-doppler
  'lower-limb-doppler': '/services/doppler-studies/lower-limb-doppler',
  // Upper Limb & AVF (1) -> upper-limb-doppler
  'upper-limb-doppler': '/services/doppler-studies/upper-limb-doppler',
  // Urgent DVT (2) -> deep-vein-thrombosis-scan
  'deep-vein-thrombosis-scan': '/services/doppler-studies/deep-vein-thrombosis-scan',
  'dvt-doppler': '/services/doppler-studies/deep-vein-thrombosis-scan',
  // Venous & Varicose Reflux (2) -> venous-doppler-insufficiency
  'venous-doppler': '/services/doppler-studies/venous-doppler-insufficiency',
  'venous-insufficiency-scan': '/services/doppler-studies/venous-doppler-insufficiency',
  // Pregnancy & Obstetric Doppler (6) -> pregnancy-obstetric-doppler
  'pregnancy-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'obstetric-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'uterine-artery-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'uterine-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'umbilical-artery-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'middle-cerebral-artery-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
};

/** Union of the hub slug, all 9 canonical pillars, and all 21 legacy redirected slugs. */
export const DOPPLER_MULTI_TIER_SLUGS = new Set<string>([
  'doppler-studies',
  ...DOPPLER_CORE_PILLAR_SLUGS,
  ...Object.keys(DOPPLER_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(DOPPLER_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${DOPPLER_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 9 canonical Doppler silo pillar slugs. */
export function isDopplerPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical Doppler pillar slugs. */
export function isDopplerAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy Doppler silo slug. */
export function isDopplerSiloService(slug: string): boolean {
  return DOPPLER_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy Doppler slug to its canonical clinical pillar slug. */
export function resolveCanonicalDopplerPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'doppler-studies') return PRIMARY_DOPPLER_SLUG;
  return undefined;
}

/** Look up static Doppler page content for any canonical pillar or legacy slug. */
export function getDopplerPageBySlug(slug: string): DopplerPageContent | undefined {
  const canonical = resolveCanonicalDopplerPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Format rupee amount with Indian digit grouping (e.g. 2200 -> "2,200"). */
export function formatDopplerINR(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

/** Order featured packages so the pillar's prioritized codes come first. */
export function orderDopplerPackagesForPage<T extends { code: string }>(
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
export function buildDopplerTokenResolver(
  packages: Array<{ offerPrice: number; mrpPrice: number }>,
) {
  const minPrice = packages.length ? Math.min(...packages.map((p) => p.offerPrice)) : 1800;
  const maxDiscountPct = packages.reduce((max, p) => {
    const pct = p.mrpPrice > 0 ? Math.round(((p.mrpPrice - p.offerPrice) / p.mrpPrice) * 100) : 0;
    return Math.max(max, pct);
  }, 0);
  const tokens: Record<string, string> = {
    minPrice: formatDopplerINR(minPrice),
    serviceCount: String(ALL_DOPPLER_SERVICES.length),
    packageCount: String(packages.length || FEATURED_DOPPLER_PACKAGES.length),
    maxDiscount: `${maxDiscountPct}%`,
  };
  return (text: string): string =>
    text.replace(
      /\{(minPrice|serviceCount|packageCount|maxDiscount)\}/g,
      (_, key: string) => tokens[key] ?? '',
    );
}

/**
 * Dynamically localize Doppler Studies metadata, H1, quick answer, in-center
 * vascular duplex suite section, and FAQs for the 9 Regional Macro-Hubs and all
 * 349 canonical Maharashtra localities.
 * Zero home-collection phrasing; strictly zero Pune Sion–Panvel leakage.
 */
export function localizeDopplerPageData(
  data: DopplerPageData,
  locationContext?: DopplerLocationContext,
): DopplerPageData {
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
  const slotWindow = locationContext.coldChainEta || 'Urgent DVT: 15–30 min · MD report 25–45 min';
  const nearestHub =
    locationContext.nearestPartnerHub ||
    'Henotic Diagnostics — Sector 15, Kharghar (Flagship Vascular Suite)';
  const distanceNote =
    typeof locationContext.distanceToNearestHubKm === 'number'
      ? ` (~${locationContext.distanceToNearestHubKm.toFixed(1)} km from nearest verified duplex suite)`
      : '';
  const neighborhoods = locationContext.microNeighborhoods?.slice(0, 5).join(', ');
  const corridorNote = locationContext.corridorSummary ? ` ${locationContext.corridorSummary}` : '';

  const placeLabel = locationName
    ? `${locationName}${pincode ? ` (${pincode})` : ''}`
    : regionName;
  const placeShort = locationName || regionName;

  const rawTitle = `Color Doppler Scan in ${placeShort} | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `Color Doppler in ${placeShort} | Henotic`.slice(0, 65);

  const metaDescription = `Book contrast-free Color Doppler in ${placeLabel} from ₹1,800. Carotid, Renal, PAD, Venous Reflux, Urgent DVT & Obstetric Doppler. ${slotWindow}.`;

  const h1 = `Color Doppler & Vascular Studies in ${placeLabel}`;
  const heroSubtitle = `Contrast-free, radiation-free triplex Color Doppler (21 scans) serving ${placeLabel} — nearest suite: ${nearestHub}${distanceNote}. ${slotWindow}.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}21 Contrast-Free Vascular & Obstetric Dopplers`;

  const quickAnswer = `Book contrast-free Color Doppler & Vascular Studies in ${placeLabel} at Henotic Diagnostics from ₹1,800. All 21 scans — Carotid NASCET, Renal RAR, Peripheral Arterial PAD, Lower/Upper Limb, Standing Venous Reflux, Urgent DVT, and PCPNDT-compliant Obstetric Doppler — are performed strictly in-center near ${nearestHub}${distanceNote} with MD Radiologist waveforms in 15–45 minutes.`;

  const intro = `Patients in ${placeLabel} receive painless, CKD-safe triplex Color Doppler imaging coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby catchments served include ${neighborhoods}.` : ''
  }`;

  const localSection = {
    heading: `In-Center Color Doppler Suite Access for ${placeLabel}`,
    body: `All vascular and obstetric Color Doppler scans are performed strictly in-center with zero contrast dye and zero ionizing radiation. Carotid, Limb, Venous, and DVT studies require no fasting (Renal Doppler requires a 6–8 hour fast). Obstetric Dopplers require original government photo ID and a signed OB/GYN slip for Form F. Residents of ${placeLabel} are routed to ${nearestHub}${distanceNote}.${corridorNote}${
      neighborhoods ? ` Covered micro-localities: ${neighborhoods}.` : ''
    }`,
  };

  const localFaq = {
    question: `Where can I book an urgent Color Doppler or DVT scan near ${placeShort}${pincode ? ` (${pincode})` : ''}?`,
    answer: `Henotic Diagnostics coordinates same-day in-center Color Doppler and priority urgent DVT triage for ${placeLabel} via ${nearestHub}${distanceNote}. Zero contrast dye or radiation — MD-signed waveform printouts and WhatsApp PDFs arrive in 15–45 minutes. Call 08879327184 directly for urgent slots.`,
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
        url: toAbsoluteDopplerImageUrl(page.primaryImage.url || DOPPLER_IMAGES.heroVascular),
        alt: `Color Doppler and vascular duplex suite serving ${placeLabel} — Henotic Diagnostics`,
        caption: `In-center Color Doppler & Vascular Studies near ${placeShort} (${nearestHub}).`,
      },
    },
  };
}
