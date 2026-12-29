/**
 * breast-imaging silo — hub module (moved from src/app/services/breast-imaging during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `breastSlug` / `locationSlug`.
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
  ALL_BREAST_SERVICES,
  BREAST_HERO_SERP_IMAGE,
  BREAST_MACRO_REGIONS,
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  STATIC_BREAST_GUIDES,
  STATIC_BREAST_PAGES,
  toAbsoluteBreastImageUrl,
} from '@/config/breast-imaging';
import { buildBreastCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${BREAST_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(190,24,93,0.11) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(131,24,67,0.10) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(15,118,110,0.11) 0px, transparent 52%), linear-gradient(135deg, #fdf9fa 0%, #fdf2f8 42%, #f0fdfa 82%, #fdf9fa 100%)';

const HUB_FAQS = [
  {
    question: 'How are all 10 Breast Imaging services organized under this 4-level silo?',
    answer:
      'Henotic Diagnostics organizes all 10 Breast Imaging keywords into 5 non-cannibalizing clinical pillars: Digital Mammography (FFDM), 3D Mammography (DBT & 3D Breast Imaging), Radiation-Free Sonomammography, Breast Cancer Screening (annual & high-risk), and Triple-Assessment Breast Diagnostics.',
  },
  {
    question: 'Is a female technician and female MD radiologist guaranteed for every Breast Imaging scan?',
    answer:
      'Yes. 100% of our private women’s breast imaging wing — changing lounge, curved-paddle mammography positioning, Sonomammography ultrasound, and ACR BI-RADS reporting — is led by female staff and Dr. Prathibha Patil (MD, DNB Radiodiagnosis).',
  },
  {
    question: 'Is home collection available for Mammography or 3D DBT?',
    answer:
      'No. Digital Mammography, 3D DBT, and Sonomammography are performed strictly in-center inside shielded AERB-certified female-led suites across our flagship Kharghar sanctuary and verified partner network.',
  },
];

const CROSS_SILO_HUBS = [
  { name: 'Pathology & Lab Tests', href: '/services/pathology-lab-tests', tag: 'Tumor Markers' },
  { name: 'Diagnostic Services Hub', href: '/services/diagnostic-services', tag: 'Center & Lab' },
  { name: 'Ultrasound & Sonography Hub', href: '/services/ultrasound-sonography', tag: '34 USG Scans' },
  { name: 'Pregnancy & Fetal Medicine', href: '/services/pregnancy-fetal-medicine', tag: '30 OB Scans' },
  { name: 'Doppler Studies & Vascular', href: '/services/doppler-studies', tag: '21 Dopplers' },
  { name: 'Health Checkups & Screening', href: '/services/health-checkups', tag: 'Women’s Wellness' },
  { name: 'Liquid Biopsy NGS Hub', href: '/services/liquid-biopsy', tag: 'ctDNA Oncology' },
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'BRCA / NGS' },
  { name: "Women's Health & Fertility", href: '/services/womens-fertility', tag: '11 Services' },
];

const HERO_ABS = toAbsoluteBreastImageUrl(BREAST_HERO_SERP_IMAGE);

export const metadata: Metadata = {
  title: { absolute: 'Breast Imaging, 3D Mammography & Sonomammography | Henotic' },
  description:
    '100% female-led, AERB low-dose Breast Imaging hub: 5 clinical pillars uniting 10 Mammography, 3D DBT, Sonomammography, Cancer Screening & Diagnostic Triple Assessment.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Breast Imaging, 3D Mammography & Sonomammography | Henotic',
    description:
      'Explore 5 female-led Breast Imaging pillars, 4 screening packages (₹2,500–₹5,499), 2D vs 3D DBT vs Sono guide, and 9 regional Maharashtra macro-hubs.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('breast-imaging').images,
      [
        {
          url: HERO_ABS,
          width: 1200,
          height: 675,
          alt: 'Henotic Diagnostics Female-Led 3D Mammography & Breast Imaging Sanctuary',
          type: 'image/jpeg',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Breast Imaging, 3D Mammography & Sonomammography | Henotic',
    images: [HERO_ABS],
  },
};

export default function BreastImagingHubPage() {
  const guide = STATIC_BREAST_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildBreastCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Breast Imaging — Female-Led 3D Mammography & Sonomammography"
        subtitle="AERB low-dose women’s diagnostic sanctuary uniting 5 non-cannibalizing pillars, 10 breast imaging scans, ACR BI-RADS 0–6 & Density A–D reporting, 9 macro-hubs, and 349 Maharashtra localities — strictly in-center privacy."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Breast Imaging', url: BREAST_SILO_BASE_PATH },
        ]}
        heroImageOverride={BREAST_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="breast-imaging" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-[#fbcfe8] p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#be185d]">
            <Sparkles className="w-4 h-4 text-[#0f766e]" aria-hidden="true" />
            Category Silo Overview · {ALL_BREAST_SERVICES.length} Female-Led Breast Imaging Services
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; <strong>Sector 15, Kharghar</strong> women&apos;s sanctuary and
            verified regional partner network offer <strong>100% female-led in-center</strong>{' '}
            Digital Mammography (FFDM) from <strong>₹2,500</strong>, 1 mm sliced{' '}
            <strong>3D DBT Tomosynthesis (₹3,500+)</strong>, radiation-free{' '}
            <strong>Sonomammography (₹3,500)</strong>, annual Breast Cancer Screening, and priority
            Triple-Assessment diagnostics — governed by AERB low-dose ALARA safety and ACR BI-RADS
            0–6 reporting.
          </p>
        </section>

        {/* 5 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <HeartHandshake className="w-7 h-7 text-[#be185d]" aria-hidden="true" />
              Core Breast Imaging Clinical Pillars (5)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated non-cannibalizing clinical landing pages consolidating all 10 requested
              Breast Imaging keywords with ACR BI-RADS explorer, density grading, and transparent
              tariffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_BREAST_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${BREAST_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-[#ead9df] hover:border-[#be185d] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-[#831843] via-[#be185d] to-[#0f766e] relative overflow-hidden">
                  <Image
                    src={pillar.primaryImage.url}
                    alt={pillar.primaryImage.alt}
                    width={640}
                    height={360}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1b0e18] text-white text-xs font-black">
                    {pillar.startingPriceLabel ?? 'From ₹2,500'}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#0f766e]">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 text-lg font-black text-slate-950 group-hover:text-[#be185d]">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5a4552] leading-relaxed flex-1">
                    {pillar.heroSubtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#be185d]">
                    Open Clinical Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}

            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-[#831843] via-[#be185d] to-[#0f766e] text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-[#fbcfe8]">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    14-Dimension Imaging Guide
                  </span>
                  <h3 className="text-xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-pink-50 leading-relaxed">
                    Side-by-side matrix comparing 2D Digital Mammography, 3D DBT Tomosynthesis, and
                    radiation-free Sonomammography across radiation, dense breasts, cysts, comfort,
                    and BI-RADS TAT.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#f5d0a9] group-hover:translate-x-1 transition-transform">
                  Read Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#be185d]" aria-hidden="true" />
              Mammography &amp; 3D DBT — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore private female-led in-center suites, nearest hub distance, and PIN-matched
              partner center rate cards across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {BREAST_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${hub.slug}`}
                className="rounded-xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] hover:bg-[#fdf2f8] px-4 py-3 text-center transition"
              >
                <span className="block text-sm font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[11px] text-[#0f766e] font-semibold mt-0.5">
                  Female-Led Suite
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Cross-Ecosystem Specialty Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#0f766e]" aria-hidden="true" />
            Explore Specialized 4-Level Diagnostic Silos
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CROSS_SILO_HUBS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] hover:bg-white p-3.5 transition"
              >
                <span className="block text-[10px] font-black uppercase text-[#be185d]">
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
