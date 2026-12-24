/**
 * Pathology & Lab Tests — shared domain types.
 *
 * Normalized shapes consumed by `src/components/pathology-test/` and populated
 * from Payload CMS (`pathology-panels`, `pathology-pages`, global `pathology-trust`)
 * or the static clinical fallback in `src/config/pathology-test/`.
 * Supports hybrid fulfillment (`collectionMode: 'both'`): 24/7 cold-chain doorstep
 * phlebotomy + walk-in automated NABL/ISO 15189 lab collection across 126 centers.
 */

export type TubeColor = 'lavender' | 'gold' | 'grey' | 'sterile' | 'swab' | 'multi';

export interface PathologyCategory {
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

export interface PathologyServiceFaq {
  q: string;
  a: string;
}

export interface PathologyServiceItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/pathology-lab-tests/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  canonicalUrl: string;
  categoryId: string;
  tagline: string;
  shortDesc: string;
  clinicalOverview: string;
  specimenType: string;
  tubeColor: TubeColor;
  fastingRequired: boolean;
  fastingNote: string;
  turnaroundTime: string;
  homeCollectionAvailable: boolean;
  priceHint: string;
  parametersMeasured: string[];
  whoShouldTest: string[];
  prepSteps: string[];
  interpretationHighlights: string[];
  image: string;
  imageAlt: string;
  serviceFaqs: PathologyServiceFaq[];
}

export interface SymptomTriageProfile {
  id: string;
  icon: string;
  title: string;
  summary: string;
  recommendedSlugs: string[];
  fastingSummary: string;
  badge: string;
}

export interface SpecimenTubeGuide {
  id: string;
  capName: string;
  code: string;
  capHex: string;
  tests: string;
  fasting: string;
  volume: string;
  note: string;
}

export interface SmartReportMetric {
  analyte: string;
  value: string;
  unit: string;
  refRange: string;
  status: 'optimal' | 'borderline' | 'attention';
  fillPct: number;
  note: string;
}

export interface SmartReportPreview {
  id: string;
  tabLabel: string;
  reportTitle: string;
  sampleId: string;
  panelCode: string;
  tatBadge: string;
  mdReviewer: string;
  summaryNote: string;
  metrics: SmartReportMetric[];
}

export interface PathologyFeaturedPackage {
  id: string;
  code: string;
  badge: string;
  title: string;
  params: string;
  fasting: string;
  tat: string;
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
  visitMode: 'home' | 'walkin';
}

export interface HomeCollectionStep {
  step: string;
  title: string;
  desc: string;
  tag: string;
}

export interface PreAnalyticalPrepRule {
  code: string;
  title: string;
  applies: string;
  rule: string;
  fasting: boolean;
}

export interface SixSigmaQaPillar {
  code: string;
  title: string;
  desc: string;
}

export interface LabWalkthroughStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface PathologyDoctor {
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

export interface PathologyCertificate {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface PathologyAward {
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

export interface PathologyPartnerLogo {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  website?: string;
}

export interface PathologyTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface PathologyReference {
  org: string;
  title: string;
  note: string;
}

export interface CrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}

export interface PathologyTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: LabWalkthroughStage[];
  doctors: PathologyDoctor[];
  certificates: PathologyCertificate[];
  awards: PathologyAward[];
  partners: PathologyPartnerLogo[];
  testimonials: PathologyTestimonial[];
  references: PathologyReference[];
}

export interface PathologyPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface PathologyPageSection {
  heading: string;
  body: string;
}

export interface PathologyFaqItem {
  question: string;
  answer: string;
}

export interface PathologyPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Blood Test"). */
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
  primaryImage: PathologyPrimaryImage;
  startingPriceLabel?: string;
  defaultCategoryId: 'all' | string;
  featuredPackageCodes: string[];
  highlightedServiceSlugs: string[];
  collectionMode: 'both';
  whoShouldBook: string[];
  sections: PathologyPageSection[];
  preparation: string[];
  faqs: PathologyFaqItem[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface PathologySiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface PathologyLocationContext {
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
  nearestSiblings?: PathologySiblingLocation[];
}

export interface PathologyPageData {
  routeSlug: string;
  page: PathologyPageContent;
  packages: PathologyFeaturedPackage[];
  services: PathologyServiceItem[];
  trust: PathologyTrustContent;
  locationContext?: PathologyLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface PathologyMacroRegion {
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

export interface PathologyGuideRow {
  dimension: string;
  fastingMetabolic: string;
  nonFastingRoutine: string;
  feverInfection: string;
}

export interface PathologyGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface PathologyGuideContent {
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
  comparisonRows: PathologyGuideRow[];
  decisionCards: PathologyGuideDecisionCard[];
  faqs: PathologyFaqItem[];
  lastReviewed: string;
}
