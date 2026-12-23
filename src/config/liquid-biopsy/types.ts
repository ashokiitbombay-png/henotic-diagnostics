/**
 * Liquid Biopsy NGS & ctDNA Oncology Profiling Authority Pages — shared domain types.
 *
 * Normalized shapes consumed by `src/components/liquid-biopsy/` and populated
 * from Payload CMS (`liquid-biopsy-panels`, `liquid-biopsy-pages`, global `liquid-biopsy-trust`)
 * or the static clinical fallback in `src/config/liquid-biopsy/`.
 */

export type LiquidBiopsyPanelCode =
  | 'LB-TARGETED-50'
  | 'LB-CGP-500'
  | 'LB-MRD-DEEP';

export interface LiquidBiopsyPanelArchTheme {
  archBg: string;
  accentBorder: string;
  glow: string;
  lineColor: string;
  gradientBelowImage: string;
  cardHeaderTint: string;
  badgeBg: string;
  ctaGradient: string;
}

export interface LiquidBiopsyPanelParameter {
  param: string;
  detail: string;
}

export interface LiquidBiopsyPanel {
  id: string;
  code: LiquidBiopsyPanelCode | string;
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
  sampleType: string;
  recommendedFor: string;
  popular: boolean;
  ribbonText: string;
  colHeaders: [string, string];
  archTheme: LiquidBiopsyPanelArchTheme;
  parameters: LiquidBiopsyPanelParameter[];
}

export interface LiquidBiopsyClinicalScenario {
  id: string;
  code: string;
  tag: string;
  iconKey: 'tissue' | 'driver' | 'cgp' | 'resistance' | 'mrd' | 'longitudinal';
  matchHint: string;
  recommendedPanelCode: LiquidBiopsyPanelCode;
  topBar: string;
  iconWrap: string;
  tagClass: string;
  dotClass: string;
  selectedCard: string;
  selectedCheck: string;
  hoverBorder: string;
  title: string;
  desc: string;
}

export interface LiquidBiopsyAddOn {
  code: string;
  tag: string;
  name: string;
  purpose: string;
  footer: string;
  iconKey: 'tissue' | 'germline' | 'imaging' | 'markers' | 'organ';
  topBar: string;
  iconWrap: string;
  tagClass: string;
  dotClass: string;
  hoverBorder: string;
  href: string;
}

export interface LiquidBiopsyComparisonRow {
  parameter: string;
  targeted: string;
  mrd: string;
  comprehensive: string;
}

export interface LiquidBiopsyPrerequisite {
  req: string;
  detail: string;
}

export type LiquidBiopsyProcessIconName =
  | 'Stethoscope'
  | 'Target'
  | 'Droplets'
  | 'ShieldCheck'
  | 'Dna'
  | 'Microscope'
  | 'FileText'
  | 'HeartHandshake';

export interface LiquidBiopsyProcessStep {
  code: string;
  step: string;
  phase: string;
  title: string;
  desc: string;
  metric: string;
  iconName: LiquidBiopsyProcessIconName;
  topBar: string;
  badgeClass: string;
  iconWrap: string;
  dotClass: string;
  hoverBorder: string;
}

export interface LiquidBiopsySampleSpec {
  param: string;
  detail: string;
}

export interface LiquidBiopsyChecklistItem {
  id: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: string;
}

export interface LiquidBiopsyResultOutcome {
  id: string;
  zoneLabel: string;
  title: string;
  scoreRange: string;
  barClass: string;
  badgeClass: string;
  ringClass: string;
  focusClass: string;
  dotClass: string;
  meaning: string;
  clinicalFocus: string;
}

export interface LiquidBiopsyReportHighlight {
  code: string;
  tag: string;
  title: string;
  desc: string;
  footer: string;
  iconKey: 'dna' | 'target' | 'sparkles' | 'shield';
  topBar: string;
  iconWrap: string;
  tagClass: string;
  dotClass: string;
  hoverBorder: string;
}

export interface LiquidBiopsyTimeSlotGroup {
  id: string;
  label: string;
  shortLabel: string;
  window: string;
  badge: string;
  slots: string[];
}

export interface LiquidBiopsyInternalCluster {
  id: 'genomics' | 'imaging' | 'pathology';
  label: string;
  title: string;
  subtitle: string;
  accentBorder: string;
  badgeClass: string;
  hoverClass: string;
  links: Array<{ name: string; href: string }>;
}

