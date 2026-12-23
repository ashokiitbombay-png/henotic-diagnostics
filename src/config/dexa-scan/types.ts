/**
 * DEXA Bone Density & Osteoporosis Authority Pages — shared domain types.
 *
 * Normalized shapes consumed by `src/components/dexa-scan/` and populated
 * from Payload CMS (`dexa-panels`, `dexa-pages`, global `dexa-trust`)
 * or the static clinical fallback in `src/config/dexa-scan/`.
 */

export type DexaPanelCode = 'DEXA-SINGLE' | 'DEXA-3SITE' | 'DEXA-WHOLE';

export interface DexaPanelArchTheme {
  archBg: string;
  accentBorder: string;
  glow: string;
  lineColor: string;
  gradientBelowImage: string;
  cardHeaderTint: string;
  badgeBg: string;
  ctaGradient: string;
}

export interface DexaPanelParameter {
  param: string;
  detail: string;
}

export interface DexaPanel {
  id: string;
  code: DexaPanelCode | string;
  badgeNumber: string;
  topPillLabel: string;
  discountBadge: string;
  tags: string[];
  testsCountNumber: string;
  testsCountUnit: string;
  shortTag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  totalTestsLabel: string;
  totalTestsCount: string;
  tat: string;
  mrp: number;
  offerPrice: number;
  savings: number;
  scanType: string;
  recommendedFor: string;
  popular: boolean;
  ribbonText: string;
  colHeaders: [string, string];
  archTheme: DexaPanelArchTheme;
  parameters: DexaPanelParameter[];
}

export interface DexaComparisonRow {
  parameter: string;
  single: 'included' | 'excluded' | string;
  dual: 'included' | 'excluded' | string;
  whole: 'included' | 'excluded' | string;
}

export interface DexaPrerequisite {
  req: string;
  detail: string;
}

export type DexaProcessIconName =
  | 'Stethoscope'
  | 'ClipboardCheck'
  | 'UserCheck'
  | 'ShieldCheck'
  | 'ScanLine'
  | 'Gauge'
  | 'FileText'
  | 'HeartHandshake';

export interface DexaProcessStep {
  step: string;
  title: string;
  desc: string;
  iconName: DexaProcessIconName;
}

export interface DexaProcedureSpec {
  param: string;
  detail: string;
}

export interface DexaPrepChecklistItem {
  id: string;
  title: string;
  timing: string;
  badgeStyle: string;
  detail: string;
}

export interface DexaTScoreZone {
  zone: string;
  title: string;
  scoreRange: string;
  riskLabel: string;
  badgeClass: string;
  dotClass: string;
  ringClass: string;
  barClass: string;
  meaning: string;
  nextStep: string;
}

export interface DexaReportHighlight {
  title: string;
  desc: string;
}

export interface DexaPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface DexaPageSection {
  heading: string;
  body: string;
}

export interface DexaFaqItem {
  question: string;
  answer: string;
}

export interface DexaPageContent {
  slug: string;
  /** Primary target keyword (e.g. "DEXA Bone Scan"). */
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
  primaryImage: DexaPrimaryImage;
  /** Optional transparent cutout/secondary visual override. */
  cutoutImage?: string;
  /** Optional human-readable starting price pill (e.g. "₹4,500"). */
  startingPriceLabel?: string;
  /** Panel codes ordered for this keyword intent (e.g. ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE']). */
  featuredPanelCodes: string[];
  whoShouldBook: string[];
  sections: DexaPageSection[];
  faqs: DexaFaqItem[];
  relatedSlugs: string[];
  /** ISO date (YYYY-MM-DD) of last clinical review. */
  lastReviewed: string;
}

export interface DexaSiblingLink {
  slug: string;
  name: string;
  pincode: string;
  regionSlug: string;
  distanceKm: number;
  href: string;
}

export interface DexaMacroRegionHub {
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

export interface DexaGuideComparisonRow {
  dimension: string;
  dexa: string;
  nuclearBoneScan: string;
  qctOrHeelQus: string;
}

export interface DexaGuideDecisionCard {
  id: string;
  badge: string;
  title: string;
  priceTag: string;
  bestFor: string[];
  href: string;
  ctaLabel: string;
  accentClass: string;
}

export interface DexaGuideContent {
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
  comparisonRows: DexaGuideComparisonRow[];
  decisionCards: DexaGuideDecisionCard[];
  sections: DexaPageSection[];
  faqs: DexaFaqItem[];
  lastReviewed: string;
}

export interface DexaInfrastructureItem {
  title: string;
  subtitle: string;
  image: string;
  tag: string;
}

export interface DexaDoctorHighlight {
  label: string;
  value: string;
}

export interface DexaDoctorTheme {
  headerBg: string;
  accentLine: string;
  pillBg: string;
  ringBorder: string;
  shadowGlow: string;
  ctaBg: string;
  checkColor: string;
}

export interface DexaDoctorProfile {
  id: string;
  name: string;
  roleTitle: string;
  degrees: string;
  location: string;
  experienceBadge: string;
  quote: string;
  bio: string;
  image: string;
  highlights: DexaDoctorHighlight[];
  focus: string[];
  theme: DexaDoctorTheme;
}

export interface DexaCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface DexaAwardItem {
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

export interface DexaTestimonialItem {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface DexaGoogleRating {
  rating: number;
  reviewCount: number;
  profileUrl: string;
  mapsUrl: string;
}

export interface DexaTrustContent {
  googleRating: DexaGoogleRating;
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: DexaInfrastructureItem[];
  doctors: DexaDoctorProfile[];
  certificates: DexaCertificateItem[];
  awards: DexaAwardItem[];
  testimonials: DexaTestimonialItem[];
}

export interface DexaLocationContext {
  regionSlug?: string;
  regionName?: string;
  macroRegionSlug?: string;
  macroRegionName?: string;
  isMacroHub?: boolean;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  homeCollectionTurnaround?: string;
  coldChainEta?: string;
  corridorSummary?: string;
  canonicalPath?: string;
  distanceToNearestHubKm?: number;
  distanceToFlagshipKm?: number;
  nearestPartnerHub?: string;
  nearestHubLocality?: string;
  nearestHubPincode?: string;
  microNeighborhoods?: string[];
  nearestSiblings?: DexaSiblingLink[];
  siblingLocations?: DexaSiblingLink[];
}

export interface DexaPageData {
  routeSlug: string;
  page: DexaPageContent;
  panels: DexaPanel[];
  trust: DexaTrustContent;
  locationContext?: DexaLocationContext;
  source: {
    page: 'payload' | 'static';
    panels: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}
