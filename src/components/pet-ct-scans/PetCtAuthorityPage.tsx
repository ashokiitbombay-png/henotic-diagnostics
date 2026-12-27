import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  PET_CT_HERO_SERP_IMAGE,
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  toAbsolutePetCtImageUrl,
  type PetCtPageData,
} from '@/config/pet-ct-scans';
import type { PetCtHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import PetCtSchema from './PetCtSchema';
import PetCtSerpGalleryStrip from './PetCtSerpGalleryStrip';
import PetCtInteractiveSuite from './PetCtInteractiveSuite';
import RelatedPetCtLinks from './RelatedPetCtLinks';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 8% 12%, rgba(108,108,246,0.09) 0px, transparent 50%), radial-gradient(at 90% 10%, rgba(231,86,155,0.07) 0px, transparent 48%), radial-gradient(at 50% 65%, rgba(159,104,200,0.06) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #f5f0ff 48%, #f8fafc 100%)';

export interface BuildPetCtMetadataOptions {
  canonicalUrl?: string;
  index?: boolean;
  extraOgImages?: Array<{
    url: string;
    width: number;
    height: number;
    alt: string;
    type?: string;
  }>;
}

export function buildPetCtMetadata(
  data: PetCtPageData,
  options?: BuildPetCtMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${locationContext.macroRegionSlug}/${locationContext.locationSlug}`
      : `${BASE_URL}${PET_CT_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsolutePetCtImageUrl(page.primaryImage.url || PET_CT_HERO_SERP_IMAGE);

  const serpOgImages = page.serpGallery.map((img) => {
    const abs = toAbsolutePetCtImageUrl(img.url);
    return {
      url: abs,
      width: img.width,
      height: img.height,
      alt: img.alt,
      type: abs.endsWith('.jpg') ? 'image/jpeg' : 'image/webp',
    };
  });

  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: [page.keyword, ...page.secondaryKeywords],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-IN': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    robots: buildRobotsMetadata(options?.index ?? true),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url: canonicalUrl,
      title: page.metaTitle,
      description: page.metaDescription,
      images: [...(options?.extraOgImages ?? []), ...serpOgImages],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [
        options?.extraOgImages?.[0]?.url
          ? { url: options.extraOgImages[0].url, alt: options.extraOgImages[0].alt }
          : { url: primaryAbs, alt: page.primaryImage.alt },
      ],
    },
    other: {
      thumbnail: primaryAbs,
    },
  };
}

interface PetCtAuthorityPageProps {
  data: PetCtPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: PetCtHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Digital ToF PET-CT & Nuclear Medicine Authority Page inside the 5-level silo.
 * Uses a div root wrapper so only `src/app/layout.tsx` emits the single main landmark.
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & L5 Locality pages.
 */
export default function PetCtAuthorityPage({
  data,
  basePath = PET_CT_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: PetCtAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'PET CT & Nuclear Medicine', url: PET_CT_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="pet-ct-scans-landing-content"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden pb-12 font-sans text-slate-900 antialiased sm:pb-16"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};catalog:${data.source.catalog};trust:${data.source.trust}`}
    >
      <PetCtSchema
        data={data}
        canonicalUrl={resolvedCanonical}
        breadcrumbs={schemaBreadcrumbs}
        logistics={logistics}
      />

      <ServiceHero
        title={page.h1}
        subtitle={page.heroSubtitle}
        customBreadcrumbs={uiBreadcrumbs}
        heroImageOverride={page.primaryImage.url}
        hideBreadcrumbSchema
      />

      {afterHeroSlot}

      {/* Crawlable SSR 3-Image Google Organic SERP Thumbnail Strip */}
      <PetCtSerpGalleryStrip
        images={page.serpGallery}
        heading={`Inside Our ${page.keyword}${locationContext?.locationName ? ` Suites Serving ${locationContext.locationName}` : ' & Nuclear Medicine Suites'}`}
      />

      <PetCtInteractiveSuite data={data} />

      <section
        id="book-pet-ct-lead"
        className="mx-auto mt-10 max-w-4xl scroll-mt-24 px-4 md:px-8"
      >
        <div className="space-y-4 rounded-[2rem] border border-purple-200 bg-white/95 p-5 shadow-sm sm:p-8">
          <div className="space-y-1 text-center">
            <span className="text-xs font-black uppercase tracking-wider text-purple-800">
              Digital ToF PET-CT &amp; Nuclear Medicine Desk
            </span>
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              Strictly in-center AERB-aligned imaging with tracer batch confirmation, glucose QA &amp; dual-MD reporting.
            </p>
          </div>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService={page.keyword}
            defaultServiceSlug={routeSlug}
            defaultCity={
              locationContext?.locationName ||
              locationContext?.regionName ||
              'Navi Mumbai'
            }
            defaultLocation={locationContext?.locationName || ''}
            defaultPincode={locationContext?.pincode || ''}
            channel="booking_form"
          />
        </div>
      </section>

      {afterSuiteSlot}

      <RelatedPetCtLinks
        currentSlug={routeSlug}
        nearestSiblings={locationContext?.nearestSiblings}
        showRegionDirectory={showRegionDirectory}
      />
    </div>
  );
}
