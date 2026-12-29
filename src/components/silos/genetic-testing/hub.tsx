/**
 * genetic-testing silo — hub module (moved from src/app/services/genetic-testing during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `geneticTestSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, Dna, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  STATIC_GENETIC_GUIDES,
  STATIC_WES_PAGES,
  STATIC_WES_PANELS,
  WES_MACRO_REGIONS,
  buildWesTokenResolver,
  formatWesINR,
  resolveWesPageTokens,
} from '@/config/wes-test';
import { buildGeneticCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}/services/genetic-testing`;
const HUB_HERO_IMAGE =
  'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-molecular-diagnostics-lab-team-mobile-with-bg.webp';

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const HUB_FAQS = [
  {
    question: 'Which genetic sequencing tests are offered under Henotic Diagnostics Genetic Testing Hub?',
    answer:
      'Henotic Diagnostics offers 5 core exome sequencing pillars—Whole Exome Sequencing (WES, ₹40,000), Trio WES (₹85,000), Clinical Exome Sequencing (CES, ₹14,500), Prenatal Whole Exome Sequencing (₹60,000), and WES + Mitochondrial DNA (mtDNA) & CNV (₹60,000)—plus NIPT, Karyotyping, Chromosomal Microarray, Carrier Screening, and Whole Genome Sequencing.',
  },
  {
    question: 'Where does Henotic Diagnostics offer 24/7 home EDTA blood collection for Whole Exome Sequencing?',
    answer:
      'We serve 9 regional macro-hubs and 350 Maharashtra localities across Navi Mumbai, South Mumbai, Central Suburbs, Western Suburbs, Eastern Suburbs, Thane, Pune, and Raigad with 2–8°C temperature-logged cold-chain EDTA doorstep phlebotomy.',
  },
  {
    question: 'Are genetic test reports reviewed by qualified Molecular Genetics specialists?',
    answer:
      'Yes. All exome and genomic sequencing reports follow international ACMG/AMP 5-tier variant scoring on GRCh38, undergo dual MD Molecular Genetics & Pathology sign-off, and include pre- and post-test genetic counselling support.',
  },
];

const RELATED_GENETIC_TESTS = [
  { name: 'NIPT Prenatal Test', href: '/services/prenatal-testing/nipt-test', tag: 'Prenatal cfDNA' },
  { name: 'Whole Genome Sequencing (WGS)', href: '/services/whole-genome-sequencing', tag: '100% Genome' },
  { name: 'Chromosomal Microarray (CMA)', href: '/services/chromosomal-microarray', tag: 'CNV Analysis' },
  { name: 'Karyotype Analysis', href: '/services/karyotype-test', tag: 'Cytogenetics' },
  { name: 'Carrier Screening Panel', href: '/services/carrier-screening', tag: 'Reproductive' },
  { name: 'Genetic Counselling', href: '/services/genetic-counselling', tag: 'MD Advisory' },
  { name: 'Liquid Biopsy NGS', href: '/services/liquid-biopsy', tag: 'Oncology ctDNA' },
  { name: 'Targeted Gene Panel', href: '/services/targeted-gene-panel', tag: 'NGS Panel' },
];

export const metadata: Metadata = {
  title: { absolute: 'Genetic Testing & Whole Exome Sequencing (WES) Hub | Henotic Diagnostics' },
  description:
    'CAP/NABL-aligned Genetic Testing hub covering Whole Exome Sequencing (WES), Trio WES, Clinical Exome (CES), Prenatal WES & WES + mtDNA across 9 regions & 350 Maharashtra localities.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Genetic Testing & Whole Exome Sequencing (WES) Hub | Henotic Diagnostics',
    description:
      'Explore 5 core WES/CES clinical pillars, comparison guides, and 9 regional macro-hubs with 24/7 cold-chain EDTA home pickup.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('genetic-testing').images,
      [{ url: HUB_HERO_IMAGE, width: 1200, height: 630, alt: 'Henotic Diagnostics Genetic Testing & WES Hub' }],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Genetic Testing & Whole Exome Sequencing (WES) Hub | Henotic Diagnostics',
    images: [HUB_HERO_IMAGE],
  },
};

export default function GeneticTestingHubPage() {
  const resolvedPillars = STATIC_WES_PAGES.map((raw) =>
    resolveWesPageTokens(raw, buildWesTokenResolver(STATIC_WES_PANELS, raw.featuredPanelCodes)),
  );
  const guide = STATIC_GENETIC_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildGeneticCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Genetic Testing & Whole Exome Sequencing Hub"
        subtitle="CAP/NABL-aligned Clinical Genomics across 20,000+ protein-coding genes, Trio WES, Clinical Exome (CES), Prenatal WES, and Mitochondrial DNA (mtDNA) — serving 9 regional macro-hubs and 350 Maharashtra localities."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Genetic Testing', url: '/services/genetic-testing' },
        ]}
        heroImageOverride={HUB_HERO_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="genetic-testing" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Summary */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Category Silo Overview · ISO 15189 &amp; ACMG Aligned
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Genetic Testing division delivers comprehensive germline, prenatal, and mitochondrial sequencing—anchored by{' '}
            <strong>Clinical Exome Sequencing (CES, ₹14,500)</strong>,{' '}
            <strong>Singleton Whole Exome Sequencing (₹40,000)</strong>,{' '}
            <strong>WES + Mitochondrial DNA &amp; CNV (₹60,000)</strong>, and{' '}
            <strong>Family Trio WES (₹85,000)</strong>—with 24/7 cold-chain EDTA home pickup and dual MD Molecular Genetics &amp; Pathology sign-off.
          </p>
        </section>

        {/* 5 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Dna className="w-7 h-7 text-purple-700" aria-hidden="true" />
              Core Whole Exome &amp; Clinical Exome Pillars (5)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated clinical landing pages engineered with unique protocols, ACMG criteria, and transparent pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resolvedPillars.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`/services/genetic-testing/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-purple-100 hover:border-purple-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-purple-100/80 via-pink-50/70 to-emerald-50/60 flex items-center justify-center p-4 relative">
                  <Image
                    src={pillar.cutoutImage}
                    alt={pillar.keyword}
                    width={320}
                    height={220}
                    sizes="(max-width: 640px) 220px, 260px"
                    quality={75}
                    className="max-h-36 w-auto object-contain drop-shadow-lg group-hover:scale-105 transition"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black">
                    {pillar.startingPriceLabel ?? `₹${formatWesINR(40000)}`}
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
                    Side-by-side 14-dimension matrix comparing ~6,000-gene CES, 20,000+ gene WES (Singleton / mtDNA / Trio), and 100% genome WGS by yield, TAT, and India pricing.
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
              Whole Exome Sequencing — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your region to browse all 350 Maharashtra localities with cold-chain EDTA pickup ETAs and PIN-matched partner hubs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WES_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`/services/genetic-testing/whole-exome-sequencing/${hub.slug}`}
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
                  Explore {hub.shortName} WES Hub <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Genetic Testing Services */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            Additional Genetic &amp; Molecular Diagnostics
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RELATED_GENETIC_TESTS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/40 p-4 transition"
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">{item.tag}</span>
                <p className="text-sm font-black text-slate-900 mt-0.5">{item.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-950">Genetic Testing &amp; WES FAQs</h2>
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
