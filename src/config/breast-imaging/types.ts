/**
 * Breast Imaging & 3D Mammography — shared domain types.
 *
 * Normalized shapes consumed by `src/components/breast-imaging/` and populated
 * from Payload CMS (`breast-packages`, `breast-pages`, global `breast-trust`)
 * or the static clinical fallback in `src/config/breast-imaging/`.
 * Strictly in-center (`collectionMode: 'center'`): 100% female-led private suites,
 * AERB low-dose ALARA governance, ACR BI-RADS 0–6 & Density A–D reporting.
 */

export type BreastModalityType = 'dbt-xray' | 'ultrasound' | 'combined';

export interface BreastPillar {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  count: number;
  qualityBadge: string;
  bannerImage: string;
  bannerAlt: string;
  accentPill: string;
}

export interface BreastServiceFaq {
  q: string;
  a: string;
}

export interface BreastServiceItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/breast-imaging/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  canonicalUrl: string;
  pillarId: string;
  modalityType: BreastModalityType;
  tagline: string;
  shortDesc: string;
  clinicalOverview: string;
  radiationProfile: string;
  radiationFree: boolean;
  idealAgeGroup: string;
  examDuration: string;
  reportTurnaround: string;
  priceHint: string;
  comfortBadge: string;
  whatItDetects: string[];
  whoShouldChoose: string[];
  prepSteps: string[];
  biradsPathway: string[];
  image: string;
  imageAlt: string;
  serviceFaqs: BreastServiceFaq[];
}

export interface BreastAgeGuide {
  id: string;
  label: string;
  title: string;
  summary: string;
  recommendedSlugs: string[];
  badge: string;
}

export interface BreastModalityComparisonRow {
  feature: string;
  ffdm: string;
  dbt: string;
  sono: string;
  ffdmHighlight?: boolean;
}

export interface BreastBiradsCategory {
  code: string;
  label: string;
  tone: 'slate' | 'teal' | 'amber' | 'rose' | 'plum';
  meaning: string;
  detail: string;
  nextStep: string;
}

export interface BreastDensityGrade {
  grade: string;
  title: string;
  share: string;
  fillPct: number;
  note: string;
}

export interface BreastCarePackage {
  id: string;
  code: string;
  badge: string;
  title: string;
  modality: string;
  duration: string;
  price: string;
  offerPrice: number;
  mrp: string;
  mrpPrice: number;
  savings: string;
  savingsPercent: number;
  discountBadge: string;
  idealFor: string;
  includes: string[];
  imageUrl: string;
  imageAlt: string;
  bookingName: string;
  mode: 'screening' | 'diagnostic';
}

export interface BreastComfortStep {
  code: string;
  title: string;
  desc: string;
}

export interface BreastSanctuaryStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface BreastDoctor {
  id: string;
  name: string;
  role: string;
  degrees: string;
  registration: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  image: string;
  focus: string[];
}

export interface BreastCertificate {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface BreastAward {
  id: string;
  title: string;
  category: string;
  year: string;
  organization: string;
  description: string;
  image: string;
  badgeLabel: string;
  accentGlow: string;
}

export interface BreastPartnerLogo {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  website?: string;
}

export interface BreastTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface BreastReference {
  org: string;
  title: string;
  note: string;
}

export interface BreastCrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}

export interface BreastTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: BreastSanctuaryStage[];
  doctors: BreastDoctor[];
  certificates: BreastCertificate[];
  awards: BreastAward[];
  partners: BreastPartnerLogo[];
  testimonials: BreastTestimonial[];
  references: BreastReference[];
}

export interface BreastPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface BreastPageSection {
  heading: string;
  body: string;
}

export interface BreastFaqItem {
  question: string;
  answer: string;
}

export interface BreastPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Mammography"). */
  keyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  /** Concise 30-80 word direct answer for AEO / AI Overview / featured snippet. */
  quickAnswer: string;
  primaryImage: BreastPrimaryImage;
  startingPriceLabel?: string;
  defaultPillarId: 'all' | string;
  featuredPackageCodes: string[];
  highlightedServiceSlugs: string[];
  /** Breast imaging is strictly in-center inside private female-led suites. */
  collectionMode: 'center';
  whoShouldBook: string[];
  sections: BreastPageSection[];
  preparation: string[];
  faqs: BreastFaqItem[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface BreastSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface BreastLocationContext {
  regionSlug: string;
  regionName: string;
  macroRegionSlug?: string;
  macroRegionName?: string;
  isMacroHub?: boolean;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  coldChainEta?: string;
  nearestPartnerHub?: string;
  nearestHubLocality?: string;
  nearestHubPincode?: string;
  distanceToNearestHubKm?: number | null;
  distanceToFlagshipKm?: number | null;
  corridorSummary?: string;
  canonicalPath?: string;
  isIndexable?: boolean;
  microNeighborhoods?: string[];
  nearestSiblings?: BreastSiblingLocation[];
}

export interface BreastPageData {
  routeSlug: string;
  page: BreastPageContent;
  packages: BreastCarePackage[];
  services: BreastServiceItem[];
  trust: BreastTrustContent;
  locationContext?: BreastLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface BreastMacroRegion {
  slug: string;
  name: string;
  shortName: string;
  legacyRegionKeys: string[];
  primaryLegacyRegion: string;
  description: string;
  dispatchHubName: string;
  dispatchHubLocality: string;
  dispatchHubPincode: string;
  coldChainEta: string;
  corridorSummary: string;
  isComposite: boolean;
  isSitemapShard: boolean;
}

export interface BreastGuideRow {
  dimension: string;
  ffdm2d: string;
  dbt3d: string;
  sonomammography: string;
}

export interface BreastGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface BreastGuideContent {
  slug: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  quickAnswer: string;
  heroImage: string;
  heroImageAlt: string;
  comparisonRows: BreastGuideRow[];
  decisionCards: BreastGuideDecisionCard[];
  faqs: BreastFaqItem[];
  lastReviewed: string;
}
