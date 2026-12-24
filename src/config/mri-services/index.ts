import type { MriLocationContext, MriPageContent, MriPageData } from './types';
import { MRI_SCAN_CATALOG } from './catalog';
import { MRI_IMAGES, toAbsoluteMriImageUrl } from './data';
import { STATIC_MRI_PAGES } from './pages';

export * from './types';
export * from './catalog';
export * from './data';
export * from './regions';
export * from './guides';
export { STATIC_MRI_TRUST_CONTENT } from './trust';
export {
  MRI_HERO_SERP_IMAGE,
  MRI_CORE_PILLAR_LINKS,
  STATIC_MRI_PAGES,
} from './pages';

const PAGE_MAP = new Map(STATIC_MRI_PAGES.map((p) => [p.slug, p]));

/** Base URL path of the 4-level MRI Services physical silo. */
export const MRI_SILO_BASE_PATH = '/services/mri-services';

/** Primary MRI pillar slug owning the 9 Macro-Hubs & 349 canonical localities. */
export const PRIMARY_MRI_SLUG = 'mri-scan';

/** All 14 canonical non-cannibalizing MRI clinical pillar slugs. */
export const MRI_CORE_PILLAR_SLUGS: string[] = STATIC_MRI_PAGES.map((p) => p.slug);

const PILLAR_SET = new Set<string>(MRI_CORE_PILLAR_SLUGS);

/**
 * Legacy flat `/services/[slug]` redirect map enforcing zero keyword cannibalization.
 * Consolidates ALL 39 requested flat MRI slugs into the 14 canonical 4-level pillars.
 * NOTE: Bare `'mri-services'` is the L2 Category Silo Hub (200 OK) and MUST NOT be here.
 */
export const MRI_LEGACY_REDIRECT_MAP: Record<string, string> = {
  // 1. Primary Pillar (2) -> mri-scan
  'mri-scan': '/services/mri-services/mri-scan',
  'contrast-mri': '/services/mri-services/mri-scan',
  // 2. Brain & Head (3) -> mri-brain
  'mri-brain': '/services/mri-services/mri-brain',
  'brain-mri': '/services/mri-services/mri-brain',
  'mri-brain-screening': '/services/mri-services/mri-brain',
  // 3. Spine (5) -> mri-spine
  'mri-spine': '/services/mri-services/mri-spine',
  'spine-mri': '/services/mri-services/mri-spine',
  'cervical-spine-mri': '/services/mri-services/mri-spine',
  'lumbar-spine-mri': '/services/mri-services/mri-spine',
  'whole-spine-mri': '/services/mri-services/mri-spine',
  // 4. Head, Neck & ENT (5) -> mri-head-neck-ent
  'mri-neck': '/services/mri-services/mri-head-neck-ent',
  'mri-pituitary': '/services/mri-services/mri-head-neck-ent',
  'mri-orbit': '/services/mri-services/mri-head-neck-ent',
  'mri-face': '/services/mri-services/mri-head-neck-ent',
  'mri-paranasal-sinus': '/services/mri-services/mri-head-neck-ent',
  // 5. Knee (2) -> mri-knee
  'mri-knee': '/services/mri-services/mri-knee',
  'knee-mri': '/services/mri-services/mri-knee',
  // 6. Shoulder (2) -> mri-shoulder
  'mri-shoulder': '/services/mri-services/mri-shoulder',
  'shoulder-mri': '/services/mri-services/mri-shoulder',
  // 7. Joints & MSK (8) -> mri-joints-msk
  'mri-joint': '/services/mri-services/mri-joints-msk',
  'mri-hip': '/services/mri-services/mri-joints-msk',
  'mri-thigh': '/services/mri-services/mri-joints-msk',
  'mri-ankle': '/services/mri-services/mri-joints-msk',
  'mri-foot': '/services/mri-services/mri-joints-msk',
  'mri-elbow': '/services/mri-services/mri-joints-msk',
  'mri-wrist': '/services/mri-services/mri-joints-msk',
  'mri-hand': '/services/mri-services/mri-joints-msk',
  // 8. Abdomen & Pelvis (4) -> mri-abdomen-pelvis
  'abdominal-mri': '/services/mri-services/mri-abdomen-pelvis',
  'mri-whole-abdomen': '/services/mri-services/mri-abdomen-pelvis',
  'pelvis-mri': '/services/mri-services/mri-abdomen-pelvis',
  'mri-enterography': '/services/mri-services/mri-abdomen-pelvis',
  // 9. MRCP (2) -> mri-mrcp
  'mri-mrcp': '/services/mri-services/mri-mrcp',
  'mrcp-scan': '/services/mri-services/mri-mrcp',
  // 10. MR Angiography (2) -> mri-angiography
  'mri-angiography': '/services/mri-services/mri-angiography',
  'mr-angiography': '/services/mri-services/mri-angiography',
  // 11. Cardiac MRI (1)
  'cardiac-mri': '/services/mri-services/cardiac-mri',
  // 12. Prostate MRI (1)
  'mri-prostate': '/services/mri-services/mri-prostate',
  // 13. Breast MRI (1)
  'breast-mri': '/services/mri-services/breast-mri',
  // 14. Whole Body MRI (1)
  'whole-body-mri': '/services/mri-services/whole-body-mri',
};

