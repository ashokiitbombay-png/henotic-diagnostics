import { NextResponse } from 'next/server';
import {
  buildAllergyCatalogSchemaJsonLd,
  buildBreastCatalogSchemaJsonLd,
  buildCtCatalogSchemaJsonLd,
  buildDexaCatalogSchemaJsonLd,
  buildDiagnosticCatalogSchemaJsonLd,
  buildDopplerCatalogSchemaJsonLd,
  buildFertilityCatalogSchemaJsonLd,
  buildHealthCheckupCatalogSchemaJsonLd,
  buildInterventionalCatalogSchemaJsonLd,
  buildLiquidBiopsyCatalogSchemaJsonLd,
  buildMriCatalogSchemaJsonLd,
  buildNiptCatalogSchemaJsonLd,
  buildPathologyCatalogSchemaJsonLd,
  buildPetCtCatalogSchemaJsonLd,
  buildPregnancyCatalogSchemaJsonLd,
  buildUltrasoundCatalogSchemaJsonLd,
  buildWesCatalogSchemaJsonLd,
} from '@/lib/pseo/schema-graph';
import { getCategorySlugs, getGenericCategoryDef, getServiceSlugs } from '@/lib/pseo/engine';
import { listPublishedPagesForCategory } from '@/lib/queries/published-pages';
import { absoluteUrl, categoryPath, getCategoryLabel } from '@/lib/pseo/urls';
import { getPricingForService } from '@/config/pricing';

export const revalidate = 3600;

const SILO_BUILDERS: Record<string, () => unknown> = {
  'allergy-testing': buildAllergyCatalogSchemaJsonLd,
  'breast-imaging': buildBreastCatalogSchemaJsonLd,
  'bone-health': buildDexaCatalogSchemaJsonLd,
  'ct-scans': buildCtCatalogSchemaJsonLd,
  'pet-ct-scans': buildPetCtCatalogSchemaJsonLd,
  'diagnostic-services': buildDiagnosticCatalogSchemaJsonLd,
  'doppler-studies': buildDopplerCatalogSchemaJsonLd,
  'health-checkups': buildHealthCheckupCatalogSchemaJsonLd,
  'interventional-cardiology': buildInterventionalCatalogSchemaJsonLd,
  'liquid-biopsy': buildLiquidBiopsyCatalogSchemaJsonLd,
  'mri-services': buildMriCatalogSchemaJsonLd,
  'prenatal-testing': buildNiptCatalogSchemaJsonLd,
  'pathology-lab-tests': buildPathologyCatalogSchemaJsonLd,
  'pregnancy-fetal-medicine': buildPregnancyCatalogSchemaJsonLd,
  'ultrasound-sonography': buildUltrasoundCatalogSchemaJsonLd,
  'genetic-testing': buildWesCatalogSchemaJsonLd,
  'womens-fertility': buildFertilityCatalogSchemaJsonLd,
};

export function generateStaticParams() {
  return [...getCategorySlugs(), 'interventional-cardiology'].map((category) => ({ category }));
}

function buildGenericCatalogJsonLd(category: string) {
  const def = getGenericCategoryDef(category);
  const label = def?.title ?? getCategoryLabel(category);
  const published = listPublishedPagesForCategory(category, { sitemapOnly: true });
  const serviceSlugs = getServiceSlugs(category);
  const hubUrl = absoluteUrl(categoryPath(category));

  return {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': `${hubUrl}#datacatalog`,
    name: `Henotic Diagnostics — ${label} Catalog`,
    description: def?.description ?? `NABL-accredited ${label} services offered by Henotic Diagnostics.`,
    url: hubUrl,
    inLanguage: 'en-IN',
    publisher: { '@id': 'https://www.henoticdiagnostics.com/#organization' },
    dataset: serviceSlugs
      .filter((s) => published.some((p) => p.level === 'service' && p.service === s))
      .map((s) => {
        const pricing = getPricingForService(s);
        return {
          '@type': 'MedicalTest',
          name: s.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
          url: absoluteUrl(`/services/${category}/${s}`),
          ...(pricing
            ? {
                offers: {
                  '@type': 'Offer',
                  price: pricing.henoticPrice,
                  priceCurrency: 'INR',
                },
              }
            : {}),
        };
      }),
    numberOfPublishedPages: published.length,
  };
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ category: string }> },
) {
  const { category } = await context.params;
  const slug = category.toLowerCase();

  if (!getCategorySlugs().includes(slug) && slug !== 'interventional-cardiology') {
    return NextResponse.json({ error: 'Unknown schema catalog category' }, { status: 404 });
  }

  const siloBuilder = SILO_BUILDERS[slug];
  const catalog = siloBuilder ? siloBuilder() : buildGenericCatalogJsonLd(slug);

  return NextResponse.json(catalog, {
    status: 200,
    headers: {
      'Content-Type': 'application/ld+json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
