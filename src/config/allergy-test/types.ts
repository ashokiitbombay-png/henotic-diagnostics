/**
 * Allergy Testing & Specific IgE Authority Pages — shared domain types.
 *
 * Normalized shapes consumed by `src/components/allergy-test/` and populated
 * from Payload CMS (`allergy-panels`, `allergy-pages`, global `allergy-trust`)
 * or the static clinical fallback in `src/config/allergy-test/`.
 */

export type AllergyPanelCode =
  | 'ALLERGY-VEG'
  | 'ALLERGY-NONVEG'
  | 'ALLERGY-DRUG'
  | 'ALLERGY-COMP200';

export interface AllergyPanelArchTheme {
  archBg: string;
  accentBorder: string;
  glow: string;
  lineColor: string;
  gradientBelowImage: string;
  cardHeaderTint: string;
  badgeBg: string;
  ctaGradient: string;
}

export interface AllergyPanelParameter {
  param: string;
  detail: string;
}

export interface AllergyPanel {
  id: string;
  code: AllergyPanelCode | string;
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
  archTheme: AllergyPanelArchTheme;
  parameters: AllergyPanelParameter[];
}

export interface AllergyComparisonRow {
  parameter: string;
  veg: 'included' | 'excluded' | string;
  nonVeg: 'included' | 'excluded' | string;
  drug: 'included' | 'excluded' | string;
  advanced: 'included' | 'excluded' | string;
}

export interface AllergyPrerequisite {
  req: string;
  detail: string;
}

export type AllergyProcessIconName =
  | 'Stethoscope'
  | 'Home'
  | 'Droplets'
  | 'ShieldCheck'
  | 'FlaskConical'
  | 'Gauge'
  | 'FileText'
  | 'HeartHandshake';

export interface AllergyProcessStep {
  step: string;
  title: string;
  desc: string;
  iconName: AllergyProcessIconName;
}

export interface AllergyProcedureSpec {
  param: string;
  detail: string;
}

export interface AllergyPrepChecklistItem {
  id: string;
  title: string;
  timing: string;
  badgeStyle: string;
  detail: string;
}

export interface AllergyResultClassZone {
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

export interface AllergyReportHighlight {
  title: string;
  desc: string;
}

export interface AllergySamplePreviewRow {
  allergen: string;
  category: string;
  result: string;
  resultCls: string;
  igeClass: string;
  status: string;
  badgeCls: string;
  rowCls: string;
}

export interface AllergyPrimaryImage {
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface AllergyPageSection {
  heading: string;
  body: string;
}

export interface AllergyFaqItem {
  question: string;
  answer: string;
}

export interface AllergyPageContent {
  slug: string;
  /** Primary target keyword (e.g. "Allergy Test"). */
  keyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  eyebrow: string;
  intro: string;
  /** Concise 30-75 word direct answer for AEO / AI Overview / featured snippet. */
  quickAnswer: string;
  primaryImage: AllergyPrimaryImage;
  /** Panel codes ordered for this keyword intent. */
  featuredPanelCodes: string[];
  whoShouldBook: string[];
  sections: AllergyPageSection[];
  faqs: AllergyFaqItem[];
  relatedSlugs: string[];
  /** ISO date (YYYY-MM-DD) of last clinical review. */
  lastReviewed: string;
}

export interface AllergyInfrastructureHighlight {
  param: string;
  detail: string;
}

export interface AllergyInfrastructureItem {
  badgeNumber: string;
  topPillLabel: string;
  statusBadge: string;
  featured: boolean;
  title: string;
  subtitle: string;
  tag: string;
  metricLabel: string;
  metricValue: string;
  tags: string[];
  statNumber: string;
  statUnit: string;
  highlights: AllergyInfrastructureHighlight[];
  footerLeft: string;
  footerRight: string;
  image: string;
  archTheme: AllergyPanelArchTheme;
}

export interface AllergyDoctorHighlight {
  label: string;
  value: string;
}

export interface AllergyDoctorTheme {
  headerBg: string;
  accentLine: string;
  pillBg: string;
  ringBorder: string;
  shadowGlow: string;
  quoteBorder: string;
  ctaBg: string;
  checkColor: string;
}

export interface AllergyDoctorProfile {
  id: string;
  name: string;
  roleTitle: string;
  degrees: string;
  location: string;
  experienceBadge: string;
  experienceYears: string;
  patientsGuided: string;
  verificationTag: string;
  quote: string;
  bio: string;
  image: string;
  highlights: AllergyDoctorHighlight[];
  focus: string[];
  theme: AllergyDoctorTheme;
}

export interface AllergyCertificateItem {
  id: string;
  name: string;
  authority: string;
  logo: string;
  certImage: string;
  desc: string;
}

export interface AllergyAwardItem {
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

export interface AllergyTestimonialItem {
  id: number;
  name: string;
  service: string;
  quote: string;
  image: string;
  rating: number;
}

export interface AllergyGoogleRating {
  rating: number;
  reviewCount: number;
  profileUrl: string;
  mapsUrl: string;
}

export interface AllergyTrustContent {
  googleRating: AllergyGoogleRating;
  googleWordmarkLogo: string;
  googleGBadge: string;
  infrastructure: AllergyInfrastructureItem[];
  doctors: AllergyDoctorProfile[];
  certificates: AllergyCertificateItem[];
  awards: AllergyAwardItem[];
  testimonials: AllergyTestimonialItem[];
}

export interface AllergyLocationContext {
  regionSlug?: string;
  regionName?: string;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  homeCollectionTurnaround?: string;
  nearestPartnerHub?: string;
  microNeighborhoods?: string[];
}

export interface AllergyPageData {
  routeSlug: string;
  page: AllergyPageContent;
  panels: AllergyPanel[];
  trust: AllergyTrustContent;
  locationContext?: AllergyLocationContext;
  source: {
    page: 'payload' | 'static';
    panels: 'payload' | 'static';
    trust: 'payload' | 'static';
  };
}
