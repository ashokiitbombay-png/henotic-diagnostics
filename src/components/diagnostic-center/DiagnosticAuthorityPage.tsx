import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  DIAGNOSTIC_HERO_SERP_IMAGE,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  toAbsoluteDiagnosticImageUrl,
  type DiagnosticPageData,
} from '@/config/diagnostic-center';
import type { DiagnosticHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import DiagnosticSchema from './DiagnosticSchema';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import DiagnosticInteractiveSuite from './DiagnosticInteractiveSuite';
import RelatedDiagnosticLinks from './RelatedDiagnosticLinks';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(16,185,129,0.14) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(245,158,11,0.14) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(20,184,166,0.14) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #ecfdf5 38%, #f0fdfa 72%, #fffbeb 100%)';

export interface BuildDiagnosticMetadataOptions {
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

export function buildDiagnosticMetadata(
  data: DiagnosticPageData,
  options?: BuildDiagnosticMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${locationContext.locationSlug}`
      : `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsoluteDiagnosticImageUrl(page.primaryImage.url);
  const heroAbs = toAbsoluteDiagnosticImageUrl(DIAGNOSTIC_HERO_SERP_IMAGE);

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
        getSerpGalleryForSilo('diagnostic-services', {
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

interface DiagnosticAuthorityPageProps {
  data: DiagnosticPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: DiagnosticHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Diagnostic Services Authority Page inside the 4-level physical silo.
 * Intentionally renders a <div> wrapper (never <main>, reserved strictly for root layout.tsx).
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & Locality pages.
 */
export default function DiagnosticAuthorityPage({
  data,
  basePath = DIAGNOSTIC_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: DiagnosticAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Diagnostic Services', url: DIAGNOSTIC_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="diagnostic-landing-content"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-emerald-200 selection:text-slate-950 mt-[80px] pb-12 sm:pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};packages:${data.source.packages};trust:${data.source.trust}`}
    >
      <DiagnosticSchema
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
        category="diagnostic-services"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={locationContext?.locationName || locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <DiagnosticInteractiveSuite data={data} />

      <section
        id="book-diagnostic-service"
        className="max-w-4xl mx-auto px-4 md:px-8 mt-12 scroll-mt-24"
      >
        <div className="rounded-[2rem] bg-white/95 border border-emerald-200 p-5 sm:p-8 shadow-sm space-y-4">
          <div className="text-center space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
              {page.collectionMode === 'center'
                ? 'In-Center Imaging Appointment · AERB & PCPNDT'
                : '24/7 Home Blood Pickup & Walk-In Center'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {page.collectionMode === 'center'
                ? 'Strictly in-center at AERB/PCPNDT-registered suites · Photo ID & OB/GYN slip required for pregnancy scans (zero sex determination).'
                : 'Barcode-tracked NABL/ISO 15189 lab draws + integrated walk-in radiology suites · Same-day MD-verified digital PDFs.'}
            </p>
          </div>
          <PatientBookingForm
            mode="inline"
            collectionMode={page.collectionMode}
            defaultService={page.keyword}
            defaultServiceSlug={routeSlug}
            defaultCity={
              locationContext?.locationName ||
              locationContext?.regionName ||
              'Navi Mumbai'
            }
            defaultLocation={locationContext?.locationName || ''}
            defaultPincode={locationContext?.pincode || ''}
            channel="diagnostic_silo_inline"
          />
        </div>
      </section>

      <RelatedDiagnosticLinks
        currentSlug={routeSlug}
        relatedSlugs={page.relatedSlugs}
        locationContext={locationContext}
        showRegionDirectory={showRegionDirectory}
      />

      {afterSuiteSlot}
    </div>
  );
}
