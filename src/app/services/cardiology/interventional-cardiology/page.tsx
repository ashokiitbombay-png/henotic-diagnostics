import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, Compass, HeartPulse, ShieldCheck } from 'lucide-react';
import {
  INTERVENTIONAL_BASE_FAQS,
  INTERVENTIONAL_COMPARISON_GUIDE,
  INTERVENTIONAL_CORE_PILLAR_LINKS,
  INTERVENTIONAL_CROSS_ECOSYSTEM_HUBS,
  INTERVENTIONAL_DEFAULT_SERP_TRIO,
  INTERVENTIONAL_MACRO_HUBS,
  INTERVENTIONAL_SILO_BASE_PATH,
  INTERVENTIONAL_SUITES,
  PRIMARY_INTERVENTIONAL_SLUG,
  STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES,
  toAbsoluteInterventionalImageUrl,
} from '@/config/interventional-cardiology';
import {
  getInterventionalCategoryHubData,
  getInterventionalPageData,
} from '@/lib/payload/interventional-cardiology';
import { buildInterventionalHubSchemaGraph, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import InterventionalCardiologySerpGalleryStrip from '@/components/interventional-cardiology/InterventionalCardiologySerpGalleryStrip';
import InterventionalCardiologyInteractiveSuite from '@/components/interventional-cardiology/InterventionalCardiologyInteractiveSuite';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL_URL = `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}`;

export const metadata: Metadata = {
  title: { absolute: 'Interventional Cardiology — 26 Procedures & Rates | Henotic' },
  description:
    'Explore 26 Interventional Cardiology procedures across 4 suites: Coronary Angioplasty, Stenting, DES, CTO, IVL, FFR/IVUS/OCT, TAVR, ASD/PFO/VSD, BMV, IABP & Impella.',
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
    title: 'Interventional Cardiology — 26 Procedures & Rates | Henotic',
    description:
      'DM Cardiology FSCAI cath lab coordination across Mumbai, Navi Mumbai, Thane, Pune & Raigad. 28 protocols from ₹40,000.',
    images: INTERVENTIONAL_DEFAULT_SERP_TRIO.map((img) => ({
      url: toAbsoluteInterventionalImageUrl(img.url),
      width: img.width,
      height: img.height,
      alt: img.alt,
      type: 'image/webp',
    })),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interventional Cardiology — 26 Procedures & Rates | Henotic',
    description:
      'Angioplasty, Stenting, DES, CTO, IVL, FFR/IVUS/OCT, TAVR, Device Closures, BMV, IABP & Impella across Maharashtra.',
    images: [
      {
        url: toAbsoluteInterventionalImageUrl(INTERVENTIONAL_DEFAULT_SERP_TRIO[0].url),
        alt: INTERVENTIONAL_DEFAULT_SERP_TRIO[0].alt,
      },
    ],
  },
  other: {
    thumbnail: toAbsoluteInterventionalImageUrl(INTERVENTIONAL_DEFAULT_SERP_TRIO[0].url),
  },
};

/**
 * Nested Interventional Cardiology Sub-Silo Hub (`/services/cardiology/interventional-cardiology`).
 * STRICTLY NO local PartnerCenter rate cards on the L2 Hub.
 */
