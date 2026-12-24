import {
  STATIC_GENETIC_GUIDES,
  STATIC_WES_PAGES,
  STATIC_WES_PANELS,
  STATIC_WES_TRUST_CONTENT,
  WES_BROCHURE_PDF_URL,
  WES_GOOGLE_MAPS_URL,
  WES_HERO_SERP_IMAGE,
  WES_MACRO_REGIONS,
  WES_PHONE_DISPLAY,
  WES_SAMPLE_REPORT_PDF_URL,
  buildWesTokenResolver,
  resolveWesPageTokens,
  type WesGuideContent,
  type WesPageData,
} from '@/config/wes-test';
import type { WesHubLogistics } from './haversine-hub';
import {
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_MACRO_REGIONS,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_GUIDES,
  STATIC_ALLERGY_PAGES,
  STATIC_ALLERGY_PANELS,
  STATIC_ALLERGY_TRUST_CONTENT,
  buildAllergyTokenResolver,
  resolveAllergyPageTokens,
  type AllergyGuideContent,
} from '@/config/allergy-test';
import {
  NIPT_HERO_BANNER_IMAGE,
  NIPT_MACRO_REGIONS,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  STATIC_NIPT_GUIDES,
  STATIC_NIPT_PAGES,
  STATIC_NIPT_PANELS,
  STATIC_NIPT_TRUST_CONTENT,
  buildNiptTokenResolver,
  resolveNiptPageTokens,
  type NiptGuideContent,
} from '@/config/nipt-test';
import {
  DEXA_HERO_SERP_IMAGE,
  DEXA_MACRO_REGIONS,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  STATIC_DEXA_GUIDES,
  STATIC_DEXA_PAGES,
  STATIC_DEXA_PANELS,
  STATIC_DEXA_TRUST_CONTENT,
  buildDexaTokenResolver,
  resolveDexaPageTokens,
  type DexaGuideContent,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_HERO_SERP_IMAGE,
  LIQUID_BIOPSY_MACRO_REGIONS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_GUIDES,
  STATIC_LIQUID_BIOPSY_PAGES,
  STATIC_LIQUID_BIOPSY_PANELS,
  STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
  buildLiquidBiopsyTokenResolver,
  resolveLiquidBiopsyPageTokens,
  type LiquidBiopsyGuideContent,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_HERO_SERP_IMAGE,
  HEALTH_CHECKUP_MACRO_REGIONS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  STATIC_HEALTH_CHECKUP_GUIDES,
  STATIC_HEALTH_CHECKUP_PAGES,
  STATIC_HEALTH_PACKAGES,
  STATIC_TRUST_CONTENT,
  buildTokenResolver,
  resolvePageTokens,
  type HealthCheckupGuideContent,
} from '@/config/health-checkup';
import {
  ALL_SONOGRAPHY_SERVICES,
  FEATURED_SONOGRAPHY_PACKAGES,
  PRIMARY_ULTRASOUND_SLUG,
  STATIC_ULTRASOUND_GUIDES,
  STATIC_ULTRASOUND_PAGES,
  STATIC_ULTRASOUND_TRUST_CONTENT,
  ULTRASOUND_GOOGLE_MAPS_URL,
  ULTRASOUND_HERO_SERP_IMAGE,
  ULTRASOUND_MACRO_REGIONS,
  ULTRASOUND_PHONE_DISPLAY,
  ULTRASOUND_SILO_BASE_PATH,
  type UltrasoundGuideContent,
  type UltrasoundPageData,
} from '@/config/ultrasound-scan';
import type { UltrasoundHubLogistics } from './haversine-hub';
import {
  ALL_PREGNANCY_SERVICES,
  FEATURED_OBSTETRIC_PACKAGES,
  PREGNANCY_GOOGLE_MAPS_URL,
  PREGNANCY_HERO_SERP_IMAGE,
  PREGNANCY_MACRO_REGIONS,
  PREGNANCY_PHONE_DISPLAY,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  STATIC_PREGNANCY_GUIDES,
  STATIC_PREGNANCY_PAGES,
  STATIC_PREGNANCY_TRUST_CONTENT,
  toAbsolutePregnancyImageUrl,
  type PregnancyGuideContent,
  type PregnancyPageData,
} from '@/config/pregnancy-scan';
import type { PregnancyHubLogistics } from './haversine-hub';
import {
  ALL_DOPPLER_SERVICES,
  DOPPLER_GOOGLE_MAPS_URL,
  DOPPLER_HERO_SERP_IMAGE,
  DOPPLER_MACRO_REGIONS,
  DOPPLER_PHONE_DISPLAY,
  DOPPLER_SILO_BASE_PATH,
  FEATURED_DOPPLER_PACKAGES,
  PRIMARY_DOPPLER_SLUG,
  STATIC_DOPPLER_GUIDES,
  STATIC_DOPPLER_PAGES,
  STATIC_DOPPLER_TRUST_CONTENT,
  toAbsoluteDopplerImageUrl,
  type DopplerGuideContent,
  type DopplerPageData,
} from '@/config/doppler-scan';
import type { DopplerHubLogistics } from './haversine-hub';
import {
  ALL_DIAGNOSTIC_SERVICES,
  DIAGNOSTIC_GOOGLE_MAPS_URL,
  DIAGNOSTIC_HERO_SERP_IMAGE,
  DIAGNOSTIC_MACRO_REGIONS,
  DIAGNOSTIC_PHONE_DISPLAY,
  DIAGNOSTIC_SILO_BASE_PATH,
  FEATURED_DIAGNOSTIC_PACKAGES,
  PRIMARY_DIAGNOSTIC_SLUG,
  STATIC_DIAGNOSTIC_GUIDES,
  STATIC_DIAGNOSTIC_PAGES,
  STATIC_DIAGNOSTIC_TRUST_CONTENT,
  toAbsoluteDiagnosticImageUrl,
  type DiagnosticGuideContent,
  type DiagnosticPageData,
} from '@/config/diagnostic-center';
import type { DiagnosticHubLogistics } from './haversine-hub';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const ORG_ID = `${BASE_URL}/#organization`;
const CLINIC_ID = `${BASE_URL}/#clinic`;

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Generates Schema.org nested `@graph` JSON-LD for the Genetic Testing Category Hub
 * (`/services/genetic-testing`).
 */
export function buildGeneticCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/services/genetic-testing`;
  const hubImage =
    'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-molecular-diagnostics-lab-team-mobile-with-bg.webp';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Genetic Testing & Whole Exome Sequencing (WES) Hub | Henotic Diagnostics',
        headline: 'Genetic Testing & Whole Exome Sequencing (WES) Services',
        description:
          'CAP/NABL-aligned Genetic Testing hub offering Whole Exome Sequencing (WES), Trio WES, Clinical Exome Sequencing (CES), Prenatal WES, and WES + Mitochondrial DNA (mtDNA).',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#pillars` },
        specialty: 'https://schema.org/Genetic',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: hubImage,
        contentUrl: hubImage,
        width: 1200,
        height: 630,
        caption: 'Henotic Diagnostics Molecular Genetics & Whole Exome Sequencing Hub',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Genetic Testing', item: pageUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#pillars`,
        name: 'Core Whole Exome & Clinical Exome Sequencing Pillars',
        numberOfItems: STATIC_WES_PAGES.length,
        itemListElement: STATIC_WES_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}/services/genetic-testing/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates consolidated Schema.org `@graph` JSON-LD for all 5 WES Clinical Pillars,
 * 9 Regional Macro-Hubs, 350 Hyperlocal Nodes, and legacy `/services/[wesSlug]` routes.
 */
