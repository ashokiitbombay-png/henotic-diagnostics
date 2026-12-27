import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  DOPPLER_HERO_SERP_IMAGE,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  toAbsoluteDopplerImageUrl,
  type DopplerPageData,
} from '@/config/doppler-scan';
import type { DopplerHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import DopplerSchema from './DopplerSchema';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import DopplerInteractiveSuite from './DopplerInteractiveSuite';
import RelatedDopplerLinks from './RelatedDopplerLinks';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(225,29,72,0.12) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(2,132,199,0.18) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(56,189,248,0.14) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #eff6ff 38%, #f0f9ff 72%, #fff1f2 100%)';

export interface BuildDopplerMetadataOptions {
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

/**
 * Builds Next.js Metadata for Doppler Studies 4-level silo pillars,
 * 9 regional macro-hubs, and 349 canonical Maharashtra localities.
 * Always emits absolute HTTPS image URLs.
 */
export function buildDopplerMetadata(
  data: DopplerPageData,
  options?: BuildDopplerMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${locationContext.locationSlug}`
      : `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsoluteDopplerImageUrl(page.primaryImage.url);
  const heroAbs = toAbsoluteDopplerImageUrl(DOPPLER_HERO_SERP_IMAGE);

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
        getSerpGalleryForSilo('doppler-studies', {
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
            height: 630,
            alt: `${page.keyword} Vascular Duplex Suite at Henotic Diagnostics`,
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

interface DopplerAuthorityPageProps {
  data: DopplerPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: DopplerHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Doppler Studies Authority Page inside the 4-level physical silo.
 * Intentionally renders a <div> wrapper (never <main>, reserved strictly for root layout.tsx).
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & Locality pages.
 */
export default function DopplerAuthorityPage({
  data,
  basePath = DOPPLER_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: DopplerAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Doppler Studies', url: DOPPLER_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="doppler-landing-content"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-sky-200 selection:text-slate-950 mt-[80px] pb-12 sm:pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};packages:${data.source.packages};trust:${data.source.trust}`}
    >
      <DopplerSchema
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
        category="doppler-studies"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <DopplerInteractiveSuite data={data} />

      <section
        id="book-doppler-scan"
        className="max-w-4xl mx-auto px-4 md:px-8 mt-12 scroll-mt-24"
      >
        <div className="rounded-[2rem] bg-white/95 border border-sky-200 p-5 sm:p-8 shadow-sm space-y-4">
          <div className="text-center space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-rose-700">
              In-Center Vascular Booking · Zero Contrast Dye
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Strictly in-center triplex Color Doppler suites · Urgent DVT triage 15–30 min ·
              Obstetric Dopplers require photo ID &amp; signed OB/GYN slip (PCPNDT Form F).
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
            channel="doppler_silo_inline"
          />
        </div>
      </section>

      <RelatedDopplerLinks
        currentSlug={routeSlug}
        relatedSlugs={page.relatedSlugs}
        locationContext={locationContext}
        showRegionDirectory={showRegionDirectory}
      />

      {afterSuiteSlot}
    </div>
  );
}