export default async function InterventionalCardiologyHubPage() {
  const [{ catalog }, primaryData] = await Promise.all([
    getInterventionalCategoryHubData(),
    getInterventionalPageData(PRIMARY_INTERVENTIONAL_SLUG),
  ]);

  const schema = buildInterventionalHubSchemaGraph(INTERVENTIONAL_BASE_FAQS);
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Cardiology', url: '/services/cardiology' },
    { name: 'Interventional Cardiology', url: INTERVENTIONAL_SILO_BASE_PATH },
  ];

  const suiteGroups = INTERVENTIONAL_SUITES.map((suite) => ({
    suite,
    procedures: INTERVENTIONAL_CORE_PILLAR_LINKS.filter((p) => p.suiteId === suite.id),
  }));

  return (
    <div
      id="interventional-cardiology-hub"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f8fafc] via-[#f5f0ff] to-[#f8fafc] pb-16 text-slate-900"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <ServiceHero
        title="Interventional Cardiology & Cardiac Catheterization Hub"
        subtitle="26 unique clinical procedure pillars uniting 28 verified cath lab protocols across 4 suites — from day-care transradial angiography (₹40,000) to complex PCI, TAVR, device closures & 24/7 Impella/IABP support."
        customBreadcrumbs={breadcrumbs}
        heroImageOverride={INTERVENTIONAL_DEFAULT_SERP_TRIO[0].url}
        hideBreadcrumbSchema
      />

      {/* Crawlable SSR 3-Image Google Organic SERP Thumbnail Strip */}
      <InterventionalCardiologySerpGalleryStrip
        images={INTERVENTIONAL_DEFAULT_SERP_TRIO}
        heading="Inside Our Interventional Cardiology & Digital Cath Lab Suites"
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* AEO Quick Answer */}
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>DM Cardiology FSCAI · ALARA Low-Dose Cath Lab · Transradial First</span>
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            Henotic Diagnostics organizes all minimally invasive heart procedures into{' '}
            <strong>{STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES.length} dedicated procedure guides</strong>{' '}
            backed by {catalog.length} transparent cath lab tariffs (₹40,000–₹5,00,000): Coronary
            Angioplasty &amp; Complex PCI (DES, CTO, Bifurcation, Rotablation, IVL), Angiography &amp;
            Physiology/Imaging (FFR, iFR, IVUS, OCT), Structural Heart &amp; Device Closures (TAVR,
            TMVR, LAAC, ASD, PFO, VSD, PDA), and Valvuloplasty &amp; Mechanical Support (Coarctation
            Stenting, BMV, BAV, BPV, IABP, Impella).
          </p>
        </div>

        {/* All 26 Procedures Directory Grouped by 4 Suites */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <HeartPulse className="h-6 w-6 text-purple-700" />
              <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
                All 26 Interventional Cardiology Procedures
              </h2>
            </div>
            <Link
              prefetch={false}
              href="/services/cardiology"
              className="text-xs font-extrabold text-purple-700 hover:underline"
            >
              ← Back to Non-Invasive Cardiology
            </Link>
          </div>

          <div className="space-y-6">
            {suiteGroups.map(({ suite, procedures }) => (
              <div
                key={suite.id}
                className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-purple-700">
                      Suite {suite.badgeNumber} · {suite.topPillLabel}
                    </p>
                    <h3 className="text-lg font-black text-slate-950 sm:text-xl">{suite.title}</h3>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800">
                    {suite.suiteRange}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {procedures.map((proc) => (
                    <Link
                      key={proc.slug}
                      href={proc.href}
                      prefetch={false}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-purple-400 hover:bg-purple-50/60"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold text-slate-500">
                            SNOMED {proc.snomedCode}
                          </span>
                          <span className="text-[11px] font-black text-emerald-700">
                            {proc.startingPriceLabel}
                          </span>
                        </div>
                        <h4 className="mt-2 text-sm font-extrabold text-slate-950 group-hover:text-purple-800">
                          {proc.keyword}
                        </h4>
                        <p className="mt-1 text-xs leading-snug text-slate-600">{proc.shortDesc}</p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-purple-700">
                        View Procedure <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Decision Guide Banner */}
        <div className="overflow-hidden rounded-[2rem] border border-purple-200/60 bg-gradient-to-r from-[#1e1240] via-[#3b1e6d] to-[#5b21b6] p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
                <BookOpen className="h-3.5 w-3.5 text-amber-300" />
                <span>Evidence-Based Comparison Guide</span>
              </p>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {INTERVENTIONAL_COMPARISON_GUIDE.keyword}
              </h2>
              <p className="text-sm leading-relaxed text-purple-100">
                {INTERVENTIONAL_COMPARISON_GUIDE.quickAnswer}
              </p>
            </div>
            <Link
              prefetch={false}
              href={`/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300/60 bg-amber-400/20 px-5 py-3 text-sm font-bold text-amber-100 transition hover:bg-amber-300 hover:text-slate-950"
            >
              <span>Read Decision Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-indigo-700" />
            <h2 className="text-xl font-extrabold text-slate-950">
              Explore 9 Regional Macro-Hubs &amp; 349 Maharashtra Localities
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {INTERVENTIONAL_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${hub.slug}`}
                prefetch={false}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-800"
              >
                <span className="truncate">{hub.shortName}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Suite (All 28 Protocols, Comparison, Prep, Facility, Doctors, Awards, FAQs) */}
      {primaryData && <InterventionalCardiologyInteractiveSuite data={primaryData} />}

      {/* Inline Booking Form */}
      <section className="mx-auto mt-10 max-w-4xl px-4 md:px-8">
        <div className="space-y-4 rounded-[2rem] border border-purple-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="space-y-1 text-center">
            <span className="text-xs font-black uppercase tracking-wider text-purple-800">
              24/7 Cardiac Coordination Desk
            </span>
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
              Book Interventional Cardiology Consultation
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              Upload or mention your prior ECG, 2D Echo, TMT, or angiogram report for a transparent quote.
            </p>
          </div>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService="Interventional Cardiology Consultation"
            defaultServiceSlug="interventional-cardiology"
            defaultCity="Navi Mumbai"
            channel="interventional_cardiology_modal"
          />
        </div>
      </section>

      {/* Cross-Ecosystem Links */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INTERVENTIONAL_CROSS_ECOSYSTEM_HUBS.map((hub) => (
            <Link
              prefetch={false}
              key={hub.href}
              href={hub.href}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-purple-400 hover:shadow-sm"
            >
              <p className="text-sm font-extrabold text-slate-950">{hub.label} →</p>
              <p className="mt-1 text-xs text-slate-600">{hub.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
