import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import type { LiquidBiopsyPageData } from '@/config/liquid-biopsy';
import { LIQUID_BIOPSY_HERO_SERP_IMAGE } from '@/config/liquid-biopsy';
import ServiceHero from '@/components/blocks/ServiceHero';
import LiquidBiopsySchema from './LiquidBiopsySchema';
import LiquidBiopsyInteractiveSuite from './LiquidBiopsyInteractiveSuite';
import RelatedLiquidBiopsyLinks from './RelatedLiquidBiopsyLinks';
import {
  buildRobotsMetadata,
  getL1IndexingDirective,
  getL2IndexingDirective,
  getL3IndexingDirective,
} from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

/**
 * Builds Next.js Metadata for Liquid Biopsy NGS pages across Tier 1, Tier 2, and Tier 3.
 * Applies central catchment + variant deduplication directives and SERP ImageObject tags.
 */
export function buildLiquidBiopsyMetadata(data: LiquidBiopsyPageData): Metadata {
  const { routeSlug, page, locationContext } = data;
  const directive =
    locationContext?.regionSlug && locationContext?.locationSlug
      ? getL3IndexingDirective(routeSlug, locationContext.regionSlug, locationContext.locationSlug)
      : locationContext?.regionSlug
      ? getL2IndexingDirective(routeSlug, locationContext.regionSlug)
      : getL1IndexingDirective(routeSlug);
  const url = directive.canonicalUrl || `${BASE_URL}/services/${routeSlug}`;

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
    alternates: { canonical: url },
    robots: buildRobotsMetadata(directive.index),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url,
      title: page.metaTitle,
      description: page.metaDescription,
      images: [
        primaryImage,
        {
          url: LIQUID_BIOPSY_HERO_SERP_IMAGE,
          width: 1200,
          height: 630,
          alt: `${page.keyword} Molecular Oncology Lab at Henotic Diagnostics`,
          type: 'image/webp',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: page.primaryImage.url, alt: page.primaryImage.alt }],
    },
    other: {
      thumbnail: page.primaryImage.url,
    },
  };
}

interface LiquidBiopsyAuthorityPageProps {
  data: LiquidBiopsyPageData;
  /** Optional Tier 2 regional micro-city linking section rendered directly beneath ServiceHero. */
  afterHeroSlot?: ReactNode;
  /** Optional Tier 2 / Tier 3 internal-linking, PartnerCenters & local SEO blocks rendered below RelatedLiquidBiopsyLinks. */
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Liquid Biopsy NGS & ctDNA Oncology Authority Page.
 * Reuses the exact ServiceHero breadcrumb bar and national accreditation logos,
 * paired with the mobile-optimized interactive Liquid Biopsy NGS authority suite.
 * Note: Intentionally renders a <div> wrapper (never <main>, reserved strictly for root layout.tsx).
 */
export default function LiquidBiopsyAuthorityPage({
  data,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: LiquidBiopsyAuthorityPageProps) {
  const { routeSlug, page, trust, locationContext } = data;

  return (
    <div
      id="liquid-biopsy-ngs-landing-content"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-purple-200 selection:text-purple-950 mt-[80px] pb-12 sm:pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};panels:${data.source.panels};trust:${data.source.trust}`}
    >
      <LiquidBiopsySchema data={data} />

      <ServiceHero
        service={routeSlug}
        region={locationContext?.regionSlug}
        location={locationContext?.locationSlug}
        title={page.h1}
        subtitle={page.heroSubtitle}
        hideBreadcrumbSchema
        h1Id="liquid-biopsy-hero-h1"
      />

      {afterHeroSlot}

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-10 sm:space-y-16">
        <LiquidBiopsyInteractiveSuite data={data} />

        <RelatedLiquidBiopsyLinks
          currentSlug={routeSlug}
          relatedSlugs={page.relatedSlugs}
          showRegionDirectory={showRegionDirectory}
        />
      </div>

      {afterSuiteSlot}

      <p className="max-w-7xl mx-auto px-4 md:px-8 pt-8 text-center text-xs text-slate-500">
        Content medically reviewed by {trust.doctors.map((d) => d.name).join(' & ') || 'our Molecular Genetics & MD Pathology team'} · Last reviewed{' '}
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
