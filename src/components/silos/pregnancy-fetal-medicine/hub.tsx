/**
 * pregnancy-fetal-medicine silo — hub module (moved from src/app/services/pregnancy-fetal-medicine during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pregnancySlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Baby, BookOpen, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  ALL_PREGNANCY_SERVICES,
  PREGNANCY_HERO_SERP_IMAGE,
  PREGNANCY_MACRO_REGIONS,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  STATIC_PREGNANCY_GUIDES,
  STATIC_PREGNANCY_PAGES,
  toAbsolutePregnancyImageUrl,
} from '@/config/pregnancy-scan';
import { buildPregnancyCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(244,114,182,0.20) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(167,139,250,0.22) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(251,191,36,0.12) 0px, transparent 52%), linear-gradient(135deg, #fdf2f8 0%, #f5f0ff 36%, #fff7ed 72%, #eef4ff 100%)';

const HUB_FAQS = [
  {
    question: 'Which Pregnancy & Fetal Medicine scans are included under this 4-level hub?',
    answer:
      'Henotic Diagnostics organizes all 30 prenatal ultrasound and fetal medicine scans into 10 non-cannibalizing clinical pillars: Pregnancy Sonography (all trimesters), Early Pregnancy Dating & Viability, NT Scan (FMF UK), Anomaly & Level 2 Scan, Fetal Growth & Wellbeing, Cervical Length Scan, Fetal Doppler Study, Fetal Echocardiography, Biophysical Profile (BPP), and High-Risk / Twin / Fetal Medicine Scans.',
  },
  {
    question: 'Are all Pregnancy Sonography scans PCPNDT compliant?',
    answer:
      'Yes — strictly 100%. Every scan is performed exclusively in-center at PCPNDT-registered suites with Form F documentation. Carry original government photo ID and a signed OB/GYN prescription. Fetal sex determination and disclosure are strictly prohibited and never performed.',
  },
  {
    question: 'How fast do I receive my MD Radiologist prenatal report?',
    answer:
      'Most obstetric ultrasound reports — including Early Viability, Dating, NT Scan, Level 2 Anomaly, Growth, Fetal Doppler, and BPP — are signed by an MD Radiologist and delivered as printed plates plus encrypted WhatsApp/email PDFs within 20–45 minutes.',
  },
];

const COMPLEMENTARY_MATERNAL = [
  { name: 'NIPT Prenatal Testing Hub', href: '/services/prenatal-testing', tag: 'cfDNA Screening' },
  { name: 'Prenatal Whole Exome (WES)', href: '/services/genetic-testing/prenatal-whole-exome-sequencing', tag: 'Genomics Silo' },
  { name: 'Ultrasound & Sonography Hub', href: '/services/ultrasound-sonography', tag: 'General USG' },
  { name: 'Color Doppler Studies', href: '/services/doppler-studies', tag: 'Vascular Flow' },
  { name: 'Digital Mammography', href: '/services/breast-imaging/mammography', tag: "Women's Health" },
  { name: "Women's Health & Fertility", href: '/services/womens-fertility', tag: 'Follicular & SSG' },
  { name: 'Allergy Testing Hub', href: '/services/allergy-testing', tag: 'Specific IgE' },
  { name: 'Health Checkups Hub', href: '/services/health-checkups', tag: 'Preventive' },
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Molecular' },
];

const HERO_ABS = toAbsolutePregnancyImageUrl(PREGNANCY_HERO_SERP_IMAGE);

export const metadata: Metadata = {
  title: { absolute: 'Pregnancy & Fetal Medicine Hub (30 Scans) | Henotic' },
  description:
    'PCPNDT-compliant Pregnancy & Fetal Medicine hub covering 10 clinical pillars & 30 prenatal scans from ₹2,000: NT Scan, Level 2 Anomaly, Growth, Doppler, Fetal Echo & BPP.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Pregnancy & Fetal Medicine Hub (30 Scans) | Henotic',
    description:
      'Explore 10 core Pregnancy & Fetal Medicine pillars, 30 PCPNDT-compliant obstetric scans, NT vs Anomaly vs Growth Doppler BPP guide, and 9 regional Maharashtra macro-hubs.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('pregnancy-fetal-medicine').images,
      [
        {
          url: HERO_ABS,
          width: 1200,
          height: 630,
          alt: 'Henotic Diagnostics Pregnancy & Fetal Medicine Hub',
          type: 'image/jpeg',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pregnancy & Fetal Medicine Hub (30 Scans) | Henotic',
    images: [HERO_ABS],
  },
};

export default function PregnancyFetalMedicineHubPage() {
  const guide = STATIC_PREGNANCY_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildPregnancyCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Pregnancy & Fetal Medicine Hub (30 Scans)"
        subtitle="PCPNDT-compliant, zero-radiation obstetric ultrasound across 10 clinical pillars, 9 regional macro-hubs, and 349 Maharashtra localities — MD Radiologist reports in 20–45 min. Form F, photo ID & OB/GYN slip required."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Pregnancy & Fetal Medicine', url: PREGNANCY_SILO_BASE_PATH },
        ]}
        heroImageOverride={PREGNANCY_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="pregnancy-fetal-medicine" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-700">
            <Sparkles className="w-4 h-4 text-rose-600" aria-hidden="true" />
            Category Silo Overview · {ALL_PREGNANCY_SERVICES.length} PCPNDT-Compliant Prenatal Scans
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Pregnancy &amp; Fetal Medicine division delivers calm, ALARA-safe
            in-center obstetric imaging starting from <strong>₹2,000</strong> — anchored by{' '}
            <strong>First Trimester FMF NT Scan (₹3,000)</strong>,{' '}
            <strong>ISUOG Level 2 Anomaly Scan (₹4,000)</strong>,{' '}
            <strong>Growth + Fetal Doppler + BPP Triad (₹4,000)</strong>, and{' '}
            <strong>Fetal Echocardiography (₹4,500)</strong> with MD Radiologist PDFs in 20–45
            minutes. Strictly zero fetal sex determination.
          </p>
        </section>

        {/* 10 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Baby className="w-7 h-7 text-rose-600" aria-hidden="true" />
              Core Pregnancy &amp; Fetal Medicine Pillars (10)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated non-cannibalizing clinical landing pages consolidating all 30 prenatal
              sonography &amp; fetal medicine keywords with transparent tariffs and trimester protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_PREGNANCY_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${PREGNANCY_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-rose-100 hover:border-rose-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-rose-100/80 via-purple-50/70 to-amber-50/60 relative overflow-hidden">
                  <Image
                    src={pillar.primaryImage.url}
                    alt={pillar.primaryImage.alt}
                    width={640}
                    height={360}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black">
                    {pillar.startingPriceLabel ?? 'From ₹2,000'}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-rose-700">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 text-lg font-black text-slate-950 group-hover:text-rose-700">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {pillar.heroSubtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-700">
                    Open Clinical Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}

            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-slate-950 via-purple-950 to-rose-950 text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between md:col-span-2 lg:col-span-3"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-rose-200">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Trimester Comparison Guide
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
                    Side-by-side 14-dimension matrix comparing NT Scan &amp; Dating (6–13+6w), Level
                    2 Anomaly Scan (18–22w), and Growth + Fetal Doppler + BPP Triad (28–40w) across
                    gestational window, guidelines, prep, PCPNDT rules, and India pricing.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-rose-200 group-hover:translate-x-1 transition-transform">
                  Read Full Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-rose-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-rose-600" aria-hidden="true" />
              Pregnancy Sonography — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore PCPNDT-compliant in-center fetal medicine suites and PIN-matched partner
              centers across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PREGNANCY_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-rose-400 bg-slate-50 hover:bg-rose-50/70 px-4 py-3 text-center transition"
              >
                <span className="block text-sm font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[11px] text-rose-700 font-semibold mt-0.5">
                  {hub.coldChainEta}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Complementary Maternal & Prenatal Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            Complementary Maternal, Prenatal &amp; Imaging Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COMPLEMENTARY_MATERNAL.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 hover:border-rose-300 bg-slate-50 hover:bg-white p-3.5 transition"
              >
                <span className="block text-[10px] font-black uppercase text-rose-700">
                  {item.tag}
                </span>
                <span className="block text-xs font-black text-slate-900 mt-0.5">{item.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-rose-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-950">Hub FAQs</h2>
          <div className="space-y-4">
            {HUB_FAQS.map((f) => (
              <div key={f.question} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <h3 className="text-sm sm:text-base font-black text-slate-900">{f.question}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