export function buildWesPillarOrLocalSchema(
  data: WesPageData,
  options: {
    canonicalUrl: string;
    breadcrumbs: BreadcrumbItem[];
    logistics?: WesHubLogistics;
  },
): Record<string, unknown> {
  const { page, panels, trust, locationContext } = data;
  const pageUrl = options.canonicalUrl;
  const regionName = locationContext?.macroRegionName || locationContext?.regionName;
  const locationName = locationContext?.locationName;
  const doctors = trust.doctors;
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 40000;
  const maxPrice = panels.length ? Math.max(...panels.map((p) => p.offerPrice)) : 85000;

  const areaLabel =
    locationName && regionName
      ? `${locationName}, ${regionName}, Maharashtra, India`
      : regionName
      ? `${regionName}, Maharashtra, India`
      : 'Kharghar, Panvel, Navi Mumbai, Thane, Mumbai, Pune & Raigad, Maharashtra, India';

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.metaTitle,
      headline: page.h1,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
      image: [{ '@id': `${pageUrl}#primaryimage` }, WES_HERO_SERP_IMAGE],
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      about: { '@id': `${pageUrl}#medicaltest` },
      mainEntity: { '@id': `${pageUrl}#wes-panels` },
      significantLink: [WES_SAMPLE_REPORT_PDF_URL, WES_BROCHURE_PDF_URL],
      hasPart: [
        { '@id': `${pageUrl}#sample-wes-report-pdf` },
        { '@id': `${pageUrl}#wes-brochure-pdf` },
      ],
      keywords: [page.keyword, ...page.secondaryKeywords].join(', '),
      specialty: 'https://schema.org/Genetic',
      lastReviewed: page.lastReviewed,
      audience: {
        '@type': 'MedicalAudience',
        audienceType:
          'Rare Disease Families, Pediatric Neurology Patients, Fetal Medicine Specialists, Clinical Geneticists & Physicians',
        geographicArea: { '@type': 'AdministrativeArea', name: areaLabel },
      },
      reviewedBy: doctors.map((d) => ({
        '@type': 'Physician',
        name: d.name,
        jobTitle: d.roleTitle,
        medicalSpecialty: 'Molecular Genetics',
        identifier: d.registration,
        image: d.image,
        worksFor: { '@id': ORG_ID },
      })),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#wes-hero-h1', '#service-hero-h1', '#quick-answer', '.wes-quick-answer'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': `${pageUrl}#primaryimage`,
      url: page.primaryImage.url,
      contentUrl: page.primaryImage.url,
      width: page.primaryImage.width,
      height: page.primaryImage.height,
      caption: page.primaryImage.caption,
      description: page.primaryImage.alt,
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: options.breadcrumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.item,
      })),
    },
    {
      '@type': 'MedicalTest',
      '@id': `${pageUrl}#medicaltest`,
      name: locationName
        ? `${page.keyword} in ${locationName}`
        : regionName
        ? `${page.keyword} in ${regionName}`
        : page.keyword,
      alternateName: [
        'Whole Exome Sequencing (WES)',
        '20,000+ Gene Exome DNA Test',
        'Trio Whole Exome Sequencing',
        'WES + Mitochondrial DNA (mtDNA) & CNV',
      ],
      description: page.metaDescription,
      url: pageUrl,
      image: page.primaryImage.url,
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'Hybrid-Capture Paired-End Next-Generation Sequencing Platform (100–120× Mean Depth, GRCh38)',
      },
      usedToDiagnose: [
        { '@type': 'MedicalCondition', name: 'Rare & Undiagnosed Mendelian Genetic Disorders' },
        { '@type': 'MedicalCondition', name: 'Pediatric Developmental Delay, Epilepsy & Hypotonia' },
        { '@type': 'MedicalCondition', name: 'Mitochondrial, Metabolic & Neuromuscular Diseases' },
        { '@type': 'MedicalCondition', name: 'Hereditary Cardiomyopathy, Nephropathy & Retinal Dystrophy' },
      ],
      relevantSpecialty: {
        '@type': 'MedicalSpecialty',
        name: 'Clinical Genetics, Molecular Genetics & Pathology',
      },
      recognizingAuthority: {
        '@type': 'Organization',
        name: 'National Accreditation Board for Testing and Calibration Laboratories (NABL)',
        url: 'https://nabl-india.org/',
      },
      provider: { '@id': CLINIC_ID },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#wes-panels`,
      name: `${page.keyword} Packages at Henotic Diagnostics`,
      numberOfItems: panels.length,
      itemListElement: panels.map((panel, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          '@id': `${pageUrl}#panel-${panel.id}`,
          name: panel.title,
          description: `${panel.subtitle} Coverage: ${panel.totalTestsCount}. ${panel.tat}.`,
          sku: panel.code,
          image: panel.imageUrl,
          category: 'Genetic Testing & Whole Exome Sequencing',
          brand: { '@id': ORG_ID },
          offers: {
            '@type': 'Offer',
            url: `${pageUrl}#wes-panels`,
            price: panel.offerPrice,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            priceValidUntil: '2027-12-31',
            seller: { '@id': CLINIC_ID },
            priceSpecification: [
              { '@type': 'UnitPriceSpecification', price: panel.offerPrice, priceCurrency: 'INR' },
              {
                '@type': 'UnitPriceSpecification',
                priceType: 'https://schema.org/ListPrice',
                price: panel.mrp,
                priceCurrency: 'INR',
              },
            ],
          },
        },
      })),
    },
    {
      '@type': 'DigitalDocument',
      '@id': `${pageUrl}#sample-wes-report-pdf`,
      name: 'Official Sample Whole Exome Sequencing Medical Report PDF – Henotic Diagnostics',
      description:
        'Sample Whole Exome Sequencing (WES) clinical report illustrating ACMG/AMP 5-tier variant scoring, HGVS nomenclature, OMIM correlation, exon CNVs, mtDNA heteroplasmy, and dual MD review.',
      url: WES_SAMPLE_REPORT_PDF_URL,
      encodingFormat: 'application/pdf',
      inLanguage: 'en-IN',
      publisher: { '@id': ORG_ID },
      about: { '@id': `${pageUrl}#medicaltest` },
      spatialCoverage: { '@type': 'Place', name: areaLabel },
    },
    {
      '@type': 'DigitalDocument',
      '@id': `${pageUrl}#wes-brochure-pdf`,
      name: 'Whole Exome Sequencing Clinical Brochure & Pre-Analytical Guide PDF – Henotic Diagnostics',
      description:
        'Physician brochure detailing Singleton WES, WES + mtDNA & CNV, and Trio WES panels, EDTA sample transport, ACMG secondary findings, and TAT.',
      url: WES_BROCHURE_PDF_URL,
      encodingFormat: 'application/pdf',
      inLanguage: 'en-IN',
      publisher: { '@id': ORG_ID },
      about: { '@id': `${pageUrl}#medicaltest` },
      spatialCoverage: { '@type': 'Place', name: areaLabel },
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  if (locationName || regionName) {
    const placeName = locationName && regionName ? `${locationName}, ${regionName}` : regionName || locationName || 'Maharashtra';
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${pageUrl}#local-service-clinic`,
      name: `Henotic Diagnostics – ${page.keyword} in ${placeName}`,
      parentOrganization: { '@id': CLINIC_ID },
      url: pageUrl,
      hasMap: WES_GOOGLE_MAPS_URL,
      telephone: WES_PHONE_DISPLAY,
      priceRange: `₹${minPrice.toLocaleString('en-IN')} - ₹${maxPrice.toLocaleString('en-IN')}`,
      areaServed: {
        '@type': 'Place',
        name: placeName,
        address: {
          '@type': 'PostalAddress',
          addressLocality: locationName || regionName || 'Navi Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: options.logistics?.location.pincode || locationContext?.pincode || '410210',
          addressCountry: 'IN',
        },
        ...(locationContext?.latitude && locationContext?.longitude
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: locationContext.latitude,
                longitude: locationContext.longitude,
              },
            }
          : {}),
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(trust.googleRating.rating),
        reviewCount: String(trust.googleRating.reviewCount),
        bestRating: '5',
      },
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/**
 * Generates Schema.org `@graph` JSON-LD for comparison guides (`/guides/[guideSlug]`).
 */
