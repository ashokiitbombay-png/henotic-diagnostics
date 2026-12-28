export type GenericSiloCategorySlug =
  | 'cardiology'
  | 'liver-tests'
  | 'genomic-sequencing'
  | 'microbiome-testing'
  | 'urology-tests';

export interface GenericSiloClinicalReviewer {
  name: string;
  credentials: string;
  role: string;
}

export interface GenericSiloFaq {
  question: string;
  answer: string;
}

export interface GenericSiloCategoryConfig {
  slug: GenericSiloCategorySlug;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  quickAnswer: string;
  heroGradientClass: string;
  accentBadgeClass: string;
  clinicalReviewer: GenericSiloClinicalReviewer;
  accreditationBadges: string[];
  modalityComparisonTitle: string;
  modalityComparisonHeaders: [string, string, string, string];
  modalityComparisonRows: Array<{
    label: string;
    col1: string;
    col2: string;
    col3: string;
  }>;
  prepProtocolCards: Array<{
    title: string;
    detail: string;
  }>;
  reportTatSummary: string;
  collectionMode: 'home' | 'center' | 'both';
  guideSlug: string;
  guideTitle: string;
  guideCtaSummary: string;
  featuredSlugs: string[];
  faqs: GenericSiloFaq[];
}

export interface GenericSiloServiceProfile {
  slug: string;
  category: GenericSiloCategorySlug | 'genetic-testing';
  displayName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  quickAnswer: string;
  clinicalIndications: string[];
  preparationSteps: string[];
  sampleOrModality: string;
  reportTat: string;
  clinicalNote: string;
  snomedOrLoincCode: {
    system: 'SNOMED-CT' | 'LOINC';
    code: string;
    label: string;
  };
  faqs: GenericSiloFaq[];
}

export interface GenericSiloComparisonGuide {
  slug: string;
  categorySlug: GenericSiloCategorySlug;
  categoryTitle: string;
  keyword: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  quickAnswer: string;
  comparisonHeaders: [string, string, string, string];
  comparisonRows: Array<{
    dimension: string;
    col1: string;
    col2: string;
    col3: string;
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
  sections: Array<{
    heading: string;
    body: string;
  }>;
  faqs: GenericSiloFaq[];
  relatedServiceLinks: Array<{
    label: string;
    href: string;
  }>;
}
