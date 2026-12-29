/**
 * allergy-testing silo — hub module (moved from src/app/services/allergy-testing during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `allergyTestSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, FlaskConical, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_MACRO_REGIONS,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_GUIDES,
  STATIC_ALLERGY_PAGES,
  STATIC_ALLERGY_PANELS,
  buildAllergyTokenResolver,
  formatAllergyINR,
  resolveAllergyPageTokens,
} from '@/config/allergy-test';
import { buildAllergyCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${ALLERGY_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const HUB_FAQS = [
  {
    question: 'Which allergy blood tests are offered under the Henotic Diagnostics Allergy Testing Hub?',
    answer:
      'Henotic Diagnostics offers 5 core non-cannibalizing allergy pillars: Allergy Blood Test (Specific IgE, from ₹7,500), Comprehensive Allergy Panel (200+ allergens, ₹12,500), Food Allergy Test (60+ Veg & 65+ Non-Veg panels, ₹7,500), Drug Allergy Test (40+ medicines, ₹7,500), and Respiratory & Inhalant Allergy Test (dust mites, pollens, molds & pet dander).',
  },
  {
    question: 'Where is free home blood collection available for Specific IgE Allergy Testing?',
    answer:
      'We serve 9 regional macro-hubs and 349 Maharashtra localities across Navi Mumbai, South Mumbai, Central Suburbs, Western Suburbs, Eastern Suburbs, Thane, Pune, and Raigad with free doorstep SST gel serum phlebotomy and barcoded lab transit.',
  },
  {
    question: 'Do I need to fast or pause antihistamines before an Allergy Blood Test?',
    answer:
      'No. Quantitative Specific IgE blood tests are unaffected by cetirizine, montelukast, nasal sprays, or asthma inhalers, and require no fasting—unlike traditional forearm skin prick tests.',
  },
];

const RELATED_PATHOLOGY_TESTS = [
  { name: 'CBC with AEC / Eosinophils', href: '/services/pathology-lab-tests/cbc-test', tag: 'Baseline Blood' },
  { name: 'Complete Blood Tests', href: '/services/pathology-lab-tests/blood-test', tag: 'Pathology' },
  { name: 'Full Body Health Checkup', href: '/services/health-checkups/full-body-checkup', tag: 'Preventive' },
  { name: 'Thyroid Profile (T3/T4/TSH)', href: '/services/pathology-lab-tests/thyroid-test', tag: 'Endocrine' },
  { name: 'Vitamin D (25-OH)', href: '/services/pathology-lab-tests/vitamin-d-b12-iron-profile', tag: 'Immunity' },
  { name: 'Vitamin B12 Test', href: '/services/pathology-lab-tests/vitamin-d-b12-iron-profile', tag: 'Wellness' },
  { name: 'Gut Microbiome Sequencing', href: '/services/gut-microbiome-test', tag: 'Gut & Skin' },
  { name: 'Home Blood Collection', href: '/services/pathology-lab-tests/blood-test', tag: '24/7 Doorstep' },
];

export const metadata: Metadata = {
  title: { absolute: 'Allergy Testing & Specific IgE Blood Panels Hub | Henotic Diagnostics' },
  description:
    'NABL-aligned Allergy Testing hub covering Allergy Blood Test (Specific IgE), 200+ Comprehensive Panel, Food (Veg/Non-Veg), Drug & Respiratory allergy panels across 9 regions & 349 localities.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Allergy Testing & Specific IgE Blood Panels Hub | Henotic Diagnostics',
    description:
      'Explore 5 core Allergy Testing clinical pillars, Specific IgE vs Skin Prick guide, and 9 regional macro-hubs with free doorstep serum pickup.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('allergy-testing').images,
      [{ url: ALLERGY_HERO_SERP_IMAGE, width: 1200, height: 630, alt: 'Henotic Diagnostics Allergy Testing & Specific IgE Hub' }],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Allergy Testing & Specific IgE Blood Panels Hub | Henotic Diagnostics',
    images: [ALLERGY_HERO_SERP_IMAGE],
  },
};

export default function AllergyTestingHubPage() {
  const resolvedPillars = STATIC_ALLERGY_PAGES.map((raw) =>
    resolveAllergyPageTokens(raw, buildAllergyTokenResolver(STATIC_ALLERGY_PANELS, raw.featuredPanelCodes)),
  );
  const guide = STATIC_ALLERGY_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildAllergyCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Allergy Testing & Specific IgE Blood Panels Hub"
        subtitle="NABL-aligned in-vitro Specific IgE immunology covering 200+ food, respiratory, dust, mold, pollen, and drug triggers — serving 9 regional macro-hubs and 349 Maharashtra localities with zero skin pricks."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Allergy Testing', url: ALLERGY_SILO_BASE_PATH },
        ]}
        heroImageOverride={ALLERGY_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="allergy-testing" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Summary */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Category Silo Overview · ISO 15189 Specific IgE Immunoassay
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Allergy Testing division delivers safe, quantitative blood-based allergy diagnostics—anchored by{' '}
            <strong>Food Allergy Vegetarian &amp; Non-Veg Panels (₹7,500)</strong>,{' '}
            <strong>Drug &amp; Antibiotic Allergy Panel (₹7,500)</strong>, and our flagship{' '}
            <strong>200+ Comprehensive Allergy Panel (₹12,500)</strong>—with free doorstep serum pickup, no fasting or antihistamine pause, and MD Pathologist Class 0–6 reports in 24–72 hours.
          </p>
        </section>

        {/* 5 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <FlaskConical className="w-7 h-7 text-purple-700" aria-hidden="true" />
              Core Allergy Testing &amp; Specific IgE Pillars (5)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated clinical landing pages engineered with zero keyword cannibalization, Class 0–6 scoring, and transparent pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resolvedPillars.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${ALLERGY_SILO_BASE_PATH}/${pillar.slug}`}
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
                    {pillar.startingPriceLabel ?? `₹${formatAllergyINR(7500)}`}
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
                    Side-by-side 14-dimension matrix comparing quantitative Specific IgE blood tests, Skin Prick Tests (SPT), and baseline Total Serum IgE by safety, antihistamine rules, and India pricing.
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
              Allergy Blood Test — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your region to browse all 349 canonical Maharashtra localities with free doorstep serum pickup ETAs and PIN-matched partner hubs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALLERGY_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${hub.slug}`}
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
                  Explore {hub.shortName} Allergy Hub <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Pathology & Immunology Tests */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            Related Pathology &amp; Immunology Tests
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RELATED_PATHOLOGY_TESTS.map((item) => (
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
          <h2 className="text-2xl font-black text-slate-950">Allergy Testing &amp; Specific IgE FAQs</h2>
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
