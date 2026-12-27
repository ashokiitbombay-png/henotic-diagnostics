import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import {
  HEALTH_CHECKUP_SILO_BASE_PATH,
  formatINR,
  type HealthCheckupPageData,
} from '@/config/health-checkup';
import type { HealthCheckupHubLogistics } from '@/lib/pseo/haversine-hub';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import HealthCheckupSchema from './HealthCheckupSchema';
import HealthCheckupHero from './HealthCheckupHero';
import PackageExplorer from './PackageExplorer';
import PackageComparisonTable from './PackageComparisonTable';
import AuthorityContent from './AuthorityContent';
import InfrastructureSlider from './InfrastructureSlider';
import PathologistsSection from './PathologistsSection';
import CertificatesSection from './CertificatesSection';
import AwardsCoverflow from './AwardsCoverflow';
import TestimonialsSlider from './TestimonialsSlider';
import HealthCheckupFAQ from './HealthCheckupFAQ';
import RelatedCheckupLinks from './RelatedCheckupLinks';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND = 'linear-gradient(135deg, #e3f0fc 0%, #edf3fd 25%, #f4effb 60%, #fbe4f3 100%)';

export interface BuildHealthCheckupMetadataOptions {
  canonicalUrl?: string;
  isIndexable?: boolean;
  ogImageUrl?: string;
}

/**
 * Builds Next.js metadata for a health checkup pillar, macro-hub, or locality page.
 * Uses `title.absolute` to avoid the layout template appending the brand a second time.
 */
export function buildHealthCheckupMetadata(
  data: HealthCheckupPageData,
  options?: BuildHealthCheckupMetadataOptions,
): Metadata {
  const { page } = data;
  const canonical =
    options?.canonicalUrl ?? `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${page.slug}`;
  const isIndexable = options?.isIndexable ?? true;
  const imageUrl = options?.ogImageUrl ?? page.primaryImage.url;
  const isDynamicPng = Boolean(options?.ogImageUrl && imageUrl.includes('opengraph-image'));
  const ogImage = {
    url: imageUrl,
    width: isDynamicPng ? 1200 : page.primaryImage.width,
    height: isDynamicPng ? 630 : page.primaryImage.height,
    alt: page.primaryImage.alt,
    type: isDynamicPng ? 'image/png' : 'image/webp',
  };

  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: [page.keyword, ...page.secondaryKeywords],
    alternates: {
      canonical,
      languages: {
        'en-IN': canonical,
        'x-default': canonical,
      },
    },
    robots: buildRobotsMetadata(isIndexable),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url: canonical,
      title: page.metaTitle,
      description: page.metaDescription,
      images: buildOpenGraphSerpImages(
        getSerpGalleryForSilo('health-checkups', {
          keyword: page.keyword,
          locationLabel: data.locationContext?.locationName || data.locationContext?.regionName,
          primaryImageOverride: options?.ogImageUrl ? undefined : page.primaryImage,
        }).images,
        [ogImage],
      ),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: imageUrl, alt: page.primaryImage.alt }],
    },
    other: {
      thumbnail: imageUrl,
    },
  };
}

export interface HealthCheckupAuthorityPageProps {
  data: HealthCheckupPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: HealthCheckupHubLogistics | null;
  showRegionDirectory?: boolean;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
}

/**
 * Health Checkup Service Authority & Silo Locality Page.
 *
 * NOTE: Renders NO `<main>` tag (root layout owns `<main>`).
 * PartnerCenters rate cards are injected ONLY via `afterSuiteSlot` on location
 * and macro-hub pages (never on service authority pillar pages).
 */
