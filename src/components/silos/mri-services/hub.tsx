/**
 * mri-services silo — hub module (moved from src/app/services/mri-services during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `mriSlug` / `locationSlug`.
 */
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, MapPin, Scan, ShieldCheck } from 'lucide-react';
import {
  MRI_COMPARISON_GUIDE,
  MRI_CORE_PILLAR_LINKS,
  MRI_CROSS_ECOSYSTEM_HUBS,
  MRI_HERO_SERP_IMAGE,
  MRI_MACRO_HUBS,
  MRI_SCAN_CATALOG,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  STATIC_MRI_PAGES,
  formatInr,
  toAbsoluteMriImageUrl,
} from '@/config/mri-services';
import { getMriCategoryHubData } from '@/lib/payload/mri-services';
import { buildMriCategoryHubSchemaGraph } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL_URL = `${BASE_URL}${MRI_SILO_BASE_PATH}`;

const HUB_FAQS = [
  {
    question: 'What MRI scans are available under Henotic Diagnostics MRI Services?',
    answer:
      'Our 4-level MRI Services hub unites 14 canonical clinical pillars covering 92 official examinations across Brain & Head, Spine, Joints & MSK (Knee, Shoulder, Hip, Ankle, Wrist, Elbow, Hand, Foot), Abdomen & Pelvis, MRCP, MR Angiography, Cardiac MRI, Multiparametric Prostate MRI, Breast MRI, and Whole Body MRI.',
  },
  {
    question: 'What is the starting cost of a plain 3.0 Tesla MRI scan?',
    answer:
      'Standard single-region plain MRI examinations start at ₹7,700 (indicative MRP ₹10,000, 23% OFF). Intravenous gadolinium contrast add-on is ₹3,000 when clinically indicated.',
  },
  {
    question: 'Are all MRI scans radiation-free and in-center?',
    answer:
      'Yes. MRI uses a magnetic field and radiofrequency waves (0 mSv ionising radiation). All examinations are performed strictly in-center inside magnetically shielded wide-bore 3.0T suites after mandatory implant safety screening.',
  },
  {
    question: 'Do I need to compare 3T MRI vs 1.5T MRI vs CT Scan?',
    answer:
      'Yes — read our 14-dimension clinical guide comparing 3 Tesla MRI, 1.5 Tesla MRI, and multi-slice CT across neuro/spine/MSK resolution, implant clearance, contrast, speed, and pricing.',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'MRI Services (3.0T Wide-Bore) — 14 Pillars & 92 Scans | Henotic' },
  description:
    'Explore 14 specialized 3.0T MRI clinical pillars & 92 official scans from ₹7,700 (MRP ₹10,000 · 23% OFF): Brain, Spine, Knee, MRCP, Prostate, Cardiac & Whole Body.',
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
    title: 'MRI Services (3.0T Wide-Bore) — 14 Pillars & 92 Scans | Henotic',
    description:
      'Non-ionising wide-bore 3.0T MRI across Mumbai, Navi Mumbai, Thane, Pune & Raigad. 92 official rates from ₹7,700.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('mri-services').images,
      [
        {
          url: toAbsoluteMriImageUrl(MRI_HERO_SERP_IMAGE),
          width: 1200,
          height: 675,
          alt: 'Henotic Diagnostics 3.0 Tesla Wide-Bore MRI Services Hub',
          type: 'image/webp',
        },
      ],
    ),
  },
};

