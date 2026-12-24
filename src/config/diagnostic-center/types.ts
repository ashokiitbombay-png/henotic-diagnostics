/**
 * Diagnostic Services & Multi-Specialty Center — shared domain types.
 *
 * Normalized shapes consumed by `src/components/diagnostic-center/` and populated
 * from Payload CMS (`diagnostic-panels`, `diagnostic-pages`, global `diagnostic-trust`)
 * or the static clinical fallback in `src/config/diagnostic-center/`.
 * Supports hybrid fulfillment: 24/7 home phlebotomy for pathology/blood/NGS +
 * in-center AERB/PCPNDT-compliant imaging suites (zero fetal sex determination).
 */

export type DiagnosticAccessTag =
  | '24/7 Home + Walk-In'
  | 'Walk-In Imaging Suite'
  | 'Integrated Care';

export interface DiagnosticPillarGroup {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  qualityBadge: string;
  clinicalScope: string[];
  bannerImage: string;
  bannerAlt: string;
  accentBadge: string;
}

export interface DiagnosticServiceFaq {
  q: string;
  a: string;
}

export interface DiagnosticServiceItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/diagnostic-services/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  canonicalUrl: string;
  pillarId: string;
  departmentScope: string;
  accreditationTag: string;
  tagline: string;
  summary: string;
  clinicalDetail: string;
  qualityGovernance: string;
  coreCapabilities: string[];
  keyUseCases: string[];
  technologyStack: string;
  accessTag: DiagnosticAccessTag;
  prepInstructions: string;
  tat: string;
  priceRange: string;
  popular?: boolean;
  imageUrl: string;
  serviceFaqs: DiagnosticServiceFaq[];
}

export interface DepartmentExplorerTab {
  id: string;
  label: string;
  tagline: string;
  highlights: string[];
  tat: string;
  mode: string;
  linkedSlugs: string[];
}

export interface DiagnosticFeaturedPackage {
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
  visitMode: 'home' | 'walkin';
}

export interface DiagnosticTriageScenario {
  id: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
  matchHint: string;
  recommendedSlugs: string[];
  prepTip: string;
}

export interface DiagnosticComparisonRow {
  parameter: string;
  radiology: string;
  pathology: string;
  checkups: string;
  molecular: string;
  homeCare: string;
}

export interface DiagnosticWorkflowStep {
  code: string;
  phase: string;
  title: string;
  desc: string;
  metric: string;
  iconKey: string;
}

export interface DiagnosticPrepGuide {
  group: string;
  tests: string;
  rule: string;
  badgeClass: string;
}

export interface DiagnosticChecklistItem {
  id: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: string;
}

export interface DiagnosticQualityPillar {
  code: string;
  tag: string;
  title: string;
  desc: string;
  footer: string;
}

export interface SampleInstitutionalReportRow {
  label: string;
  value: string;
}

export interface SampleInstitutionalReport {
  id: string;
  tabLabel: string;
  code: string;
  title: string;
  meta: string;
  rows: SampleInstitutionalReportRow[];
  summary: string;
  signedBy: string;
}

export interface FacilityWalkthroughStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface InstitutionalDoctor {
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

export interface DiagnosticCertificate {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface DiagnosticAward {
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

export interface DiagnosticPartnerLogo {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  website?: string;
}

export interface DiagnosticTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface DiagnosticReference {
  code: string;
  org: string;
  title: string;
  url: string;
}

export interface CrossEcosystemHub {
  code: string;
  name: string;
  count: string;
  desc: string;
  href: string;
}

export interface DiagnosticTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: FacilityWalkthroughStage[];
  doctors: InstitutionalDoctor[];
  certificates: DiagnosticCertificate[];
  awards: DiagnosticAward[];
  partners: DiagnosticPartnerLogo[];
  testimonials: DiagnosticTestimonial[];
  references: DiagnosticReference[];
}

export interface DiagnosticPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface DiagnosticPageSection {
  heading: string;
  body: string;
}

export interface DiagnosticFaqItem {
  question: string;
  answer: string;
}

export interface DiagnosticPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Diagnostic Center"). */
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
  primaryImage: DiagnosticPrimaryImage;
  /** Optional starting tariff pill (e.g. "From ₹150"). */
  startingPriceLabel?: string;
  /** Default pillar tab selected inside the 10-service directory. */
  defaultPillarId: 'all' | string;
  /** Featured package codes prioritized for this pillar. */
  featuredPackageCodes: string[];
  /** Service slugs highlighted at the top of the directory. */
  highlightedServiceSlugs: string[];
  /** Booking collection mode: pathology/hub support 'both', imaging-only pillars use 'center'. */
  collectionMode: 'both' | 'center';
  whoShouldBook: string[];
  sections: DiagnosticPageSection[];
  preparation: string[];
  faqs: DiagnosticFaqItem[];
  relatedSlugs: string[];
  /** ISO date (YYYY-MM-DD) of last clinical review. */
  lastReviewed: string;
}

export interface DiagnosticSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface DiagnosticLocationContext {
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
  nearestSiblings?: DiagnosticSiblingLocation[];
}

export interface DiagnosticPageData {
  routeSlug: string;
  page: DiagnosticPageContent;
  packages: DiagnosticFeaturedPackage[];
  services: DiagnosticServiceItem[];
  trust: DiagnosticTrustContent;
  locationContext?: DiagnosticLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface DiagnosticMacroRegion {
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

export interface DiagnosticGuideComparisonRow {
  dimension: string;
  diagnosticCenter: string;
  pathologyLab: string;
  radiologyCenter: string;
}

export interface DiagnosticGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface DiagnosticGuideContent {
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
  comparisonRows: DiagnosticGuideComparisonRow[];
  decisionCards: DiagnosticGuideDecisionCard[];
  faqs: DiagnosticFaqItem[];
  lastReviewed: string;
}
