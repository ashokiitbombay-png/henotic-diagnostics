import type { DexaPageData } from '@/config/dexa-scan';
import {
  DEXA_GOOGLE_MAPS_URL,
  DEXA_HERO_SERP_IMAGE,
  DEXA_PHONE_DISPLAY,
  DEXA_SAMPLE_REPORT_PDF_URL,
  DEXA_SILO_BASE_PATH,
} from '@/config/dexa-scan';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import type { DexaHubLogistics } from '@/lib/pseo/haversine-hub';
import { formatSlug } from '@/lib/utils';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const ORG_ID = `${BASE_URL}/#organization`;
const CLINIC_ID = `${BASE_URL}/#clinic`;

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Consolidated Schema.org JSON-LD @graph for Bone Health & DEXA 4-level silo pages.
 * Emits: MedicalWebPage (Speakable), ImageObject, BreadcrumbList, MedicalTest,
 * ItemList (3 DEXA Panels), DigitalDocument (Sample PDF), FAQPage, and localized
 * MedicalClinic when rendered on regional macro-hubs or hyperlocal nodes.
 */
export default function DexaSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: {
  data: DexaPageData;
  canonicalUrl?: string;
  breadcrumbs?: BreadcrumbItem[];
  logistics?: DexaHubLogistics;
}) {
  const { routeSlug, page, panels, trust, locationContext } = data;
  const regionSlug = locationContext?.regionSlug;
  const locationSlug = locationContext?.locationSlug;
  const regionName =
    locationContext?.macroRegionName ||
    locationContext?.regionName ||
    (regionSlug ? formatSlug(regionSlug) : undefined);
  const locationName =
    locationContext?.locationName || (locationSlug ? formatSlug(locationSlug) : undefined);

  const pageUrl =
    canonicalUrl ||
    (locationSlug
      ? `${BASE_URL}${DEXA_SILO_BASE_PATH}/${routeSlug}/${locationSlug}`
      : `${BASE_URL}${DEXA_SILO_BASE_PATH}/${routeSlug}`);

  const crumbs = breadcrumbs ?? [
    { name: 'Home', item: `${BASE_URL}/` },
    { name: 'Services', item: `${BASE_URL}/services` },
    { name: 'Bone Health & DEXA', item: `${BASE_URL}${DEXA_SILO_BASE_PATH}` },
    { name: page.keyword, item: `${BASE_URL}${DEXA_SILO_BASE_PATH}/${routeSlug}` },
    ...(locationSlug && locationName ? [{ name: locationName, item: pageUrl }] : []),
  ];

  const areaLabel =
    locationName && regionName
      ? `${locationName}, ${regionName}, Maharashtra, India`
      : regionName
      ? `${regionName}, Maharashtra, India`
      : 'Kharghar, Panvel, Navi Mumbai, Thane, Mumbai & Pune, Maharashtra, India';

  const doctors = trust.doctors;
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 4500;
  const maxPrice = panels.length ? Math.max(...panels.map((p) => p.offerPrice)) : 6000;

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
      image: [{ '@id': `${pageUrl}#primaryimage` }, DEXA_HERO_SERP_IMAGE],
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      about: { '@id': `${pageUrl}#medicaltest` },
      mainEntity: { '@id': `${pageUrl}#dexa-panels` },
      significantLink: DEXA_SAMPLE_REPORT_PDF_URL,
      hasPart: [{ '@id': `${pageUrl}#sample-dexa-report-pdf` }],
      keywords: [page.keyword, ...page.secondaryKeywords].join(', '),
      specialty: 'https://schema.org/Musculoskeletal',
      lastReviewed: page.lastReviewed,
      audience: {
        '@type': 'MedicalAudience',
        audienceType: 'Adults 50+, Postmenopausal Women, Seniors & Metabolic Wellness Patients',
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
        cssSelector: ['#dexa-hero-h1', '#quick-answer', '.dexa-quick-answer'],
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
        'Dual-Energy X-Ray Absorptiometry (DEXA / DXA)',
        'Bone Mineral Density (BMD) Test',
        'Bone Densitometry Test',
        'Osteoporosis Screening Scan',
      ],
      description: page.metaDescription,
      url: pageUrl,
      image: page.primaryImage.url,
      affectedBy: {
        '@type': 'Drug',
        name: 'Pause oral calcium supplements for 24 hours prior to scan',
      },
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'Calibrated Open-Table Dual-Energy X-Ray Absorptiometry (DXA) System',
      },
      usedToDiagnose: [
        { '@type': 'MedicalCondition', name: 'Osteoporosis' },
        { '@type': 'MedicalCondition', name: 'Osteopenia (Low Bone Mass)' },
        { '@type': 'MedicalCondition', name: 'Vertebral & Hip Fragility Fracture Risk (FRAX)' },
        { '@type': 'MedicalCondition', name: 'Sarcopenia & Elevated Visceral Adipose Tissue (VAT)' },
      ],
      relevantSpecialty: { '@type': 'MedicalSpecialty', name: 'Musculoskeletal Radiology & Orthopedics' },
      recognizingAuthority: {
        '@type': 'Organization',
        name: 'National Accreditation Board for Testing and Calibration Laboratories (NABL)',
        url: 'https://nabl-india.org/',
      },
      provider: { '@id': CLINIC_ID },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#dexa-panels`,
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
          category: 'Bone Health & DEXA Densitometry',
          brand: { '@id': ORG_ID },
          offers: {
            '@type': 'Offer',
            url: `${pageUrl}#dexa-panels`,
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
      '@id': `${pageUrl}#sample-dexa-report-pdf`,
      name: 'Official Sample DEXA BMD Medical Report PDF – Henotic Diagnostics',
      description:
        'Sample Bone Mineral Density (DEXA / DXA) medical report from Henotic Diagnostics (Sector 15, Kharghar, Navi Mumbai) showing Lumbar Spine, Total Hip, Femoral Neck, and Forearm g/cm² BMD, WHO T-Score, age-matched Z-Score, and MD Radiologist interpretation.',
      url: DEXA_SAMPLE_REPORT_PDF_URL,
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
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${pageUrl}#local-service-clinic`,
      name: `Henotic Diagnostics – ${page.keyword} in ${locationName}`,
      parentOrganization: { '@id': CLINIC_ID },
      url: pageUrl,
      hasMap: DEXA_GOOGLE_MAPS_URL,
      telephone: DEXA_PHONE_DISPLAY,
      priceRange: `₹${minPrice.toLocaleString('en-IN')} - ₹${maxPrice.toLocaleString('en-IN')}`,
      ...(logistics?.nearestHubAddress
        ? {
            description: `In-center open-table DEXA Bone Scan (${logistics.coldChainEtaMinutes}) via ${logistics.nearestHubName} (${logistics.distanceToNearestHubKm.toFixed(1)} km).`,
          }
        : {}),
      areaServed: {
        '@type': 'Place',
        name: `${locationName}, ${regionName}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: locationName,
          addressRegion: regionName,
          postalCode: locationContext?.pincode || '410210',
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
