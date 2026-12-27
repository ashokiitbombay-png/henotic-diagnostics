import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  INTERVENTIONAL_HERO_SERP_IMAGE,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  toAbsoluteInterventionalImageUrl,
  type InterventionalPageData,
} from '@/config/interventional-cardiology';
import type { InterventionalHubLogistics } from '@/lib/pseo/haversine-hub';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import InterventionalCardiologySchema from './InterventionalCardiologySchema';
import InterventionalCardiologySerpGalleryStrip from './InterventionalCardiologySerpGalleryStrip';
import InterventionalCardiologyInteractiveSuite from './InterventionalCardiologyInteractiveSuite';
import RelatedInterventionalCardiologyLinks from './RelatedInterventionalCardiologyLinks';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const PAGE_BACKGROUND =
  'radial-gradient(at 8% 12%, rgba(108,108,246,0.09) 0px, transparent 50%), radial-gradient(at 90% 10%, rgba(231,86,155,0.07) 0px, transparent 48%), radial-gradient(at 50% 65%, rgba(159,104,200,0.06) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #f5f0ff 48%, #f8fafc 100%)';

export interface BuildInterventionalMetadataOptions {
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

export function buildInterventionalCardiologyMetadata(
  data: InterventionalPageData,
  options?: BuildInterventionalMetadataOptions,
): Metadata {
  const { routeSlug, page, locationContext } = data;
  const canonicalUrl =
    options?.canonicalUrl ||
    (locationContext?.canonicalPath ? `${BASE_URL}${locationContext.canonicalPath}` : undefined) ||
    (locationContext?.locationSlug
      ? `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${locationContext.macroRegionSlug}/${locationContext.locationSlug}`
      : `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${routeSlug}`);

  const primaryAbs = toAbsoluteInterventionalImageUrl(
    page.primaryImage.url || INTERVENTIONAL_HERO_SERP_IMAGE,
  );

  const serpOgImages = page.serpGallery.map((img) => {
    const abs = toAbsoluteInterventionalImageUrl(img.url);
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

interface InterventionalCardiologyAuthorityPageProps {
  data: InterventionalPageData;
  basePath?: string;
  canonicalUrl?: string;
  customBreadcrumbs?: Array<{ name: string; url: string }>;
  logistics?: InterventionalHubLogistics;
  afterHeroSlot?: ReactNode;
  afterSuiteSlot?: ReactNode;
  showRegionDirectory?: boolean;
}

/**
 * Full Interventional Cardiology Authority Page inside `/services/cardiology/interventional-cardiology/`.
 * Uses a `<div>` root wrapper so only `src/app/layout.tsx` emits the single `<main>` landmark.
 * Partner rate cards are injected ONLY via `afterSuiteSlot` on L4 Macro-Hub & L5 Locality pages.
 */
export default function InterventionalCardiologyAuthorityPage({
  data,
  basePath = INTERVENTIONAL_SILO_BASE_PATH,
  canonicalUrl,
  customBreadcrumbs,
  logistics,
  afterHeroSlot,
  afterSuiteSlot,
  showRegionDirectory = false,
}: InterventionalCardiologyAuthorityPageProps) {
  const { routeSlug, page, locationContext } = data;
  const resolvedCanonical = canonicalUrl || `${BASE_URL}${basePath}/${routeSlug}`;

  const uiBreadcrumbs = customBreadcrumbs ?? [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Cardiology', url: '/services/cardiology' },
    { name: 'Interventional Cardiology', url: INTERVENTIONAL_SILO_BASE_PATH },
    { name: page.keyword, url: `${basePath}/${routeSlug}` },
  ];

  const schemaBreadcrumbs: BreadcrumbItem[] = uiBreadcrumbs.map((c) => ({
    name: c.name,
    item: c.url.startsWith('http') ? c.url : `${BASE_URL}${c.url}`,
  }));

  return (
    <div
      id="interventional-cardiology-landing-content"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden pb-12 font-sans text-slate-900 antialiased sm:pb-16"
      style={{ background: PAGE_BACKGROUND }}
      data-content-source={`page:${data.source.page};catalog:${data.source.catalog};trust:${data.source.trust}`}
    >
      <InterventionalCardiologySchema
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

      {/* SSR Procedure-Specific Quick Answer & Clinical Indications (prevents cannibalization) */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-purple-200 bg-white/95 p-5 shadow-sm sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-purple-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{page.eyebrow}</span>
            </p>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-900">
              {page.startingPriceLabel} · SNOMED {page.snomedCode}
            </span>
          </div>
          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            {page.quickAnswer}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{page.intro}</p>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <h2 className="text-xs font-black uppercase tracking-wider text-purple-800">
                Clinical Indications — Who Should Consider {page.keyword}?
              </h2>
              <ul className="mt-2.5 space-y-2">
                {page.whoShouldBook.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {page.sections.map((sec) => (
                <article
                  key={sec.heading}
                  className="rounded-2xl border border-purple-100 bg-purple-50/35 p-4"
                >
                  <h2 className="text-sm font-extrabold text-slate-950">{sec.heading}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">{sec.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Crawlable SSR 3-Image Google Organic SERP Thumbnail Strip */}
      <InterventionalCardiologySerpGalleryStrip
        images={page.serpGallery}
        heading={`Inside Our ${page.keyword}${locationContext?.locationName ? ` Suites Serving ${locationContext.locationName}` : ' & Cardiac Cath Lab Suites'}`}
      />

      <InterventionalCardiologyInteractiveSuite data={data} />

      <section
        id="book-interventional-cardiology-lead"
        className="mx-auto mt-10 max-w-4xl scroll-mt-24 px-4 md:px-8"
      >
        <div className="space-y-4 rounded-[2rem] border border-purple-200 bg-white/95 p-5 shadow-sm sm:p-8">
          <div className="space-y-1 text-center">
            <span className="text-xs font-black uppercase tracking-wider text-purple-800">
              DM Interventional Cardiology Desk · 24/7 Coordination
            </span>
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
              Book {page.keyword}
              {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              Share your prescription, angiogram DVD, or Echo report for a transparent itemized quote &amp; priority slot.
            </p>
          </div>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService={page.keyword}
            defaultServiceSlug={routeSlug}
            defaultCity={
              locationContext?.locationName ||
              locationContext?.macroRegionName ||
              'Navi Mumbai'
            }
            defaultLocation={locationContext?.locationName || ''}
            defaultPincode={locationContext?.pincode || ''}
            channel="interventional_cardiology_modal"
          />
        </div>
      </section>

      {afterSuiteSlot}

      <RelatedInterventionalCardiologyLinks
        currentSlug={routeSlug}
        relatedSlugs={page.relatedSlugs}
        nearestSiblings={locationContext?.nearestSiblings}
        showRegionDirectory={showRegionDirectory}
      />
    </div>
  );
}
