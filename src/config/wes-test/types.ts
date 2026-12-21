export interface WesPanelParameter {
  param: string;
  detail: string;
}

export interface WesPanelArchTheme {
  archBg: string;
  accentBorder: string;
  glow: string;
  lineColor: string;
  gradientBelowImage: string;
  cardHeaderTint: string;
  badgeBg: string;
  ctaGradient: string;
}

export interface WesPanel {
  id: string;
  code: string;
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
  indication: string;
  popular: boolean;
  ribbonText: string;
  colHeaders: [string, string];
  archTheme: WesPanelArchTheme;
  parameters: WesPanelParameter[];
}

export interface WesClinicalScenario {
  id: string;
  code: string;
  tag: string;
  matchHint: string;
  title: string;
  desc: string;
}

export interface WesGeneticsAddOn {
  code: string;
  tag: string;
  name: string;
  purpose: string;
  footer: string;
  href: string;
}

export interface WesComparisonRow {
  parameter: string;
  singleton: string;
  extended: string;
  trio: string;
}

export interface WesPrerequisite {
  req: string;
  detail: string;
}

export interface WesProcessStep {
  code: string;
  step: string;
  phase: string;
  title: string;
  desc: string;
  metric: string;
  iconKey: 'stethoscope' | 'target' | 'droplets' | 'shield' | 'dna' | 'microscope' | 'file' | 'heart';
}

export interface WesSampleSpec {
  param: string;
  detail: string;
}

export interface WesChecklistItem {
  id: string;
  badge: string;
  title: string;
  desc: string;
}

export interface WesResultOutcome {
  id: string;
  zoneLabel: string;
  title: string;
  scoreRange: string;
  meaning: string;
  clinicalFocus: string;
}

export interface WesReportHighlight {
  code: string;
  tag: string;
  title: string;
  desc: string;
  footer: string;
  iconKey: 'dna' | 'target' | 'sparkles' | 'shield';
}

export interface WesTimeSlotGroup {
  id: string;
  label: string;
  shortLabel: string;
  window: string;
  badge: string;
  slots: string[];
}

export interface WesInternalLinkItem {
  name: string;
  href: string;
}

export interface WesInternalCluster {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  links: WesInternalLinkItem[];
}

export interface WesRegionalHubCard {
  code: string;
  label: string;
  sub: string;
  badge: string;
  feature: string;
  href: string;
}

export interface WesAuthorityReference {
  org: string;
  tag: string;
  title: string;
  href: string;
}

export interface WesExternalReference {
  code: string;
  name: string;
  tag: string;
  domain: string;
  authority: string;
  url: string;
  iconKey: 'shield' | 'dna' | 'microscope' | 'book' | 'target' | 'clipboard' | 'award' | 'file';
}

export interface WesDoctorHighlight {
  label: string;
  value: string;
}

export interface WesDoctorProfile {
  id: string;
  name: string;
  roleTitle: string;
  degrees: string;
  registration: string;
  location: string;
  experienceBadge: string;
  quote: string;
  bio: string;
  highlights: WesDoctorHighlight[];
  focus: string[];
  image: string;
  theme: {
    banner: string;
    badge: string;
    pill: string;
    ring: string;
    check: string;
    btn: string;
    line: string;
    badgeBg?: string;
    quoteBorder?: string;
    accentText?: string;
  };
}

export interface WesCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface WesPartnerLogo {
  id: string;
  name: string;
  category: 'genomics' | 'clinical' | 'research' | 'innovation';
  role: string;
  logo: string;
}

export interface WesAwardItem {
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

export interface WesTestimonialItem {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface WesInfrastructurePhase {
  id: string;
  label: string;
  shortLabel: string;
}

export interface WesInfrastructureItem {
  step: string;
  phaseId: string;
  phaseLabel: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
}

export interface WesGoogleRating {
  rating: number;
  reviewCount: number;
  profileUrl: string;
  mapsUrl: string;
}

export interface WesTrustContent {
  googleRating: WesGoogleRating;
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructurePhases: WesInfrastructurePhase[];
  infrastructure: WesInfrastructureItem[];
  doctors: WesDoctorProfile[];
  certificates: WesCertificateItem[];
  partners: WesPartnerLogo[];
  awards: WesAwardItem[];
  testimonials: WesTestimonialItem[];
}

export interface WesFaqItem {
  question: string;
  answer: string;
}

export interface WesSectionItem {
  heading: string;
  body: string;
}

export interface WesPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface WesSiblingLink {
  slug: string;
  name: string;
  pincode: string;
  regionSlug: string;
  distanceKm: number;
  href: string;
}

export interface WesLocationContext {
  regionSlug?: string;
  regionName?: string;
  macroRegionSlug?: string;
  macroRegionName?: string;
  locationSlug?: string;
  locationName?: string;
  cityName?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  homeCollectionTurnaround?: string;
  coldChainEta?: string;
  coldChainProtocol?: string;
  nearestPartnerHub?: string;
  nearestHubLocality?: string;
  nearestHubPincode?: string;
  distanceToNearestHubKm?: number | null;
  distanceToFlagshipKm?: number | null;
  corridorSummary?: string;
  serviceTier?: string;
  microNeighborhoods?: string[];
  nearestSiblings?: WesSiblingLink[];
}

export interface WesPageContent {
  slug: string;
  keyword: string;
  shortLabel: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  quickAnswer: string;
  cutoutImage: string;
  primaryImage: WesPrimaryImage;
  startingPriceLabel?: string;
  featuredPanelCodes: string[];
  whoShouldBook: string[];
  sections: WesSectionItem[];
  faqs: WesFaqItem[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface WesPageSource {
  page: 'payload' | 'static';
  panels: 'payload' | 'static';
  trust: 'payload' | 'static';
}

export interface WesPageData {
  routeSlug: string;
  page: WesPageContent;
  panels: WesPanel[];
  trust: WesTrustContent;
  locationContext?: WesLocationContext;
  source: WesPageSource;
}

export interface WesMacroRegionHub {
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

export interface WesGuideComparisonRow {
  dimension: string;
  ces: string;
  wes: string;
  wgs: string;
}

export interface WesGuideDecisionCard {
  id: string;
  badge: string;
  title: string;
  priceTag: string;
  bestFor: string[];
  ctaLabel: string;
  href: string;
  accentClass: string;
}

export interface WesGuideContent {
  slug: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroSubtitle: string;
  quickAnswer: string;
  heroImage: string;
  heroImageAlt: string;
  comparisonRows: WesGuideComparisonRow[];
  decisionCards: WesGuideDecisionCard[];
  sections: WesSectionItem[];
  faqs: WesFaqItem[];
  lastReviewed: string;
}