export function buildGeneticGuideSchema(guide: WesGuideContent): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Genetic',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_WES_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
          identifier: d.registration,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/wes-catalog`.
 */
export function buildWesCatalogSchemaJsonLd(): Record<string, unknown> {
  const pillars = STATIC_WES_PAGES.map((raw) =>
    resolveWesPageTokens(raw, buildWesTokenResolver(STATIC_WES_PANELS, raw.featuredPanelCodes)),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/wes-catalog`,
    name: 'Henotic Diagnostics — Genetic Testing & Whole Exome Sequencing (WES) Catalog',
    description:
      'Machine-readable JSON-LD catalog of 5 WES/CES clinical pillars, 3 exome sequencing packages, 9 Maharashtra regional macro-hubs, and comparison guides.',
    url: `${BASE_URL}/services/genetic-testing`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'Whole Exome Sequencing (WES) Packages',
        itemListElement: STATIC_WES_PANELS.map((panel) => ({
          '@type': 'Offer',
          sku: panel.code,
          name: panel.title,
          description: panel.subtitle,
          price: panel.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}/services/genetic-testing/whole-exome-sequencing#panel-${panel.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Genetic Testing & WES Clinical Pillars',
        numberOfItems: pillars.length,
        itemListElement: pillars.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}/services/genetic-testing/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Whole Exome Sequencing Macro-Hubs (9)',
        numberOfItems: WES_MACRO_REGIONS.length,
        itemListElement: WES_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Whole Exome Sequencing in ${r.name}`,
          url: `${BASE_URL}/services/genetic-testing/whole-exome-sequencing/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Clinical Genomics Comparison Guides',
        numberOfItems: STATIC_GENETIC_GUIDES.length,
        itemListElement: STATIC_GENETIC_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org nested `@graph` JSON-LD for the Allergy Testing Category Hub
 * (`/services/allergy-testing`).
 */
export function buildAllergyCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/services/allergy-testing`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Allergy Testing & Specific IgE Blood Panels Hub | Henotic Diagnostics',
        headline: 'Allergy Testing & Specific IgE Blood Panel Services',
        description:
          'NABL-aligned Allergy Testing hub offering Specific IgE Allergy Blood Tests, 200+ Comprehensive Allergy Panel, Food Allergy Tests (Veg & Non-Veg), Drug Allergy Tests, and Respiratory/Inhalant Allergy panels.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#pillars` },
        specialty: 'https://schema.org/Pathology',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: ALLERGY_HERO_SERP_IMAGE,
        contentUrl: ALLERGY_HERO_SERP_IMAGE,
        width: 1200,
        height: 630,
        caption: 'Henotic Diagnostics Allergy Testing & Specific IgE Blood Panel Hub',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Allergy Testing', item: pageUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#pillars`,
        name: 'Core Allergy Testing & Specific IgE Pillars',
        numberOfItems: STATIC_ALLERGY_PAGES.length,
        itemListElement: STATIC_ALLERGY_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}/services/allergy-testing/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Allergy comparison guides (`/guides/[guideSlug]`).
 */
export function buildAllergyGuideSchema(guide: AllergyGuideContent): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Pathology',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_ALLERGY_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/allergy-catalog`.
 */
