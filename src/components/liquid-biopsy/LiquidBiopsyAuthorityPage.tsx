import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  LIQUID_BIOPSY_HERO_SERP_IMAGE,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  type LiquidBiopsyPageData,
} from '@/config/liquid-biopsy';
import type { LiquidBiopsyHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import LiquidBiopsySchema from './LiquidBiopsySchema';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import LiquidBiopsyInteractiveSuite from './LiquidBiopsyInteractiveSuite';
import RelatedLiquidBiopsyLinks from './RelatedLiquidBiopsyLinks';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

interface LiquidBiopsyMetadataOptions {
  canonicalUrl?: string;
  isIndexable?: boolean;
  ogImageUrl?: string;
}

/**
 * Builds Next.js Metadata for Liquid Biopsy NGS 4-level silo pages (L3 Pillars & L4 Hubs/Localities).
 * Sets canonical URL, quality-gate robots directive, large SERP thumbnails, hreflang, and OG tags.
 */
export function buildLiquidBiopsyMetadata(
  data: LiquidBiopsyPageData,
  options: LiquidBiopsyMetadataOptions = {},
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const fallbackPath = locationContext?.canonicalPath
    ? locationContext.canonicalPath
    : locationContext?.locationSlug
      ? `${LIQUID_BIOPSY_SILO_BASE_PATH}/${routeSlug}/${locationContext.locationSlug}`
      : `${LIQUID_BIOPSY_SILO_BASE_PATH}/${routeSlug}`;

  const url = options.canonicalUrl || `${BASE_URL}${fallbackPath}`;
  const isIndexable = options.isIndexable ?? locationContext?.isIndexable ?? true;
  const ogUrl = options.ogImageUrl || page.primaryImage.url;
  const ogType = ogUrl.endsWith('/opengraph-image') ? 'image/png' : 'image/webp';

  const primaryImage = {
    url: ogUrl,
    width: 1200,
    height: 630,
    alt: page.primaryImage.alt,
    type: ogType,
  };

  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: [page.keyword, ...page.secondaryKeywords],
    alternates: {
      canonical: url,
      languages: {
        'en-IN': url,
        'x-default': url,
      },
    },
    robots: buildRobotsMetadata(isIndexable),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url,
      title: page.metaTitle,
      description: page.metaDescription,
      images: buildOpenGraphSerpImages(
        getSerpGalleryForSilo('liquid-biopsy', {
          keyword: page.keyword,
          locationLabel: data.locationContext?.locationName || data.locationContext?.regionName,
          primaryImageOverride: options?.ogImageUrl ? undefined : page.primaryImage,
        }).images,
        [
          primaryImage,
          {
            url: LIQUID_BIOPSY_HERO_SERP_IMAGE,
            width: 1200,
            height: 630,
            alt: `${page.keyword} Molecular Oncology Lab at Henotic Diagnostics`,
            type: 'image/webp',
          },
        ],
      ),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: ogUrl, alt: page.primaryImage.alt }],
    },
    other: {
      thumbnail: page.primaryImage.url,
    },
  };
}

interface LiquidBiopsyAuthorityPageProps {
  data: LiquidBiopsyPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: LiquidBiopsyHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Liquid Biopsy NGS & ctDNA Oncology Authority Page inside the 4-level physical silo.
 * Reuses the exact ServiceHero breadcrumb bar, national accreditation logos, and full interactive suite.
 * Intentionally renders a <div> wrapper (never <main>, reserved strictly for root layout.tsx).
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & Locality pages.
 */
export default function LiquidBiopsyAuthorityPage({
  data,
  basePath = LIQUID_BIOPSY_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: LiquidBiopsyAuthorityPageProps) {
  const { routeSlug, page, trust, locationContext } = data;
  const minPrice = data.panels.length
    ? Math.min(...data.panels.map((p) => p.offerPrice))
    : undefined;
  const pickupRegionCopy = locationContext?.locationName
    ? `${locationContext.locationName}${locationContext.regionName ? `, ${locationContext.regionName}` : ''}`
    : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane & Pune';

  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Liquid Biopsy', url: LIQUID_BIOPSY_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="liquid-biopsy-ngs-landing-content"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-purple-200 selection:text-purple-950 mt-[80px] pb-12 sm:pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};panels:${data.source.panels};trust:${data.source.trust}`}
    >
      <LiquidBiopsySchema
        data={data}
        canonicalUrl={resolvedCanonical}
        breadcrumbs={schemaBreadcrumbs}
        logistics={logistics}
      />

      <ServiceHero
        service={routeSlug}
        region={locationContext?.regionSlug}
        location={locationContext?.locationSlug}
        title={page.h1}
        subtitle={page.heroSubtitle}
        customBreadcrumbs={uiBreadcrumbs}
        heroImageOverride={page.primaryImage.url}
        hideBreadcrumbSchema
        h1Id="liquid-biopsy-hero-h1"
      />

      {afterHeroSlot}

      <SerpImageGalleryStrip
        category="liquid-biopsy"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-10 sm:space-y-16">
        <LiquidBiopsyInteractiveSuite data={data} />

        <section id="book-online" aria-label="Book diagnostic appointment" className="scroll-mt-28 max-w-4xl mx-auto">
          <PatientBookingForm
            mode="inline"
            title={`Book ${page.keyword}${locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}`}
            subtitle={`ctDNA Streck-tube home collection & oncology coordination across ${pickupRegionCopy}`}
            defaultService={page.keyword}
            defaultServiceSlug={routeSlug}
            defaultCity={locationContext?.regionName}
            defaultLocation={locationContext?.locationName}
            defaultPincode={locationContext?.pincode}
            defaultPrice={minPrice}
            collectionMode="both"
          />
        </section>

        <RelatedLiquidBiopsyLinks
          currentSlug={routeSlug}
          relatedSlugs={page.relatedSlugs}
          basePath={basePath}
          showRegionDirectory={showRegionDirectory}
          nearestSiblings={locationContext?.nearestSiblings}
        />
      </div>

      {afterSuiteSlot}

      <p className="max-w-7xl mx-auto px-4 md:px-8 pt-8 text-center text-xs text-slate-500">
        Content medically reviewed by{' '}
        {trust.doctors.map((d) => d.name).join(' & ') ||
          'our Molecular Genetics & MD Pathology team'}{' '}
        · Last reviewed{' '}
        <time dateTime={page.lastReviewed}>
          {new Date(`${page.lastReviewed}T00:00:00Z`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
          })}
        </time>
      </p>
    </div>
  );
}
