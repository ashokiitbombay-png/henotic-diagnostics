import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Atom, BookOpen, MapPin, ShieldCheck } from 'lucide-react';
import {
  PET_CT_COMPARISON_GUIDE,
  PET_CT_CORE_PILLAR_LINKS,
  PET_CT_CROSS_ECOSYSTEM_HUBS,
  PET_CT_DEFAULT_SERP_TRIO,
  PET_CT_MACRO_HUBS,
  PET_CT_SCAN_CATALOG,
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  STATIC_PET_CT_PAGES,
  formatInr,
  toAbsolutePetCtImageUrl,
} from '@/config/pet-ct-scans';
import { getPetCtCategoryHubData } from '@/lib/payload/pet-ct-scans';
import { buildPetCtCategoryHubSchemaGraph, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import PetCtSerpGalleryStrip from '@/components/pet-ct-scans/PetCtSerpGalleryStrip';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL_URL = `${BASE_URL}${PET_CT_SILO_BASE_PATH}`;

const HUB_FAQS = [
  {
    question: 'What scans are available under Henotic Diagnostics PET CT & Nuclear Medicine?',
    answer:
      'Our 5-level PET CT & Nuclear Medicine hub unites 28 canonical clinical pillars covering 63 verified examinations: 50 Digital Time-of-Flight PET-CT protocols (18F-FDG, 68Ga/18F-PSMA, DOTANOC, DOTATATE, FAPI, FDOPA, FET, FES, NaF, Brain & Cardiac) plus 13 Gamma SPECT studies (DTPA, EC, MAG3, GFR, Bone Scan, Thyroid, Parathyroid, MPI, Lung V/Q, Gastric Emptying & HIDA).',
  },
  {
    question: 'What is the starting cost of PET-CT and Nuclear Medicine scans?',
    answer:
      'Nuclear Medicine Gamma SPECT scans start at ₹5,500 (Thyroid Scan, Thyroid Uptake, Gastric Emptying, HIDA), ₹7,500 (SPECT, DTPA, EC, Nuclear GFR), and ₹10,500 (MAG3, Bone Scintigraphy, Parathyroid, Cardiac MPI, Lung V/Q). Digital ToF PET-CT starts at ₹18,000 (Whole-Body 18F-FDG), ₹30,000 (PSMA/FDOPA), and ₹35,000 (DOTANOC/FAPI/FET/Amyloid).',
  },
  {
    question: 'Are PET-CT and gamma scans safe with pacemakers or metal implants?',
    answer:
      'Yes. Unlike MRI, PET-CT and Nuclear Medicine SPECT cameras emit zero magnetic field, so pacemakers, ICDs, mechanical valves, stents, and orthopaedic implants are completely safe.',
  },
  {
    question: 'Do you offer a guide comparing PET-CT vs SPECT Gamma vs CT & MRI?',
    answer:
      'Yes — read our 14-dimension clinical guide comparing Digital ToF PET-CT, Gamma SPECT scintigraphy, and 128-slice CT/3.0T MRI across tracers, half-life, fasting, theranostics, and tariffs.',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'PET-CT & Nuclear Medicine — 28 Pillars & 63 Scans | Henotic' },
  description:
    'Explore 28 Digital ToF PET-CT & Nuclear Medicine pillars (63 verified scans): 18F-FDG ₹18,000, PSMA ₹30,000, DOTANOC/FAPI ₹35,000, DTPA/Bone/Thyroid ₹5,500+.',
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
    title: 'PET-CT & Nuclear Medicine — 28 Pillars & 63 Scans | Henotic',
    description:
      'AERB-aligned Digital ToF PET-CT & Gamma SPECT across Mumbai, Navi Mumbai, Thane, Pune & Raigad. 63 official rates from ₹5,500.',
    images: PET_CT_DEFAULT_SERP_TRIO.map((img) => ({
      url: toAbsolutePetCtImageUrl(img.url),
      width: img.width,
      height: img.height,
      alt: img.alt,
      type: 'image/webp',
    })),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PET-CT & Nuclear Medicine — 28 Pillars & 63 Scans | Henotic',
    description:
      'Digital ToF PET-CT (₹18,000+) & Nuclear Medicine Gamma SPECT (₹5,500+) across Maharashtra.',
    images: [
      {
        url: toAbsolutePetCtImageUrl(PET_CT_DEFAULT_SERP_TRIO[0].url),
        alt: PET_CT_DEFAULT_SERP_TRIO[0].alt,
      },
    ],
  },
  other: {
    thumbnail: toAbsolutePetCtImageUrl(PET_CT_DEFAULT_SERP_TRIO[0].url),
  },
};

/**
 * L2 PET CT & Nuclear Medicine Category Hub (`/services/pet-ct-scans`).
 * STRICTLY NO local partner rate cards on the L2 hub.
 */
