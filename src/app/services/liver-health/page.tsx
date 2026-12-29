import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Activity, ArrowRight, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import {
  LIVER_COMPARISON_GUIDE,
  LIVER_CORE_PILLAR_LINKS,
  LIVER_CROSS_ECOSYSTEM_HUBS,
  LIVER_DEFAULT_SERP_TRIO,
  LIVER_FIBROSCAN_CATALOG,
  LIVER_HEALTH_HUB_PATH,
  LIVER_MACRO_HUBS,
  LIVER_SILO_BASE_PATH,
  LIVER_SUITES,
  PRIMARY_LIVER_SLUG,
  toAbsoluteLiverImageUrl,
} from '@/config/liver-fibroscan';
import { buildLiverHubSchemaGraph, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import ServiceHero from '@/components/blocks/ServiceHero';
import LiverFibroscanSerpGalleryStrip from '@/components/liver-fibroscan/LiverFibroscanSerpGalleryStrip';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL_URL = `${BASE_URL}${LIVER_HEALTH_HUB_PATH}`;

export const metadata: Metadata = {
  title: { absolute: 'Liver Health & FibroScan® Diagnostics Hub | Henotic' },
  description:
    'Complete Liver Health diagnostics hub uniting Liver Fibrosis Assessment, FibroScan® VCTE, CAP™ fatty liver quantification & 100 Hz Spleen SSM across 107 protocols.',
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
    title: 'Liver Health & FibroScan® Diagnostics Hub | Henotic',
    description:
      'Non-invasive liver stiffness (kPa), fatty liver CAP™ (dB/m), cirrhosis cACLD & 100 Hz Spleen SSM across Mumbai, Navi Mumbai, Thane, Pune & Raigad.',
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
    title: 'Liver Health & FibroScan® Diagnostics Hub | Henotic',
    description: '10 canonical Liver & FibroScan® pathways & 107 verified protocols (₹5,500–₹9,500).',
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
 * L2 Liver Health Category Hub (`/services/liver-health`).
 * STRICTLY NO local PartnerCenter rate cards on the L2 Hub.
 */
export default function LiverHealthCategoryHubPage() {
  const schema = buildLiverHubSchemaGraph(
    [
      {
        question: 'What liver diagnostic services are available under Liver Health?',
        answer: `Henotic Diagnostics offers ${LIVER_CORE_PILLAR_LINKS.length} canonical Liver & FibroScan® pathways backed by ${LIVER_FIBROSCAN_CATALOG.length} verified VCTE, CAP™, XL-probe & 100 Hz Spleen SSM protocols (₹5,500–₹9,500), plus paired LFT blood panels and abdominal ultrasound.`,
      },
    ],
    CANONICAL_URL,
  );

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Liver Health', url: LIVER_HEALTH_HUB_PATH },
  ];

  return (
    <div
      id="liver-health-hub"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f8fafc] via-[#f5f0ff] to-[#f8fafc] pb-16 text-slate-900"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <ServiceHero
        title="Liver Health & Hepatology Diagnostics Hub"
        subtitle="Non-invasive Liver Fibrosis Assessment, FibroScan® VCTE (kPa), CAP™ fatty liver quantification, MASLD/MASH staging & 100 Hz Spleen Stiffness (SSM) — 107 transparent protocols starting ₹5,500."
        customBreadcrumbs={breadcrumbs}
        heroImageOverride={LIVER_DEFAULT_SERP_TRIO[0].url}
        hideBreadcrumbSchema
      />

      <LiverFibroscanSerpGalleryStrip
        images={LIVER_DEFAULT_SERP_TRIO}
        heading="Inside Our Dedicated FibroScan® & Liver Elastography Suites"
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Zero Biopsy · Zero Radiation · S / M / XL &amp; 100 Hz Spleen SSM</span>
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            Explore our flagship{' '}
            <Link prefetch={false} href={LIVER_SILO_BASE_PATH} className="font-extrabold text-purple-800 underline">
              Liver Fibrosis Assessment &amp; FibroScan® Hub
            </Link>{' '}
            featuring {LIVER_CORE_PILLAR_LINKS.length} unique clinical pathways and{' '}
            {LIVER_FIBROSCAN_CATALOG.length} verified tariffs (₹5,500–₹9,500) across 9 Maharashtra
            regional hubs and 349 local service areas.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              prefetch={false}
              href={LIVER_SILO_BASE_PATH}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-800 px-5 py-3 text-sm font-black text-white shadow-sm hover:opacity-95"
            >
              Open Liver Fibrosis Assessment Hub <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              prefetch={false}
              href={`${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}`}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-5 py-3 text-sm font-bold text-purple-900 hover:bg-purple-100"
            >
              Book Liver FibroScan® Test
            </Link>
          </div>
        </div>

        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Activity className="h-6 w-6 text-purple-700" />
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
              4 Liver &amp; FibroScan® Clinical Suites
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {LIVER_SUITES.map((suite) => {
              const suitePillars = LIVER_CORE_PILLAR_LINKS.filter((p) => p.suiteId === suite.id);
              return (
                <div key={suite.id} className="rounded-[2rem] border border-purple-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-purple-50 px-3 py-1 text-[10px] font-black uppercase text-purple-900 border border-purple-200">
                      {suite.topPillLabel} · {suite.countNumber} Protocols
                    </span>
                    <span className="text-xs font-black text-emerald-800">{suite.suiteRange}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-black text-slate-950">{suite.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{suite.subtitle}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    {suitePillars.map((p) => (
                      <Link
                        prefetch={false}
                        key={p.slug}
                        href={`${LIVER_SILO_BASE_PATH}/${p.slug}`}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-extrabold text-slate-900 transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-900"
                      >
                        <span>{p.keyword}</span>
                        <span className="text-[11px] font-black text-purple-700">{p.startingPriceLabel} →</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-purple-700" />
            <h2 className="text-xl font-black text-slate-950">9 Regional Macro-Hubs</h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {LIVER_MACRO_HUBS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center text-xs font-bold text-slate-800 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-900"
              >
                FibroScan® in {hub.shortName}
              </Link>
            ))}
          </div>
        </section>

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
              Read Guide <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
          <div className="grid grid-cols-2 gap-3">
            {LIVER_CROSS_ECOSYSTEM_HUBS.slice(0, 4).map((hub) => (
              <Link
                prefetch={false}
                key={hub.href}
                href={hub.href}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-purple-300 hover:bg-purple-50/40"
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