export default function HealthCheckupAuthorityPage({
  data,
  basePath = HEALTH_CHECKUP_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  showRegionDirectory = false,
  afterHeroSlot,
  afterSuiteSlot,
}: HealthCheckupAuthorityPageProps) {
  const { page, packages, trust } = data;
  const featured = packages.filter((p) => page.featuredPackageCodes.includes(p.code));
  const minPrice = Math.min(...(featured.length ? featured : packages).map((p) => p.offerPrice));
  const resolvedCanonical = canonicalUrl ?? `${BASE_URL}${basePath}/${page.slug}`;
  const pickupRegionCopy = data.locationContext?.locationName
    ? `${data.locationContext.locationName}, ${data.locationContext.regionName}`
    : data.locationContext?.regionName
      ? data.locationContext.regionName
      : 'Navi Mumbai, Mumbai, Thane & Pune';

  return (
    <div
      className="min-h-screen text-gray-900 font-sans antialiased selection:bg-purple-200 mt-[80px]"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};packages:${data.source.packages};trust:${data.source.trust}`}
    >
      <HealthCheckupSchema
        data={data}
        basePath={basePath}
        canonicalUrl={resolvedCanonical}
        customBreadcrumbs={customBreadcrumbs}
      />
      <HealthCheckupHero
        page={page}
        trust={trust}
        packageCount={packages.length}
        minPrice={minPrice}
        customBreadcrumbs={customBreadcrumbs}
        basePath={basePath}
      />

      {afterHeroSlot}

      <SerpImageGalleryStrip
        category="health-checkups"
        canonicalUrl={resolvedCanonical}
        keyword={page.keyword}
        locationLabel={data.locationContext?.locationName || data.locationContext?.regionName}
        primaryImageOverride={page.primaryImage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 space-y-14 sm:space-y-16 pt-8 sm:pt-10">
        <section id="packages" aria-labelledby="hc-packages-title" className="scroll-mt-28 text-center">
          <h2 id="hc-packages-title" className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight">
            {page.keyword} Packages &amp; Prices
          </h2>
          <p className="mt-3 text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transparent special package pricing from <span className="font-semibold text-purple-700">₹{formatINR(minPrice)}</span>.
            Complete organ profiles, zero hidden charges, and free 24/7 home blood sample pickup across {pickupRegionCopy}.
          </p>
          <div className="text-left">
            <PackageExplorer packages={packages} defaultFilter={page.defaultFilter} keyword={page.keyword} />
          </div>
        </section>

        <PackageComparisonTable packages={packages} keyword={page.keyword} />
        <AuthorityContent page={page} />

        <InfrastructureSlider items={trust.infrastructure} />
        <PathologistsSection doctors={trust.doctors} />
        <CertificatesSection certificates={trust.certificates} />
        <AwardsCoverflow awards={trust.awards} />
        <TestimonialsSlider testimonials={trust.testimonials} googleRating={trust.googleRating} />
        <HealthCheckupFAQ faqs={page.faqs} keyword={page.keyword} />

        <section id="book-online" aria-label="Book diagnostic appointment" className="scroll-mt-28 max-w-4xl mx-auto">
          <PatientBookingForm
            mode="inline"
            title={`Book ${page.keyword}${data.locationContext?.locationName ? ` in ${data.locationContext.locationName}` : ''}`}
            subtitle={`Free 24/7 home blood sample pickup across ${pickupRegionCopy} · Transparent pricing from ₹${formatINR(minPrice)}`}
            defaultService={page.keyword}
            defaultServiceSlug={page.slug}
            defaultCity={data.locationContext?.regionName}
            defaultLocation={data.locationContext?.locationName}
            defaultPincode={data.locationContext?.pincode}
            defaultPrice={minPrice}
            collectionMode="both"
          />
        </section>

        <RelatedCheckupLinks
          currentSlug={page.slug}
          relatedSlugs={page.relatedSlugs}
          basePath={basePath}
          showRegionDirectory={showRegionDirectory}
          logistics={logistics}
        />
      </div>

      {afterSuiteSlot}

      <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 text-center text-xs text-gray-500">
        Content medically reviewed by {trust.doctors[0]?.name ?? 'our pathology team'} · Last reviewed{' '}
        <time dateTime={page.lastReviewed}>
          {new Date(`${page.lastReviewed}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
        </time>
      </p>
    </div>
  );
}
