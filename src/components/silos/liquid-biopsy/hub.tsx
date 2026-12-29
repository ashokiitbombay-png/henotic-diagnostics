/**
 * liquid-biopsy silo — hub module (moved from src/app/services/liquid-biopsy during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `liquidBiopsySlug` / `locationSlug`.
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
  LIQUID_BIOPSY_HERO_SERP_IMAGE,
  LIQUID_BIOPSY_MACRO_REGIONS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_GUIDES,
  STATIC_LIQUID_BIOPSY_PAGES,
  STATIC_LIQUID_BIOPSY_PANELS,
  buildLiquidBiopsyTokenResolver,
  formatLiquidBiopsyINR,
  resolveLiquidBiopsyPageTokens,
} from '@/config/liquid-biopsy';
import { buildLiquidBiopsyCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const HUB_FAQS = [
  {
    question: 'Which Liquid Biopsy NGS assays are offered under the Liquid Biopsy Hub?',
    answer:
      'Henotic Diagnostics organizes its precision oncology ctDNA testing into 5 non-cannibalizing clinical pillars backed by 3 transparent assays: Targeted 50+ Gene Liquid Biopsy NGS (₹45,000, 7–10 days), Ultra-Deep ctDNA MRD Surveillance (₹75,000, <0.01% VAF, 10–14 days), and the 500+ Gene Pan-Cancer Comprehensive Genomic Profiling CGP Panel (₹90,000, bTMB + MSI-High, 10–12 days).',
  },
  {
    question: 'Is 24/7 doorstep ambient cfDNA home blood collection included across Maharashtra?',
    answer:
      'Yes. Certified phlebotomists perform 24/7 doorstep 2 × 10 mL blood draws in validated Streck Cell-Free DNA BCT® or PAXgene® tubes maintained strictly at 18–25°C ambient temperature (never frozen, zero fasting required) across 9 regional macro-hubs and 349 canonical Maharashtra localities.',
  },
  {
    question: 'How do I choose between Targeted 50+, 500+ Gene CGP, and ctDNA MRD?',
    answer:
      'Choose Targeted 50+ Genes (₹45,000) for first-line driver profiling (EGFR, KRAS, ALK, ROS1, PIK3CA, ESR1), 500+ Gene CGP (₹90,000) for refractory, rare, or immunotherapy-eligible cancers needing bTMB and MSI-High, and ctDNA MRD (₹75,000) for post-surgery microscopic recurrence monitoring.',
  },
];

const RELATED_ONCOLOGY_LINKS = [
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Germline NGS' },
  { name: 'Whole Exome Sequencing', href: '/services/genetic-testing/whole-exome-sequencing', tag: '20,000+ Genes' },
  { name: 'Oncology PET-CT Scan', href: '/services/oncology-pet-ct', tag: 'Cancer Staging' },
  { name: 'Whole Body PET-CT', href: '/services/whole-body-pet-ct', tag: 'FDG Imaging' },
  { name: 'PSMA PET Scan', href: '/services/psma-pet-scan', tag: 'Prostate Cancer' },
  { name: 'CT Guided Biopsy', href: '/services/ct-guided-biopsy', tag: 'Tissue Reflex' },
  { name: 'Tumor Marker Test', href: '/services/pathology-lab-tests/hormone-tumor-marker-test', tag: 'Blood Biomarker' },
  { name: 'Genetic Counselling', href: '/services/genetic-counselling', tag: 'MD Support' },
];

export const metadata: Metadata = {
  title: { absolute: 'Liquid Biopsy NGS & ctDNA Oncology Hub | Henotic Diagnostics' },
  description:
    'CAP & NABL-aligned Liquid Biopsy NGS hub covering Targeted 50+ Genes (₹45,000), ctDNA MRD Surveillance (₹75,000), and 500+ Gene Pan-Cancer CGP (₹90,000) across 349 Maharashtra localities.',
  alternates: {
    canonical: CANONICAL,
    languages: {
      'en-IN': CANONICAL,
      'x-default': CANONICAL,
    },
  },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Liquid Biopsy NGS & ctDNA Oncology Hub | Henotic Diagnostics',
    description:
      'Explore 5 core Liquid Biopsy NGS clinical pillars, Liquid Biopsy vs Tissue Biopsy vs PCR guide, and 9 regional macro-hubs with 24/7 ambient Streck tube pickup.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('liquid-biopsy').images,
      [
        {
          url: LIQUID_BIOPSY_HERO_SERP_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Henotic Diagnostics Liquid Biopsy NGS & ctDNA Oncology Hub',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Liquid Biopsy NGS & ctDNA Oncology Hub | Henotic Diagnostics',
    images: [LIQUID_BIOPSY_HERO_SERP_IMAGE],
  },
  other: {
    thumbnail: LIQUID_BIOPSY_HERO_SERP_IMAGE,
  },
};

export default function LiquidBiopsyCategoryHubPage() {
  const resolvedPillars = STATIC_LIQUID_BIOPSY_PAGES.map((raw) =>
    resolveLiquidBiopsyPageTokens(
      raw,
      buildLiquidBiopsyTokenResolver(STATIC_LIQUID_BIOPSY_PANELS, raw.featuredPanelCodes),
    ),
  );
  const guide = STATIC_LIQUID_BIOPSY_GUIDES[0];

  return (
    <div
      id="liquid-biopsy-category-hub"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-purple-200 selection:text-purple-950 mt-[80px] pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(buildLiquidBiopsyCategoryHubSchema(HUB_FAQS)),
        }}
      />

      <ServiceHero
        title="Liquid Biopsy NGS & ctDNA Oncology Hub"
        subtitle="Non-invasive circulating tumor DNA (ctDNA) Next-Generation Sequencing from a 2 × 10 mL ambient blood draw — Targeted 50+ (₹45,000), ctDNA MRD (₹75,000) & 500+ Gene Pan-Cancer CGP (₹90,000)."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Liquid Biopsy', url: LIQUID_BIOPSY_SILO_BASE_PATH },
        ]}
        heroImageOverride={LIQUID_BIOPSY_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
        h1Id="service-hero-h1"
      />

      <SerpImageGalleryStrip category="liquid-biopsy" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-12 space-y-12 sm:space-y-16">
        {/* AEO Quick Answer */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-200 p-6 sm:p-8 shadow-sm space-y-2.5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Quick Clinical Summary
          </span>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
            Henotic Diagnostics offers CAP &amp; NABL-aligned Liquid Biopsy NGS across 5 dedicated clinical pillars: Targeted 50+ Genes (₹45,000 · 7–10 days), Ultra-Deep ctDNA MRD Surveillance (₹75,000 · &lt;0.01% VAF · 10–14 days), and 500+ Gene Pan-Cancer CGP with bTMB &amp; MSI-High (₹90,000 · 10–12 days)—all with 24/7 ambient Streck/PAXgene home blood collection across Maharashtra.
          </p>
        </section>

        {/* 5 Core Clinical Pillars Grid */}
        <section aria-labelledby="lb-pillars-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-700">
                <Dna className="w-4 h-4" aria-hidden="true" />
                5 Non-Cannibalizing Clinical Pillars
              </span>
              <h2 id="lb-pillars-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                Explore Liquid Biopsy NGS &amp; ctDNA Panels
              </h2>
            </div>
            <Link
              href="/api/schema/liquid-biopsy-catalog"
              prefetch={false}
              className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-2"
            >
              Machine-Readable JSON-LD Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resolvedPillars.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white/95 border border-purple-100 hover:border-purple-300 shadow-sm hover:shadow-xl transition overflow-hidden flex flex-col"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <Image
                    src={pillar.primaryImage.url}
                    alt={pillar.primaryImage.alt}
                    width={640}
                    height={360}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[11px] font-black text-purple-900 shadow">
                    {pillar.priceLabel || 'From ₹45,000'}
                  </span>
                  {pillar.isPrimaryPillar && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-purple-700 text-white text-[10px] font-black uppercase tracking-wider shadow">
                      Primary Pillar
                    </span>
                  )}
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1 gap-2.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
                    {pillar.heroBadge || pillar.tatLabel}
                  </span>
                  <h3 className="text-lg font-black text-slate-950 group-hover:text-purple-800 leading-snug">
                    {pillar.keyword}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {pillar.hubSummary || pillar.heroSubtitle}
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold">
                    <span className="text-slate-500">TAT: {pillar.tatLabel || '7–14 Days'}</span>
                    <span className="inline-flex items-center gap-1 text-purple-700 group-hover:translate-x-0.5 transition">
                      View Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3 Transparent Panel Tariffs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Transparent All-Inclusive Liquid Biopsy Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STATIC_LIQUID_BIOPSY_PANELS.map((panel) => (
              <div
                key={panel.code}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-purple-800">
                    {panel.code}
                  </span>
                  <span className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {panel.discountBadge}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-950">{panel.title}</h3>
                <p className="text-xs text-slate-600 flex-1">{panel.totalTestsCount} · {panel.tat}</p>
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="text-2xl font-black text-slate-950">
                    ₹{formatLiquidBiopsyINR(panel.offerPrice)}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{formatLiquidBiopsyINR(panel.mrp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Guide Banner */}
        {guide && (
          <section className="rounded-[2rem] bg-gradient-to-r from-indigo-900 via-purple-900 to-fuchsia-900 text-white p-6 sm:p-10 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-200">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Clinical Comparison Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">{guide.h1}</h2>
              <p className="text-sm text-purple-100 leading-relaxed">{guide.heroSubtitle}</p>
            </div>
            <Link
              prefetch={false}
              href={`/guides/${guide.slug}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white text-purple-950 px-6 py-3.5 text-sm font-black hover:bg-purple-50 transition shadow-lg"
            >
              Read 14-Row Comparison
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        )}

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-pink-700">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              24/7 Ambient cfDNA Pickup Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Liquid Biopsy NGS — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your region to browse verified PIN-matched partner hubs and doorstep ambient Streck/PAXgene pickup ETAs across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {LIQUID_BIOPSY_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${hub.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 p-4 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-slate-950 group-hover:text-purple-900">
                    Liquid Biopsy NGS in {hub.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-700 shrink-0" aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-600 mt-1">
                  ETA: {hub.coldChainEta} · {hub.dispatchHubLocality}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Oncology Services */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" aria-hidden="true" />
            Complementary Oncology &amp; Genomic Diagnostics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {RELATED_ONCOLOGY_LINKS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/50 p-3.5 transition"
              >
                <span className="block text-[10px] font-black uppercase tracking-wider text-purple-700">
                  {item.tag}
                </span>
                <span className="block text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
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
