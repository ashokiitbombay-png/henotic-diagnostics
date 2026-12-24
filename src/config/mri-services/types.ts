/**
 * MRI Services & 3.0 Tesla Wide-Bore Imaging — shared domain types.
 *
 * Normalized shapes consumed by `src/components/mri-services/` and populated
 * from Payload CMS (`mri-scans`, `mri-pages`, global `mri-trust`)
 * or the static clinical fallback in `src/config/mri-services/`.
 * Strictly in-center (`collectionMode: 'center'`) — 0 mSv non-ionising magnetic field,
 * mandatory implant & contrast renal safety pre-screening.
 */

export type MriProtocolKind = 'Plain' | 'Contrast' | 'Protocol' | 'Screening' | 'Add-On';

export type MriCategoryKey = 'Brain & Head' | 'Spine' | 'Joints' | 'Abdomen & Pelvis';

export type MriCategoryId = 'brain' | 'spine' | 'joints' | 'body';

export interface MriScanCatalogItem {
  name: string;
  category: MriCategoryKey;
  protocol: MriProtocolKind;
  price: number;
  detail: string;
  featured?: boolean;
  searchTerms?: string;
}

export interface MriFacilityItem {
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

export interface MriClinicalLeader {
  name: string;
  degrees: string;
  registration: string;
  bio: string;
  image: string;
  focus: string[];
}

export interface MriCategorySuite {
  id: MriCategoryId;
  index: string;
  topPill: string;
  filterKey: MriCategoryKey;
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

export interface MriCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface MriAwardItem {
  id: string;
  title: string;
  category: string;
  year: string;
  organization: string;
  description: string;
  image: string;
}

export interface MriReferenceItem {
  citation: string;
  label: string;
  url: string;
}

export interface MriReferenceSource {
  id: string;
  index: string;
  name: string;
  scope: string;
  citationIndices: readonly number[];
  crown: string;
}

export interface MriMatrixRow {
  feature: string;
  brain: string;
  spine: string;
  joints: string;
  body: string;
}

export interface MriSafetyDisclosureItem {
  id: string;
  shortLabel: string;
  text: string;
}

export interface MriJourneyStep {
  num: string;
  stage: string;
  title: string;
  desc: string;
  headerGradient: string;
  accentText: string;
  chipClass: string;
  highlights: string[];
  footerNote: string;
}

export interface MriCrossEcosystemHub {
  label: string;
  href: string;
  desc: string;
}

export interface MriTrustContent {
  googleRating: {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    mapsUrl: string;
  };
  googleWordmarkLogo: string;
  googleGBadge: string;
  facilityGallery: MriFacilityItem[];
  leaders: MriClinicalLeader[];
  certificates: MriCertificateItem[];
  awards: MriAwardItem[];
  references: MriReferenceItem[];
  referenceSources: readonly MriReferenceSource[];
}

export interface MriPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface MriPageSection {
  heading: string;
  body: string;
}

export interface MriFaq {
  question: string;
  answer: string;
}

export interface MriPageContent {
  slug: string;
  /** Primary target keyword (e.g. "MRI Scan", "MRI Brain", "MRI Spine"). */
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
  primaryImage: MriPrimaryImage;
  startingPriceLabel: string;
  defaultCategoryFilter: 'All' | MriCategoryKey;
  defaultQuickScan: string;
  highlightedScanNames: string[];
  /** MRI imaging is strictly in-center inside shielded wide-bore 3.0T suites. */
  collectionMode: 'center';
  whoShouldBook: string[];
  sections: MriPageSection[];
  preparation: string[];
  faqs: MriFaq[];
  relatedSlugs: string[];
  lastReviewed: string;
}

export interface MriSiblingLocation {
  slug: string;
  name: string;
  pincode: string;
  distanceKm: number;
  href: string;
}

export interface MriLocationContext {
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
  nearestSiblings?: MriSiblingLocation[];
}

export interface MriPageData {
  routeSlug: string;
  page: MriPageContent;
  catalog: MriScanCatalogItem[];
  trust: MriTrustContent;
  locationContext?: MriLocationContext;
  source: {
    page: 'payload' | 'static';
    catalog: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}

export interface MriMacroRegion {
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

export interface MriGuideRow {
  dimension: string;
  mri3t: string;
  mri15t: string;
  ctScan: string;
}

export interface MriGuideDecisionCard {
  id: string;
  title: string;
  badge: string;
  recommended: string;
  href: string;
  ctaLabel: string;
  reason: string;
}

export interface MriGuideContent {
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
  comparisonRows: MriGuideRow[];
  decisionCards: MriGuideDecisionCard[];
  faqs: MriFaq[];
  lastReviewed: string;
}