/** 28 alias variant slugs inside `/services/mri-services/[alias]` that 301 to their canonical pillar. */
export const MRI_VARIANT_ALIAS_REDIRECT_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(MRI_LEGACY_REDIRECT_MAP).filter(([slug]) => !PILLAR_SET.has(slug)),
);

/** Union of hub slug, all 14 canonical pillars, and all 39 redirected legacy slugs. */
export const MRI_MULTI_TIER_SLUGS = new Set<string>([
  'mri-services',
  ...MRI_CORE_PILLAR_SLUGS,
  ...Object.keys(MRI_LEGACY_REDIRECT_MAP),
]);

const LEGACY_PILLAR_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.entries(MRI_LEGACY_REDIRECT_MAP).map(([legacy, dest]) => [
    legacy,
    dest.replace(`${MRI_SILO_BASE_PATH}/`, ''),
  ]),
);

/** O(1) check for the 14 canonical MRI silo pillar slugs. */
export function isMriPillarSlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for canonical MRI pillar slugs. */
export function isMriAuthoritySlug(slug: string): boolean {
  return PILLAR_SET.has(slug.toLowerCase());
}

/** O(1) check for any canonical, hub, or legacy MRI silo slug. */
export function isMriSiloService(slug: string): boolean {
  return MRI_MULTI_TIER_SLUGS.has(slug.toLowerCase());
}

/** Resolves any canonical or legacy MRI slug to its canonical clinical pillar slug. */
export function resolveCanonicalMriPillarSlug(slug: string): string | undefined {
  const s = slug.toLowerCase();
  if (PILLAR_SET.has(s)) return s;
  if (s in LEGACY_PILLAR_FALLBACK) return LEGACY_PILLAR_FALLBACK[s];
  if (s === 'mri-services') return PRIMARY_MRI_SLUG;
  return undefined;
}

/** Look up static MRI page content for any canonical pillar or legacy slug. */
export function getMriPageBySlug(slug: string): MriPageContent | undefined {
  const canonical = resolveCanonicalMriPillarSlug(slug);
  return canonical ? PAGE_MAP.get(canonical) : undefined;
}

/** Lightweight token resolver for live Payload tariff/count substitutions. */
export function buildMriTokenResolver(catalog: Array<{ price: number }> = MRI_SCAN_CATALOG) {
  const minPlain = 7700;
  const maxPrice = catalog.length ? Math.max(...catalog.map((c) => c.price)) : 27000;
  const tokens: Record<string, string> = {
    minPlain: new Intl.NumberFormat('en-IN').format(minPlain),
    maxPrice: new Intl.NumberFormat('en-IN').format(maxPrice),
    scanCount: String(catalog.length || MRI_SCAN_CATALOG.length),
  };
  return (text: string): string =>
    text.replace(/\{(minPlain|maxPrice|scanCount)\}/g, (_, key: string) => tokens[key] ?? '');
}

