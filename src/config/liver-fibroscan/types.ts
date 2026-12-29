/**
 * Liver & FibroScan® (VCTE, CAP™ & 100 Hz Spleen SSM) — shared domain types.
 *
 * Normalized shapes consumed by `src/components/liver-fibroscan/` and
 * nested under `/services/liver-health/liver-fibrosis-assessment/`.
 */

export type LiverFibroscanCategory =
  | 'Core FibroScan® VCTE & Liver Stiffness'
  | 'Fatty Liver, CAP™ Steatosis & MASLD / MASH'
  | 'Cirrhosis, Portal Hypertension & Spleen Elastography'
  | 'Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis';

export type LiverModalityKind =
  | 'FibroScan® VCTE (kPa)'
  | 'FibroScan® CAP™ + VCTE'
  | 'Spleen + Liver SSM (100 Hz)'
  | 'XL / Pediatric Probe VCTE';

export type LiverSuiteId =
  | 'core-vcte'
  | 'fatty-masld'
  | 'cirrhosis-ssm'
  | 'viral-biliary';

export interface LiverFibroscanCatalogItem {
  srNo: number;
  slug: string;
  name: string;
  shortLabel: string;
  category: LiverFibroscanCategory;
  modality: LiverModalityKind;
  mrp: number;
  price: number;
  savings: number;
  discountPct: number;
  fastingWindow: string;
  scanWindow: string;
  reportTat: string;
  description: string;
  searchTerms?: string;
  featured?: boolean;
}

export interface LiverSuiteCard {
  id: LiverSuiteId;
  badgeNumber: string;
  topPillLabel: string;
  discountBadge: string;
  tags: string[];
  countNumber: string;
  countUnit: string;
  shortPillLabel: string;
  filterKey: LiverFibroscanCategory;
  title: string;
  subtitle: string;
  primaryProcedureName: string;
  primaryProcedureSlug: string;
  imageUrl: string;
  imageAlt: string;
  scanWindow: string;
  prepShort: string;
  prepSummary: string;
  protocolNote: string;
  mrp: string;
  offerPrice: string;
  savings: string;
  suiteRange: string;
  popular: boolean;
  colHeaders: [string, string];
  telemetry: Array<{ val: string; label: string }>;
  archTheme: {
    archBg: string;
    accentBorder: string;
    lineColor: string;
    ctaGradient: string;
    tagClass: string;
    checkClass: string;
    rowHoverClass: string;
    pricePillClass: string;
    secondaryBtnClass: string;
    rangeBoxClass: string;
    telemetryValClass: string;
    cardBorderClass: string;
    primaryCtaLabel: string;
  };
  parameters: Array<{
    param: string;
    procedureName: string;
    detail: string;
    price: number;
  }>;
}

export interface LiverSerpImage {
  url: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface LiverFaqItem {
  question: string;
  answer: string;
  topic?: string;
  keyTakeaway?: string;
}

export interface LiverPageSection {
  heading: string;
  body: string;
}

export interface LiverPageContent {
  slug: string;
  suiteId: LiverSuiteId;
  keyword: string;
  secondaryKeywords: string[];
  snomedCode: string;
  loincCode?: string;
  startingPriceLabel: string;
  defaultCatalogProcedureName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  quickAnswer: string;
  primaryImage: LiverSerpImage;
  serpGallery: [LiverSerpImage, LiverSerpImage, LiverSerpImage];
  whoShouldBook: string[];
  sections: LiverPageSection[];
  faqs: LiverFaqItem[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface LiverComparisonRow {
  parameter: string;
  core: 'included' | 'excluded' | string;
  masld: 'included' | 'excluded' | string;
  ssm: 'included' | 'excluded' | string;
  viral: 'included' | 'excluded' | string;
}

export interface LiverPrerequisiteItem {
  req: string;
  detail: string;
}

export interface LiverTechSpecItem {
  param: string;
  detail: string;
}

export interface LiverPreInstructionItem {
  title: string;
  badge: string;
  badgeClass: string;
  detail: string;
}

export interface LiverProcessStep {
  step: string;
  duration: string;
  checkpoint: string;
  title: string;
  desc: string;
  iconKey:
    | 'calendar'
    | 'clipboard'
    | 'shield'
    | 'droplets'
    | 'scan'
    | 'activity'
    | 'check'
    | 'stethoscope';
}

export interface LiverResultGuideItem {
  status: string;
  badgeClass: string;
  dotClass: string;
  topBarClass: string;
  scoreTag: string;
  nextStep: string;
  footerToneClass: string;
  meaning: string;
}

export interface LiverReportDeliverable {
  title: string;
  desc: string;
}

export interface LiverSafetyChecklistItem {
  id: string;
  tag: string;
  shortLabel: string;
  text: string;
}

export type LiverPrepProfileId = 'standard' | 'masld-xl' | 'spleen-ssm';

export interface LiverPrepProfile {
  id: LiverPrepProfileId;
  label: string;
  presetIds: string[];
  rules: string[];
  defaultProcedure: string;
  guidanceNote: string;
}

export interface LiverFacilityZone {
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

export interface LiverClinicalLeader {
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

export interface LiverCertificateItem {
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

export interface LiverAwardItem {
  id: string;
  title: string;
  category: string;
  year: string;
  organization: string;
  description: string;
  image: string;
  badgeLabel: string;
}

export interface LiverTestimonialItem {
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

export interface LiverReferenceItem {
  orgTag: string;
  year: string;
  domain: string;
  accentBarClass: string;
  badgeToneClass: string;
  label: string;
  citation: string;
  url: string;
}

export interface LiverTrustContent {
  googleRating: {
    ratingValue: string;
    reviewCount: string;
    label: string;
  };
  facilityGallery: LiverFacilityZone[];
  leaders: LiverClinicalLeader[];
  certificates: LiverCertificateItem[];
  awards: LiverAwardItem[];
  testimonials: LiverTestimonialItem[];
}

export interface LiverMacroRegionHub {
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

export interface LiverSiblingLocation {
  name: string;
  slug: string;
  region: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface LiverLocationContext {
  regionSlug: string;
  regionName: string;
  macroRegionSlug: string;
  macroRegionName: string;
  isMacroHub: boolean;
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
  nearestSiblings?: LiverSiblingLocation[];
}

export interface LiverPageData {
  routeSlug: string;
  page: LiverPageContent;
  catalog: LiverFibroscanCatalogItem[];
  trust: LiverTrustContent;
  locationContext?: LiverLocationContext;
  source: {
    page: 'payload' | 'static';
    catalog: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface LiverGuideComparisonRow {
  criterion: string;
  fibroscan: string;
  ultrasound: string;
  lftFib4: string;
}

export interface LiverGuideContent {
  slug: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  quickAnswer: string;
  heroImage: string;
  serpGallery: [LiverSerpImage, LiverSerpImage, LiverSerpImage];
  comparisonHeaders: [string, string, string, string];
  comparisonRows: LiverGuideComparisonRow[];
  decisionCards: Array<{ title: string; badge: string; summary: string; recommendedTest: string; href: string }>;
  sections: LiverPageSection[];
  faqs: LiverFaqItem[];
  lastReviewed: string;
}
