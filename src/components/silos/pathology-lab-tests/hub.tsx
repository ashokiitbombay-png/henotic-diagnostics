/**
 * pathology-lab-tests silo — hub module (moved from src/app/services/pathology-lab-tests during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pathologySlug` / `locationSlug`.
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
  ALL_PATHOLOGY_SERVICES,
  PATHOLOGY_HERO_SERP_IMAGE,
  PATHOLOGY_MACRO_REGIONS,
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  STATIC_PATHOLOGY_GUIDES,
  STATIC_PATHOLOGY_PAGES,
  toAbsolutePathologyImageUrl,
} from '@/config/pathology-test';
import { buildPathologyCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(159,18,57,0.12) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(245,158,11,0.14) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(13,148,136,0.13) 0px, transparent 52%), linear-gradient(135deg, #fff1f2 0%, #f8fafc 38%, #f0fdfa 74%, #fffbeb 100%)';

const HUB_FAQS = [
  {
    question: 'How are all 24 Pathology & Lab Tests organized under this 4-level silo?',
    answer:
      'Henotic Diagnostics organizes all 24 pathology keywords into 11 non-cannibalizing clinical pillars: Blood Test (flagship uniting blood test, lab test, pathology test & home blood collection), CBC, Lipid Profile, Thyroid Test, Liver Function Test, Kidney Function Test, HbA1c & Diabetes, Vitamin D/B12 & Iron, Urine & Stool Microscopy, Hormone & Tumor Markers, and Fever & Infection Panels.',
  },
  {
    question: 'Is 24/7 home blood collection available for all Pathology & Lab Tests?',
    answer:
      'Yes. Certified phlebotomists perform sterile closed-vacutainer doorstep collection across Mumbai, Navi Mumbai, Thane, Pune, and Raigad with 2D LIMS barcode labeling and 2–8°C cold-chain transport. Walk-in testing is also available 24×7 across 126 verified centers.',
  },
  {
    question: 'How fast are routine blood tests and fever panels reported?',
    answer:
      'Acute fever panels (Dengue NS1/IgM, Malaria, Typhoid, CRP) return in 2–4 hours STAT. Routine blood tests (CBC, Sugar, HbA1c, Lipid, Thyroid, LFT, KFT, Urine) arrive in 4–8 hours the same day, dual-verified by MD Pathologists via WhatsApp PDF.',
  },
];

const CROSS_SILO_HUBS = [
  { name: 'Diagnostic Services Hub', href: '/services/diagnostic-services', tag: 'Center & Lab' },
  { name: 'Health Checkups & Screening', href: '/services/health-checkups', tag: 'Preventive' },
  { name: 'Allergy Testing & IgE Hub', href: '/services/allergy-testing', tag: '200+ Allergens' },
  { name: 'Ultrasound & Sonography Hub', href: '/services/ultrasound-sonography', tag: '34 USG Scans' },
  { name: 'Pregnancy & Fetal Medicine', href: '/services/pregnancy-fetal-medicine', tag: '30 OB Scans' },
  { name: "Women's Health & Fertility", href: '/services/womens-fertility', tag: 'AMH & Follicular' },
  { name: 'Doppler Studies & Vascular', href: '/services/doppler-studies', tag: '21 Dopplers' },
  { name: 'Liquid Biopsy NGS Hub', href: '/services/liquid-biopsy', tag: 'ctDNA Oncology' },
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Molecular DNA' },
];

const HERO_ABS = toAbsolutePathologyImageUrl(PATHOLOGY_HERO_SERP_IMAGE);

export const metadata: Metadata = {
  title: { absolute: 'Pathology & Lab Tests Hub — Blood Test & Home Pickup | Henotic' },
  description:
    'NABL, ISO 15189:2022 & CAP-aligned Pathology & Lab Tests hub: 11 clinical pillars uniting 24 blood, urine, stool, hormone & fever tests with 24/7 free home blood collection.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Pathology & Lab Tests Hub — Blood Test & Home Pickup | Henotic',
    description:
      'Explore 11 core Pathology & Lab Tests pillars, 24 test profiles, fasting comparison guide, and 9 regional Maharashtra macro-hubs across 349 localities.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('pathology-lab-tests').images,
      [
        {
          url: HERO_ABS,
          width: 1200,
          height: 675,
          alt: 'Henotic Diagnostics Automated Pathology & Lab Tests Hub',
          type: 'image/jpeg',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pathology & Lab Tests Hub — Blood Test & Home Pickup | Henotic',
    images: [HERO_ABS],
  },
};

export default function PathologyLabTestsHubPage() {
  const guide = STATIC_PATHOLOGY_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildPathologyCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Pathology & Lab Tests — NABL Blood Tests & 24/7 Home Collection"
        subtitle="ISO 15189:2022 automated clinical pathology uniting 11 non-cannibalizing pillars, 24 blood, urine, stool, hormone & fever profiles, 9 macro-hubs, and 349 Maharashtra localities — barcode LIMS & same-day MD reports."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Pathology & Lab Tests', url: PATHOLOGY_SILO_BASE_PATH },
        ]}
        heroImageOverride={PATHOLOGY_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="pathology-lab-tests" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#9f1239]">
            <Sparkles className="w-4 h-4 text-amber-600" aria-hidden="true" />
            Category Silo Overview · {ALL_PATHOLOGY_SERVICES.length} Automated Pathology &amp; Lab Tests
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; <strong>Sector 15, Kharghar</strong> automated lab and{' '}
            <strong>126 verified partner centers</strong> deliver routine Blood Tests from{' '}
            <strong>₹150</strong>, CBC, Lipid, Thyroid, LFT, KFT, NGSP-HPLC HbA1c, Vitamin D/B12 &amp;
            Iron, Urine &amp; Stool Microscopy, Hormone &amp; Tumor Markers, and STAT 2–4 hr Fever
            Panels — backed by Westgard Six-Sigma QC, 2–8°C cold-chain pickup, and dual-verified MD
            Pathologist reports.
          </p>
        </section>

        {/* 11 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <FlaskConical className="w-7 h-7 text-[#9f1239]" aria-hidden="true" />
              Core Pathology &amp; Lab Tests Clinical Pillars (11)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated non-cannibalizing clinical landing pages consolidating all 24 requested
              pathology keywords with vacutainer tube guides, fasting rules, and transparent tariffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_PATHOLOGY_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${PATHOLOGY_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-rose-100 hover:border-rose-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-[#881337] via-slate-900 to-teal-900 relative overflow-hidden">
                  <Image
                    src={pillar.primaryImage.url}
                    alt={pillar.primaryImage.alt}
                    width={640}
                    height={360}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950 text-white text-xs font-black">
                    {pillar.startingPriceLabel ?? 'From ₹180'}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-teal-700">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 text-lg font-black text-slate-950 group-hover:text-[#9f1239]">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {pillar.heroSubtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9f1239]">
                    Open Clinical Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}

            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-[#881337] via-[#9f1239] to-teal-900 text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between md:col-span-2 lg:col-span-1"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-amber-200">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    14-Dimension Pre-Analytical Guide
                  </span>
                  <h3 className="text-xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
                    Side-by-side matrix comparing Fasting Metabolic Panels, Non-Fasting Routine Blood
                    Tests, and Acute Fever Panels across prep, plain water, biotin pauses, tubes,
                    and report TAT.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-200 group-hover:translate-x-1 transition-transform">
                  Read Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-rose-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#9f1239]" aria-hidden="true" />
              Blood Test &amp; Home Collection — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore 24/7 doorstep cold-chain pickup, walk-in NABL labs, and PIN-matched partner
              center rate cards across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PATHOLOGY_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-rose-400 bg-slate-50 hover:bg-rose-50/70 px-4 py-3 text-center transition"
              >
                <span className="block text-sm font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[11px] text-teal-800 font-semibold mt-0.5">
                  {hub.coldChainEta}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Cross-Ecosystem Specialty Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-700" aria-hidden="true" />
            Explore Specialized 4-Level Diagnostic Silos
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CROSS_SILO_HUBS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 hover:border-rose-400 bg-slate-50 hover:bg-white p-3.5 transition"
              >
                <span className="block text-[10px] font-black uppercase text-[#9f1239]">
                  {item.tag}
                </span>
                <span className="block text-xs font-black text-slate-900 mt-1">{item.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
