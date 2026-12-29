import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Activity, ArrowRight, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import {
  LIVER_BASE_FAQS,
  LIVER_COMPARISON_GUIDE,
  LIVER_CORE_PILLAR_LINKS,
  LIVER_CROSS_ECOSYSTEM_HUBS,
  LIVER_DEFAULT_SERP_TRIO,
  LIVER_FIBROSIS_SUBHUB_CONTENT,
  LIVER_HEALTH_HUB_PATH,
  LIVER_MACRO_HUBS,
  LIVER_SILO_BASE_PATH,
  LIVER_SUITES,
  PRIMARY_LIVER_SLUG,
  toAbsoluteLiverImageUrl,
} from '@/config/liver-fibroscan';
import { getLiverPageData } from '@/lib/payload/liver-fibroscan';
import { buildLiverHubSchemaGraph, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import LiverFibroscanSerpGalleryStrip from '@/components/liver-fibroscan/LiverFibroscanSerpGalleryStrip';
import LiverFibroscanInteractiveSuite from '@/components/liver-fibroscan/LiverFibroscanInteractiveSuite';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL_URL = `${BASE_URL}${LIVER_SILO_BASE_PATH}`;

export const metadata: Metadata = {
  title: { absolute: LIVER_FIBROSIS_SUBHUB_CONTENT.metaTitle },
  description: LIVER_FIBROSIS_SUBHUB_CONTENT.metaDescription,
  keywords: [
    LIVER_FIBROSIS_SUBHUB_CONTENT.keyword,
    ...LIVER_FIBROSIS_SUBHUB_CONTENT.secondaryKeywords,
  ],
  alternates: {
    canonical: CANONICAL_URL,
    languages: {
      'en-IN': CANONICAL_URL,
      'x-default': CANONICAL_URL,
    },
  },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL_URL,
    title: LIVER_FIBROSIS_SUBHUB_CONTENT.metaTitle,
    description: LIVER_FIBROSIS_SUBHUB_CONTENT.metaDescription,
    images: LIVER_DEFAULT_SERP_TRIO.map((img) => ({
      url: toAbsoluteLiverImageUrl(img.url),
      width: img.width,
      height: img.height,
      alt: img.alt,
      type: 'image/webp',
    })),
  },
  twitter: {
    card: 'summary_large_image',
    title: LIVER_FIBROSIS_SUBHUB_CONTENT.metaTitle,
    description: LIVER_FIBROSIS_SUBHUB_CONTENT.metaDescription,
    images: [
      {
        url: toAbsoluteLiverImageUrl(LIVER_DEFAULT_SERP_TRIO[0].url),
        alt: LIVER_DEFAULT_SERP_TRIO[0].alt,
      },
    ],
  },
  other: {
    thumbnail: toAbsoluteLiverImageUrl(LIVER_DEFAULT_SERP_TRIO[0].url),
  },
};

/**
 * Nested Liver Fibrosis Assessment & FibroScan® Sub-Silo Hub:
 *   `/services/liver-health/liver-fibrosis-assessment`
 * STRICTLY NO local PartnerCenter rate cards on the L2.5 Hub.
 */
