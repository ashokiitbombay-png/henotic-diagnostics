import type { LiquidBiopsyPageData } from '@/config/liquid-biopsy';
import {
  LIQUID_BIOPSY_BROCHURE_PDF_URL,
  LIQUID_BIOPSY_GOOGLE_MAPS_URL,
  LIQUID_BIOPSY_HERO_SERP_IMAGE,
  LIQUID_BIOPSY_PHONE_DISPLAY,
  LIQUID_BIOPSY_SAMPLE_REPORT_PDF_URL,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
} from '@/config/liquid-biopsy';
import type { LiquidBiopsyHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import { formatSlug } from '@/lib/utils';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const ORG_ID = `${BASE_URL}/#organization`;
const CLINIC_ID = `${BASE_URL}/#clinic`;

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

interface LiquidBiopsySchemaProps {
  data: LiquidBiopsyPageData;
  canonicalUrl?: string;
  breadcrumbs?: BreadcrumbItem[];
  logistics?: LiquidBiopsyHubLogistics;
}

/**
 * Consolidated Schema.org JSON-LD @graph for Liquid Biopsy NGS 4-level silo pages.
 * Emits: MedicalWebPage (Speakable), ImageObject, 4-level BreadcrumbList, MedicalTest,
 * ItemList / OfferCatalog (3 Oncology Panels), DigitalDocuments (Sample Report & Brochure PDFs),
 * FAQPage, and localized MedicalClinic on Macro-Hub / Locality pages.
 */
export default function LiquidBiopsySchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: LiquidBiopsySchemaProps) {
  const { routeSlug, page, panels, trust, locationContext } = data;
  const locationSlug = locationContext?.locationSlug;
  const regionName = locationContext?.regionName;
  const locationName = locationContext?.locationName;

  const pageUrl =
    canonicalUrl ||
    (locationContext?.canonicalPath
      ? `${BASE_URL}${locationContext.canonicalPath}`
      : locationSlug
        ? `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${locationSlug}`
        : `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${routeSlug}`);

  const crumbs: BreadcrumbItem[] = breadcrumbs ?? [
    { name: 'Home', item: `${BASE_URL}/` },
    { name: 'Services', item: `${BASE_URL}/services` },
    { name: 'Liquid Biopsy', item: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}` },
    {
      name: page.keyword || formatSlug(routeSlug),
      item: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${routeSlug}`,
    },
    ...(locationName && locationSlug
      ? [{ name: locationName, item: pageUrl }]
      : regionName && locationContext?.isMacroHub
        ? [{ name: regionName, item: pageUrl }]
        : []),
  ];

  const areaLabel =
    locationName && regionName && !locationContext?.isMacroHub
      ? `${locationName}, ${regionName}, Maharashtra, India`
      : regionName
        ? `${regionName}, Maharashtra, India`
        : 'Kharghar, Panvel, Navi Mumbai, Thane, Mumbai & Pune, Maharashtra, India';

  const doctors = trust.doctors;
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 45000;
  const maxPrice = panels.length ? Math.max(...panels.map((p) => p.offerPrice)) : 90000;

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
      image: [{ '@id': `${pageUrl}#primaryimage` }, LIQUID_BIOPSY_HERO_SERP_IMAGE],
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      about: { '@id': `${pageUrl}#medicaltest` },
      mainEntity: { '@id': `${pageUrl}#liquid-biopsy-panels` },
      significantLink: [LIQUID_BIOPSY_SAMPLE_REPORT_PDF_URL, LIQUID_BIOPSY_BROCHURE_PDF_URL],
      hasPart: [
        { '@id': `${pageUrl}#sample-liquid-biopsy-report-pdf` },
        { '@id': `${pageUrl}#liquid-biopsy-brochure-pdf` },
      ],
      keywords: [page.keyword, ...page.secondaryKeywords].join(', '),
      specialty: 'https://schema.org/Oncologic',
      lastReviewed: page.lastReviewed,
      audience: {
        '@type': 'MedicalAudience',
        audienceType:
          'Solid Tumor Oncology Patients (NSCLC, Breast, Colorectal, Prostate), Oncologists & Post-Surgical MRD Monitoring Candidates',
        geographicArea: { '@type': 'AdministrativeArea', name: areaLabel },
      },
      reviewedBy: doctors.map((d) => ({
        '@type': 'Person',
        name: d.name,
        jobTitle: d.roleTitle,
        identifier: d.registration,
        worksFor: { '@id': ORG_ID },
      })),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#liquid-biopsy-hero-h1', '#quick-answer', '.liquid-biopsy-quick-answer'],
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
      name:
        locationName && !locationContext?.isMacroHub
          ? `${page.keyword} in ${locationName}`
          : regionName
            ? `${page.keyword} in ${regionName}`
            : page.keyword,
      alternateName: [
        'ctDNA Next-Generation Sequencing (NGS)',
        'Circulating Tumor DNA Cancer Blood Test',
        'Pan-Cancer Comprehensive Genomic Profiling (CGP)',
        'Minimal Residual Disease (MRD) Liquid Biopsy',
      ],
      description: page.metaDescription,
      url: pageUrl,
      image: page.primaryImage.url,
      usesDevice: {
        '@type': 'MedicalDevice',
        name: 'UMI Hybrid-Capture High-Throughput Next-Generation Sequencing Platform (ISO 15189)',
      },
      usedToDiagnose: [
        { '@type': 'MedicalCondition', name: 'Non-Small Cell Lung Cancer (EGFR, ALK, ROS1, MET, BRAF)' },
        { '@type': 'MedicalCondition', name: 'Metastatic Breast Cancer (PIK3CA, ESR1, ERBB2, BRCA)' },
        { '@type': 'MedicalCondition', name: 'Colorectal Cancer (KRAS, NRAS, BRAF, MSI-H, MRD)' },
        { '@type': 'MedicalCondition', name: 'Prostate & Pan-Cancer Solid Tumors (BRCA1/2, bTMB, NTRK)' },
      ],
      relevantSpecialty: {
        '@type': 'MedicalSpecialty',
        name: 'Molecular Genetics, Precision Oncology & Clinical Pathology',
      },
      recognizingAuthority: {
        '@type': 'Organization',
        name: 'National Accreditation Board for Testing and Calibration Laboratories (NABL)',
        url: 'https://nabl-india.org/',
      },
      provider: { '@id': CLINIC_ID },
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${pageUrl}#liquid-biopsy-panels`,
      name: `${page.keyword} Panels at Henotic Diagnostics`,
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
          category: 'Genomic Sequencing & Liquid Biopsy NGS',
          brand: { '@id': ORG_ID },
          offers: {
            '@type': 'Offer',
            url: `${pageUrl}#liquid-biopsy-panels`,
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
      '@id': `${pageUrl}#sample-liquid-biopsy-report-pdf`,
      name: 'Official Sample Liquid Biopsy NGS Medical Report PDF – Henotic Diagnostics',
      description:
        'Sample Liquid Biopsy NGS oncology report illustrating VAF %, somatic SNVs/InDels/CNVs/fusions, bTMB, MSI-High status, FDA/NCCN therapy matching, and dual MD review.',
      url: LIQUID_BIOPSY_SAMPLE_REPORT_PDF_URL,
      encodingFormat: 'application/pdf',
      inLanguage: 'en-IN',
      publisher: { '@id': ORG_ID },
      about: { '@id': `${pageUrl}#medicaltest` },
      spatialCoverage: { '@type': 'Place', name: areaLabel },
    },
    {
      '@type': 'DigitalDocument',
      '@id': `${pageUrl}#liquid-biopsy-brochure-pdf`,
      name: 'Liquid Biopsy NGS Clinical Brochure & Pre-Analytical Guide PDF – Henotic Diagnostics',
      description:
        'Clinical physician brochure detailing gene panels, Streck/PAXgene cfDNA collection protocols, analytical LoD, and turnaround times.',
      url: LIQUID_BIOPSY_BROCHURE_PDF_URL,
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

  if (regionName) {
    const placeName =
      locationName && !locationContext?.isMacroHub ? `${locationName}, ${regionName}` : regionName;
    graph.push({
      '@type': 'MedicalClinic',
      '@id': `${pageUrl}#local-service-clinic`,
      name: `Henotic Diagnostics – ${page.keyword} in ${placeName}`,
      parentOrganization: { '@id': CLINIC_ID },
      url: pageUrl,
      hasMap: LIQUID_BIOPSY_GOOGLE_MAPS_URL,
      telephone: LIQUID_BIOPSY_PHONE_DISPLAY,
      priceRange: `₹${minPrice.toLocaleString('en-IN')} - ₹${maxPrice.toLocaleString('en-IN')}`,
      areaServed: {
        '@type': 'Place',
        name: placeName,
        address: {
          '@type': 'PostalAddress',
          addressLocality: locationName || regionName,
          addressRegion: regionName,
          postalCode:
            locationContext?.pincode || logistics?.nearestHubPincode || '410210',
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
