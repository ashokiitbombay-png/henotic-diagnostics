import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  NIPT_HERO_BANNER_IMAGE,
  NIPT_SILO_BASE_PATH,
  type NiptPageData,
} from '@/config/nipt-test';
import ServiceHero from '@/components/blocks/ServiceHero';
import NiptSchema from './NiptSchema';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import NiptInteractiveSuite from './NiptInteractiveSuite';
import RelatedNiptLinks from './RelatedNiptLinks';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import type { NiptHubLogistics } from '@/lib/pseo/haversine-hub';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const PatientBookingForm = dynamic(() => import('@/components/public/PatientBookingForm'));

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

export interface BuildNiptMetadataOptions {
  canonicalUrl?: string;
  index?: boolean;
  extraOgImages?: Array<{ url: string; width: number; height: number; alt: string; type?: string }>;
}

/**
 * Builds Next.js Metadata for NIPT 4-level silo pillars, 9 macro-hubs,
 * 349 canonical localities, and fallback callers.
 */
export function buildNiptMetadata(
  data: NiptPageData,
  options?: BuildNiptMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${NIPT_SILO_BASE_PATH}/${routeSlug}/${locationContext.locationSlug}`
      : `${BASE_URL}${NIPT_SILO_BASE_PATH}/${routeSlug}`);

  const primaryImage = {
    url: page.primaryImage.url,
    width: page.primaryImage.width,
    height: page.primaryImage.height,
    alt: page.primaryImage.alt,
    type: 'image/webp',
  };

  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: [page.keyword, ...page.secondaryKeywords],
    alternates: { canonical: canonicalUrl },
    robots: buildRobotsMetadata(options?.index ?? true),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url: canonicalUrl,
      title: page.metaTitle,
      description: page.metaDescription,
      images: buildOpenGraphSerpImages(
        getSerpGalleryForSilo('prenatal-testing', {
          keyword: page.keyword,
          locationLabel: locationContext?.locationName || locationContext?.regionName,
          primaryImageOverride: page.primaryImage,
        }).images,
        [
          ...(options?.extraOgImages ?? []),
          primaryImage,
          {
            url: NIPT_HERO_BANNER_IMAGE,
            width: 1200,
            height: 630,
            alt: `${page.keyword} Laboratory at Henotic Diagnostics`,
            type: 'image/webp',
          },
        ],
      ),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [
        options?.extraOgImages?.[0]?.url
          ? { url: options.extraOgImages[0].url, alt: options.extraOgImages[0].alt }
          : { url: page.primaryImage.url, alt: page.primaryImage.alt },
      ],
    },
    other: {
      thumbnail: page.primaryImage.url,
    },
  };
}

interface NiptAuthorityPageProps {
  data: NiptPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: NiptHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full NIPT & Prenatal Genetic Screening Authority Page inside the 4-level physical silo.
 * Reuses the exact ServiceHero breadcrumb bar, national accreditation logos, and full interactive suite.
 * Intentionally renders a <div> wrapper (never <main>, reserved strictly for root layout.tsx).
 */
export default function NiptAuthorityPage({
  data,
  basePath = NIPT_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: NiptAuthorityPageProps) {
  const { routeSlug, page, trust, locationContext } = data;
  const minPrice = data.panels.length
    ? Math.min(...data.panels.map((p) => p.offerPrice))
    : undefined;
  const pickupRegionCopy = locationContext?.locationName
    ? `${locationContext.locationName}${locationContext.regionName ? `, ${locationContext.regionName}` : ''}`
    : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane & Pune';

  const resolvedCanonical =
    canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Prenatal Testing (NIPT)', url: NIPT_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="nipt-landing-content"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-purple-200 selection:text-purple-950 mt-[80px] pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};panels:${data.source.panels};trust:${data.source.trust}`}
    >
      <NiptSchema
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
        h1Id="nipt-h1"
      />

      {afterHeroSlot}

      <SerpImageGalleryStrip
        category="prenatal-testing"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-10 sm:space-y-16">
        <NiptInteractiveSuite data={data} />

        <section id="book-online" aria-label="Book diagnostic appointment" className="scroll-mt-28 max-w-4xl mx-auto">
          <PatientBookingForm
            mode="inline"
            title={`Book ${page.keyword}${locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}`}
            subtitle={`Safe Streck-tube maternal blood collection at home across ${pickupRegionCopy}`}
            defaultService={page.keyword}
            defaultServiceSlug={routeSlug}
            defaultCity={locationContext?.regionName}
            defaultLocation={locationContext?.locationName}
            defaultPincode={locationContext?.pincode}
            defaultPrice={minPrice}
            collectionMode="both"
          />
        </section>

        <RelatedNiptLinks
          currentSlug={routeSlug}
          relatedSlugs={page.relatedSlugs}
          basePath={basePath}
          showRegionDirectory={showRegionDirectory}
          nearestSiblings={locationContext?.nearestSiblings}
        />
      </div>

      {afterSuiteSlot}

      <p className="max-w-7xl mx-auto px-4 md:px-8 pt-8 text-center text-xs text-slate-500">
        Content medically reviewed by {trust.doctors.map((d) => d.name).join(' & ') || 'our Molecular Genetics team'} · Last reviewed{' '}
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