export default async function PetCtScansHubPage() {
  const { catalog } = await getPetCtCategoryHubData();
  const schema = buildPetCtCategoryHubSchemaGraph(HUB_FAQS);
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'PET CT & Nuclear Medicine', url: PET_CT_SILO_BASE_PATH },
  ];
  const activeCatalog = catalog.length ? catalog : PET_CT_SCAN_CATALOG;

  return (
    <div
      id="pet-ct-scans-category-hub"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f8fafc] via-[#f5f0ff] to-[#f8fafc] pb-16 text-slate-900"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <ServiceHero
        title="PET CT & Nuclear Medicine — Digital ToF & Gamma SPECT Hub"
        subtitle="28 non-cannibalizing clinical pillars uniting 63 verified protocols: 50 PET-CT scans (₹18,000–₹45,000) and 13 Nuclear Medicine / SPECT studies (₹5,500–₹10,500)."
        customBreadcrumbs={breadcrumbs}
        heroImageOverride={PET_CT_DEFAULT_SERP_TRIO[0].url}
        hideBreadcrumbSchema
      />

      {/* Crawlable SSR 3-Image Google Organic SERP Thumbnail Strip */}
      <PetCtSerpGalleryStrip
        images={PET_CT_DEFAULT_SERP_TRIO}
        heading="Inside Our Digital ToF PET-CT & Nuclear Medicine Department"
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* AEO Quick Answer */}
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Digital ToF PET-CT · Dual-Head SPECT · AERB ALARA · Dual-MD Reporting</span>
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            Henotic Diagnostics organizes all molecular imaging into 28 dedicated clinical pillars
            backed by our {activeCatalog.length}-examination official tariff directory (₹5,500–₹45,000:
            Thyroid/HIDA/Gastric ₹5,500, DTPA/EC/GFR/SPECT ₹7,500, Bone/MAG3/Parathyroid/MPI/VQ ₹10,500,
            Whole-Body 18F-FDG ₹18,000, PSMA/FDOPA ₹30,000, DOTANOC/FAPI ₹35,000). Strictly in-center
            inside lead-shielded suites with private uptake lounges and 24–48 hr signed MD reports.
          </p>
        </div>

        {/* 28 Clinical Pillars */}
        <section aria-labelledby="pet-ct-pillars-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-purple-800">
                Category Silo Architecture
              </p>
              <h2
                id="pet-ct-pillars-heading"
                className="mt-1 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl"
              >
                {STATIC_PET_CT_PAGES.length} Core PET-CT &amp; Nuclear Medicine Pillars
              </h2>
            </div>
            <Link
              href={`/guides/${PET_CT_COMPARISON_GUIDE.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-amber-200 hover:bg-purple-800"
            >
              <BookOpen className="h-4 w-4" />
              <span>PET-CT vs SPECT vs CT/MRI Guide</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PET_CT_CORE_PILLAR_LINKS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={pillar.href}
                prefetch={false}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-purple-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-2.5 py-1 text-[10px] font-bold text-purple-800">
                      <Atom className="h-3 w-3" />
                      {pillar.defaultCategoryFilter === 'Nuclear Medicine & SPECT Gamma'
                        ? 'SPECT / Gamma'
                        : pillar.defaultCategoryFilter.replace(' PET-CT', '')}
                    </span>
                    <span className="text-xs font-black text-emerald-700 tabular-nums">
                      {pillar.startingPriceLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-slate-950 group-hover:text-purple-800">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{pillar.shortDesc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                  View Protocol &amp; Rates <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Tariff Snapshot */}
        <section className="rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
              Featured Official Tariff Snapshot ({activeCatalog.length} Total Protocols)
            </h2>
            <Link
              href={`${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}#pet-scan-list`}
              prefetch={false}
              className="text-xs font-bold text-purple-700 hover:underline"
            >
              Open Full Searchable Directory →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeCatalog
              .filter((c) => c.featured)
              .slice(0, 12)
              .map((item) => (
                <div key={item.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-purple-800">
                    {item.tracerKind}
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-slate-950">{item.name}</p>
                  <p className="mt-1 font-display text-base font-black text-emerald-700 tabular-nums">
                    ₹{formatInr(item.price)}
                  </p>
                </div>
              ))}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-slate-950">
            <MapPin className="h-5 w-5 text-purple-700" />
            <span>PET-CT &amp; Nuclear Medicine — 9 Regional Macro-Hubs</span>
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {PET_CT_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${hub.slug}`}
                prefetch={false}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-bold text-slate-800 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-800"
              >
                <span className="truncate">{hub.shortName}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Inline Lead Form */}
        <section className="mx-auto max-w-4xl rounded-[2rem] border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-2 text-center font-display text-2xl font-black text-slate-950">
            Book a PET-CT or Nuclear Medicine Scan
          </h2>
          <p className="mb-5 text-center text-xs text-slate-600 sm:text-sm">
            Share your prescribed tracer/study and preferred area for instant batch slot &amp; rate confirmation.
          </p>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService="PET-CT Scan"
            defaultServiceSlug="pet-ct"
            channel="booking_form"
          />
        </section>

        {/* Cross-Ecosystem Links */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PET_CT_CROSS_ECOSYSTEM_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              prefetch={false}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-purple-400"
            >
              <p className="text-sm font-extrabold text-slate-950">{hub.label} →</p>
              <p className="mt-1 text-xs text-slate-600">{hub.desc}</p>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
