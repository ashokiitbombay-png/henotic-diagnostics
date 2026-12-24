/**
 * Pregnancy & Fetal Medicine Authority Pages — shared domain types.
 *
 * Normalized shapes consumed by `src/components/pregnancy-scan/` and populated
 * from Payload CMS (`pregnancy-panels`, `pregnancy-pages`, global `pregnancy-trust`)
 * or the static clinical fallback in `src/config/pregnancy-scan/`.
 * Strictly PCPNDT compliant — zero fetal sex determination content or claims.
 */

export type ObstetricPrepTag =
  | 'Full Bladder'
  | 'Empty Bladder (TVS)'
  | 'Comfortably Full / None'
  | 'No Prep Needed';

export interface PregnancyCategory {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  guidelineBadge: string;
  clinicalScope: string[];
  bannerImage: string;
  bannerAlt: string;
  accentBadge: string;
}

export interface PregnancyServiceFaq {
  q: string;
  a: string;
}

export interface PregnancyServiceItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/pregnancy-fetal-medicine/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  canonicalUrl: string;
  categoryId: string;
  gestationalWindow: string;
  trimesterTag: string;
  tagline: string;
  summary: string;
  clinicalDetail: string;
  whyTimingMatters: string;
  parametersEvaluated: string[];
  keyIndications: string[];
  transducer: string;
  guidelineStandard: string;
  prepTag: ObstetricPrepTag;
  prepInstructions: string;
  duration: string;
  tat: string;
  priceRange: string;
  popular?: boolean;
  imageUrl: string;
  serviceFaqs: PregnancyServiceFaq[];
}

export interface PregnancyTimelineMilestone {
  id: string;
  weeks: string;
  title: string;
  desc: string;
  serviceIds: string[];
}

export interface PregnancyFeaturedPackage {
  id: string;
  code: string;
  topPillLabel: string;
  title: string;
  subtitle: string;
  price: string;
  offerPrice: number;
  mrp: string;
  mrpPrice: number;
  savings: string;
  savingsPercent: number;
  discountBadge: string;
  tat: string;
  popular?: boolean;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  bookingName: string;
}

export interface MaternalScenarioItem {
  id: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
  matchHint: string;
  recommendedSlugs: string[];
  prepTip: string;
}

export interface TrimesterComparisonRow {
  parameter: string;
  early: string;
  nt: string;
  level2: string;
  growthDoppler: string;
  echoBpp: string;
  twins: string;
}

export interface MaternalWorkflowStep {
  code: string;
  phase: string;
  title: string;
  desc: string;
  metric: string;
  iconKey: string;
}

export interface ObstetricPrepProtocol {
  group: string;
  scans: string;
  rule: string;
  badgeClass: string;
}

export interface PreScanPcpndtChecklistItem {
  id: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: string;
}

export interface FetalReportingStandard {
  code: string;
  tag: string;
  title: string;
  desc: string;
  footer: string;
}

export interface SampleObstetricFinding {
  label: string;
  text: string;
}

export interface SampleObstetricReport {
  id: string;
  tabLabel: string;
  code: string;
  modality: string;
  ga: string;
  findings: SampleObstetricFinding[];
  impression: string;
  signedBy: string;
}

export interface MaternalSuiteStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface FetalMedicineDoctor {
  id: string;
  name: string;
  roleTitle: string;
  degrees: string;
  registration: string;
  experienceBadge: string;
  location: string;
  quote: string;
  bio: string;
  image: string;
  focus: string[];
}

export interface PregnancyCertificate {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface PregnancyAward {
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

export interface MaternalTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface PregnancyReference {
  code: string;
  org: string;
  title: string;
  url: string;
}

export interface PregnancyPartnerLogo {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  website?: string;
}

export interface PregnancyTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: MaternalSuiteStage[];
  doctors: FetalMedicineDoctor[];
  certificates: PregnancyCertificate[];
  awards: PregnancyAward[];
  partners: PregnancyPartnerLogo[];
  testimonials: MaternalTestimonial[];
  references: PregnancyReference[];
}

export interface PregnancyPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface PregnancyPageSection {
  heading: string;
  body: string;
}

export interface PregnancyFaqItem {
  question: string;
  answer: string;
}

export interface PregnancyPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Pregnancy Sonography"). */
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
  primaryImage: PregnancyPrimaryImage;
  /** Optional starting tariff pill (e.g. "From ₹1,400"). */
  startingPriceLabel?: string;
  /** Default category tab selected inside the 30-scan interactive directory. */
  defaultCategoryId: 'all' | string;
  /** Featured package codes prioritized for this pillar. */
  featuredPackageCodes: string[];
  /** Service slugs highlighted at the top of the pillar directory. */
  highlightedServiceSlugs: string[];
  whoShouldBook: string[];
  sections: PregnancyPageSection[];
  preparation: string[];
  faqs: PregnancyFaqItem[];
  relatedSlugs: string[];
  /** ISO date (YYYY-MM-DD) of last clinical review. */
  lastReviewed: string;
}

export interface PregnancySiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface PregnancyLocationContext {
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
  nearestSiblings?: PregnancySiblingLocation[];
}

export interface PregnancyPageData {
  routeSlug: string;
  page: PregnancyPageContent;
  packages: PregnancyFeaturedPackage[];
  services: PregnancyServiceItem[];
  trust: PregnancyTrustContent;
  locationContext?: PregnancyLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface PregnancyMacroRegion {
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

export interface PregnancyGuideComparisonRow {
  dimension: string;
  ntDating: string;
  level2Anomaly: string;
  growthDopplerBpp: string;
}

export interface PregnancyGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface PregnancyGuideContent {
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
  comparisonRows: PregnancyGuideComparisonRow[];
  decisionCards: PregnancyGuideDecisionCard[];
  faqs: PregnancyFaqItem[];
  lastReviewed: string;
}
