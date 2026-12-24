/**
 * Doppler Studies & Vascular Hemodynamics — shared domain types.
 *
 * Normalized shapes consumed by `src/components/doppler-scan/` and populated
 * from Payload CMS (`doppler-panels`, `doppler-pages`, global `doppler-trust`)
 * or the static clinical fallback in `src/config/doppler-scan/`.
 * Strictly in-center, contrast-free, radiation-free; obstetric Dopplers are
 * strictly PCPNDT compliant with zero fetal sex determination.
 */

export type DopplerPrepTag =
  | 'No Prep Needed'
  | '6–8h Fast'
  | 'Urgent Same-Day'
  | 'PCPNDT Photo ID';

export interface DopplerCategory {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  flowBadge: string;
  clinicalScope: string[];
  bannerImage: string;
  bannerAlt: string;
  accentBadge: string;
}

export interface DopplerServiceFaq {
  q: string;
  a: string;
}

export interface DopplerServiceItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  /** Canonical 4-level physical silo URL inside `/services/doppler-studies/[pillar]`. */
  href: string;
  /** Canonical pillar slug owning this keyword (zero cannibalization). */
  pillarSlug: string;
  canonicalUrl: string;
  categoryId: string;
  vesselTerritory: string;
  dopplerMode: string;
  tagline: string;
  summary: string;
  clinicalDetail: string;
  clinicalThresholds: string;
  vesselsMapped: string[];
  keyIndications: string[];
  transducer: string;
  guidelineStandard: string;
  prepTag: DopplerPrepTag;
  prepInstructions: string;
  duration: string;
  tat: string;
  priceRange: string;
  popular?: boolean;
  imageUrl: string;
  serviceFaqs: DopplerServiceFaq[];
}

export interface VascularTerritoryZone {
  id: string;
  label: string;
  sub: string;
  metric: string;
  desc: string;
  slugs: string[];
}

export interface DopplerFeaturedPackage {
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

export interface DopplerScenarioItem {
  id: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
  matchHint: string;
  recommendedSlugs: string[];
  prepTip: string;
}

export interface DopplerComparisonRow {
  parameter: string;
  carotid: string;
  renal: string;
  pad: string;
  dvt: string;
  ob: string;
}

export interface DopplerWorkflowStep {
  code: string;
  phase: string;
  title: string;
  desc: string;
  metric: string;
  iconKey: string;
}

export interface DopplerPrepProtocol {
  group: string;
  scans: string;
  rule: string;
  badgeClass: string;
}

export interface DopplerChecklistItem {
  id: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: string;
}

export interface HemodynamicGradingStandard {
  code: string;
  tag: string;
  title: string;
  desc: string;
  footer: string;
}

export interface SampleDopplerFinding {
  label: string;
  text: string;
}

export interface SampleDopplerReport {
  id: string;
  tabLabel: string;
  code: string;
  modality: string;
  indication: string;
  findings: SampleDopplerFinding[];
  impression: string;
  signedBy: string;
}

export interface VascularSuiteStage {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface VascularDoctor {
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

export interface DopplerCertificate {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface DopplerAward {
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

export interface DopplerTestimonial {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface DopplerReference {
  code: string;
  org: string;
  title: string;
  url: string;
}

export interface DopplerPartnerLogo {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  website?: string;
}

export interface DopplerTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: VascularSuiteStage[];
  doctors: VascularDoctor[];
  certificates: DopplerCertificate[];
  awards: DopplerAward[];
  partners: DopplerPartnerLogo[];
  testimonials: DopplerTestimonial[];
  references: DopplerReference[];
}

export interface DopplerPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface DopplerPageSection {
  heading: string;
  body: string;
}

export interface DopplerFaqItem {
  question: string;
  answer: string;
}

export interface DopplerPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Color Doppler"). */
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
  primaryImage: DopplerPrimaryImage;
  /** Optional starting tariff pill (e.g. "From ₹1,800"). */
  startingPriceLabel?: string;
  /** Default category tab selected inside the 21-scan interactive directory. */
  defaultCategoryId: 'all' | string;
  /** Featured package codes prioritized for this pillar. */
  featuredPackageCodes: string[];
  /** Service slugs highlighted at the top of the pillar directory. */
  highlightedServiceSlugs: string[];
  whoShouldBook: string[];
  sections: DopplerPageSection[];
  preparation: string[];
  faqs: DopplerFaqItem[];
  relatedSlugs: string[];
  /** ISO date (YYYY-MM-DD) of last clinical review. */
  lastReviewed: string;
}

export interface DopplerSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface DopplerLocationContext {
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
  nearestSiblings?: DopplerSiblingLocation[];
}

export interface DopplerPageData {
  routeSlug: string;
  page: DopplerPageContent;
  packages: DopplerFeaturedPackage[];
  services: DopplerServiceItem[];
  trust: DopplerTrustContent;
  locationContext?: DopplerLocationContext;
  source: {
    page: 'payload' | 'static';
    packages: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface DopplerMacroRegion {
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

export interface DopplerGuideComparisonRow {
  dimension: string;
  colorDoppler: string;
  ctAngio: string;
  mrAngio: string;
}

export interface DopplerGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface DopplerGuideContent {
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
  comparisonRows: DopplerGuideComparisonRow[];
  decisionCards: DopplerGuideDecisionCard[];
  faqs: DopplerFaqItem[];
  lastReviewed: string;
}
