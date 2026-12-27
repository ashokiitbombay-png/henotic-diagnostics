import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, MapPin, Scan, ShieldCheck } from 'lucide-react';
import {
  CT_COMPARISON_GUIDE,
  CT_CORE_PILLAR_LINKS,
  CT_CROSS_ECOSYSTEM_HUBS,
  CT_HERO_SERP_IMAGE,
  CT_MACRO_HUBS,
  CT_SCAN_CATALOG,
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  STATIC_CT_PAGES,
  formatInr,
  toAbsoluteCtImageUrl,
} from '@/config/ct-scans';
import { getCtCategoryHubData } from '@/lib/payload/ct-scans';
import { buildCtCategoryHubSchemaGraph } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import ServiceHero from '@/components/blocks/ServiceHero';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL_URL = `${BASE_URL}${CT_SILO_BASE_PATH}`;

const HUB_FAQS = [
  {
    question: 'What CT scans are available under Henotic Diagnostics CT Scan Services?',
    answer:
      'Our 5-level CT Scan Services hub unites 27 canonical clinical pillars covering 89 official examinations across Brain & ENT, HRCT Chest & Lung Screening, Cardiac & Coronary CTA, Abdomen/Pelvis/KUB, Spine & 3D Joints, Vascular CT Angiography, Virtual Colonoscopy, and CT-Guided Biopsy/FNAC.',
  },
  {
    question: 'What is the starting cost of a 128-slice CT scan?',
    answer:
      'Plain CT rates start at ₹2,500 (CT Brain Plain NCCT or CT Orbit Limited), ₹3,000 for CT PNS Limited, ₹4,000 for Low-Dose Lung Cancer Screening (LDCT), ₹4,250 for Abdomen/Spine Plain, and ₹4,500 for HRCT Chest Plain.',
  },
  {
    question: 'Are CT scans safe with pacemakers or metal implants?',
    answer:
      'Yes. Unlike MRI, CT uses rotating low-dose X-rays (no strong magnetic field), so pacemakers, stents, cochlear implants, and orthopaedic plates/screws are safe for CT scanning.',
  },
  {
    question: 'Do you offer a guide comparing CT Scan vs HRCT vs MRI vs Ultrasound?',
    answer:
      'Yes — read our 14-dimension clinical guide comparing 128-slice MDCT, HRCT/LDCT, and radiation-free 3.0T MRI/Ultrasound across speed, radiation, lungs, stones, implants, contrast, and cost.',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'CT Scan Services (128-Slice MDCT) — 27 Pillars & 89 Scans | Henotic' },
  description:
    'Explore 27 specialized 128-slice low-dose CT Scan pillars & 89 official rates from ₹2,500: CT Brain, HRCT Chest, KUB, Abdomen, Coronary CTA, CTPA & Biopsy.',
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
    title: 'CT Scan Services (128-Slice MDCT) — 27 Pillars & 89 Scans | Henotic',
    description:
      'AERB-aligned 128-slice low-dose CT across Mumbai, Navi Mumbai, Thane, Pune & Raigad. 89 official rates from ₹2,500.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('ct-scans').images,
      [
        {
          url: toAbsoluteCtImageUrl(CT_HERO_SERP_IMAGE),
          width: 1200,
          height: 675,
          alt: 'Henotic Diagnostics 128-Slice Low-Dose CT Scan Services Hub',
          type: 'image/webp',
        },
      ],
    ),
  },
};

export default async function CtScansHubPage() {
  const { catalog } = await getCtCategoryHubData();
  const schema = buildCtCategoryHubSchemaGraph(HUB_FAQS);
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'CT Scan Services', url: CT_SILO_BASE_PATH },
  ];
  const activeCatalog = catalog.length ? catalog : CT_SCAN_CATALOG;

  return (
    <div
      id="ct-scans-category-hub"
      className="mt-[80px] min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f8fafc] via-[#f1f6fc] to-[#f8fafc] pb-16 text-slate-900"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <ServiceHero
        title="CT Scan Services — 128-Slice Low-Dose MDCT Hub"
        subtitle="27 non-cannibalizing clinical pillars uniting 89 official NCCT, CECT, HRCT, Angiography, 3D & interventional CT studies from ₹2,500."
        customBreadcrumbs={breadcrumbs}
        heroImageOverride={CT_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="ct-scans" canonicalUrl={CANONICAL_URL} />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* AEO Quick Answer */}
        <div
          id="quick-answer"
          className="rounded-[2rem] border border-[#0F4C81]/20 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F4C81]">
            <ShieldCheck className="h-4 w-4 text-[#B88A44]" />
            <span>128-Slice MDCT · AERB ALARA Low-Dose · FRCR / MD Reporting</span>
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            Henotic Diagnostics CT Scan Services organizes all CT imaging specialties into 27
            dedicated clinical pillars backed by our {activeCatalog.length}-examination official
            tariff directory (₹1,500–₹26,000; plain Brain NCCT from ₹2,500, HRCT Chest ₹4,500,
            Abdomen/Spine ₹4,250, Coronary CTA ₹18,000). Every scan is strictly in-center inside
            lead-shielded open-ring gantry suites with ACR 2024 contrast safety screening.
          </p>
        </div>

        {/* 27 Clinical Pillars */}
        <section aria-labelledby="ct-pillars-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F4C81]">
                Category Silo Architecture
              </p>
              <h2
                id="ct-pillars-heading"
                className="mt-1 font-display text-2xl font-extrabold text-[#061428] sm:text-3xl"
              >
                {STATIC_CT_PAGES.length} Core CT Scan Clinical Pillars
              </h2>
            </div>
            <Link
              href={`/guides/${CT_COMPARISON_GUIDE.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-xl bg-[#061428] px-4 py-2.5 text-xs font-bold text-[#F5E1B8] hover:bg-[#0F4C81]"
            >
              <BookOpen className="h-4 w-4" />
              <span>CT vs HRCT vs MRI Guide</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CT_CORE_PILLAR_LINKS.map((pillar) => (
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

        {/* Tariff Snapshot */}
        <section className="rounded-[2rem] border border-[#0F4C81]/20 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-[#061428] sm:text-2xl">
              Featured Official CT Tariff Snapshot ({activeCatalog.length} Total Scans)
            </h2>
            <Link
              href={`${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}#ct-scan-list`}
              prefetch={false}
              className="text-xs font-bold text-[#0F4C81] hover:underline"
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
            <span>128-Slice CT Scan — 9 Regional Macro-Hubs</span>
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CT_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${hub.slug}`}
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
            Book a 128-Slice CT Scan
          </h2>
          <p className="mb-5 text-center text-xs text-slate-600 sm:text-sm">
            Share your prescribed CT study and preferred area for instant slot &amp; rate confirmation.
          </p>
          <PatientBookingForm
            mode="inline"
            collectionMode="center"
            defaultService="CT Scan"
            defaultServiceSlug="ct-scan"
            channel="ct_hub_inline"
          />
        </section>

        {/* Cross-Ecosystem Links */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CT_CROSS_ECOSYSTEM_HUBS.map((hub) => (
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
