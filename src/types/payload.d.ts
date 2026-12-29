/**
 * Payload CMS Collection Types
 * 
 * Type definitions for the Payload CMS headless backend.
 * These types map directly to Payload collection schemas and are used
 * by the Payload REST API client for type-safe data fetching.
 */

// ── Rich Text ────────────────────────────────────────────────────────────

export interface PayloadRichTextNode {
  type: string;
  children?: PayloadRichTextNode[];
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  url?: string;
  value?: PayloadMediaUpload;
  fields?: Record<string, unknown>;
}

export type PayloadRichText = PayloadRichTextNode[];

// ── Media ────────────────────────────────────────────────────────────────

export interface PayloadMediaUpload {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  mimeType: string;
  filename: string;
  sizes?: Record<string, { url: string; width: number; height: number }>;
}

// ── SEO ──────────────────────────────────────────────────────────────────

export interface PayloadSEO {
  title?: string;
  description?: string;
  image?: PayloadMediaUpload;
  keywords?: string;
}

// ── Pricing ──────────────────────────────────────────────────────────────

export interface PayloadPricing {
  mrp: number;
  sellingPrice: number;
  currency: 'INR';
  discountPercentage?: number;
}

// ── Location ─────────────────────────────────────────────────────────────

export interface PayloadLocation {
  id: string;
  name: string;
  slug: string;
  city: string;
  region: string;
  regionName?: string;
  pincode: string;
  coordinates?: { latitude: number; longitude: number };
  latitude?: number;
  longitude?: number;
  section?: string;
  formattedAddress?: string;
  address?: string;
  serviceTier?: 'Tier 1 - Immediate Diagnostic Hub' | 'Tier 2 - Extended Service Area' | 'Tier 3 - Home Sample Collection Network';
  hasHomeCollection?: boolean;
  homeCollectionTurnaround?: string;
  sameDayReportDelivery?: boolean;
  nearestPartnerHub?: string;
  microNeighborhoods?: Array<{ text: string } | string>;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string;
  };
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// ── Region ───────────────────────────────────────────────────────────────

