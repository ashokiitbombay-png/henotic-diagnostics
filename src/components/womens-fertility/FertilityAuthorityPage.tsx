import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  FERTILITY_HERO_SERP_IMAGE,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  toAbsoluteFertilityImageUrl,
  type FertilityPageData,
} from '@/config/womens-fertility';
import type { FertilityHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import FertilitySchema from './FertilitySchema';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import FertilityInteractiveSuite from './FertilityInteractiveSuite';
import RelatedFertilityLinks from './RelatedFertilityLinks';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(17,94,89,0.09) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(194,65,12,0.07) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(153,246,228,0.14) 0px, transparent 52%), linear-gradient(135deg, #faf9f5 0%, #f0fdfa 46%, #faf9f5 100%)';

export interface BuildFertilityMetadataOptions {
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

export function buildFertilityMetadata(
  data: FertilityPageData,
  options?: BuildFertilityMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${locationContext.locationSlug}`
      : `${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsoluteFertilityImageUrl(page.primaryImage.url);
  const heroAbs = toAbsoluteFertilityImageUrl(FERTILITY_HERO_SERP_IMAGE);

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
        getSerpGalleryForSilo('womens-fertility', {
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

interface FertilityAuthorityPageProps {
  data: FertilityPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: FertilityHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Women's Health & Fertility Authority Page inside the 4-level physical silo.
 * Uses a div root wrapper so only layout.tsx emits the single page landmark.
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & Locality pages.
 */
export default function FertilityAuthorityPage({
  data,
  basePath = FERTILITY_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: FertilityAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: "Women's Health & Fertility", url: FERTILITY_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="womens-fertility-landing-content"
      className="min-h-screen text-[#13221c] font-sans antialiased selection:bg-[#99f6e4] selection:text-[#0f241e] mt-[80px] pb-12 sm:pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};packages:${data.source.packages};trust:${data.source.trust}`}
    >
      <FertilitySchema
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
        category="womens-fertility"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <FertilityInteractiveSuite data={data} />

      <section
        id="book-womens-fertility"
        className="max-w-4xl mx-auto px-4 md:px-8 mt-12 scroll-mt-24"
      >
        <div className="rounded-[2rem] bg-white/95 border border-[#dde4da] p-5 sm:p-8 shadow-sm space-y-4">
          <div className="text-center space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#115e59]">
              100% Female-Led Private In-Center Fertility Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#13221c]">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs sm:text-sm text-[#4b5c54]">
              Strictly in-center TVS Follicular Tracking, Baseline AFC + AMH, Gynecology Ultrasound &amp; Day 7–10 HSG/SSG. Instant WhatsApp relay to your specialist.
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
            channel="womens_fertility_silo_inline"
          />
        </div>
      </section>

      <RelatedFertilityLinks
        currentSlug={routeSlug}
        relatedSlugs={page.relatedSlugs}
        locationContext={locationContext}
        showRegionDirectory={showRegionDirectory}
      />

      {afterSuiteSlot}
    </div>
  );
}
