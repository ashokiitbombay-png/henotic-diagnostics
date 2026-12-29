/**
 * womens-fertility silo — hub module (moved from src/app/services/womens-fertility during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `fertilitySlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, HeartHandshake, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  ALL_FERTILITY_SERVICES,
  CROSS_ECOSYSTEM_HUBS,
  FERTILITY_HERO_SERP_IMAGE,
  FERTILITY_MACRO_REGIONS,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  STATIC_FERTILITY_GUIDES,
  STATIC_FERTILITY_PAGES,
  toAbsoluteFertilityImageUrl,
} from '@/config/womens-fertility';
import { buildFertilityCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${FERTILITY_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(17,94,89,0.09) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(194,65,12,0.07) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(153,246,228,0.14) 0px, transparent 52%), linear-gradient(135deg, #faf9f5 0%, #f0fdfa 46%, #faf9f5 100%)';

const HUB_FAQS = [
  {
    question: "How are all 11 Women's Health & Fertility services organized under this 4-level silo?",
    answer:
      'Henotic Diagnostics organizes all 11 fertility & gynecology keywords into 6 non-cannibalizing clinical pillars: Follicular Study (with Ovulation Study, Ovulation Monitoring & Fertility Monitoring), Fertility Scan (with Fertility Assessment & Pelvic Scan For Fertility), Gynecology Ultrasound, Reproductive Health Screening, Digital HSG Test, and radiation-free SSG Test.',
  },
  {
    question: 'Is a female radiologist guaranteed for every fertility and pelvic scan?',
    answer:
      "Yes. 100% of our private Women's Health & Fertility sanctuary — TVS follicular tracking, AFC ovarian reserve scans, Gynecology Ultrasound, HSG, and SSG — is led by female staff and senior MD Radiologist Dr. Prathibha Patil (30+ yrs).",
  },
  {
    question: 'Is home collection available for Follicular Study, HSG, or SSG?',
    answer:
      'No. TVS follicular tracking, pelvic ultrasound, Digital HSG fluoroscopy, and sterile SSG saline patency require calibrated in-center female-led suites. Blood hormone draws (AMH, LH, FSH, Progesterone, Thyroid) can be bundled in the same morning visit.',
  },
];

const HERO_ABS = toAbsoluteFertilityImageUrl(FERTILITY_HERO_SERP_IMAGE);

export const metadata: Metadata = {
  title: { absolute: "Women's Health & Fertility Services — Follicular, HSG & SSG | Henotic" },
  description:
    "100% female-led, PCPNDT & AERB-compliant Women's Health & Fertility hub: 6 clinical pillars uniting 11 Follicular Study, Ovulation Monitoring, Fertility Scan, Gynecology USG, HSG & SSG services.",
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: "Women's Health & Fertility Services | Follicular Study, HSG & SSG",
    description:
      'Explore 6 female-led fertility pillars, 4 curated cycle & wellness packages (₹2,499–₹9,500), Follicular Study vs HSG vs SSG guide, and 9 regional Maharashtra macro-hubs.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('womens-fertility').images,
      [
        {
          url: HERO_ABS,
          width: 1200,
          height: 675,
          alt: "Henotic Diagnostics Female-Led Women's Health & Fertility Sanctuary",
          type: 'image/jpeg',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: "Women's Health & Fertility Services | Henotic Diagnostics",
    images: [HERO_ABS],
  },
};

export default function WomensFertilityHubPage() {
  const guide = STATIC_FERTILITY_GUIDES[0];

  return (
    <div
      className="min-h-screen text-[#13221c] font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildFertilityCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Women's Health & Fertility — Follicular Study, Scans, HSG & SSG"
        subtitle="Female-led botanical diagnostic sanctuary uniting 6 non-cannibalizing pillars, 11 reproductive services, PCPNDT & AERB governance, 9 macro-hubs, and 349 Maharashtra localities — strictly in-center privacy."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: "Women's Health & Fertility", url: FERTILITY_SILO_BASE_PATH },
        ]}
        heroImageOverride={FERTILITY_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="womens-fertility" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#115e59]">
            <Sparkles className="w-4 h-4" />
            4-Level Physical Silo · 6 Pillars · {ALL_FERTILITY_SERVICES.length} Consolidated Services
          </span>
          <p className="text-sm sm:text-base text-[#13221c] leading-relaxed font-medium">
            Henotic Diagnostics&apos; Women&apos;s Health &amp; Fertility wing pairs serene 100% female-staffed ultrasound and fluoroscopy suites with an automated CLIA reproductive hormone laboratory under one roof. Explore serial Follicular &amp; Ovulation Monitoring (from ₹2,499/cycle), Baseline AFC Fertility Scans, Gynecology Ultrasound, Reproductive Health Screening, Digital HSG, and radiation-free SSG tubal patency.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#4b5c54] pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0fdfa] border border-[#99f6e4] text-[#115e59]">
              <HeartHandshake className="w-3.5 h-3.5" /> Female MD Led (Dr. Prathibha Patil)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#c2410c]">
              <ShieldCheck className="w-3.5 h-3.5" /> PCPNDT &amp; AERB Compliant · Day 7–10 HSG/SSG
            </span>
          </div>
        </section>

        {/* 6 Canonical Pillars Grid */}
        <section className="space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
              Zero Cannibalization Architecture
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#13221c]">
              6 Core Women&apos;s Health &amp; Fertility Pillars
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_FERTILITY_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${FERTILITY_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-3xl bg-white border border-[#dde4da] hover:border-[#115e59] overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#dde4da]">
                  <Image
                    src={pillar.primaryImage.url}
                    alt={pillar.primaryImage.alt}
                    width={640}
                    height={360}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#115e59]">
                        {pillar.startingPriceLabel}
                      </span>
                      {pillar.slug === PRIMARY_FERTILITY_SLUG && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-orange-50 text-[#c2410c] border border-orange-200">
                          9 Hubs · 349 Cities
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-black text-[#13221c] group-hover:text-[#115e59]">
                      {pillar.keyword}
                    </h3>
                    <p className="text-xs text-[#4b5c54] leading-relaxed line-clamp-3">
                      {pillar.metaDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#c2410c] pt-2 border-t border-[#f2f5f0]">
                    Explore Pillar <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Comparison Guide Banner */}
        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="block rounded-[2rem] bg-gradient-to-r from-[#0f241e] via-[#115e59] to-[#c2410c] text-white p-6 sm:p-8 shadow-md hover:shadow-xl transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#99f6e4]">
                  <BookOpen className="w-4 h-4" /> Editorial Clinical Comparison Guide
                </span>
                <h2 className="text-xl sm:text-2xl font-black">{guide.h1}</h2>
                <p className="text-xs sm:text-sm text-teal-50/90 max-w-2xl">{guide.heroSubtitle}</p>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#115e59] text-xs font-black shrink-0">
                Read 14-Row Guide <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        )}

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#c2410c]" />
            <h2 className="text-xl sm:text-2xl font-black text-[#13221c]">
              Follicular Study &amp; Fertility Scans Across 9 Regional Macro-Hubs
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FERTILITY_MACRO_REGIONS.map((r) => (
              <Link
                prefetch={false}
                key={r.slug}
                href={`${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${r.slug}`}
                className="rounded-xl border border-[#dde4da] hover:border-[#115e59] bg-[#faf9f5] hover:bg-[#f0fdfa] p-4 transition flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-[#13221c]">Follicular Study in {r.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#115e59] shrink-0" />
                </div>
                <span className="text-[11px] font-bold text-[#115e59]">{r.coldChainEta}</span>
                <span className="text-[11px] text-[#4b5c54]">{r.dispatchHubLocality}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Connected Hubs */}
        <section className="rounded-[2rem] bg-white border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-[#13221c]">
            Connected Women&apos;s Health &amp; Diagnostic Hubs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CROSS_ECOSYSTEM_HUBS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.href}
                href={hub.href}
                className="rounded-xl border border-[#dde4da] hover:border-[#115e59] bg-[#faf9f5] hover:bg-[#f0fdfa] p-3.5 transition flex flex-col gap-1"
              >
                <span className="text-xs font-black text-[#115e59]">{hub.label}</span>
                <span className="text-[11px] text-[#4b5c54] leading-snug">{hub.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-[#13221c]">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {HUB_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-xl bg-[#faf9f5] border border-[#dde4da] p-4 space-y-1">
                <h3 className="text-sm font-black text-[#13221c]">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#4b5c54] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
