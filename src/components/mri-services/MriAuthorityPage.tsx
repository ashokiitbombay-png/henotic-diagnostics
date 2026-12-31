import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  MRI_HERO_SERP_IMAGE,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  toAbsoluteMriImageUrl,
  type MriPageData,
} from '@/config/mri-services';
import type { MriHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import MriSchema from './MriSchema';
import MriInteractiveSuite from './MriInteractiveSuite';
import RelatedMriLinks from './RelatedMriLinks';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const PatientBookingForm = dynamic(() => import('@/components/public/PatientBookingForm'));

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 8% 12%, rgba(15,76,129,0.08) 0px, transparent 50%), radial-gradient(at 90% 10%, rgba(184,138,68,0.08) 0px, transparent 48%), radial-gradient(at 50% 65%, rgba(14,116,144,0.07) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #f1f6fc 48%, #f8fafc 100%)';

export interface BuildMriMetadataOptions {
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

export function buildMriMetadata(
  data: MriPageData,
  options?: BuildMriMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${locationContext.locationSlug}`
      : `${BASE_URL}${MRI_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsoluteMriImageUrl(page.primaryImage.url);
  const heroAbs = toAbsoluteMriImageUrl(MRI_HERO_SERP_IMAGE);

  const primaryImage = {
    url: primaryAbs,
    width: page.primaryImage.width,
    height: page.primaryImage.height,
    alt: page.primaryImage.alt,
    type: primaryAbs.endsWith('.jpg') ? 'image/jpeg' : 'image/webp',
  };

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
      images: buildOpenGraphSerpImages(
        getSerpGalleryForSilo('mri-services', {
          keyword: page.keyword,
          locationLabel: locationContext?.locationName || locationContext?.regionName,
          primaryImageOverride: page.primaryImage,
        }).images,
        [
          ...(options?.extraOgImages ?? []),
          primaryImage,
          {
            url: heroAbs,
            width: 1200,
            height: 675,
            alt: `${page.keyword} at Henotic Diagnostics`,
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
          : { url: primaryAbs, alt: page.primaryImage.alt },
      ],
    },
    other: {
      thumbnail: primaryAbs,
    },
  };
}

interface MriAuthorityPageProps {
  data: MriPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: MriHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full 3.0T MRI Services Authority Page inside the 4-level physical silo.
 * Uses a div root wrapper so only layout.tsx emits the single page landmark.
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & Locality pages.
 */
export default function MriAuthorityPage({
  data,
  basePath = MRI_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: MriAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'MRI Services', url: MRI_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="mri-services-landing-content"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden pb-12 font-sans text-slate-900 antialiased sm:pb-16"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};catalog:${data.source.catalog};trust:${data.source.trust}`}
    >
      <MriSchema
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

      <SerpImageGalleryStrip
        category="mri-services"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <MriInteractiveSuite data={data} />

      <section
        id="book-mri-lead"
        className="mx-auto mt-10 max-w-4xl scroll-mt-24 px-4 md:px-8"
      >
        <div className="space-y-4 rounded-[2rem] border border-[#0F4C81]/20 bg-white/95 p-5 shadow-sm sm:p-8">
          <div className="space-y-1 text-center">
            <span className="text-xs font-black uppercase tracking-wider text-[#0F4C81]">
              3.0 Tesla Wide-Bore In-Center MRI Booking
            </span>
            <h2 className="text-2xl font-black text-[#061428] sm:text-3xl">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              Strictly in-center non-ionising MRI with mandatory implant safety &amp; contrast renal screening.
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
            channel="mri_silo_inline"
          />
        </div>
      </section>

      {afterSuiteSlot}

      <RelatedMriLinks
        currentSlug={routeSlug}
        nearestSiblings={locationContext?.nearestSiblings}
        showRegionDirectory={showRegionDirectory}
      />
    </div>
  );
}
