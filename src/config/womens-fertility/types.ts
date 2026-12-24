/**
 * Women's Health & Fertility Services — shared domain types.
 *
 * Normalized shapes consumed by `src/components/womens-fertility/` and populated
 * from Payload CMS (`fertility-packages`, `fertility-pages`, global `fertility-trust`)
 * or the static clinical fallback in `src/config/womens-fertility/`.
 * Strictly in-center (`collectionMode: 'center'`) for TVS/TAS/HSG/SSG imaging:
 * 100% female-led private suites, PCPNDT & AERB ALARA compliant, Day 7–10 tubal safety.
 */

export type FertilityScanMethod = 'tvs-us' | 'hsg-xray' | 'ssg-saline' | 'combined';

export type FertilityPillarId = 'cycle-ovulation' | 'fertility-pelvic' | 'tubal-reproductive';

export interface FertilityPillar {
  id: FertilityPillarId;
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

export interface FertilityServiceFaq {
  q: string;
  a: string;
}

export interface FertilityServiceItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/womens-fertility/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  canonicalUrl: string;
  pillarId: FertilityPillarId;
  scanMethod: FertilityScanMethod;
  tagline: string;
  shortDesc: string;
  clinicalOverview: string;
  cycleWindow: string;
  radiationFree: boolean;
  examDuration: string;
  reportTurnaround: string;
  priceHint: string;
  bladderPrep: string;
  parametersEvaluated: string[];
  whoShouldChoose: string[];
  prepSteps: string[];
  ivfRelayHighlights: string[];
  image: string;
  imageAlt: string;
  serviceFaqs: FertilityServiceFaq[];
}

export interface FertilityCyclePhase {
  id: string;
  window: string;
  label: string;
  title: string;
  summary: string;
  recommendedSlugs: string[];
  badge: string;
}

export interface FollicleMilestoneVisit {
  visit: string;
  day: string;
  phase: string;
  size: string;
  lining: string;
  note: string;
  progressPct: number;
}

export interface HsgVsSsgRow {
  factor: string;
  hsg: string;
  ssg: string;
}

export interface FertilityCarePackage {
  id: string;
  code: string;
  badge: string;
  title: string;
  method: string;
  window: string;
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
  mode: 'cycle' | 'single';
}

export interface FertilityPrepCard {
  code: string;
  title: string;
  desc: string;
}

export interface FertilitySanctuaryStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface FertilityDoctor {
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

export interface FertilityCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface FertilityAwardItem {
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

export interface FertilityPartnerItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  website?: string;
}

export interface FertilityTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface FertilityClinicalReference {
  org: string;
  title: string;
  note: string;
}

export interface FertilityCrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}

export interface FertilityTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: FertilitySanctuaryStage[];
  doctors: FertilityDoctor[];
  certificates: FertilityCertificateItem[];
  awards: FertilityAwardItem[];
  partners: FertilityPartnerItem[];
  testimonials: FertilityTestimonial[];
  references: FertilityClinicalReference[];
}

export interface FertilityPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface FertilityPageSection {
  heading: string;
  body: string;
}

export interface FertilityFaq {
  question: string;
  answer: string;
}

export interface FertilityPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Follicular Study"). */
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
  primaryImage: FertilityPrimaryImage;
  startingPriceLabel?: string;
  defaultPillarId: 'all' | FertilityPillarId;
  featuredPackageCodes: string[];
  highlightedServiceSlugs: string[];
  /** TVS/TAS/HSG/SSG imaging is strictly in-center inside private female-led suites. */
  collectionMode: 'center';
  whoShouldBook: string[];
  sections: FertilityPageSection[];
  preparation: string[];
  faqs: FertilityFaq[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface FertilitySiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface FertilityLocationContext {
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
  nearestSiblings?: FertilitySiblingLocation[];
}

export interface FertilityPageData {
  routeSlug: string;
  page: FertilityPageContent;
  packages: FertilityCarePackage[];
  services: FertilityServiceItem[];
  trust: FertilityTrustContent;
  locationContext?: FertilityLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface FertilityMacroRegion {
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

export interface FertilityGuideRow {
  dimension: string;
  follicularStudy: string;
  hsgTest: string;
  ssgTest: string;
}

export interface FertilityGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface FertilityGuideContent {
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
  comparisonRows: FertilityGuideRow[];
  decisionCards: FertilityGuideDecisionCard[];
  faqs: FertilityFaq[];
  lastReviewed: string;
}
