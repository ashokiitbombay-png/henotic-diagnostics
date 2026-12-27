/**
 * Interventional Cardiology & Cardiac Catheterization — shared domain types.
 *
 * Normalized shapes consumed by `src/components/interventional-cardiology/` and
 * nested under `/services/cardiology/interventional-cardiology/`.
 */

export type InterventionalCardiologyCategoryKey =
  | 'Coronary Angioplasty & Complex PCI'
  | 'Coronary Angiography, FFR & IVUS/OCT'
  | 'Structural Heart & Device Closures'
  | 'Valvuloplasty & Mechanical Support';

export type InterventionalAccessKind =
  | 'Transradial (Wrist)'
  | 'Transfemoral (Groin)'
  | 'Physiology / IVUS-OCT'
  | 'PCI & Complex Atherectomy'
  | 'Structural & Valve'
  | 'Mechanical Support / STAT';

export type InterventionalSuiteId =
  | 'coronary-pci'
  | 'angiography-physiology'
  | 'structural-heart'
  | 'valvuloplasty-mcs';

export interface InterventionalCatalogItem {
  srNo: number;
  slug: string;
  name: string;
  shortLabel: string;
  category: InterventionalCardiologyCategoryKey;
  accessKind: InterventionalAccessKind;
  fastingRequired: boolean;
  contrastRequired: boolean;
  mrp: number;
  price: number;
  savings: number;
  discountPct: number;
  cathWindow: string;
  recoveryWindow: string;
  detail: string;
  searchTerms?: string;
  featured?: boolean;
}

export interface InterventionalSuiteCard {
  id: InterventionalSuiteId;
  badgeNumber: string;
  topPillLabel: string;
  discountBadge: string;
  tags: string[];
  countNumber: string;
  countUnit: string;
  filterKey: InterventionalCardiologyCategoryKey;
  title: string;
  subtitle: string;
  primaryProcedureName: string;
  primaryProcedureSlug: string;
  imageUrl: string;
  imageAlt: string;
  cathWindow: string;
  prepShort: string;
  prepSummary: string;
  protocolNote: string;
  mrp: string;
  offerPrice: string;
  savings: string;
  suiteRange: string;
  popular: boolean;
  colHeaders: [string, string];
  archTheme: {
    archBg: string;
    accentBorder: string;
    lineColor: string;
    ctaGradient: string;
  };
  parameters: Array<{ param: string; detail: string; price: number }>;
}

export interface InterventionalComparisonRow {
  parameter: string;
  pci: 'included' | 'excluded' | string;
  angio: 'included' | 'excluded' | string;
  structural: 'included' | 'excluded' | string;
  mcs: 'included' | 'excluded' | string;
}

export interface InterventionalPrerequisite {
  req: string;
  detail: string;
}

export interface InterventionalLabSpec {
  param: string;
  detail: string;
}

export interface InterventionalProcessStep {
  step: string;
  duration: string;
  checkpoint: string;
  title: string;
  desc: string;
  iconKey:
    | 'calendar'
    | 'droplets'
    | 'shield'
    | 'heart'
    | 'scan'
    | 'activity'
    | 'clipboard'
    | 'stethoscope';
}

export interface InterventionalResultGuideItem {
  status: string;
  badgeClass: string;
  dotClass: string;
  topBarClass: string;
  scoreTag: string;
  nextStep: string;
  footerToneClass: string;
  meaning: string;
}

export interface InterventionalReportDeliverable {
  title: string;
  desc: string;
}

export interface InterventionalSafetyItem {
  id: string;
  tag: string;
  shortLabel: string;
  text: string;
}

export type InterventionalPrepProfileId = 'radial' | 'diabetic' | 'anticoag' | 'structural';

export interface InterventionalPrepProfile {
  id: InterventionalPrepProfileId;
  label: string;
  presetIds: string[];
  rules: string[];
  defaultProcedure: string;
  guidanceNote: string;
}

export interface InterventionalFacilityItem {
  title: string;
  subtitle: string;
  tag: string;
  zone: string;
  highlight: string;
  accentBarClass: string;
  durationTag: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface InterventionalClinicalLeader {
  name: string;
  role: string;
  tenureBadge: string;
  governancePillar: string;
  accentBarClass: string;
  degrees: string;
  registration: string;
  bio: string;
  image: string;
  focus: string[];
}

export interface InterventionalCertificateItem {
  id: string;
  name: string;
  authority: string;
  code: string;
  scopeTag: string;
  accentBarClass: string;
  badgeToneClass: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface InterventionalAwardItem {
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

export interface InterventionalTestimonialItem {
  id: number;
  name: string;
  service: string;
  domainLabel: string;
  outcomeTag: string;
  accentBarClass: string;
  domainToneClass: string;
  quote: string;
  image: string;
}

export interface InterventionalFaq {
  question: string;
  answer: string;
  topic?: string;
  keyTakeaway?: string;
}

export interface InterventionalReferenceItem {
  orgTag: string;
  year: string;
  domain: string;
  accentBarClass: string;
  badgeToneClass: string;
  label: string;
  citation: string;
  url: string;
}

export interface InterventionalSerpImage {
  url: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface InterventionalSectionBlock {
  heading: string;
  body: string;
}

export interface InterventionalPageContent {
  slug: string;
  suiteId: InterventionalSuiteId;
  keyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  quickAnswer: string;
  startingPriceLabel: string;
  startingPriceInr: number;
  shortDesc: string;
  defaultCategoryFilter: 'All' | InterventionalCardiologyCategoryKey;
  defaultQuickProcedure: string;
  highlightedProcedureNames: string[];
  primaryImage: InterventionalSerpImage;
  serpGallery: [InterventionalSerpImage, InterventionalSerpImage, InterventionalSerpImage];
  snomedCode: string;
  whoShouldBook: string[];
  sections: InterventionalSectionBlock[];
  faqs: InterventionalFaq[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface InterventionalMacroRegionHub {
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

export interface InterventionalSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface InterventionalLocationContext {
  regionSlug: string;
  regionName: string;
  macroRegionSlug: string;
  macroRegionName: string;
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
  distanceToNearestHubKm?: number;
  distanceToFlagshipKm?: number;
  corridorSummary?: string;
  canonicalPath?: string;
  microNeighborhoods?: string[];
  nearestSiblings?: InterventionalSiblingLocation[];
}

export interface InterventionalTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  facilityGallery: InterventionalFacilityItem[];
  leaders: InterventionalClinicalLeader[];
  certificates: InterventionalCertificateItem[];
  awards: InterventionalAwardItem[];
  testimonials: InterventionalTestimonialItem[];
  references: InterventionalReferenceItem[];
  faqs: InterventionalFaq[];
}

export interface InterventionalPageData {
  routeSlug: string;
  page: InterventionalPageContent;
  catalog: InterventionalCatalogItem[];
  trust: InterventionalTrustContent;
  locationContext?: InterventionalLocationContext;
  source: {
    page: 'payload' | 'static';
    catalog: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface InterventionalGuideContent {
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
  comparisonRows: Array<{
    dimension: string;
    angiographyFfr: string;
    pciStenting: string;
    structural: string;
    mcs: string;
  }>;
  decisionCards: Array<{
    id: string;
    badge: string;
    title: string;
    recommended: string;
    reason: string;
    href: string;
    ctaLabel: string;
  }>;
  sections: InterventionalSectionBlock[];
  faqs: InterventionalFaq[];
  lastReviewed: string;
}

export interface InterventionalCrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}