export interface PayloadRegion {
  id: string;
  name: string;
  slug: string;
  locations: PayloadLocation[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Category ─────────────────────────────────────────────────────────────

export interface PayloadCategory {
  id: string;
  name: string;
  slug: string;
  parentCategory?: string | PayloadCategory;
  description?: string;
}

// ── Service ──────────────────────────────────────────────────────────────

export interface PayloadService {
  id: string;
  slug: string;
  title: string;
  content: PayloadRichText;
  excerpt?: string;
  featuredImage?: PayloadMediaUpload;
  category: string | PayloadCategory;
  regions: Array<string | PayloadRegion>;
  pricing: PayloadPricing;
  preparation?: string;
  duration?: string;
  seo: PayloadSEO;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Condition ────────────────────────────────────────────────────────────

export interface PayloadCondition {
  id: string;
  slug: string;
  title: string;
  content: PayloadRichText;
  relatedServices: Array<string | PayloadService>;
  seo: PayloadSEO;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Health Packages & Test Categories ──────────────────────────────
export interface PayloadTestCategory {
  name: string;
  count: number;
  tests: string[];
}

// ── Health Checkup Authority Content ─────────────────────────────────────
// Payload arrays of primitives are stored as `{ id, <field> }` rows; the
// mapper in `src/lib/payload/health-checkups.ts` accepts both shapes.

export type PayloadTextRow = string | { id?: string; text?: string; value?: string };


export interface PayloadHealthPackage {
  id: string;
  code: string;
  title: string;

  subtitle?: string;
  target?: Array<'Men' | 'Women' | 'Seniors'>;
  totalTests: number;
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  /** External CDN URL — used when no Payload media upload is attached. */
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme?: Partial<Record<'archBg' | 'accentBorder' | 'badgeBg' | 'gradientBottom' | 'pillColor' | 'glow' | 'lineColor', string>>;
  popular?: boolean;
  fastingRequired?: boolean;
  highlights?: PayloadTextRow[];
  notes?: PayloadTextRow[];
  categories?: Array<{ name: string; count?: number; tests?: PayloadTextRow[] }>;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadHealthCheckupPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  defaultFilter?: 'ALL' | 'Men' | 'Women' | 'Seniors';
  featuredPackages?: Array<string | PayloadHealthPackage>;
  featuredPackageCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  preparation?: PayloadTextRow[];
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadHealthCheckupTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── NIPT Prenatal Screening Authority Content ────────────────────────────
// Payload arrays of primitives are stored as `{ id, <field> }` rows; the
// mapper in `src/lib/payload/nipt-tests.ts` accepts both shapes.

export interface PayloadNiptPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  tags?: PayloadTextRow[];
  testsCountNumber?: string;
  testsCountUnit?: string;
  totalTestsLabel?: string;
  totalTestsCount?: string;
  tat?: string;
  sampleType?: string;
  gestation?: string;
  ribbonText?: string;
  colHeaders?: PayloadTextRow[];
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme?: Partial<Record<'archBg' | 'accentBorder' | 'glow' | 'lineColor' | 'gradientBelowImage' | 'cardHeaderTint' | 'badgeBg' | 'ctaGradient', string>>;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadNiptPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanels?: Array<string | PayloadNiptPanel>;
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadNiptTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── DEXA Bone Density & Osteoporosis Authority Content ───────────────────
// Payload arrays of primitives are stored as `{ id, <field> }` rows; the
// mapper in `src/lib/payload/dexa-scans.ts` accepts both shapes.

export interface PayloadDexaPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  tags?: PayloadTextRow[];
  testsCountNumber?: string;
  testsCountUnit?: string;
  totalTestsLabel?: string;
  totalTestsCount?: string;
  tat?: string;
  scanType?: string;
  recommendedFor?: string;
  ribbonText?: string;
  colHeaders?: PayloadTextRow[];
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme?: Partial<Record<'archBg' | 'accentBorder' | 'glow' | 'lineColor' | 'gradientBelowImage' | 'cardHeaderTint' | 'badgeBg' | 'ctaGradient', string>>;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadDexaPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanels?: Array<string | PayloadDexaPanel>;
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadDexaTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{
    doctorId?: string;
    name: string;
    roleTitle?: string;
    degrees?: string;
    location?: string;
    experienceBadge?: string;
    quote?: string;
    bio?: string;
    highlights?: Array<{ label: string; value: string }>;
    focus?: PayloadTextRow[];
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
  }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

export interface PayloadAllergyPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  tags?: PayloadTextRow[];
  testsCountNumber?: string;
  testsCountUnit?: string;
  totalTestsLabel?: string;
  totalTestsCount?: string;
  tat?: string;
  sampleType?: string;
  recommendedFor?: string;
  ribbonText?: string;
  colHeaders?: PayloadTextRow[];
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme?: Partial<Record<'archBg' | 'accentBorder' | 'glow' | 'lineColor' | 'gradientBelowImage' | 'cardHeaderTint' | 'badgeBg' | 'ctaGradient', string>>;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadAllergyPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanels?: Array<string | PayloadAllergyPanel>;
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadAllergyTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{
    doctorId?: string;
    name: string;
    roleTitle?: string;
    degrees?: string;
    location?: string;
    experienceBadge?: string;
    quote?: string;
    bio?: string;
    highlights?: Array<{ label: string; value: string }>;
    focus?: PayloadTextRow[];
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
  }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── Liquid Biopsy NGS & ctDNA Authority Cluster ─────────────────────────

export interface PayloadLiquidBiopsyPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  tags?: PayloadTextRow[];
  testsCountNumber?: string;
  testsCountUnit?: string;
  totalTestsLabel?: string;
  totalTestsCount?: string;
  tat?: string;
  sampleType?: string;
  recommendedFor?: string;
  ribbonText?: string;
  colHeaders?: PayloadTextRow[];
  pricing?: { mrp?: number; sellingPrice?: number; currency?: string };
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme?: Partial<Record<'archBg' | 'accentBorder' | 'glow' | 'lineColor' | 'gradientBelowImage' | 'cardHeaderTint' | 'badgeBg' | 'ctaGradient', string>>;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadLiquidBiopsyPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanels?: Array<string | PayloadLiquidBiopsyPanel>;
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadLiquidBiopsyTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ step?: string; phaseId?: string; phaseLabel?: string; title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{
    doctorId?: string;
    name: string;
    roleTitle?: string;
    degrees?: string;
    registration?: string;
    location?: string;
    experienceBadge?: string;
    quote?: string;
    bio?: string;
    highlights?: Array<{ label: string; value: string }>;
    focus?: PayloadTextRow[];
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
  }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── Whole Exome Sequencing (WES) Authority Cluster ──────────────────────

export interface PayloadWesPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  tags?: PayloadTextRow[];
  testsCountNumber?: string;
  testsCountUnit?: string;
  totalTestsLabel?: string;
  totalTestsCount?: string;
  tat?: string;
  sampleType?: string;
  indication?: string;
  ribbonText?: string;
  colHeaders?: PayloadTextRow[];
  pricing?: { mrp?: number; sellingPrice?: number; currency?: string };
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme?: Partial<Record<'archBg' | 'accentBorder' | 'glow' | 'lineColor' | 'gradientBelowImage' | 'cardHeaderTint' | 'badgeBg' | 'ctaGradient', string>>;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadWesPage {
  id: string;
  slug: string;
  keyword?: string;
  shortLabel?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  cutoutImage?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanels?: Array<string | PayloadWesPanel>;
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadWesTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ step?: string; phaseId?: string; phaseLabel?: string; title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{
    doctorId?: string;
    name: string;
    roleTitle?: string;
    degrees?: string;
    registration?: string;
    location?: string;
    experienceBadge?: string;
    quote?: string;
    bio?: string;
    highlights?: Array<{ label: string; value: string }>;
    focus?: PayloadTextRow[];
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
  }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

export interface PayloadUltrasoundPanel {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  tat?: string;
  pricing?: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  tags?: PayloadTextRow[];
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadUltrasoundPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadUltrasoundTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

export interface PayloadPregnancyPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  tags?: PayloadTextRow[];
  tat?: string;
  scanType?: string;
  recommendedFor?: string;
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadPregnancyPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadPregnancyTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── Diagnostic Services & Center Silo Cluster ────────────────────────────

export interface PayloadDiagnosticPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  tags?: PayloadTextRow[];
  tat?: string;
  scanType?: string;
  recommendedFor?: string;
  pricing?: { mrp?: number; sellingPrice?: number; currency?: string };
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  popular?: boolean;
  parameters?: Array<{ param?: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadDiagnosticPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadDiagnosticTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; imageUrl?: string; tag?: string }>;
  doctors?: Array<{
    name: string;
    roleTitle?: string;
    degrees?: string;
    registration?: string;
    bio?: string;
    focus?: PayloadTextRow[];
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
  }>;
  certificates?: Array<{
    certId?: string;
    name: string;
    authority?: string;
    logo?: PayloadMediaUpload | string | null;
    logoUrl?: string;
    certImage?: PayloadMediaUpload | string | null;
    certImageUrl?: string;
    desc?: string;
  }>;
  awards?: Array<{
    awardId?: string;
    title: string;
    category?: string;
    year?: string;
    organization?: string;
    description?: string;
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
    badgeLabel?: string;
    accentGlow?: string;
  }>;
  testimonials?: Array<{
    name: string;
    service?: string;
    quote: string;
    image?: PayloadMediaUpload | string | null;
    imageUrl?: string;
    rating?: number;
  }>;
}

// ── Doppler Studies & Vascular Hemodynamics Silo Cluster ──────────────────

export interface PayloadDopplerPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  tags?: PayloadTextRow[];
  tat?: string;
  scanType?: string;
  recommendedFor?: string;
  pricing?: { mrp?: number; sellingPrice?: number; currency?: string };
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadDopplerPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadDopplerTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

export interface PayloadPathologyPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  tat?: string;
  fastingNote?: string;
  recommendedFor?: string;
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadPathologyPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadPathologyTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

export interface PayloadBreastPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  tat?: string;
  recommendedFor?: string;
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadBreastPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadBreastTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

export interface PayloadFertilityPanel {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  tat?: string;
  recommendedFor?: string;
  pricing: PayloadPricing;
  discountLabel?: string;
  image?: PayloadMediaUpload | string | null;
  imageUrl?: string;
  imageAlt?: string;
  popular?: boolean;
  parameters?: Array<{ param: string; detail: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadFertilityPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  featuredPanelCodes?: PayloadTextRow[];
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadFertilityTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; badgeLabel?: string; accentGlow?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── MRI Services & 3.0T Wide-Bore Authority Content ─────────────────────
export interface PayloadMriScan {
  id: string;
  code: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  category?: string;
  protocol?: string;
  recommendedFor?: string;
  pricing: PayloadPricing;
  popular?: boolean;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadMriPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadMriTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
}

// ── Interventional Cardiology Nested Silo Content ────────────────────────
export interface PayloadInterventionalProcedure {
  id: string;
  code: string;
  slug?: string;
  shortLabel?: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  category?: string;
  accessKind?: string;
  fastingRequired?: boolean;
  contrastRequired?: boolean;
  cathWindow?: string;
  recoveryWindow?: string;
  pricing: PayloadPricing;
  popular?: boolean;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadInterventionalPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadInterventionalTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
}

// ── Liver & FibroScan® Nested Silo Content ───────────────────────────────
export interface PayloadLiverFibroscanPanel {
  id: string;
  code: string;
  slug?: string;
  shortLabel?: string;
  badgeNumber?: string;
  topPillLabel?: string;
  title: string;
  subtitle?: string;
  shortTag?: string;
  category?: string;
  modality?: string;
  fastingWindow?: string;
  scanWindow?: string;
  reportTat?: string;
  pricing: PayloadPricing;
  popular?: boolean;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadLiverFibroscanPage {
  id: string;
  slug: string;
  keyword?: string;
  secondaryKeywords?: PayloadTextRow[];
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  eyebrow?: string;
  intro?: string;
  quickAnswer?: string;
  primaryImage?: {
    media?: PayloadMediaUpload | string | null;
    url?: string;
    alt?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  whoShouldBook?: PayloadTextRow[];
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedSlugs?: PayloadTextRow[];
  lastReviewed?: string;
  isActive?: boolean;
}

export interface PayloadLiverFibroscanTrust {
  googleRating?: { rating?: number; reviewCount?: number; profileUrl?: string; mapsUrl?: string };
  infrastructure?: Array<{ title: string; subtitle?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; tag?: string }>;
  doctors?: Array<{ name: string; roleTitle?: string; degrees?: string; registration?: string; bio?: string; focus?: PayloadTextRow[]; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  certificates?: Array<{ certId?: string; name: string; authority?: string; logo?: PayloadMediaUpload | string | null; logoUrl?: string; certImage?: PayloadMediaUpload | string | null; certImageUrl?: string; desc?: string }>;
  awards?: Array<{ awardId?: string; title: string; category?: string; year?: string; organization?: string; description?: string; badgeLabel?: string; image?: PayloadMediaUpload | string | null; imageUrl?: string }>;
  testimonials?: Array<{ name: string; service?: string; quote: string; image?: PayloadMediaUpload | string | null; imageUrl?: string; rating?: number }>;
}

// ── Specialty Generic Authority Silo Content ─────────────────────────────
export interface PayloadSpecialtySiloCategory {
  id: string;
  slug: string;
  eyebrow?: string;
  h1: string;
  metaTitle?: string;
  metaDescription?: string;
  quickAnswer?: string;
  heroGradientClass?: string;
  accentBadgeClass?: string;
  clinicalReviewer?: { name?: string; credentials?: string; role?: string };
  accreditationBadges?: PayloadTextRow[];
  modalityComparisonTitle?: string;
  modalityComparisonHeaders?: PayloadTextRow[];
  modalityComparisonRows?: Array<{ label: string; col1: string; col2: string; col3: string }>;
  prepProtocolCards?: Array<{ title: string; detail: string }>;
  reportTatSummary?: string;
  collectionMode?: 'home' | 'center' | 'both';
  guideSlug?: string;
  guideTitle?: string;
  guideCtaSummary?: string;
  featuredSlugs?: PayloadTextRow[];
  faqs?: Array<{ question: string; answer: string }>;
  isActive?: boolean;
}

export interface PayloadSpecialtySiloService {
  id: string;
  slug: string;
  category: string;
  displayName: string;
  metaTitle?: string;
  metaDescription?: string;
  h1: string;
  tagline?: string;
  quickAnswer?: string;
  clinicalIndications?: PayloadTextRow[];
  preparationSteps?: PayloadTextRow[];
  sampleOrModality?: string;
  reportTat?: string;
  clinicalNote?: string;
  snomedOrLoincCode?: { system?: 'SNOMED-CT' | 'LOINC'; code?: string; label?: string };
  faqs?: Array<{ question: string; answer: string }>;
  sortOrder?: number;
  isActive?: boolean;
}

export interface PayloadSpecialtySiloGuide {
  id: string;
  slug: string;
  categorySlug: string;
  categoryTitle?: string;
  keyword: string;
  eyebrow?: string;
  metaTitle?: string;
  metaDescription?: string;
  h1: string;
  heroSubtitle?: string;
  heroImage?: string;
  heroImageAlt?: string;
  quickAnswer?: string;
  comparisonHeaders?: PayloadTextRow[];
  comparisonRows?: Array<{ dimension: string; col1: string; col2: string; col3: string }>;
  decisionCards?: Array<{
    cardId: string;
    badge?: string;
    title: string;
    recommended?: string;
    reason?: string;
    href?: string;
    ctaLabel?: string;
  }>;
  sections?: Array<{ heading: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedServiceLinks?: Array<{ label: string; href: string }>;
  isActive?: boolean;
}

/** Payload global slug → document type mapping */
export interface PayloadGlobalMap {
  'health-checkup-trust': PayloadHealthCheckupTrust;
  'nipt-trust': PayloadNiptTrust;
  'dexa-trust': PayloadDexaTrust;
  'allergy-trust': PayloadAllergyTrust;
  'liquid-biopsy-trust': PayloadLiquidBiopsyTrust;
  'wes-trust': PayloadWesTrust;
  'ultrasound-trust': PayloadUltrasoundTrust;
  'pregnancy-trust': PayloadPregnancyTrust;
  'doppler-trust': PayloadDopplerTrust;
  'diagnostic-trust': PayloadDiagnosticTrust;
  'pathology-trust': PayloadPathologyTrust;
  'breast-trust': PayloadBreastTrust;
  'fertility-trust': PayloadFertilityTrust;
  'mri-trust': PayloadMriTrust;
  'interventional-cardiology-trust': PayloadInterventionalTrust;
  'liver-fibroscan-trust': PayloadLiverFibroscanTrust;
}

export type PayloadGlobalSlug = keyof PayloadGlobalMap;


// ── Payload API Response Wrappers ────────────────────────────────────────

export interface PayloadListResponse<T> {
  docs: T[];
  totalDocs: number;
  totalPages: number;
  page: number;
  limit: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface PayloadFindByIDResponse<T> {
  doc: T;
}

/** Payload collection name to document type mapping */
export interface PayloadCollectionMap {
  services: PayloadService;
  regions: PayloadRegion;
  locations: PayloadLocation;
  conditions: PayloadCondition;
  categories: PayloadCategory;
  media: PayloadMediaUpload;
  'health-packages': PayloadHealthPackage;
  'health-checkup-pages': PayloadHealthCheckupPage;
  'nipt-panels': PayloadNiptPanel;
  'nipt-pages': PayloadNiptPage;
  'dexa-panels': PayloadDexaPanel;
  'dexa-pages': PayloadDexaPage;
  'allergy-panels': PayloadAllergyPanel;
  'allergy-pages': PayloadAllergyPage;
  'liquid-biopsy-panels': PayloadLiquidBiopsyPanel;
  'liquid-biopsy-pages': PayloadLiquidBiopsyPage;
  'wes-panels': PayloadWesPanel;
  'wes-pages': PayloadWesPage;
  'ultrasound-panels': PayloadUltrasoundPanel;
  'ultrasound-pages': PayloadUltrasoundPage;
  'pregnancy-panels': PayloadPregnancyPanel;
  'pregnancy-pages': PayloadPregnancyPage;
  'doppler-panels': PayloadDopplerPanel;
  'doppler-pages': PayloadDopplerPage;
  'diagnostic-panels': PayloadDiagnosticPanel;
  'diagnostic-pages': PayloadDiagnosticPage;
  'pathology-panels': PayloadPathologyPanel;
  'pathology-pages': PayloadPathologyPage;
  'breast-packages': PayloadBreastPanel;
  'breast-pages': PayloadBreastPage;
  'fertility-packages': PayloadFertilityPanel;
  'fertility-pages': PayloadFertilityPage;
  'mri-scans': PayloadMriScan;
  'mri-pages': PayloadMriPage;
  'interventional-cardiology-procedures': PayloadInterventionalProcedure;
  'interventional-cardiology-pages': PayloadInterventionalPage;
  'liver-fibroscan-panels': PayloadLiverFibroscanPanel;
  'liver-fibroscan-pages': PayloadLiverFibroscanPage;
  'specialty-silo-categories': PayloadSpecialtySiloCategory;
  'specialty-silo-services': PayloadSpecialtySiloService;
  'specialty-silo-guides': PayloadSpecialtySiloGuide;
  'booking-leads': Record<string, unknown>;
  'prescription-uploads': PayloadMediaUpload;
}

export type PayloadCollectionSlug = keyof PayloadCollectionMap;
