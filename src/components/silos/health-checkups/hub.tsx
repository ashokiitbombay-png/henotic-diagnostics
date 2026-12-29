/**
 * health-checkups silo — hub module (moved from src/app/services/health-checkups during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `healthCheckupSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, HeartPulse, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  HEALTH_CHECKUP_HERO_SERP_IMAGE,
  HEALTH_CHECKUP_MACRO_REGIONS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  STATIC_HEALTH_CHECKUP_GUIDES,
  STATIC_HEALTH_CHECKUP_PAGES,
  STATIC_HEALTH_PACKAGES,
  buildTokenResolver,
  formatINR,
  resolvePageTokens,
} from '@/config/health-checkup';
import { buildHealthCheckupCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const FEATURED_PACKAGE_CODES = new Set(['CHP-85', 'SNR-100', 'PREM-RAD', 'W-ADV-98', 'M-ADV-98', 'HD-WEL-3.2']);

const HUB_FAQS = [
  {
    question: 'Which preventive health checkup packages are offered under the Health Checkups Hub?',
    answer:
      'Henotic Diagnostics organizes preventive screening into 9 non-cannibalizing clinical pillars backed by 17 transparent packages: Full Body Checkup (85 tests, ₹2,500), Senior Citizen / Women & Men Advanced (98–100 tests, ₹3,800), Executive Wellness 3.2 (110 tests, ₹4,800), and Master Health Checkup with ECG, 2D Echo, Chest X-Ray & USG Whole Abdomen (₹9,999).',
  },
  {
    question: 'Is free 24/7 home blood and urine sample collection included across Maharashtra?',
    answer:
      'Yes. Certified phlebotomists perform free 24/7 doorstep fasting blood and urine collection across 9 regional macro-hubs and 349 canonical Maharashtra localities in Navi Mumbai, Mumbai, Thane, Pune, and Raigad. Imaging components (ECG, 2D Echo, X-Ray, USG) are completed at our diagnostic centre.',
  },
  {
    question: 'How fast are digital reports delivered and are they MD-verified?',
    answer:
      'Routine pathology profiles (CBC, HbA1c, Lipid, LFT, KFT, Thyroid, Vitamin D & B12) are processed on automated NABL-aligned analysers and delivered as MD pathologist-verified digital PDFs within 8–12 hours of sample pickup.',
  },
];

const RELATED_DIAGNOSTIC_LINKS = [
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Germline NGS' },
  { name: 'Allergy Testing Hub', href: '/services/allergy-testing', tag: 'Specific IgE' },
  { name: 'Bone Health & DEXA Hub', href: '/services/bone-health', tag: 'BMD & Body Fat' },
  { name: 'NIPT & Prenatal Hub', href: '/services/prenatal-testing', tag: 'cfDNA Screening' },
  { name: 'Liquid Biopsy NGS Hub', href: '/services/liquid-biopsy', tag: 'Oncology ctDNA' },
  { name: '2D Echo Test', href: '/services/2d-echo', tag: 'Cardiac Imaging' },
  { name: 'ECG Test', href: '/services/ecg', tag: 'Heart Rhythm' },
  { name: 'USG Whole Abdomen', href: '/services/ultrasound-abdomen', tag: 'Abdominal Scan' },
];

export const metadata: Metadata = {
  title: { absolute: 'Health Checkups & Preventive Screening Hub | Henotic Diagnostics' },
  description:
    'NABL-aligned Health Checkups hub featuring 9 clinical pillars & 17 full body, master, women, men, senior, corporate, heart, diabetes & cancer screening packages from ₹2,500 across 349 Maharashtra localities.',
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
    title: 'Health Checkups & Preventive Screening Hub | Henotic Diagnostics',
    description:
      'Explore 9 core preventive health checkup pillars, Full Body vs Master vs Executive comparison guide, and 9 regional macro-hubs with free 24/7 home pickup.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('health-checkups').images,
      [
        {
          url: HEALTH_CHECKUP_HERO_SERP_IMAGE,
          width: 1536,
          height: 1024,
          alt: 'Henotic Diagnostics Health Checkups & Preventive Screening Hub',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Health Checkups & Preventive Screening Hub | Henotic Diagnostics',
    images: [HEALTH_CHECKUP_HERO_SERP_IMAGE],
  },
  other: {
    thumbnail: HEALTH_CHECKUP_HERO_SERP_IMAGE,
  },
};

export default function HealthCheckupsCategoryHubPage() {
  const resolvedPillars = STATIC_HEALTH_CHECKUP_PAGES.map((raw) =>
    resolvePageTokens(raw, buildTokenResolver(STATIC_HEALTH_PACKAGES, raw.featuredPackageCodes)),
  );
  const featuredPackages = STATIC_HEALTH_PACKAGES.filter((p) => FEATURED_PACKAGE_CODES.has(p.code));
  const showcasePackages = featuredPackages.length ? featuredPackages : STATIC_HEALTH_PACKAGES.slice(0, 6);
  const guide = STATIC_HEALTH_CHECKUP_GUIDES[0];

  return (
    <div
      id="health-checkups-category-hub"
      className="min-h-screen text-slate-900 font-sans antialiased selection:bg-purple-200 selection:text-purple-950 mt-[80px] pb-16 overflow-x-hidden w-full"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(buildHealthCheckupCategoryHubSchema(HUB_FAQS)),
        }}
      />

      <ServiceHero
        title="Health Checkups & Preventive Screening Hub"
        subtitle="NABL-aligned 72–110 parameter Full Body, Master, Women, Men, Senior, Corporate, Cardiac, Diabetes & Cancer Screening packages with free 24/7 home blood collection across Maharashtra."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Health Checkups', url: HEALTH_CHECKUP_SILO_BASE_PATH },
        ]}
        heroImageOverride={HEALTH_CHECKUP_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
        h1Id="service-hero-h1"
      />

      <SerpImageGalleryStrip category="health-checkups" canonicalUrl={CANONICAL} />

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
            Henotic Diagnostics offers 17 transparent preventive health checkup packages organized across 9 focused clinical pillars: Full Body Checkup (85 tests · ₹2,500), Women/Men Advanced &amp; Senior Citizen Profiles (98–100 tests · ₹3,800), Executive Wellness 3.2 (110 tests · ₹4,800), and Master Health Checkup with ECG, 2D Echo, Chest X-Ray &amp; USG Whole Abdomen (₹9,999) — with free 24/7 home pickup and MD-verified reports in 8–12 hours.
          </p>
        </section>

        {/* 9 Core Clinical Pillars Grid */}
        <section aria-labelledby="hc-pillars-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-700">
                <HeartPulse className="w-4 h-4" aria-hidden="true" />
                9 Non-Cannibalizing Clinical Pillars
              </span>
              <h2 id="hc-pillars-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                Explore Preventive Health Checkup &amp; Screening Pillars
              </h2>
            </div>
            <Link
              href="/api/schema/health-checkups-catalog"
              prefetch={false}
              className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-2"
            >
              Machine-Readable JSON-LD Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resolvedPillars.map((pillar) => {
              const isPrimary = pillar.slug === PRIMARY_HEALTH_CHECKUP_SLUG;
              return (
                <Link
                  prefetch={false}
                  key={pillar.slug}
                  href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${pillar.slug}`}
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
                      {pillar.priceLabel || 'From ₹2,500'}
                    </span>
                    {isPrimary && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-purple-700 text-white text-[10px] font-black uppercase tracking-wider shadow">
                        Primary Pillar
                      </span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1 gap-2.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
                      {pillar.heroBadge || pillar.eyebrow}
                    </span>
                    <h3 className="text-lg font-black text-slate-950 group-hover:text-purple-800 leading-snug">
                      {pillar.keyword}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                      {pillar.heroSubtitle || pillar.intro}
                    </p>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold">
                      <span className="text-slate-500">TAT: 8–12 Hrs</span>
                      <span className="inline-flex items-center gap-1 text-purple-700 group-hover:translate-x-0.5 transition">
                        View Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Signature Package Tariffs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Signature Preventive Health Checkup Tariffs
            </h2>
            <Link
              prefetch={false}
              href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}#packages`}
              className="text-xs font-black text-purple-700 hover:text-purple-900 underline underline-offset-2"
            >
              Compare All {STATIC_HEALTH_PACKAGES.length} Packages →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {showcasePackages.map((pkg) => (
              <div
                key={pkg.code}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-purple-800">
                    {pkg.code}
                  </span>
                  <span className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {pkg.discount}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-950">{pkg.title}</h3>
                <p className="text-xs text-slate-600 flex-1">
                  {pkg.totalTests} Tests · {pkg.subtitle}
                </p>
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="text-2xl font-black text-slate-950">
                    ₹{formatINR(pkg.offerPrice)}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{formatINR(pkg.mrp)}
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
              24/7 Fasting Home Pickup Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Full Body Checkup — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your region to browse verified PIN-matched partner hubs and doorstep fasting blood &amp; urine pickup ETAs across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {HEALTH_CHECKUP_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${hub.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 p-4 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-slate-950 group-hover:text-purple-900">
                    Full Body Checkup in {hub.name}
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

        {/* Related Diagnostic Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" aria-hidden="true" />
            Complementary Preventive &amp; Specialty Diagnostics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {RELATED_DIAGNOSTIC_LINKS.map((item) => (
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
