/**
 * ultrasound-sonography silo — hub module (moved from src/app/services/ultrasound-sonography during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `ultrasoundSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, MapPin, Radio, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  ALL_SONOGRAPHY_SERVICES,
  PRIMARY_ULTRASOUND_SLUG,
  STATIC_ULTRASOUND_GUIDES,
  STATIC_ULTRASOUND_PAGES,
  ULTRASOUND_HERO_SERP_IMAGE,
  ULTRASOUND_MACRO_REGIONS,
  ULTRASOUND_SILO_BASE_PATH,
} from '@/config/ultrasound-scan';
import { buildUltrasoundCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(110,231,183,0.18) 0px, transparent 52%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)';

const HUB_FAQS = [
  {
    question: 'Which Ultrasound & Sonography scans are included under this 4-level hub?',
    answer:
      'Henotic Diagnostics organizes all 34 diagnostic and interventional Ultrasound & Sonography scans into 9 non-cannibalizing clinical pillars: Ultrasound Scan & Sonography, Whole Abdomen Ultrasound, Pelvic/TVS/TRUS, KUB/Kidney/Prostate, Scrotal/Groin/Hernia, Thyroid/Neck/Parotid, Breast/Axilla, MSK/Soft Tissue/Vascular Doppler, and Ultrasound Guided FNAC & Biopsy.',
  },
  {
    question: 'How fast do I receive my MD Radiologist Ultrasound report?',
    answer:
      'Standard diagnostic ultrasound reports are verified by an MD Radiologist and delivered as printed plates plus encrypted WhatsApp/email PDFs within 20–45 minutes. Vascular Doppler takes 30–60 minutes; Guided FNAC cytology takes 24–48 hours and Guided Core Biopsy takes 3–5 days.',
  },
  {
    question: 'Are Ultrasound centers PCPNDT compliant and is a female radiologist available?',
    answer:
      'Yes. All scans operate under strict PCPNDT Act guidelines, sterile probe disinfection, and MD Radiologist supervision. Female radiologists and trained chaperones are available upon request for Breast, Axilla, Pelvic, and Transvaginal (TVS) studies.',
  },
];

const COMPLEMENTARY_IMAGING = [
  { name: 'Pregnancy & Fetal Medicine', href: '/services/pregnancy-fetal-medicine', tag: 'Obstetric' },
  { name: 'Color Doppler Studies', href: '/services/doppler-studies', tag: 'Vascular Flow' },
  { name: 'Digital Mammography', href: '/services/breast-imaging/mammography', tag: "Women's Health" },
  { name: "Women's Health & Fertility", href: '/services/womens-fertility', tag: 'Follicular & SSG' },
  { name: 'Liver FibroScan', href: '/services/fibroscan', tag: 'Elastography' },
  { name: 'Bone Health & DEXA Hub', href: '/services/bone-health', tag: 'Bone Density' },
  { name: '3T MRI Scan', href: '/services/mri-scan', tag: 'Cross-Sectional' },
  { name: '128-Slice CT Scan', href: '/services/ct-scan', tag: 'MDCT Imaging' },
  { name: 'Health Checkups Hub', href: '/services/health-checkups', tag: 'Preventive' },
];

export const metadata: Metadata = {
  title: { absolute: 'Ultrasound & Sonography Hub (34 USG Scans) | Henotic' },
  description:
    'PCPNDT-compliant Ultrasound & Sonography hub covering 9 clinical pillars & 34 USG scans from ₹2,000: Abdomen, Pelvis, KUB, Thyroid TI-RADS, Breast BI-RADS, MSK & Guided FNAC.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Ultrasound & Sonography Hub (34 USG Scans) | Henotic',
    description:
      'Explore 9 core Ultrasound & Sonography pillars, 34 diagnostic & guided USG scans, Ultrasound vs Doppler vs CT/MRI guide, and 9 regional Maharashtra macro-hubs.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('ultrasound-sonography').images,
      [
        {
          url: ULTRASOUND_HERO_SERP_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Henotic Diagnostics Ultrasound & Sonography Hub',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ultrasound & Sonography Hub (34 USG Scans) | Henotic',
    images: [ULTRASOUND_HERO_SERP_IMAGE],
  },
};

export default function UltrasoundSonographyHubPage() {
  const guide = STATIC_ULTRASOUND_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildUltrasoundCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Ultrasound & Sonography Hub (34 USG Scans)"
        subtitle="PCPNDT-compliant, radiation-free multi-frequency ultrasound (2–18 MHz) across 9 clinical pillars, 9 regional macro-hubs, and 349 Maharashtra localities — MD Radiologist reports in 20–45 min."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Ultrasound & Sonography', url: ULTRASOUND_SILO_BASE_PATH },
        ]}
        heroImageOverride={ULTRASOUND_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="ultrasound-sonography" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Category Silo Overview · {ALL_SONOGRAPHY_SERVICES.length} Diagnostic &amp; Guided Scans
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Ultrasound &amp; Sonography division delivers radiation-free
            in-center imaging starting from <strong>₹2,000</strong> — anchored by{' '}
            <strong>Whole Abdomen &amp; Pelvis USG (₹2,200)</strong>,{' '}
            <strong>Thyroid, Neck &amp; Small Parts (₹2,500)</strong>,{' '}
            <strong>Breast + Axilla BI-RADS &amp; TVS (₹3,800)</strong>, and{' '}
            <strong>USG-Guided FNAC / Core Biopsy (₹6,500+)</strong> with same-day MD Radiologist
            PDFs.
          </p>
        </section>

        {/* 9 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Radio className="w-7 h-7 text-purple-700" aria-hidden="true" />
              Core Ultrasound &amp; Sonography Clinical Pillars (9)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated non-cannibalizing clinical landing pages consolidating all 34 Ultrasound &amp;
              Sonography keywords with transparent tariffs and interactive scan protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_ULTRASOUND_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${ULTRASOUND_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-purple-100 hover:border-purple-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-purple-100/80 via-sky-50/70 to-emerald-50/60 relative overflow-hidden">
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

            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between md:col-span-2 lg:col-span-3"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Clinical Comparison Guide
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
                    Side-by-side 14-dimension matrix comparing high-resolution Ultrasound/Sonography,
                    Color &amp; Spectral Doppler, and Multi-Slice CT / 3T MRI across radiation dose,
                    dynamic motion, contrast dye safety, preparation, and India pricing.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-300 group-hover:translate-x-1 transition-transform">
                  Read Full Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-purple-700" aria-hidden="true" />
              Ultrasound Scan — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore PCPNDT-compliant in-center ultrasound suites and PIN-matched partner centers across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {ULTRASOUND_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-purple-400 bg-slate-50 hover:bg-purple-50/70 px-4 py-3 text-center transition"
              >
                <span className="block text-sm font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[11px] text-purple-700 font-semibold mt-0.5">
                  {hub.coldChainEta}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Complementary Imaging Links */}
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            Complementary Radiology &amp; Preventive Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COMPLEMENTARY_IMAGING.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 hover:border-purple-300 bg-slate-50 hover:bg-white p-3.5 transition"
              >
                <span className="block text-[10px] font-black uppercase text-purple-700">
                  {item.tag}
                </span>
                <span className="block text-xs font-black text-slate-900 mt-0.5">{item.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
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
