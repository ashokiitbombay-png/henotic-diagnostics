import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  BREAST_HERO_SERP_IMAGE,
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  toAbsoluteBreastImageUrl,
  type BreastPageData,
} from '@/config/breast-imaging';
import type { BreastHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import BreastSchema from './BreastSchema';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import BreastInteractiveSuite from './BreastInteractiveSuite';
import RelatedBreastLinks from './RelatedBreastLinks';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(190,24,93,0.11) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(131,24,67,0.10) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(15,118,110,0.11) 0px, transparent 52%), linear-gradient(135deg, #fdf9fa 0%, #fdf2f8 42%, #f0fdfa 82%, #fdf9fa 100%)';

export interface BuildBreastMetadataOptions {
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

export function buildBreastMetadata(
  data: BreastPageData,
  options?: BuildBreastMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${locationContext.locationSlug}`
      : `${BASE_URL}${BREAST_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsoluteBreastImageUrl(page.primaryImage.url);
  const heroAbs = toAbsoluteBreastImageUrl(BREAST_HERO_SERP_IMAGE);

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
        getSerpGalleryForSilo('breast-imaging', {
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
            type: 'image/jpeg',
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

interface BreastAuthorityPageProps {
  data: BreastPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: BreastHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Breast Imaging Authority Page inside the 4-level physical silo.
 * Uses a div root wrapper so only layout.tsx emits the single page landmark.
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & Locality pages.
 */
export default function BreastAuthorityPage({
  data,
  basePath = BREAST_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: BreastAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Breast Imaging', url: BREAST_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="breast-imaging-landing-content"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-[#fbcfe8] selection:text-slate-950 mt-[80px] pb-12 sm:pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};packages:${data.source.packages};trust:${data.source.trust}`}
    >
      <BreastSchema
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
        category="breast-imaging"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <BreastInteractiveSuite data={data} />

      <section
        id="book-breast-imaging"
        className="max-w-4xl mx-auto px-4 md:px-8 mt-12 scroll-mt-24"
      >
        <div className="rounded-[2rem] bg-white/95 border border-[#fbcfe8] p-5 sm:p-8 shadow-sm space-y-4">
          <div className="text-center space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#be185d]">
              100% Female-Led Private In-Center Breast Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs sm:text-sm text-[#5a4552]">
              Strictly in-center AERB low-dose Digital Mammography, 3D DBT &amp; radiation-free Sonomammography. Same-day ACR BI-RADS PDF + film pack.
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
            channel="breast_imaging_silo_inline"
          />
        </div>
      </section>

      <RelatedBreastLinks
        currentSlug={routeSlug}
        relatedSlugs={page.relatedSlugs}
        locationContext={locationContext}
        showRegionDirectory={showRegionDirectory}
      />

      {afterSuiteSlot}
    </div>
  );
}
