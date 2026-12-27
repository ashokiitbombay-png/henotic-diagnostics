/**
 * PET CT & Nuclear Medicine — shared domain types.
 *
 * Normalized shapes consumed by `src/components/pet-ct-scans/` and populated
 * from Payload CMS or the static clinical fallback in `src/config/pet-ct-scans/`.
 * Strictly in-center (`collectionMode: 'center'`) — AERB-aligned Digital ToF
 * PET-CT & Dual-Head Gamma/SPECT Scintigraphy.
 */

export type PetCtTracerKind =
  | '18F-FDG (Metabolic)'
  | '68Ga / 18F-PSMA'
  | '68Ga-DOTA / NET'
  | '68Ga-FAPI / Novel'
  | 'FDOPA / FET / Amyloid'
  | 'Contrast PET-CT'
  | 'Gamma / SPECT (Tc-99m / I-131)';

export type PetCtCategoryKey =
  | 'Whole-Body & Oncology FDG'
  | 'PSMA & Prostate PET-CT'
  | 'DOTANOC & Targeted Tracers'
  | 'Brain & Cardiac PET-CT'
  | 'Nuclear Medicine & SPECT Gamma';

export type PetCtSuiteId = 'fdg-oncology' | 'psma-prostate' | 'dota-targeted' | 'brain-cardiac';

export interface PetCtScanCatalogItem {
  srNo: number;
  name: string;
  category: PetCtCategoryKey;
  tracerKind: PetCtTracerKind;
  contrastIncluded: boolean;
  mrp: number;
  price: number;
  savings: number;
  discountPct: number;
  uptakeWindow: string;
  fastingRule: string;
  detail: string;
  searchTerms?: string;
  featured?: boolean;
}

export interface PetCtSuiteCard {
  id: PetCtSuiteId;
  badgeNumber: string;
  topPillLabel: string;
  discountBadge: string;
  tags: string[];
  scansCountNumber: string;
  scansCountUnit: string;
  filterKey: PetCtCategoryKey;
  title: string;
  subtitle: string;
  primaryScanName: string;
  imageUrl: string;
  imageAlt: string;
  uptakeWindow: string;
  prepShort: string;
  prepSummary: string;
  protocolNote: string;
  indication: string;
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

export interface PetCtComparisonRow {
  parameter: string;
  fdg: 'included' | 'excluded' | string;
  psma: 'included' | 'excluded' | string;
  dota: 'included' | 'excluded' | string;
  neuro: 'included' | 'excluded' | string;
}

export interface PetCtPrerequisite {
  req: string;
  detail: string;
}

export interface PetCtScanSpec {
  param: string;
  detail: string;
}

export interface PetCtProcessStep {
  step: string;
  duration: string;
  checkpoint: string;
  title: string;
  desc: string;
  iconKey:
    | 'calendar'
    | 'clipboard'
    | 'droplets'
    | 'shield'
    | 'clock'
    | 'scan'
    | 'activity'
    | 'stethoscope';
}

export interface PetCtResultGuideItem {
  status: string;
  badgeClass: string;
  dotClass: string;
  topBarClass: string;
  scoreTag: string;
  nextStep: string;
  footerToneClass: string;
  meaning: string;
}

export interface PetCtReportDeliverable {
  title: string;
  desc: string;
}

export interface PetCtSafetyItem {
  id: string;
  tag: string;
  shortLabel: string;
  text: string;
}

export type PetCtPrepProfileId = 'fdg' | 'targeted' | 'keto' | 'nuclear';

export interface PetCtPrepProfile {
  id: PetCtPrepProfileId;
  label: string;
  presetIds: string[];
  rules: string[];
  defaultScan: string;
  guidanceNote: string;
}

export interface PetCtFacilityItem {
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

export interface PetCtClinicalLeader {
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

export interface PetCtCertificateItem {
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

export interface PetCtAwardItem {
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

export interface PetCtTestimonialItem {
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

export interface PetCtFaq {
  question: string;
  answer: string;
  topic?: string;
  keyTakeaway?: string;
}

export interface PetCtReferenceItem {
  orgTag: string;
  year: string;
  domain: string;
  accentBarClass: string;
  badgeToneClass: string;
  label: string;
  citation: string;
  url: string;
}

export interface PetCtSerpImage {
  url: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface PetCtSectionBlock {
  heading: string;
  body: string;
}

export interface PetCtPageContent {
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
  startingPriceLabel: string;
  shortDesc: string;
  defaultCategoryFilter: 'All' | PetCtCategoryKey;
  defaultQuickScan: string;
  highlightedScanNames: string[];
  primaryImage: PetCtSerpImage;
  serpGallery: [PetCtSerpImage, PetCtSerpImage, PetCtSerpImage];
  snomedCode?: string;
  radlexCode?: string;
  whoShouldBook: string[];
  sections: PetCtSectionBlock[];
  faqs: PetCtFaq[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface PetCtMacroRegionHub {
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

export interface PetCtSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface PetCtLocationContext {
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
  nearestSiblings?: PetCtSiblingLocation[];
}

export interface PetCtTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  facilityGallery: PetCtFacilityItem[];
  leaders: PetCtClinicalLeader[];
  certificates: PetCtCertificateItem[];
  awards: PetCtAwardItem[];
  testimonials: PetCtTestimonialItem[];
  references: PetCtReferenceItem[];
  faqs: PetCtFaq[];
}

export interface PetCtPageData {
  routeSlug: string;
  page: PetCtPageContent;
  catalog: PetCtScanCatalogItem[];
  trust: PetCtTrustContent;
  locationContext?: PetCtLocationContext;
  source: {
    page: 'payload' | 'static';
    catalog: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface PetCtGuideContent {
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
    petCt: string;
    spectGamma: string;
    ctMri: string;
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
  sections: PetCtSectionBlock[];
  faqs: PetCtFaq[];
  lastReviewed: string;
}

export interface PetCtCrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}
