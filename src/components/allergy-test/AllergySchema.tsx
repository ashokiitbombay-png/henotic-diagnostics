import type { AllergyPageData } from '@/config/allergy-test';
import {
  ALLERGY_GOOGLE_MAPS_URL,
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_PHONE_DISPLAY,
  ALLERGY_SAMPLE_REPORT_PDF_URL,
  ALLERGY_SILO_BASE_PATH,
} from '@/config/allergy-test';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import type { AllergyHubLogistics } from '@/lib/pseo/haversine-hub';
import { formatSlug } from '@/lib/utils';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const ORG_ID = `${BASE_URL}/#organization`;
const CLINIC_ID = `${BASE_URL}/#clinic`;

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Consolidated Schema.org JSON-LD @graph for Allergy Testing Tier 1, Tier 2, and Tier 3 pages.
 * Emits: MedicalWebPage (Speakable), ImageObject, BreadcrumbList, MedicalTest, ItemList (4 Allergy Panels),
 * DigitalDocument (Sample PDF), FAQPage, and localized MedicalClinic when on Tier 3 pages.
 */
export interface AllergySchemaProps {
  data: AllergyPageData;
  canonicalUrl?: string;
  breadcrumbs?: BreadcrumbItem[];
  logistics?: AllergyHubLogistics;
}

export default function AllergySchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: AllergySchemaProps) {
  const { routeSlug, page, panels, trust, locationContext } = data;
  const regionSlug = locationContext?.regionSlug;
  const locationSlug = locationContext?.locationSlug;
  const regionName =
    locationContext?.macroRegionName ||
    locationContext?.regionName ||
    (regionSlug ? formatSlug(regionSlug) : undefined);
  const locationName = locationContext?.locationName || (locationSlug ? formatSlug(locationSlug) : undefined);

  const pageUrl =
    canonicalUrl ||
    (locationSlug
      ? `${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${routeSlug}/${locationSlug}`
      : `${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${routeSlug}`);

  const crumbs =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs
      : [
          { name: 'Home', item: `${BASE_URL}/` },
          { name: 'Services', item: `${BASE_URL}/services` },
          { name: 'Allergy Testing', item: `${BASE_URL}${ALLERGY_SILO_BASE_PATH}` },
          { name: page.keyword, item: `${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${routeSlug}` },
          ...(locationName ? [{ name: locationName, item: pageUrl }] : []),
        ];

  const areaLabel =
    locationName && regionName
      ? `${locationName}, ${regionName}, Maharashtra, India`
      : regionName
      ? `${regionName}, Maharashtra, India`
      : 'Kharghar, Panvel, Navi Mumbai, Thane, Mumbai & Pune, Maharashtra, India';

  const doctors = trust.doctors;
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 7500;
  const maxPrice = panels.length ? Math.max(...panels.map((p) => p.offerPrice)) : 12500;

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
      image: [{ '@id': `${pageUrl}#primaryimage` }, ALLERGY_HERO_SERP_IMAGE],
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      about: { '@id': `${pageUrl}#medicaltest` },
      mainEntity: { '@id': `${pageUrl}#allergy-panels` },
      significantLink: ALLERGY_SAMPLE_REPORT_PDF_URL,
      hasPart: [{ '@id': `${pageUrl}#sample-allergy-report-pdf` }],
      keywords: [page.keyword, ...page.secondaryKeywords].join(', '),
      specialty: 'https://schema.org/Pathology',
      lastReviewed: page.lastReviewed,
      audience: {
        '@type': 'MedicalAudience',
        audienceType:
          'Children & Adults with Food Allergy, Allergic Rhinitis, Asthma, Urticaria, Eczema & Drug Sensitivities',
        geographicArea: { '@type': 'AdministrativeArea', name: areaLabel },
      },
      reviewedBy: doctors.map((d) => ({
        '@type': 'Person',
        name: d.name,
        jobTitle: d.roleTitle,
        worksFor: { '@id': ORG_ID },
      })),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#allergy-hero-h1', '#quick-answer', '.allergy-quick-answer'],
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
      itemListElement: crumbs.map((c, i) => ({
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
        'Specific IgE Allergy Blood Test',
        'Total IgE & Allergen Panel Test',
        'Food, Respiratory & Drug Allergy Profile',
        '200+ Comprehensive Allergy Screening Test',
      ],
      description: page.metaDescription,
      url: pageUrl,
      image: page.primaryImage.url,
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'Automated Quantitative Specific IgE Immunoassay Analyzer (ISO 15189)',
      },
      usedToDiagnose: [
        { '@type': 'MedicalCondition', name: 'Food Allergy (Dairy, Gluten, Nuts, Egg & Seafood)' },
        { '@type': 'MedicalCondition', name: 'Allergic Rhinitis & Bronchial Asthma' },
        { '@type': 'MedicalCondition', name: 'Atopic Dermatitis (Eczema) & Chronic Urticaria' },
        { '@type': 'MedicalCondition', name: 'Drug & Antibiotic IgE Hypersensitivity' },
      ],
      relevantSpecialty: {
        '@type': 'MedicalSpecialty',
        name: 'Clinical Pathology, Allergy & Respiratory Immunology',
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
      '@id': `${pageUrl}#allergy-panels`,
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
          category: 'Pathology & Specific IgE Allergy Testing',
          brand: { '@id': ORG_ID },
          offers: {
            '@type': 'Offer',
            url: `${pageUrl}#allergy-panels`,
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
      '@id': `${pageUrl}#sample-allergy-report-pdf`,
      name: 'Official Sample Allergy & Specific IgE Test Report PDF – Henotic Diagnostics',
      description:
        'Sample Allergy & Specific IgE medical report from Henotic Diagnostics (Sector 15, Kharghar, Navi Mumbai) illustrating quantitative kUA/L values, Class 0–6 grades, Total Serum IgE, AEC, and MD Pathologist summary.',
      url: ALLERGY_SAMPLE_REPORT_PDF_URL,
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

  if (locationName && regionName) {
    const postalCode = locationContext?.pincode || logistics?.location.pincode || '410210';
    const lat = locationContext?.latitude ?? logistics?.location.latitude;
    const lng = locationContext?.longitude ?? logistics?.location.longitude;
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${pageUrl}#local-service-clinic`,
      name: `Henotic Diagnostics – ${page.keyword} in ${locationName}`,
      parentOrganization: { '@id': CLINIC_ID },
      url: pageUrl,
      hasMap: ALLERGY_GOOGLE_MAPS_URL,
      telephone: ALLERGY_PHONE_DISPLAY,
      priceRange: `₹${minPrice.toLocaleString('en-IN')} - ₹${maxPrice.toLocaleString('en-IN')}`,
      areaServed: {
        '@type': 'Place',
        name: `${locationName}, ${regionName}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: locationName,
          addressRegion: regionName,
          postalCode,
          addressCountry: 'IN',
        },
        ...(lat && lng
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: lat,
                longitude: lng,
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