export interface LiquidBiopsyRegionalHub {
  code: string;
  label: string;
  sub: string;
  badge: string;
  feature: string;
  iconKey: 'hub' | 'lab' | 'pickup' | 'city';
  accentBar: string;
  badgeClass: string;
  iconWrap: string;
  hoverBorder: string;
  href: string;
}

export interface LiquidBiopsyAuthorityReference {
  org: string;
  tag: string;
  title: string;
  href: string;
}

export interface LiquidBiopsyPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface LiquidBiopsyPageSection {
  heading: string;
  body: string;
}

export interface LiquidBiopsyFaqItem {
  question: string;
  answer: string;
}

export interface LiquidBiopsyPageContent {
  slug: string;
  keyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  quickAnswer: string;
  primaryImage: LiquidBiopsyPrimaryImage;
  featuredPanelCodes: string[];
  whoShouldBook: string[];
  sections: LiquidBiopsyPageSection[];
  faqs: LiquidBiopsyFaqItem[];
  relatedSlugs: string[];
  lastReviewed: string;
  isPrimaryPillar?: boolean;
  heroBadge?: string;
  shortTitle?: string;
  hubSummary?: string;
  idealFor?: string;
  priceLabel?: string;
  tatLabel?: string;
  recommendedPanelCodes?: string[];
  heroImage?: {
    url: string;
    alt: string;
  };
  relatedGuideSlug?: string;
}

export interface LiquidBiopsySiblingLink {
  slug: string;
  name: string;
  pincode?: string;
  distanceKm: number;
  etaMinutes?: string;
  href: string;
}

export interface LiquidBiopsyMacroRegionHub {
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

export interface LiquidBiopsyGuideComparisonRow {
  dimension: string;
  liquidBiopsy: string;
  tissueBiopsy: string;
  singleGenePcr: string;
}

export interface LiquidBiopsyGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface LiquidBiopsyGuideContent {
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
  comparisonRows: LiquidBiopsyGuideComparisonRow[];
  decisionCards: LiquidBiopsyGuideDecisionCard[];
  sections: LiquidBiopsyPageSection[];
  faqs: LiquidBiopsyFaqItem[];
  lastReviewed: string;
}

export interface LiquidBiopsyInfraPhase {
  id: string;
  label: string;
  shortLabel: string;
}

export interface LiquidBiopsyInfrastructureItem {
  step: string;
  phaseId: string;
  phaseLabel: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
}

export interface LiquidBiopsyDoctorTheme {
  banner: string;
  badge: string;
  pill: string;
  ring: string;
  check: string;
  btn: string;
  line: string;
}

export interface LiquidBiopsyDoctor {
  id: string;
  name: string;
  roleTitle: string;
  degrees: string;
  registration: string;
  location: string;
  experienceBadge: string;
  quote: string;
  bio: string;
  image: string;
  theme: LiquidBiopsyDoctorTheme;
  highlights: Array<{ label: string; value: string }>;
  focus: string[];
}

export interface LiquidBiopsyCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface LiquidBiopsyPartnerLogo {
  id: string;
  name: string;
  category: 'clinical' | 'genomics' | 'research' | 'innovation';
  role: string;
  logo: string;
}

export interface LiquidBiopsyAwardItem {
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

export interface LiquidBiopsyTestimonialItem {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface LiquidBiopsyTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructurePhases: LiquidBiopsyInfraPhase[];
  infrastructure: LiquidBiopsyInfrastructureItem[];
  doctors: LiquidBiopsyDoctor[];
  certificates: LiquidBiopsyCertificateItem[];
  partners: LiquidBiopsyPartnerLogo[];
  awards: LiquidBiopsyAwardItem[];
  testimonials: LiquidBiopsyTestimonialItem[];
}

export interface LiquidBiopsyLocationContext {
  regionSlug: string;
  regionName: string;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  homeCollectionTurnaround?: string;
  nearestPartnerHub?: string;
  microNeighborhoods?: string[];
  canonicalPath?: string;
  isMacroHub?: boolean;
  nearestHubName?: string;
  nearestHubDistanceKm?: number;
  coldChainEtaMinutes?: string;
  corridorSummary?: string;
  nearestSiblings?: LiquidBiopsySiblingLink[];
  macroRegionSlug?: string;
  macroRegionName?: string;
  isIndexable?: boolean;
}

export interface LiquidBiopsyPageData {
  routeSlug: string;
  page: LiquidBiopsyPageContent;
  panels: LiquidBiopsyPanel[];
  trust: LiquidBiopsyTrustContent;
  locationContext?: LiquidBiopsyLocationContext;
  source: {
    page: 'payload' | 'static';
    panels: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}