export function buildAllergyCatalogSchemaJsonLd(): Record<string, unknown> {
  const pillars = STATIC_ALLERGY_PAGES.map((raw) =>
    resolveAllergyPageTokens(raw, buildAllergyTokenResolver(STATIC_ALLERGY_PANELS, raw.featuredPanelCodes)),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/allergy-catalog`,
    name: 'Henotic Diagnostics — Allergy Testing & Specific IgE Catalog',
    description:
      'Machine-readable JSON-LD catalog of 5 Allergy Testing clinical pillars, 4 Specific IgE panel packages, 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}/services/allergy-testing`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'Specific IgE Allergy Test Panels',
        itemListElement: STATIC_ALLERGY_PANELS.map((panel) => ({
          '@type': 'Offer',
          sku: panel.code,
          name: panel.title,
          description: panel.subtitle,
          price: panel.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}/services/allergy-testing/${PRIMARY_ALLERGY_SLUG}#panel-${panel.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Allergy Testing & Specific IgE Clinical Pillars',
        numberOfItems: pillars.length,
        itemListElement: pillars.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}/services/allergy-testing/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Allergy Blood Test Macro-Hubs (9)',
        numberOfItems: ALLERGY_MACRO_REGIONS.length,
        itemListElement: ALLERGY_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Allergy Blood Test in ${r.name}`,
          url: `${BASE_URL}/services/allergy-testing/${PRIMARY_ALLERGY_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Allergy Diagnostics Comparison Guides',
        numberOfItems: STATIC_ALLERGY_GUIDES.length,
        itemListElement: STATIC_ALLERGY_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for the `/services/prenatal-testing` Category Silo Hub.
 */
export function buildNiptCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${NIPT_SILO_BASE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'NIPT & Prenatal Genetic Screening Hub | Henotic Diagnostics',
        description:
          'NABL & CAP-aligned Non-Invasive Prenatal Testing (NIPT) hub featuring 5 clinical pillars, 3 cfDNA panels (₹10,000–₹15,000), Double Marker comparison guide, and 9 regional Maharashtra macro-hubs.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: NIPT_HERO_BANNER_IMAGE,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Prenatal Testing (NIPT)', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core NIPT & Prenatal Genetic Screening Pillars',
        numberOfItems: STATIC_NIPT_PAGES.length,
        itemListElement: STATIC_NIPT_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for NIPT comparison guides (`/guides/[guideSlug]`).
 */
export function buildNiptGuideSchema(guide: NiptGuideContent): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Genetic',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_NIPT_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/nipt-catalog`.
 */
export function buildNiptCatalogSchemaJsonLd(): Record<string, unknown> {
  const pillars = STATIC_NIPT_PAGES.map((raw) =>
    resolveNiptPageTokens(raw, buildNiptTokenResolver(STATIC_NIPT_PANELS, raw.featuredPanelCodes)),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/nipt-catalog`,
    name: 'Henotic Diagnostics — NIPT & Prenatal Genetic Screening Catalog',
    description:
      'Machine-readable JSON-LD catalog of 5 NIPT clinical pillars, 3 cfDNA screening panels (₹10,000–₹15,000), 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}${NIPT_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'NIPT Maternal cfDNA Screening Panels',
        itemListElement: STATIC_NIPT_PANELS.map((panel) => ({
          '@type': 'Offer',
          sku: panel.code,
          name: panel.title,
          description: panel.subtitle,
          price: panel.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}#panel-${panel.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core NIPT & Prenatal Genetic Screening Pillars',
        numberOfItems: pillars.length,
        itemListElement: pillars.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${NIPT_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional NIPT Macro-Hubs (9)',
        numberOfItems: NIPT_MACRO_REGIONS.length,
        itemListElement: NIPT_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `NIPT Test in ${r.name}`,
          url: `${BASE_URL}${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Prenatal Screening Comparison Guides',
        numberOfItems: STATIC_NIPT_GUIDES.length,
        itemListElement: STATIC_NIPT_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for the `/services/bone-health` Category Silo Hub.
 */
export function buildDexaCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${DEXA_SILO_BASE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Bone Health & DEXA Scan Hub | Henotic Diagnostics',
        description:
          'NABL & AERB-aligned Bone Health & DEXA Densitometry hub featuring 5 clinical pillars, 3 transparent in-center DXA packages (₹4,500–₹6,000), Nuclear Bone Scan & QCT comparison guide, and 9 regional Maharashtra macro-hubs.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: DEXA_HERO_SERP_IMAGE,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Bone Health & DEXA', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Bone Health & DEXA Scan Pillars',
        numberOfItems: STATIC_DEXA_PAGES.length,
        itemListElement: STATIC_DEXA_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for DEXA comparison guides (`/guides/[guideSlug]`).
 */
export function buildDexaGuideSchema(guide: DexaGuideContent): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Musculoskeletal',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_DEXA_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/dexa-catalog`.
 */
export function buildDexaCatalogSchemaJsonLd(): Record<string, unknown> {
  const pillars = STATIC_DEXA_PAGES.map((raw) =>
    resolveDexaPageTokens(raw, buildDexaTokenResolver(STATIC_DEXA_PANELS, raw.featuredPanelCodes)),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/dexa-catalog`,
    name: 'Henotic Diagnostics — Bone Health & DEXA Scan Catalog',
    description:
      'Machine-readable JSON-LD catalog of 5 Bone Health & DEXA clinical pillars, 3 in-center open-table DXA packages (₹4,500–₹6,000), 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}${DEXA_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'In-Center Open-Table DEXA Bone Density Panels',
        itemListElement: STATIC_DEXA_PANELS.map((panel) => ({
          '@type': 'Offer',
          sku: panel.code,
          name: panel.title,
          description: panel.subtitle,
          price: panel.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}#panel-${panel.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Bone Health & DEXA Scan Clinical Pillars',
        numberOfItems: pillars.length,
        itemListElement: pillars.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${DEXA_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional DEXA Bone Scan Macro-Hubs (9)',
        numberOfItems: DEXA_MACRO_REGIONS.length,
        itemListElement: DEXA_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `DEXA Bone Scan in ${r.name}`,
          url: `${BASE_URL}${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Bone Densitometry Comparison Guides',
        numberOfItems: STATIC_DEXA_GUIDES.length,
        itemListElement: STATIC_DEXA_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for the `/services/liquid-biopsy` Category Silo Hub.
 */
export function buildLiquidBiopsyCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Liquid Biopsy NGS & ctDNA Oncology Hub | Henotic Diagnostics',
        description:
          'CAP & NABL-aligned Liquid Biopsy NGS & ctDNA Oncology hub featuring 5 clinical pillars, 3 transparent assays (₹45,000–₹90,000), Liquid Biopsy vs Tissue Biopsy vs PCR guide, and 9 regional Maharashtra macro-hubs.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: LIQUID_BIOPSY_HERO_SERP_IMAGE,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Liquid Biopsy NGS', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Liquid Biopsy NGS Clinical Pillars',
        numberOfItems: STATIC_LIQUID_BIOPSY_PAGES.length,
        itemListElement: STATIC_LIQUID_BIOPSY_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Liquid Biopsy comparison guides (`/guides/[guideSlug]`).
 */
export function buildLiquidBiopsyGuideSchema(
  guide: LiquidBiopsyGuideContent,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Oncologic',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_LIQUID_BIOPSY_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/liquid-biopsy-catalog`.
 */
export function buildLiquidBiopsyCatalogSchemaJsonLd(): Record<string, unknown> {
  const pillars = STATIC_LIQUID_BIOPSY_PAGES.map((raw) =>
    resolveLiquidBiopsyPageTokens(
      raw,
      buildLiquidBiopsyTokenResolver(STATIC_LIQUID_BIOPSY_PANELS, raw.featuredPanelCodes),
    ),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/liquid-biopsy-catalog`,
    name: 'Henotic Diagnostics — Liquid Biopsy NGS & ctDNA Oncology Catalog',
    description:
      'Machine-readable JSON-LD catalog of 5 Liquid Biopsy NGS clinical pillars, 3 ctDNA assays (₹45,000–₹90,000), 9 Maharashtra regional macro-hubs, and clinical oncology comparison guides.',
    url: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'CAP/NABL-Aligned Liquid Biopsy NGS Panels',
        itemListElement: STATIC_LIQUID_BIOPSY_PANELS.map((panel) => ({
          '@type': 'Offer',
          sku: panel.code,
          name: panel.title,
          description: panel.subtitle,
          price: panel.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}#panel-${panel.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Liquid Biopsy NGS Clinical Pillars',
        numberOfItems: pillars.length,
        itemListElement: pillars.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Liquid Biopsy NGS Macro-Hubs (9)',
        numberOfItems: LIQUID_BIOPSY_MACRO_REGIONS.length,
        itemListElement: LIQUID_BIOPSY_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Liquid Biopsy NGS in ${r.name}`,
          url: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Liquid Biopsy Oncology Comparison Guides',
        numberOfItems: STATIC_LIQUID_BIOPSY_GUIDES.length,
        itemListElement: STATIC_LIQUID_BIOPSY_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for the `/services/health-checkups` Category Silo Hub.
 */
export function buildHealthCheckupCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Health Checkups & Preventive Screening Hub | Henotic Diagnostics',
        description:
          'NABL-aligned Health Checkups hub featuring 9 non-cannibalizing clinical pillars, 17 transparent packages (₹1,650–₹9,999), Full Body vs Master vs Executive guide, and 9 regional Maharashtra macro-hubs.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: HEALTH_CHECKUP_HERO_SERP_IMAGE,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Health Checkups', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Health Checkup & Preventive Screening Pillars',
        numberOfItems: STATIC_HEALTH_CHECKUP_PAGES.length,
        itemListElement: STATIC_HEALTH_CHECKUP_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Health Checkup comparison guides (`/guides/[guideSlug]`).
 */
export function buildHealthCheckupGuideSchema(
  guide: HealthCheckupGuideContent,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Pathology',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/health-checkups-catalog`.
 */
export function buildHealthCheckupCatalogSchemaJsonLd(): Record<string, unknown> {
  const pillars = STATIC_HEALTH_CHECKUP_PAGES.map((raw) =>
    resolvePageTokens(
      raw,
      buildTokenResolver(STATIC_HEALTH_PACKAGES, raw.featuredPackageCodes),
    ),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/health-checkups-catalog`,
    name: 'Henotic Diagnostics — Health Checkups & Preventive Screening Catalog',
    description:
      'Machine-readable JSON-LD catalog of 9 Health Checkup clinical pillars, 17 transparent preventive packages (₹1,650–₹9,999), 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'NABL-Aligned Health Checkup Packages',
        itemListElement: STATIC_HEALTH_PACKAGES.map((pkg) => ({
          '@type': 'Offer',
          sku: pkg.code,
          name: `${pkg.title} – ${pkg.totalTests} Tests`,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}#package-${pkg.code.toLowerCase()}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Health Checkup Clinical Pillars',
        numberOfItems: pillars.length,
        itemListElement: pillars.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Full Body Checkup Macro-Hubs (9)',
        numberOfItems: HEALTH_CHECKUP_MACRO_REGIONS.length,
        itemListElement: HEALTH_CHECKUP_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Full Body Checkup in ${r.name}`,
          url: `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Health Checkup Comparison Guides',
        numberOfItems: STATIC_HEALTH_CHECKUP_GUIDES.length,
        itemListElement: STATIC_HEALTH_CHECKUP_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for `/services/ultrasound-sonography` Category Hub.
 */
export function buildUltrasoundCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Ultrasound & Sonography Hub (34 USG Scans) | Henotic Diagnostics',
        description:
          'PCPNDT-compliant Ultrasound & Sonography hub uniting 9 clinical pillars, 34 diagnostic & guided USG scans (₹1,200+), Color Doppler, ACR TI-RADS/BI-RADS reporting, and 9 regional Maharashtra macro-hubs.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: ULTRASOUND_HERO_SERP_IMAGE,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Ultrasound & Sonography', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Ultrasound & Sonography Clinical Pillars',
        numberOfItems: STATIC_ULTRASOUND_PAGES.length,
        itemListElement: STATIC_ULTRASOUND_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Ultrasound & Sonography L3 Pillars & L4 Hubs/Localities.
 */
export function buildUltrasoundPillarSchema(
  data: UltrasoundPageData,
  canonicalUrl: string,
  breadcrumbs: BreadcrumbItem[],
  logistics?: UltrasoundHubLogistics,
): Record<string, unknown> {
  const { page, packages, trust, locationContext } = data;
  const areaLabel = locationContext?.locationName
    ? `${locationContext.locationName}, ${locationContext.regionName}, Maharashtra, India`
    : locationContext?.regionName
      ? `${locationContext.regionName}, Maharashtra, India`
      : 'Navi Mumbai, Mumbai, Thane, Pune & Raigad, Maharashtra, India';

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.metaTitle,
      headline: page.h1,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: { '@id': `${canonicalUrl}#primaryimage` },
      image: [{ '@id': `${canonicalUrl}#primaryimage` }, ULTRASOUND_HERO_SERP_IMAGE],
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      about: { '@id': `${canonicalUrl}#medicaltest` },
      mainEntity: { '@id': `${canonicalUrl}#packages` },
      keywords: [page.keyword, ...page.secondaryKeywords].join(', '),
      specialty: 'https://schema.org/Radiography',
      lastReviewed: page.lastReviewed,
      audience: {
        '@type': 'MedicalAudience',
        audienceType: 'Patients requiring diagnostic ultrasound, Doppler & image-guided procedures',
        geographicArea: { '@type': 'AdministrativeArea', name: areaLabel },
      },
      reviewedBy: trust.doctors.map((d) => ({
        '@type': 'Physician',
        name: d.name,
        medicalSpecialty: d.roleTitle,
        identifier: d.registration,
        image: d.image,
      })),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#ultrasound-hero-h1', '#quick-answer'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#primaryimage`,
      url: page.primaryImage.url,
      contentUrl: page.primaryImage.url,
      width: page.primaryImage.width,
      height: page.primaryImage.height,
      caption: page.primaryImage.caption,
      description: page.primaryImage.alt,
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.name,
        item: c.item,
      })),
    },
    {
      '@type': 'MedicalTest',
      '@id': `${canonicalUrl}#medicaltest`,
      name: locationContext?.locationName
        ? `${page.keyword} in ${locationContext.locationName}`
        : page.keyword,
      description: page.metaDescription,
      url: canonicalUrl,
      image: page.primaryImage.url,
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'Calibrated Multi-Frequency Ultrasound System (2–18 MHz) with Color & Spectral Doppler',
      },
      recognizingAuthority: {
        '@type': 'Organization',
        name: 'PCPNDT Act / MoHFW India',
      },
    },
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#packages`,
      name: `${page.keyword} Featured Packages`,
      numberOfItems: packages.length,
      itemListElement: packages.map((pkg, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${canonicalUrl}#package-${pkg.id}`,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  if (locationContext) {
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${canonicalUrl}#clinic`,
      name: `Henotic Diagnostics — ${locationContext.locationName || locationContext.regionName}`,
      telephone: ULTRASOUND_PHONE_DISPLAY,
      hasMap: ULTRASOUND_GOOGLE_MAPS_URL,
      url: canonicalUrl,
      areaServed: { '@type': 'Place', name: areaLabel },
      ...(logistics
        ? {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: logistics.location.latitude,
              longitude: logistics.location.longitude,
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: logistics.location.name,
              addressRegion: 'Maharashtra',
              postalCode: logistics.location.pincode,
              addressCountry: 'IN',
            },
          }
        : {}),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(trust.googleRating.rating),
        reviewCount: String(trust.googleRating.reviewCount),
        bestRating: '5',
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Ultrasound comparison guide (`/guides/[guideSlug]`).
 */
export function buildUltrasoundGuideSchema(
  guide: UltrasoundGuideContent,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Radiography',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_ULTRASOUND_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: guide.heroImage,
        contentUrl: guide.heroImage,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/ultrasound-catalog`.
 */
export function buildUltrasoundCatalogSchemaJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/ultrasound-catalog`,
    name: 'Henotic Diagnostics — Ultrasound & Sonography Catalog (34 USG Scans)',
    description:
      'Machine-readable JSON-LD catalog of 9 Ultrasound & Sonography clinical pillars, 34 diagnostic & guided USG scans, 4 transparent packages (₹1,650–₹3,500+), 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'Featured Ultrasound & Sonography Packages',
        itemListElement: FEATURED_SONOGRAPHY_PACKAGES.map((pkg) => ({
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}#package-${pkg.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Ultrasound & Sonography Clinical Pillars (9)',
        numberOfItems: STATIC_ULTRASOUND_PAGES.length,
        itemListElement: STATIC_ULTRASOUND_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'All 34 Ultrasound & Sonography Scans',
        numberOfItems: ALL_SONOGRAPHY_SERVICES.length,
        itemListElement: ALL_SONOGRAPHY_SERVICES.map((svc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: svc.name,
          url: `${BASE_URL}${svc.href}`,
          description: `${svc.summary} (${svc.priceRange}, TAT: ${svc.tat})`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Ultrasound Scan Macro-Hubs (9)',
        numberOfItems: ULTRASOUND_MACRO_REGIONS.length,
        itemListElement: ULTRASOUND_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Ultrasound Scan in ${r.name}`,
          url: `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Ultrasound & Imaging Comparison Guides',
        numberOfItems: STATIC_ULTRASOUND_GUIDES.length,
        itemListElement: STATIC_ULTRASOUND_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for the `/services/pregnancy-fetal-medicine` Category Silo Hub.
 */
export function buildPregnancyCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}`;
  const heroAbs = toAbsolutePregnancyImageUrl(PREGNANCY_HERO_SERP_IMAGE);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Pregnancy & Fetal Medicine Hub (30 Prenatal Scans) | Henotic',
        description:
          'PCPNDT-compliant Pregnancy & Fetal Medicine hub covering 10 clinical pillars & 30 prenatal scans from ₹1,400: Early Viability, Dating, FMF NT Scan, Level 2 Anomaly, Growth, Cervical Length, Doppler, Fetal Echo, BPP & Twins.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: heroAbs,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Pregnancy & Fetal Medicine', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Pregnancy & Fetal Medicine Pillars (10)',
        numberOfItems: STATIC_PREGNANCY_PAGES.length,
        itemListElement: STATIC_PREGNANCY_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Pregnancy & Fetal Medicine L3 Pillars & L4 Hubs/Localities.
 * Always emits absolute HTTPS ImageObject URLs.
 */
export function buildPregnancyPillarSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: {
  data: PregnancyPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: PregnancyHubLogistics;
}): Record<string, unknown> {
  const { page, packages, trust, locationContext } = data;
  const primaryImgAbs = toAbsolutePregnancyImageUrl(page.primaryImage.url);
  const areaLabel = locationContext?.locationName
    ? `${locationContext.locationName}, ${locationContext.regionName}`
    : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane, Pune & Raigad';

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.metaTitle,
      headline: page.h1,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: { '@id': `${canonicalUrl}#primaryimage` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      lastReviewed: page.lastReviewed,
      reviewedBy: trust.doctors.map((d) => ({
        '@type': 'Physician',
        name: d.name,
        medicalSpecialty: 'Obstetric & Fetal Medicine Radiology',
        description: `${d.degrees} (${d.registration})`,
      })),
      specialty: 'https://schema.org/Obstetric',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#service-hero-h1', '#quick-answer'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#primaryimage`,
      url: primaryImgAbs,
      contentUrl: primaryImgAbs,
      width: page.primaryImage.width,
      height: page.primaryImage.height,
      caption: page.primaryImage.caption,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.name,
        item: c.item,
      })),
    },
    {
      '@type': 'MedicalTest',
      '@id': `${canonicalUrl}#medicaltest`,
      name: locationContext?.locationName
        ? `${page.keyword} in ${locationContext.locationName}`
        : page.keyword,
      description: page.metaDescription,
      url: canonicalUrl,
      image: primaryImgAbs,
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'Calibrated GE Voluson / Philips EPIQ Obstetric Ultrasound & Spectral Doppler System',
      },
      recognizingAuthority: {
        '@type': 'Organization',
        name: 'PCPNDT Act / MoHFW India · ISUOG · FMF UK',
      },
    },
    {
      '@type': 'MedicalProcedure',
      '@id': `${canonicalUrl}#procedure`,
      name: page.keyword,
      procedureType: 'https://schema.org/NoninvasiveProcedure',
      bodyLocation: 'Gravid uterus, fetus, placenta & maternal cervix',
      preparation: page.preparation.join(' '),
      howPerformed: page.intro,
    },
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#packages`,
      name: `${page.keyword} Featured Prenatal Packages`,
      numberOfItems: packages.length,
      itemListElement: packages.map((pkg, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${canonicalUrl}#package-${pkg.id}`,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  if (locationContext) {
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${canonicalUrl}#clinic`,
      name: `Henotic Diagnostics — ${locationContext.locationName || locationContext.regionName}`,
      telephone: PREGNANCY_PHONE_DISPLAY,
      hasMap: PREGNANCY_GOOGLE_MAPS_URL,
      url: canonicalUrl,
      areaServed: { '@type': 'Place', name: areaLabel },
      ...(logistics
        ? {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: logistics.location.latitude,
              longitude: logistics.location.longitude,
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: logistics.location.name,
              addressRegion: 'Maharashtra',
              postalCode: logistics.location.pincode,
              addressCountry: 'IN',
            },
          }
        : {}),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(trust.googleRating.rating),
        reviewCount: String(trust.googleRating.reviewCount),
        bestRating: '5',
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Pregnancy comparison guide (`/guides/[guideSlug]`).
 */
export function buildPregnancyGuideSchema(
  guide: PregnancyGuideContent,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  const heroAbs = toAbsolutePregnancyImageUrl(guide.heroImage);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Obstetric',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: heroAbs,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_PREGNANCY_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: heroAbs,
        contentUrl: heroAbs,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/pregnancy-catalog`.
 */
export function buildPregnancyCatalogSchemaJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/pregnancy-catalog`,
    name: 'Henotic Diagnostics — Pregnancy & Fetal Medicine Catalog (30 Prenatal Scans)',
    description:
      'Machine-readable JSON-LD catalog of 10 Pregnancy & Fetal Medicine clinical pillars, 30 PCPNDT-compliant prenatal scans, 4 transparent packages (₹2,200–₹3,500), 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'Featured Obstetric & Fetal Medicine Packages',
        itemListElement: FEATURED_OBSTETRIC_PACKAGES.map((pkg) => ({
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}#package-${pkg.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Pregnancy & Fetal Medicine Clinical Pillars (10)',
        numberOfItems: STATIC_PREGNANCY_PAGES.length,
        itemListElement: STATIC_PREGNANCY_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'All 30 Pregnancy & Fetal Medicine Scans',
        numberOfItems: ALL_PREGNANCY_SERVICES.length,
        itemListElement: ALL_PREGNANCY_SERVICES.map((svc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: svc.name,
          url: `${BASE_URL}${svc.href}`,
          description: `${svc.summary} (${svc.priceRange}, Window: ${svc.gestationalWindow}, TAT: ${svc.tat})`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Pregnancy Sonography Macro-Hubs (9)',
        numberOfItems: PREGNANCY_MACRO_REGIONS.length,
        itemListElement: PREGNANCY_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Pregnancy Sonography in ${r.name}`,
          url: `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Pregnancy & Fetal Medicine Comparison Guides',
        numberOfItems: STATIC_PREGNANCY_GUIDES.length,
        itemListElement: STATIC_PREGNANCY_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for the Doppler Studies Category Hub
 * (`/services/doppler-studies`).
 */
export function buildDopplerCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${DOPPLER_SILO_BASE_PATH}`;
  const heroAbs = toAbsoluteDopplerImageUrl(DOPPLER_HERO_SERP_IMAGE);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Doppler Studies & Vascular Color Doppler Hub (21 Scans) | Henotic',
        description:
          'Contrast-free, radiation-free Doppler Studies hub covering 9 clinical pillars & 21 vascular/obstetric scans from ₹1,800: Carotid, Renal, PAD, Lower/Upper Limb, Venous Reflux, Urgent DVT & Obstetric Doppler.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: heroAbs,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Doppler Studies', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Doppler Studies Clinical Pillars (9)',
        numberOfItems: STATIC_DOPPLER_PAGES.length,
        itemListElement: STATIC_DOPPLER_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Doppler Studies L3 Pillars & L4 Hubs/Localities.
 * Always emits absolute HTTPS ImageObject URLs.
 */
export function buildDopplerPillarSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: {
  data: DopplerPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: DopplerHubLogistics;
}): Record<string, unknown> {
  const { page, packages, trust, locationContext } = data;
  const primaryImgAbs = toAbsoluteDopplerImageUrl(page.primaryImage.url);
  const areaLabel = locationContext?.locationName
    ? `${locationContext.locationName}, ${locationContext.regionName}`
    : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane, Pune & Raigad';

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.metaTitle,
      headline: page.h1,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: { '@id': `${canonicalUrl}#primaryimage` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      lastReviewed: page.lastReviewed,
      reviewedBy: trust.doctors.map((d) => ({
        '@type': 'Physician',
        name: d.name,
        medicalSpecialty: 'Vascular & Diagnostic Radiology',
        description: `${d.degrees} (${d.registration})`,
      })),
      specialty: 'https://schema.org/Radiography',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#service-hero-h1', '#quick-answer'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#primaryimage`,
      url: primaryImgAbs,
      contentUrl: primaryImgAbs,
      width: page.primaryImage.width,
      height: page.primaryImage.height,
      caption: page.primaryImage.caption,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.name,
        item: c.item,
      })),
    },
    {
      '@type': 'MedicalTest',
      '@id': `${canonicalUrl}#medicaltest`,
      name: locationContext?.locationName
        ? `${page.keyword} in ${locationContext.locationName}`
        : page.keyword,
      description: page.metaDescription,
      url: canonicalUrl,
      image: primaryImgAbs,
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'Calibrated Triplex Linear (5–12 MHz) & Curvilinear (2–5 MHz) Color & Spectral PW Doppler System',
      },
      recognizingAuthority: {
        '@type': 'Organization',
        name: 'SRU · ESVS · ISUOG · PCPNDT Act (Obstetric)',
      },
    },
    {
      '@type': 'MedicalProcedure',
      '@id': `${canonicalUrl}#procedure`,
      name: page.keyword,
      procedureType: 'https://schema.org/NoninvasiveProcedure',
      bodyLocation: 'Arterial, venous, visceral renal, carotid & fetoplacental vascular beds',
      preparation: page.preparation.join(' '),
      howPerformed: page.intro,
    },
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#packages`,
      name: `${page.keyword} Featured Vascular & Obstetric Packages`,
      numberOfItems: packages.length,
      itemListElement: packages.map((pkg, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${canonicalUrl}#package-${pkg.id}`,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  if (locationContext) {
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${canonicalUrl}#clinic`,
      name: `Henotic Diagnostics — ${locationContext.locationName || locationContext.regionName}`,
      telephone: DOPPLER_PHONE_DISPLAY,
      hasMap: DOPPLER_GOOGLE_MAPS_URL,
      url: canonicalUrl,
      areaServed: { '@type': 'Place', name: areaLabel },
      ...(logistics
        ? {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: logistics.location.latitude,
              longitude: logistics.location.longitude,
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: logistics.location.name,
              addressRegion: 'Maharashtra',
              postalCode: logistics.location.pincode,
              addressCountry: 'IN',
            },
          }
        : {}),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(trust.googleRating.rating),
        reviewCount: String(trust.googleRating.reviewCount),
        bestRating: '5',
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Generates Schema.org `@graph` JSON-LD for Doppler comparison guide (`/guides/[guideSlug]`).
 */
export function buildDopplerGuideSchema(
  guide: DopplerGuideContent,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  const heroAbs = toAbsoluteDopplerImageUrl(guide.heroImage);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Radiography',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: heroAbs,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_DOPPLER_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: heroAbs,
        contentUrl: heroAbs,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Generates machine-readable JSON-LD catalog served at `/api/schema/doppler-catalog`.
 */
export function buildDopplerCatalogSchemaJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/doppler-catalog`,
    name: 'Henotic Diagnostics — Doppler Studies & Vascular Hemodynamics Catalog (21 Scans)',
    description:
      'Machine-readable JSON-LD catalog of 9 Doppler Studies clinical pillars, 21 contrast-free vascular & obstetric Doppler scans, 4 transparent packages (₹2,200–₹2,800), 9 Maharashtra regional macro-hubs, and clinical comparison guides.',
    url: `${BASE_URL}${DOPPLER_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'Featured Vascular & Obstetric Doppler Packages',
        itemListElement: FEATURED_DOPPLER_PACKAGES.map((pkg) => ({
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}#package-${pkg.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Doppler Studies Clinical Pillars (9)',
        numberOfItems: STATIC_DOPPLER_PAGES.length,
        itemListElement: STATIC_DOPPLER_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'All 21 Doppler Studies & Vascular Color Doppler Scans',
        numberOfItems: ALL_DOPPLER_SERVICES.length,
        itemListElement: ALL_DOPPLER_SERVICES.map((svc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: svc.name,
          url: `${BASE_URL}${svc.href}`,
          description: `${svc.summary} (${svc.priceRange}, Mode: ${svc.dopplerMode}, TAT: ${svc.tat})`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Color Doppler Macro-Hubs (9)',
        numberOfItems: DOPPLER_MACRO_REGIONS.length,
        itemListElement: DOPPLER_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Color Doppler in ${r.name}`,
          url: `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Doppler Studies Comparison Guides',
        numberOfItems: STATIC_DOPPLER_GUIDES.length,
        itemListElement: STATIC_DOPPLER_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}

export function buildDiagnosticCategoryHubSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const hubUrl = `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}`;
  const heroAbs = toAbsoluteDiagnosticImageUrl(DIAGNOSTIC_HERO_SERP_IMAGE);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Diagnostic Services & Multi-Specialty Center Hub | Henotic Diagnostics',
        description:
          'NABL, ISO 15189, CAP-aligned, AERB & PCPNDT Diagnostic Services hub uniting 5 clinical pillars: Diagnostic Center, Radiology Center, Medical Imaging Center, Pathology Lab & Diagnostic Lab.',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: heroAbs,
        breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Diagnostic Services', item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${hubUrl}#pillars`,
        name: 'Core Diagnostic Services Clinical Pillars (5)',
        numberOfItems: STATIC_DIAGNOSTIC_PAGES.length,
        itemListElement: STATIC_DIAGNOSTIC_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${hubUrl}/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${hubUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

export function buildDiagnosticPillarSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: {
  data: DiagnosticPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: DiagnosticHubLogistics;
}): Record<string, unknown> {
  const { page, packages, trust, locationContext } = data;
  const primaryImgAbs = toAbsoluteDiagnosticImageUrl(page.primaryImage.url);
  const areaLabel = locationContext?.locationName
    ? `${locationContext.locationName}, ${locationContext.regionName}`
    : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane, Pune & Raigad';

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.metaTitle,
      headline: page.h1,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: { '@id': `${canonicalUrl}#primaryimage` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      lastReviewed: page.lastReviewed,
      reviewedBy: trust.doctors.map((d) => ({
        '@type': 'Physician',
        name: d.name,
        medicalSpecialty: d.role,
        description: `${d.degrees} (${d.registration})`,
      })),
      specialty: 'https://schema.org/Diagnostic',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#service-hero-h1', '#quick-answer'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#primaryimage`,
      url: primaryImgAbs,
      contentUrl: primaryImgAbs,
      width: page.primaryImage.width,
      height: page.primaryImage.height,
      caption: page.primaryImage.caption,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.name,
        item: c.item,
      })),
    },
    {
      '@type': 'MedicalClinic',
      '@id': `${canonicalUrl}#clinic`,
      name: locationContext?.locationName
        ? `Henotic Diagnostics — ${page.keyword} in ${locationContext.locationName}`
        : `Henotic Diagnostics — ${page.keyword}`,
      telephone: DIAGNOSTIC_PHONE_DISPLAY,
      hasMap: DIAGNOSTIC_GOOGLE_MAPS_URL,
      url: canonicalUrl,
      image: primaryImgAbs,
      priceRange: '₹150 - ₹90,000',
      areaServed: { '@type': 'Place', name: areaLabel },
      ...(logistics
        ? {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: logistics.location.latitude,
              longitude: logistics.location.longitude,
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: logistics.location.name,
              addressRegion: 'Maharashtra',
              postalCode: logistics.location.pincode,
              addressCountry: 'IN',
            },
          }
        : {}),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(trust.googleRating.rating),
        reviewCount: String(trust.googleRating.reviewCount),
        bestRating: '5',
      },
    },
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#packages`,
      name: `${page.keyword} Featured Packages`,
      numberOfItems: packages.length,
      itemListElement: packages.map((pkg, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${canonicalUrl}#package-${pkg.id}`,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildDiagnosticGuideSchema(
  guide: DiagnosticGuideContent,
): Record<string, unknown> {
  const pageUrl = `${BASE_URL}/guides/${guide.slug}`;
  const heroAbs = toAbsoluteDiagnosticImageUrl(guide.heroImage);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        headline: guide.h1,
        description: guide.metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        lastReviewed: guide.lastReviewed,
        specialty: 'https://schema.org/Diagnostic',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#service-hero-h1', '#quick-answer'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: heroAbs,
        dateModified: guide.lastReviewed,
        datePublished: guide.lastReviewed,
        author: STATIC_DIAGNOSTIC_TRUST_CONTENT.doctors.map((d) => ({
          '@type': 'Physician',
          name: d.name,
        })),
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: heroAbs,
        contentUrl: heroAbs,
        width: 1200,
        height: 630,
        caption: guide.heroImageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.keyword, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

export function buildDiagnosticCatalogSchemaJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${BASE_URL}/api/schema/diagnostic-services-catalog`,
    name: 'Henotic Diagnostics — Diagnostic Services & Multi-Specialty Center Catalog',
    description:
      'Machine-readable JSON-LD catalog of 5 Diagnostic Services clinical pillars, 10 institutional service profiles, 4 packages, 9 Maharashtra regional macro-hubs, and clinical comparison guide.',
    url: `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}`,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    hasPart: [
      {
        '@type': 'OfferCatalog',
        name: 'Featured Diagnostic Center Packages',
        itemListElement: FEATURED_DIAGNOSTIC_PACKAGES.map((pkg) => ({
          '@type': 'Offer',
          sku: pkg.code,
          name: pkg.title,
          description: pkg.subtitle,
          price: pkg.offerPrice,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}#package-${pkg.id}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Core Diagnostic Services Clinical Pillars (5)',
        numberOfItems: STATIC_DIAGNOSTIC_PAGES.length,
        itemListElement: STATIC_DIAGNOSTIC_PAGES.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.keyword,
          url: `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${p.slug}`,
          description: p.metaDescription,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'All 10 Diagnostic Services Profiles',
        numberOfItems: ALL_DIAGNOSTIC_SERVICES.length,
        itemListElement: ALL_DIAGNOSTIC_SERVICES.map((svc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: svc.name,
          url: `${BASE_URL}${svc.href}`,
          description: `${svc.summary} (${svc.priceRange}, TAT: ${svc.tat})`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Regional Diagnostic Center Macro-Hubs (9)',
        numberOfItems: DIAGNOSTIC_MACRO_REGIONS.length,
        itemListElement: DIAGNOSTIC_MACRO_REGIONS.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Diagnostic Center in ${r.name}`,
          url: `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${r.slug}`,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Diagnostic Services Comparison Guides',
        numberOfItems: STATIC_DIAGNOSTIC_GUIDES.length,
        itemListElement: STATIC_DIAGNOSTIC_GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.keyword,
          url: `${BASE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };
}