/**
 * Dynamically localize 3.0T MRI Scan metadata, H1, quick answer,
 * in-center suite section, and FAQs for the 9 Regional Macro-Hubs
 * and all 349 canonical Maharashtra localities.
 * Strictly in-center (`collectionMode: 'center'`) and zero Pune Sion–Panvel leakage.
 */
export function localizeMriPageData(
  data: MriPageData,
  locationContext?: MriLocationContext,
): MriPageData {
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
    locationContext.coldChainEta || 'In-center 3.0T wide-bore suite · Same-day digital films & PDF';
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

  const rawTitle = `MRI Scan in ${placeShort} (3T) — From ₹7,700 | Henotic`;
  const metaTitle =
    rawTitle.length <= 65 ? rawTitle : `MRI Scan in ${placeShort} (3T) | Henotic`.slice(0, 65);

  const metaDescription = `Book 3.0T wide-bore MRI Scan in ${placeLabel} from ₹7,700 (MRP ₹10,000 · 23% OFF). Brain, Spine, Knee, MRCP, Prostate & Whole Body. ${slotWindow}.`;

  const h1 = `3.0T MRI Scan in ${placeLabel} — Official Rates & Booking`;
  const heroSubtitle = `Wide-bore 3.0 Tesla non-ionising MRI serving ${placeLabel} — nearest verified center: ${nearestHub}${distanceNote}. 92 official Plain & Contrast MRI examinations with mandatory implant safety screening.`;
  const eyebrow = `${regionName} · ${pincode ? `PIN ${pincode} · ` : ''}3.0T Wide-Bore · 0 mSv`;

  const quickAnswer = `Book a 3.0 Tesla wide-bore MRI Scan near ${placeLabel} at Henotic Diagnostics starting from ₹7,700 (indicative MRP ₹10,000 · 23% OFF). All Brain, Spine, Joint, Abdomen, MRCP, Prostate, Cardiac, and Whole Body scans are performed strictly in-center via ${nearestHub}${distanceNote}, with same-day digital films and FRCR/MD radiologist PDF reporting.`;

  const intro = `Patients across ${placeLabel} access non-ionising 3.0T wide-bore MRI imaging for Brain, Spine, Joints & MSK, Abdomen/Pelvis, MRCP, Prostate, and Cardiac protocols coordinated via ${nearestHub}${distanceNote}.${corridorNote}${
    neighborhoods ? ` Nearby neighborhoods served include ${neighborhoods}.` : ''
  }`;

  const localizedImageUrl = toAbsoluteMriImageUrl(
    page.primaryImage.url || MRI_IMAGES.heroWideBanner,
  );

  const localizedSections = [
    {
      heading: `Local 3.0T MRI Access & Safety Screening in ${placeShort}`,
      body: `Dedicated morning, afternoon, and evening wide-bore MRI slots serve ${placeLabel} through ${nearestHub}${distanceNote}.${corridorNote} Every patient receives mandatory implant, metal, and kidney-safety pre-screening prior to entering Zone IV, with same-day digital DICOM film links and PDF reporting.`,
    },
    ...page.sections,
  ];

  const localizedFaqs = [
    {
      question: `Where is the nearest 3.0T MRI Scan center serving ${placeShort}?`,
      answer: `Patients in ${placeLabel} are served via ${nearestHub}${distanceNote}. All MRI examinations are performed strictly in-center inside magnetically shielded wide-bore 3.0T suites with verified pre-scan implant clearance.`,
    },
    {
      question: `What is the cost of a plain MRI Scan in ${placeShort}?`,
      answer: `Standard single-region plain MRI scans (Brain, Cervical/Lumbar Spine, Knee, Shoulder, Hip, Abdomen, Pelvis) start at ₹7,700 (indicative MRP ₹10,000 · 23% OFF) for patients in ${placeLabel}. Contrast add-on is ₹3,000.`,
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
        alt: `3.0 Tesla wide-bore MRI Scan suite serving ${placeLabel}`,
      },
      sections: localizedSections,
      faqs: localizedFaqs,
    },
  };
}
