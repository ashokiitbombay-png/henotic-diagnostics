/**
 * prenatal-testing silo — hub module (moved from src/app/services/prenatal-testing during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `niptTestSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Baby, BookOpen, Dna, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  NIPT_HERO_BANNER_IMAGE,
  NIPT_MACRO_REGIONS,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  STATIC_NIPT_GUIDES,
  STATIC_NIPT_PAGES,
  STATIC_NIPT_PANELS,
  buildNiptTokenResolver,
  formatNiptINR,
  resolveNiptPageTokens,
} from '@/config/nipt-test';
import { buildNiptCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${NIPT_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const HUB_FAQS = [
  {
    question: 'Which NIPT panels are offered under the Henotic Diagnostics Prenatal Testing Hub?',
    answer:
      'Henotic Diagnostics offers 5 core non-cannibalizing prenatal screening pillars backed by 3 transparent NGS cfDNA panels: NIPT Basic Trisomy Screening (T21/T18/T13, ₹10,000), Comprehensive Genome-Wide NIPT (9 chromosomal categories, ₹12,500), Advanced NIPT Microdeletion Panel (8 syndromes, ₹15,000), and Twin & IVF Pregnancy NIPT Screening (from ₹10,000).',
  },
  {
    question: 'Where is free home maternal cfDNA blood collection available for NIPT?',
    answer:
      'We serve 9 regional macro-hubs and 349 canonical Maharashtra localities across Navi Mumbai, South Mumbai, Central Suburbs, Western Suburbs, Eastern Suburbs, Thane, Pune, and Raigad with doorstep Streck cfDNA BCT maternal blood draws, zero fasting, and zero fetal risk.',
  },
  {
    question: 'Is fetal sex disclosed on any NIPT report at Henotic Diagnostics?',
    answer:
      'Never. In strict compliance with the Government of India PCPNDT Act, fetal sex determination and disclosure are strictly prohibited across all Basic, Comprehensive, and Advanced NIPT panels.',
  },
];

const RELATED_PRENATAL_TESTS = [
  { name: 'Pregnancy & Fetal Medicine Hub', href: '/services/pregnancy-fetal-medicine', tag: 'Obstetric Silo' },
  { name: 'NT / NB Scan (11–14 Weeks)', href: '/services/pregnancy-fetal-medicine/nt-scan', tag: 'First Trimester' },
  { name: 'Level-2 Anomaly Scan', href: '/services/pregnancy-fetal-medicine/anomaly-level-2-scan', tag: 'TIFFA Scan' },
  { name: 'Fetal Echocardiography', href: '/services/pregnancy-fetal-medicine/fetal-echocardiography', tag: 'Fetal Heart' },
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Genomics Silo' },
  { name: 'Prenatal Whole Exome (WES)', href: '/services/genetic-testing/prenatal-whole-exome-sequencing', tag: 'Diagnostic NGS' },
  { name: 'Karyotype Analysis', href: '/services/karyotype-test', tag: 'Cytogenetics' },
  { name: 'Carrier Screening', href: '/services/carrier-screening', tag: 'Preconception' },
];

export const metadata: Metadata = {
  title: { absolute: 'NIPT & Prenatal Genetic Screening Hub | Henotic Diagnostics' },
  description:
    'NABL & CAP-aligned NIPT Prenatal Testing hub covering Basic Trisomy 21/18/13 (₹10,000), Comprehensive Genome-Wide (₹12,500), Advanced Microdeletions (₹15,000) & Twin/IVF screening across 349 localities.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'NIPT & Prenatal Genetic Screening Hub | Henotic Diagnostics',
    description:
      'Explore 5 core NIPT prenatal screening pillars, Double Marker comparison guide, and 9 regional macro-hubs with doorstep Streck cfDNA BCT pickup.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('prenatal-testing').images,
      [{ url: NIPT_HERO_BANNER_IMAGE, width: 1200, height: 630, alt: 'Henotic Diagnostics NIPT & Prenatal Genetic Screening Hub' }],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NIPT & Prenatal Genetic Screening Hub | Henotic Diagnostics',
    images: [NIPT_HERO_BANNER_IMAGE],
  },
};

export default function PrenatalTestingHubPage() {
  const resolvedPillars = STATIC_NIPT_PAGES.map((raw) =>
    resolveNiptPageTokens(raw, buildNiptTokenResolver(STATIC_NIPT_PANELS, raw.featuredPanelCodes)),
  );
  const guide = STATIC_NIPT_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildNiptCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="NIPT & Prenatal Genetic Screening Hub"
        subtitle="NABL & CAP-aligned cell-free fetal DNA (cfDNA) maternal blood screening from 10+ weeks — serving 9 regional macro-hubs and 349 Maharashtra localities with zero fetal risk."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Prenatal Testing (NIPT)', url: NIPT_SILO_BASE_PATH },
        ]}
        heroImageOverride={NIPT_HERO_BANNER_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="prenatal-testing" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Summary */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Category Silo Overview · ISO 15189 Cell-Free Fetal DNA (cfDNA)
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Prenatal Testing division delivers safe, non-invasive maternal blood screening—anchored by{' '}
            <strong>NIPT Basic T21/18/13 (₹10,000)</strong>,{' '}
            <strong>Comprehensive Genome-Wide NIPT (₹12,500)</strong>, and our flagship{' '}
            <strong>Advanced Microdeletion Panel (₹15,000)</strong>—collected at home in Streck cfDNA BCT tubes with zero fasting, zero fetal risk, and MD Molecular Genetics PDFs in 7–10 days.
          </p>
        </section>

        {/* 5 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Baby className="w-7 h-7 text-purple-700" aria-hidden="true" />
              Core NIPT &amp; Prenatal Screening Pillars (5)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated clinical landing pages engineered with zero keyword cannibalization, Fetal Fraction QC, and transparent pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resolvedPillars.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${NIPT_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-purple-100 hover:border-purple-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-purple-100/80 via-pink-50/70 to-emerald-50/60 flex items-center justify-center p-4 relative">
                  <Image
                    src={pillar.cutoutImage || pillar.primaryImage.url}
                    alt={pillar.keyword}
                    width={320}
                    height={220}
                    sizes="(max-width: 640px) 220px, 260px"
                    quality={75}
                    className="max-h-36 w-auto object-cover rounded-xl drop-shadow-md group-hover:scale-105 transition"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black">
                    {pillar.startingPriceLabel ?? `₹${formatNiptINR(10000)}`}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 text-lg font-black text-slate-950 group-hover:text-purple-800">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {pillar.heroSubtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-700">
                    Open Clinical Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}

            {/* Comparison Guide Card */}
            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Clinical Comparison Guide
                  </span>
                  <h3 className="text-xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
                    Side-by-side 14-dimension matrix comparing maternal cfDNA NIPT, Double Marker + NT scan, and diagnostic Amniocentesis / CVS across accuracy, fetal risk, and India pricing.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-300 group-hover:translate-x-1 transition-transform">
                  Read Full Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-pink-600" aria-hidden="true" />
              NIPT Test — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your region to browse all 349 canonical Maharashtra localities with doorstep Streck cfDNA BCT pickup ETAs and PIN-matched partner hubs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NIPT_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${hub.slug}`}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-purple-50 hover:border-purple-300 p-5 transition space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-black text-slate-950">{hub.name}</span>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {hub.coldChainEta}
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2">{hub.description}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 pt-1">
                  Explore {hub.shortName} NIPT Hub <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Prenatal Imaging & Genetics */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            Related Prenatal Imaging &amp; Genetics Tests
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RELATED_PRENATAL_TESTS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/40 p-4 transition"
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 flex items-center gap-1">
                  <Dna className="w-3 h-3" aria-hidden="true" />
                  {item.tag}
                </span>
                <p className="text-sm font-black text-slate-900 mt-0.5">{item.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-950">NIPT &amp; Prenatal Testing FAQs</h2>
          <div className="space-y-3">
            {HUB_FAQS.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-black text-slate-900">{faq.question}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