export default async function LiverFibrosisAssessmentHubPage() {
  const data = (await getLiverPageData('liver-fibrosis-assessment'))!;
  const schema = buildLiverHubSchemaGraph(LIVER_BASE_FAQS, CANONICAL_URL);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Liver Health', url: LIVER_HEALTH_HUB_PATH },
    { name: 'Liver Fibrosis Assessment', url: LIVER_SILO_BASE_PATH },
  ];

  const suiteGroups = LIVER_SUITES.map((suite) => ({
    suite,
    pillars: LIVER_CORE_PILLAR_LINKS.filter((p) => p.suiteId === suite.id),
  }));

  return (
    <div
      id="liver-fibrosis-assessment-hub"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f8fafc] via-[#f5f0ff] to-[#f8fafc] pb-16 text-slate-900"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <ServiceHero
        title={LIVER_FIBROSIS_SUBHUB_CONTENT.h1}
        subtitle={LIVER_FIBROSIS_SUBHUB_CONTENT.heroSubtitle}
        customBreadcrumbs={breadcrumbs}
        heroImageOverride={LIVER_DEFAULT_SERP_TRIO[0].url}
        hideBreadcrumbSchema
      />

      <LiverFibroscanSerpGalleryStrip
        images={LIVER_FIBROSIS_SUBHUB_CONTENT.serpGallery}
        heading="Inside Our Dedicated FibroScan® & Liver Fibrosis Assessment Suites"
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        {/* AEO Quick Answer */}
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>{LIVER_FIBROSIS_SUBHUB_CONTENT.eyebrow}</span>
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            {LIVER_FIBROSIS_SUBHUB_CONTENT.quickAnswer}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {LIVER_FIBROSIS_SUBHUB_CONTENT.intro}
          </p>
        </div>

        {/* All 10 Canonical Pillars Grouped by 4 Suites */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Activity className="h-6 w-6 text-purple-700" />
              <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
                All 10 Liver Fibrosis &amp; FibroScan® Landing Pages
              </h2>
            </div>
            <Link
              prefetch={false}
              href={LIVER_HEALTH_HUB_PATH}
              className="text-xs font-extrabold text-purple-700 hover:underline"
            >
              ← Back to Liver Health Hub
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {suiteGroups.map(({ suite, pillars }) => (
              <div key={suite.id} className="rounded-[2rem] border border-purple-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[10px] font-black uppercase text-purple-900 border border-purple-200">
                    {suite.topPillLabel} · {suite.countNumber} Protocols
                  </span>
                  <span className="text-xs font-black text-emerald-800">{suite.suiteRange}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-black text-slate-950">{suite.title}</h3>
                <div className="mt-3 space-y-2">
                  {pillars.map((p) => (
                    <Link
                      prefetch={false}
                      key={p.slug}
                      href={`${LIVER_SILO_BASE_PATH}/${p.slug}`}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-purple-400 hover:bg-purple-50/60"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-950 group-hover:text-purple-800">
                          {p.keyword}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-600">{p.metaDescription}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-purple-200 bg-white px-2 py-0.5 text-[10px] font-black text-purple-800">
                        {p.startingPriceLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Full Interactive 107-Protocol Suite */}
      <LiverFibroscanInteractiveSuite data={data} />

      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Inline Booking */}
        <section className="mx-auto max-w-4xl rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 text-center">
            <span className="text-xs font-black uppercase tracking-wider text-purple-800">
              Painless FibroScan® Scheduling · Zero Prepayment
            </span>
            <h2 className="mt-1 text-2xl font-black text-slate-950">
              Book Liver Fibrosis Assessment &amp; FibroScan®
            </h2>
          </div>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService="Liver Fibrosis Assessment"
            defaultServiceSlug="liver-fibrosis-assessment"
            defaultCity="Navi Mumbai"
            channel="liver_fibroscan_modal"
          />
        </section>

        {/* Regional Macro-Hubs */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-purple-700" />
            <h2 className="text-xl font-black text-slate-950">
              Liver FibroScan® Across 9 Regional Macro-Hubs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {LIVER_MACRO_HUBS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center text-xs font-bold text-slate-800 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-900"
              >
                {hub.shortName}
              </Link>
            ))}
          </div>
        </section>

        {/* Guide & Ecosystem */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            prefetch={false}
            href={`/guides/${LIVER_COMPARISON_GUIDE.slug}`}
            className="flex flex-col justify-between rounded-[2rem] border border-amber-200 bg-amber-50/70 p-6 transition hover:shadow-md"
          >
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-900">
                <BookOpen className="h-4 w-4" /> Clinical Comparison Guide
              </p>
              <h2 className="mt-2 text-lg font-black text-slate-950">{LIVER_COMPARISON_GUIDE.keyword}</h2>
              <p className="mt-1 text-xs text-slate-700">{LIVER_COMPARISON_GUIDE.quickAnswer}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-black text-amber-900">
              Read Comparison Guide <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
          <div className="grid grid-cols-2 gap-3">
            {LIVER_CROSS_ECOSYSTEM_HUBS.slice(0, 4).map((hub) => (
              <Link
                prefetch={false}
                key={hub.href}
                href={hub.href}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-purple-300"
              >
                <p className="text-xs font-extrabold text-slate-950">{hub.label} →</p>
                <p className="mt-1 text-[11px] text-slate-600">{hub.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
