/**
 * bone-health silo — hub module (moved from src/app/services/bone-health during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `dexaScanSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Bone, BookOpen, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  DEXA_HERO_SERP_IMAGE,
  DEXA_MACRO_REGIONS,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  STATIC_DEXA_GUIDES,
  STATIC_DEXA_PAGES,
  STATIC_DEXA_PANELS,
  buildDexaTokenResolver,
  formatDexaINR,
  resolveDexaPageTokens,
} from '@/config/dexa-scan';
import { buildDexaCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${DEXA_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const HUB_FAQS = [
  {
    question: 'Which DEXA Bone Scan packages are offered under the Bone Health & DEXA Hub?',
    answer:
      'Henotic Diagnostics offers 5 canonical non-cannibalizing clinical pillars backed by 3 transparent in-center open-table DXA packages: Single-Site BMD DEXA Scan (₹4,500), 3 Body Parts Lumbar Spine, Dual Hip & Forearm DEXA with FRAX® (₹4,950), and Whole Body DEXA with Body Fat %, Visceral Fat (VAT) & Lean Muscle Mass (₹6,000).',
  },
  {
    question: 'Is a DEXA scan performed at home or in-center across Maharashtra?',
    answer:
      'DEXA Bone Densitometry requires a stationary, AERB-calibrated Dual-Energy X-Ray Absorptiometry scanner and is performed strictly in-center across 9 regional macro-hubs and 349 canonical Maharashtra localities. Each visit takes only 10–15 minutes with zero fasting, ultra-low radiation (less than a chest X-ray), and same-day MD Radiologist PDFs.',
  },
  {
    question: 'How should I prepare for a BMD DEXA scan?',
    answer:
      'No fasting is required—eat and drink normally. Pause oral calcium supplements or calcium-containing multivitamins for 24 hours prior, wear loose metal-free clothing, and disclose recent barium/IV contrast CT scans (within 7–10 days), implants, or pregnancy.',
  },
];

const RELATED_BONE_TESTS = [
  { name: 'Vitamin D (25-OH) Test', href: '/services/pathology-lab-tests/vitamin-d-b12-iron-profile', tag: 'Bone Biomarker' },
  { name: 'Calcium Serum Test', href: '/services/pathology-lab-tests/blood-test', tag: 'Mineral Panel' },
  { name: 'MRI Spine Scan', href: '/services/mri-spine', tag: '3T Imaging' },
  { name: 'Lumbar Spine MRI', href: '/services/lumbar-spine-mri', tag: 'Vertebral Eval' },
  { name: 'Senior Citizen Health Checkup', href: '/services/health-checkups/senior-citizen-health-checkup', tag: 'Preventive Care' },
  { name: 'Women Health Checkup', href: '/services/health-checkups/women-health-checkup', tag: 'Post-Menopause' },
  { name: 'Full Body Health Checkup', href: '/services/health-checkups/full-body-checkup', tag: 'Comprehensive' },
  { name: 'Nuclear Bone Scan (Tc-99m)', href: '/services/bone-scan', tag: 'Nuclear Medicine' },
];

export const metadata: Metadata = {
  title: { absolute: 'Bone Health & DEXA Scan Hub | Henotic Diagnostics' },
  description:
    'NABL & AERB-aligned Bone Health & DEXA Scan hub covering Single-Site BMD (₹4,500), 3-Site Lumbar Spine/Hip/Forearm (₹4,950), Osteoporosis Screening & Whole Body Fat/VAT DEXA (₹6,000) across 349 localities.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Bone Health & DEXA Scan Hub | Henotic Diagnostics',
    description:
      'Explore 5 core Bone Health & DEXA clinical pillars, Nuclear Bone Scan vs QCT guide, and 9 regional macro-hubs with open-table in-center scanner access.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('bone-health').images,
      [
        {
          url: DEXA_HERO_SERP_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Henotic Diagnostics Bone Health & DEXA Scan Hub',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bone Health & DEXA Scan Hub | Henotic Diagnostics',
    images: [DEXA_HERO_SERP_IMAGE],
  },
};

export default function BoneHealthHubPage() {
  const resolvedPillars = STATIC_DEXA_PAGES.map((raw) =>
    resolveDexaPageTokens(raw, buildDexaTokenResolver(STATIC_DEXA_PANELS, raw.featuredPanelCodes)),
  );
  const guide = STATIC_DEXA_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildDexaCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Bone Health & DEXA Scan Hub"
        subtitle="NABL & AERB-aligned in-center open-table Dual-Energy X-Ray Absorptiometry (DXA) — serving 9 regional macro-hubs and 349 Maharashtra localities with same-day MD Radiologist reports."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Bone Health & DEXA', url: DEXA_SILO_BASE_PATH },
        ]}
        heroImageOverride={DEXA_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="bone-health" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Summary */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Category Silo Overview · In-Center Open-Table Dual-Energy X-Ray (DXA)
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Bone Health &amp; DEXA division delivers painless, ultra-low-dose in-center densitometry—anchored by{' '}
            <strong>Single-Site BMD (₹4,500)</strong>,{' '}
            <strong>3 Body Parts Lumbar Spine, Dual Hip &amp; Forearm + FRAX® (₹4,950)</strong>, and{' '}
            <strong>Whole Body DEXA with Body Fat %, Visceral Fat (VAT) &amp; Sarcopenia Index (₹6,000)</strong>—with zero fasting, open padded tables, and same-day MD Radiologist PDFs.
          </p>
        </section>

        {/* 5 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Bone className="w-7 h-7 text-purple-700" aria-hidden="true" />
              Core Bone Health &amp; DEXA Scan Pillars (5)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated clinical landing pages engineered with zero keyword cannibalization, WHO T-Score interpretation, and transparent tariffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resolvedPillars.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${DEXA_SILO_BASE_PATH}/${pillar.slug}`}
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
                    {pillar.startingPriceLabel ?? `₹${formatDexaINR(4500)}`}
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
                    Side-by-side 14-dimension matrix comparing open-table DEXA Bone Densitometry, intravenous Nuclear Tc-99m Bone Scintigraphy, and Quantitative CT / Heel QUS.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-300 group-hover:translate-x-1 transition-transform">
                  Read Full Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* Transparent Tariff Strip */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Transparent In-Center DEXA Packages (3)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              All-inclusive pricing with zero hidden fees, open padded table, no fasting, and same-day MD Radiologist signed PDF.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STATIC_DEXA_PANELS.map((panel) => (
              <Link
                prefetch={false}
                key={panel.code}
                href={`${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}#panel-${panel.id}`}
                className="rounded-2xl border border-slate-200 hover:border-purple-300 bg-slate-50/70 hover:bg-purple-50/40 p-5 flex flex-col gap-2 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-100 text-purple-900">
                    {panel.topPillLabel}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
                    {panel.discountBadge}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-950">{panel.title}</h3>
                <p className="text-xs text-slate-600 flex-1">{panel.totalTestsCount}</p>
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="text-2xl font-black text-slate-950">₹{formatDexaINR(panel.offerPrice)}</span>
                  <span className="text-xs line-through text-slate-400 font-bold">MRP ₹{formatDexaINR(panel.mrp)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-pink-600" aria-hidden="true" />
              DEXA Bone Scan — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your region to browse all 349 canonical Maharashtra localities with nearest verified in-center DEXA scanner hubs, Haversine distance, and PIN-matched partner rate cards.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEXA_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${hub.slug}`}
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
                  Explore {hub.shortName} DEXA Hub <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Bone & Preventive Diagnostics */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            Related Bone Health &amp; Preventive Diagnostics
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RELATED_BONE_TESTS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/40 p-4 transition"
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 flex items-center gap-1">
                  <Bone className="w-3 h-3" aria-hidden="true" />
                  {item.tag}
                </span>
                <p className="text-sm font-black text-slate-900 mt-0.5">{item.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-950">Bone Health &amp; DEXA Scan FAQs</h2>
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
