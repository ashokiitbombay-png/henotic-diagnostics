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
