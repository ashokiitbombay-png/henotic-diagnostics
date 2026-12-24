/**
 * Ultrasound & Sonography Authority Pages — shared domain types.
 *
 * Normalized shapes consumed by `src/components/ultrasound-scan/` and populated
 * from Payload CMS (`ultrasound-panels`, `ultrasound-pages`, global `ultrasound-trust`)
 * or the static clinical fallback in `src/config/ultrasound-scan/`.
 */

export type PrepTag =
  | 'No Prep Needed'
  | '6–8h Fast'
  | 'Full Bladder'
  | 'Fast + Full Bladder'
  | 'Empty Bladder'
  | 'Coagulation Profile';

export interface SonographyCategory {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  probeRange: string;
  clinicalScope: string[];
  bannerImage: string;
  bannerAlt: string;
  accentBadge: string;
}

export interface SonographyServiceItem {
  id: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/ultrasound-sonography/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  categoryId: string;
  tagline: string;
  summary: string;
  clinicalDetail: string;
  structuresEvaluated: string[];
  keyIndications: string[];
  transducer: string;
  prepTag: PrepTag;
  prepInstructions: string;
  duration: string;
  tat: string;
  priceRange: string;
  popular?: boolean;
  imageUrl: string;
}

export interface UltrasoundFeaturedPackage {
  id: string;
  code: string;
  badgeNumber: number;
  topPillLabel: string;
  title: string;
  subtitle: string;
  price: string;
  offerPrice: number;
  mrp: string;
  mrpNumeric: number;
  savings: string;
  discountBadge: string;
  tat: string;
  prep: string;
  popular?: boolean;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  linkedServiceIds: string[];
}

export interface SymptomMatcherScenario {
  id: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
  matchHint: string;
  recommendedIds: string[];
  prepReminder: string;
}

export interface ModalityComparisonRow {
  parameter: string;
  abdomen: string;
  kub: string;
  smallParts: string;
  endo: string;
  guided: string;
}

export interface SonographyWorkflowStep {
  code: string;
  phase: string;
  title: string;
  desc: string;
  metric: string;
  iconKey: string;
}

export interface PreparationProtocol {
  group: string;
  scans: string;
  rule: string;
  badgeClass: string;
}

export interface PreScanChecklistItem {
  id: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: string;
}

export interface ReportingStandard {
  code: string;
  tag: string;
  title: string;
  desc: string;
  footer: string;
}

export interface SampleReportFinding {
  organ: string;
  text: string;
}

export interface SampleSonographyReport {
  id: string;
  tabLabel: string;
  code: string;
  modality: string;
  indication: string;
  findings: SampleReportFinding[];
  impression: string;
  signedBy: string;
}

export interface ImagingSuiteStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface UltrasoundDoctor {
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

export interface UltrasoundCertificate {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface UltrasoundAward {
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

export interface UltrasoundTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface UltrasoundReference {
  code: string;
  org: string;
  title: string;
  url: string;
}

export interface UltrasoundTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: ImagingSuiteStage[];
  doctors: UltrasoundDoctor[];
  certificates: UltrasoundCertificate[];
  awards: UltrasoundAward[];
  testimonials: UltrasoundTestimonial[];
  references: UltrasoundReference[];
}

export interface UltrasoundPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface UltrasoundPageSection {
  heading: string;
  body: string;
}

export interface UltrasoundFaqItem {
  question: string;
  answer: string;
}

export interface UltrasoundPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Ultrasound Scan"). */
  keyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  /** Concise 35-70 word direct answer for AEO / AI Overview / featured snippet. */
  quickAnswer: string;
  primaryImage: UltrasoundPrimaryImage;
  /** Optional starting tariff pill (e.g. "₹1,200"). */
  startingPriceLabel?: string;
  /** Default category tab selected inside the 34-service interactive directory. */
  defaultCategoryId: 'all' | string;
  /** Featured package codes prioritized for this pillar. */
  featuredPackageCodes: string[];
  /** Service IDs highlighted at the top of the pillar directory. */
  highlightedServiceIds: string[];
  whoShouldBook: string[];
  sections: UltrasoundPageSection[];
  preparation: string[];
  faqs: UltrasoundFaqItem[];
  relatedSlugs: string[];
  /** ISO date (YYYY-MM-DD) of last clinical review. */
  lastReviewed: string;
}

export interface UltrasoundSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface UltrasoundLocationContext {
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
  nearestSiblings?: UltrasoundSiblingLocation[];
}

export interface UltrasoundPageData {
  routeSlug: string;
  page: UltrasoundPageContent;
  packages: UltrasoundFeaturedPackage[];
  services: SonographyServiceItem[];
  trust: UltrasoundTrustContent;
  locationContext?: UltrasoundLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface UltrasoundMacroRegionHub {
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

export interface UltrasoundGuideComparisonRow {
  dimension: string;
  ultrasound: string;
  doppler: string;
  ctMri: string;
}

export interface UltrasoundGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface UltrasoundGuideContent {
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
  comparisonRows: UltrasoundGuideComparisonRow[];
  decisionCards: UltrasoundGuideDecisionCard[];
  faqs: UltrasoundFaqItem[];
  lastReviewed: string;
}