export default async function MriServicesHubPage() {
  const { catalog } = await getMriCategoryHubData();
  const schema = buildMriCategoryHubSchemaGraph(HUB_FAQS);
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'MRI Services', url: MRI_SILO_BASE_PATH },
  ];
  const activeCatalog = catalog.length ? catalog : MRI_SCAN_CATALOG;

  return (
    <div
      id="mri-services-category-hub"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f8fafc] via-[#f1f6fc] to-[#f8fafc] pb-16 text-slate-900"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <ServiceHero
        title="MRI Services — 3.0 Tesla Wide-Bore Imaging Hub"
        subtitle="14 non-cannibalizing clinical pillars uniting 39 MRI services and 92 official plain & contrast examinations from ₹7,700 (MRP ₹10,000 · 23% OFF)."
        customBreadcrumbs={breadcrumbs}
        heroImageOverride={MRI_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="mri-services" canonicalUrl={CANONICAL_URL} />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* AEO Quick Answer */}
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-[#0F4C81]/20 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F4C81]">
            <ShieldCheck className="h-4 w-4 text-[#B88A44]" />
            <span>3.0T Wide-Bore · 0 mSv Radiation · FRCR / MD Reporting</span>
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            Henotic Diagnostics MRI Services consolidates all 39 MRI search topics into 14 dedicated
            clinical pillars backed by our {activeCatalog.length}-examination official tariff
            directory (₹2,500–₹27,000; standard plain single-region studies from ₹7,700). Every scan
            is strictly in-center with mandatory ACR 2024 implant and renal safety pre-screening.
          </p>
        </div>

        {/* 14 Clinical Pillars */}
        <section aria-labelledby="mri-pillars-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F4C81]">
                Category Silo Architecture
              </p>
              <h2
                id="mri-pillars-heading"
                className="mt-1 font-display text-2xl font-extrabold text-[#061428] sm:text-3xl"
              >
                {STATIC_MRI_PAGES.length} Core MRI Clinical Pillars
              </h2>
            </div>
            <Link
              href={`/guides/${MRI_COMPARISON_GUIDE.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-xl bg-[#061428] px-4 py-2.5 text-xs font-bold text-[#F5E1B8] hover:bg-[#0F4C81]"
            >
              <BookOpen className="h-4 w-4" />
              <span>3T vs 1.5T vs CT Guide</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MRI_CORE_PILLAR_LINKS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={pillar.href}
                prefetch={false}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0F4C81]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FC] px-2.5 py-1 text-[10px] font-bold text-[#0F4C81]">
                      <Scan className="h-3 w-3" />
                      {pillar.defaultCategoryFilter}
                    </span>
                    <span className="text-xs font-black text-[#047857] tabular-nums">
                      {pillar.startingPriceLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#061428] group-hover:text-[#0F4C81]">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{pillar.shortDesc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0F4C81]">
                  View Protocol &amp; Rates <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 92-Scan Tariff Snapshot */}
        <section className="rounded-[2rem] border border-[#0F4C81]/20 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-[#061428] sm:text-2xl">
              Featured Official MRI Tariff Snapshot ({activeCatalog.length} Total Scans)
            </h2>
            <Link
              href={`${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}#mri-scan-list`}
              prefetch={false}
              className="text-xs font-bold text-[#0F4C81] hover:underline"
            >
              Open Full Searchable Directory →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeCatalog.filter((c) => c.featured).slice(0, 12).map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F4C81]">
                  {item.category} · {item.protocol}
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#061428]">{item.name}</p>
                <p className="mt-1 font-display text-base font-black text-[#047857] tabular-nums">
                  ₹{formatInr(item.price)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-[#061428]">
            <MapPin className="h-5 w-5 text-[#0E7490]" />
            <span>3.0T MRI Scan — 9 Regional Macro-Hubs</span>
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {MRI_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${hub.slug}`}
                prefetch={false}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-bold text-slate-800 hover:border-[#0F4C81]/40 hover:bg-[#F1F6FC] hover:text-[#0F4C81]"
              >
                <span className="truncate">{hub.shortName}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Inline Lead Form */}
        <section className="mx-auto max-w-4xl rounded-[2rem] border border-[#0F4C81]/20 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-2 text-center font-display text-2xl font-black text-[#061428]">
            Book a 3.0T MRI Scan
          </h2>
          <p className="mb-5 text-center text-xs text-slate-600 sm:text-sm">
            Share your prescribed MRI study and preferred area for instant slot confirmation.
          </p>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService="MRI Scan"
            defaultServiceSlug="mri-scan"
            channel="mri_hub_inline"
          />
        </section>

        {/* Cross-Ecosystem Links */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MRI_CROSS_ECOSYSTEM_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              prefetch={false}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#0F4C81]/40"
            >
              <p className="text-sm font-extrabold text-[#061428]">{hub.label} →</p>
              <p className="mt-1 text-xs text-slate-600">{hub.desc}</p>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
