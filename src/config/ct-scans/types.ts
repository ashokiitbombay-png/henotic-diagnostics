/**
 * CT Scan Services & 128-Slice Low-Dose MDCT — shared domain types.
 *
 * Normalized shapes consumed by `src/components/ct-scans/` and populated
 * from Payload CMS or the static clinical fallback in `src/config/ct-scans/`.
 * Strictly in-center (`collectionMode: 'center'`) — AERB-aligned ALARA low-dose
 * 128-slice MDCT with mandatory pregnancy, allergy & Serum Creatinine/eGFR screening.
 */

export type CtProtocolKind =
  | 'Plain (NCCT)'
  | 'Contrast (CECT)'
  | 'HRCT'
  | 'Angiography'
  | '3D / Special'
  | 'Add-On';

export type CtCategoryKey =
  | 'Brain, Head & ENT'
  | 'Chest, HRCT & Torso'
  | 'Abdomen, Pelvis & KUB'
  | 'Spine, Joints & Angio';

export type CtCategoryId = 'brain-ent' | 'chest-cardiac' | 'abdomen-kub' | 'spine-angio';

export interface CtScanCatalogItem {
  srNo: number;
  name: string;
  category: CtCategoryKey;
  protocol: CtProtocolKind;
  mrp: number;
  price: number;
  savings: number;
  discountPct: number;
  detail: string;
  searchTerms?: string;
  featured?: boolean;
}

export interface CtFacilityItem {
  title: string;
  subtitle: string;
  tag: string;
  badge: string;
  barColor: string;
  badgeClass: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface CtWalkthroughStage {
  num: string;
  crown: string;
  idleBorder: string;
  idleMedallion: string;
  title: string;
  sub: string;
  rangeLabel: string;
  stopIndices: number[];
}

export interface CtClinicalLeader {
  name: string;
  degrees: string;
  registration: string;
  shortReg: string;
  shortScope: string;
  bio: string;
  image: string;
  focus: string[];
}

export interface CtCategorySuite {
  id: CtCategoryId;
  index: string;
  topPill: string;
  filterKey: CtCategoryKey;
  title: string;
  description: string;
  examples: string[];
  mrp: string;
  offerPrice: string;
  savings: string;
  discountBadge: string;
  imageUrl: string;
  imageAlt: string;
  protocolNote: string;
  prepSummary: string;
  archTheme: {
    archBg: string;
    accentBorder: string;
    lineColor: string;
    tagText: string;
    pillClass: string;
    ctaGradient: string;
  };
}

export interface CtCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface CtAwardItem {
  id: string;
  title: string;
  category: string;
  year: string;
  organization: string;
  shortOrg: string;
  pillar: 'honors' | 'quality';
  description: string;
  image: string;
}

export interface CtReferenceItem {
  citation: string;
  label: string;
  url: string;
}

export interface CtReferenceSource {
  id: string;
  index: string;
  name: string;
  scope: string;
  citationIndices: readonly number[];
  crown: string;
}

export interface CtMatrixRow {
  feature: string;
  brain: string;
  chest: string;
  abdomen: string;
  spine: string;
}

export interface CtSafetyDisclosureItem {
  id: string;
  shortLabel: string;
  text: string;
}

export interface CtJourneyStep {
  num: string;
  stage: string;
  duration: string;
  title: string;
  desc: string;
  headerGradient: string;
  accentText: string;
  chipClass: string;
  highlights: string[];
  footerNote: string;
}

export interface CtCrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}

export interface CtTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  facilityGallery: CtFacilityItem[];
  leaders: CtClinicalLeader[];
  certificates: CtCertificateItem[];
  awards: CtAwardItem[];
  references: CtReferenceItem[];
  referenceSources: readonly CtReferenceSource[];
}

export interface CtPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CtPageSection {
  heading: string;
  body: string;
}

export interface CtFaq {
  question: string;
  answer: string;
}

export interface CtPageContent {
  slug: string;
  /** Primary target keyword (e.g. "CT Scan", "HRCT Chest", "CT Brain"). */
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
  primaryImage: CtPrimaryImage;
  startingPriceLabel: string;
  defaultCategoryFilter: 'All' | CtCategoryKey;
  defaultQuickScan: string;
  highlightedScanNames: string[];
  /** CT imaging is strictly in-center inside AERB-aligned shielded MDCT suites. */
  collectionMode: 'center';
  whoShouldBook: string[];
  sections: CtPageSection[];
  preparation: string[];
  faqs: CtFaq[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface CtSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface CtLocationContext {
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
  nearestSiblings?: CtSiblingLocation[];
}

export interface CtPageData {
  routeSlug: string;
  page: CtPageContent;
  catalog: CtScanCatalogItem[];
  trust: CtTrustContent;
  locationContext?: CtLocationContext;
  source: {
    page: 'payload' | 'static';
    catalog: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface CtMacroRegionHub {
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

export interface CtComparisonRow {
  dimension: string;
  mdct: string;
  hrctLdct: string;
  mriUsg: string;
}

export interface CtDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface CtGuideContent {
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
  comparisonRows: CtComparisonRow[];
  decisionCards: CtDecisionCard[];
  sections: CtPageSection[];
  faqs: CtFaq[];
  lastReviewed: string;
}
