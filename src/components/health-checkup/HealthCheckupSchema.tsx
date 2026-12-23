import {
  HEALTH_CHECKUP_SILO_BASE_PATH,
  type HealthCheckupPageData,
} from '@/config/health-checkup';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const ORG_ID = `${BASE_URL}/#organization`;
const CLINIC_ID = `${BASE_URL}/#clinic`;

/** Serialise JSON-LD safely (prevents `</script>` breakouts from CMS content). */
function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

interface HealthCheckupSchemaProps {
  data: HealthCheckupPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
}

/**
 * Single consolidated JSON-LD @graph for a Health Checkup pillar, macro-hub, or locality page.
 */
export default function HealthCheckupSchema({
  data,
  basePath = HEALTH_CHECKUP_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
}: HealthCheckupSchemaProps) {
  const { page, packages, trust, locationContext } = data;
  const url = canonicalUrl ?? `${BASE_URL}${basePath}/${page.slug}`;
  const reviewer = trust.doctors[0];

  const crumbs =
    customBreadcrumbs && customBreadcrumbs.length > 0
      ? customBreadcrumbs.map((c) => ({
          name: c.name,
          item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
        }))
      : [
          { name: 'Home', item: `${BASE_URL}/` },
          { name: 'Services', item: `${BASE_URL}/services` },
          { name: 'Health Checkups', item: `${BASE_URL}${basePath}` },
          { name: page.keyword, item: url },
        ];

  const areaName = locationContext?.locationName
    ? `${locationContext.locationName}, ${locationContext.regionName}, Maharashtra, India`
    : locationContext?.regionName
      ? `${locationContext.regionName}, Maharashtra, India`
      : 'Navi Mumbai, Mumbai, Thane, Pune & Raigad, Maharashtra, India';

  const graph = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.metaTitle,
      headline: page.h1,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', url: BASE_URL, name: 'Henotic Diagnostics' },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: { '@id': `${url}#primaryimage` },
      image: { '@id': `${url}#primaryimage` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      about: { '@type': 'MedicalTest', name: page.keyword },
      keywords: [page.keyword, ...page.secondaryKeywords].join(', '),
      audience: {
        '@type': 'MedicalAudience',
        audienceType: 'Patient',
        geographicArea: { '@type': 'AdministrativeArea', name: areaName },
      },
      ...(locationContext?.locationName && locationContext.pincode
        ? {
            spatialCoverage: {
              '@type': 'Place',
              name: `${locationContext.locationName}, ${locationContext.regionName}`,
              address: {
                '@type': 'PostalAddress',
                addressLocality: locationContext.locationName,
                addressRegion: 'Maharashtra',
                postalCode: locationContext.pincode,
                addressCountry: 'IN',
              },
              ...(typeof locationContext.latitude === 'number' &&
              typeof locationContext.longitude === 'number'
                ? {
                    geo: {
                      '@type': 'GeoCoordinates',
                      latitude: locationContext.latitude,
                      longitude: locationContext.longitude,
                    },
                  }
                : {}),
            },
          }
        : {}),
      specialty: 'https://schema.org/Pathology',
      lastReviewed: page.lastReviewed,
      ...(reviewer
        ? { reviewedBy: { '@type': 'Person', name: reviewer.name, jobTitle: 'Pathologist', description: reviewer.degrees, worksFor: { '@id': ORG_ID } } }
        : {}),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hc-h1', '#quick-answer'] },
      mainEntity: { '@id': `${url}#packages` },
    },
    {
      '@type': 'ImageObject',
      '@id': `${url}#primaryimage`,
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
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    },
    {
      '@type': 'ItemList',
      '@id': `${url}#packages`,
      name: `${page.keyword} packages at Henotic Diagnostics`,
      numberOfItems: packages.length,
      itemListElement: packages.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          '@id': `${url}#package-${p.code.toLowerCase()}`,
          name: `${p.title} – ${p.totalTests} Tests`,
          description: `${p.subtitle}. Includes ${p.highlights.join(', ')}.`,
          sku: p.code,
          image: p.imageUrl,
          category: 'Health Checkup Package',
          brand: { '@id': ORG_ID },
          offers: {
            '@type': 'Offer',
            url: `${url}#package-${p.code.toLowerCase()}`,
            price: p.offerPrice,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            seller: { '@id': CLINIC_ID },
            areaServed: { '@type': 'AdministrativeArea', name: areaName },
            priceSpecification: [
              { '@type': 'UnitPriceSpecification', price: p.offerPrice, priceCurrency: 'INR' },
              { '@type': 'UnitPriceSpecification', priceType: 'https://schema.org/ListPrice', price: p.mrp, priceCurrency: 'INR' },
            ],
          },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}
