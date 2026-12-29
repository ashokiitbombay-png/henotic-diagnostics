/**
 * diagnostic-services silo — hub module (moved from src/app/services/diagnostic-services during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `diagnosticSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, Building2, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  ALL_DIAGNOSTIC_SERVICES,
  DIAGNOSTIC_HERO_SERP_IMAGE,
  DIAGNOSTIC_MACRO_REGIONS,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  STATIC_DIAGNOSTIC_GUIDES,
  STATIC_DIAGNOSTIC_PAGES,
  toAbsoluteDiagnosticImageUrl,
} from '@/config/diagnostic-center';
import { buildDiagnosticCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(16,185,129,0.14) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(245,158,11,0.14) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(20,184,166,0.14) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #ecfdf5 38%, #f0fdfa 72%, #fffbeb 100%)';

const HUB_FAQS = [
  {
    question: 'Which departments are organized under the Diagnostic Services 4-level hub?',
    answer:
      'Henotic Diagnostics organizes all 10 multi-specialty keywords into 5 non-cannibalizing clinical pillars: Diagnostic Center (flagship unified hub), Radiology Center (MD-led imaging), Medical Imaging Center (wide-bore & PACS), Pathology Lab (automated blood & histopathology), and Diagnostic Lab (clinical lab & molecular DNA).',
  },
  {
    question: 'Can I book both 24/7 home blood collection and in-center radiology scans here?',
    answer:
      'Yes. Pathology Lab, Diagnostic Lab, and preventive blood profiles support 24/7 sterile home sample collection across Mumbai, Navi Mumbai, Thane, Pune, and Raigad. X-Ray, Ultrasound, Color Doppler, CT, MRI, and PET-CT are performed strictly in-center at AERB and PCPNDT Form F compliant suites (zero fetal sex determination).',
  },
  {
    question: 'How fast are Pathology Lab and Radiology Center reports delivered?',
    answer:
      'Ultrasound, Pregnancy, and Doppler reports are released within 20–45 minutes (15–30 min urgent DVT). Routine blood tests (CBC, HbA1c, Thyroid, LFT, KFT, Lipid) arrive in 4–8 hours the same day, CT/MRI same day, biopsy histopathology in 3–5 days, and NGS genomics in 7–14 days.',
  },
];

const CROSS_SILO_HUBS = [
  { name: 'Ultrasound & Sonography Hub', href: '/services/ultrasound-sonography', tag: '34 USG Scans' },
  { name: 'Pregnancy & Fetal Medicine', href: '/services/pregnancy-fetal-medicine', tag: '30 OB Scans' },
  { name: 'Doppler Studies & Vascular', href: '/services/doppler-studies', tag: '21 Dopplers' },
  { name: 'Health Checkups & Screening', href: '/services/health-checkups', tag: 'Preventive' },
  { name: 'Bone Health & DEXA Hub', href: '/services/bone-health', tag: 'Open-Table DXA' },
  { name: 'Allergy Testing & IgE Hub', href: '/services/allergy-testing', tag: '200+ Allergens' },
  { name: 'Liquid Biopsy NGS Hub', href: '/services/liquid-biopsy', tag: 'ctDNA Oncology' },
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Molecular DNA' },
];

const HERO_ABS = toAbsoluteDiagnosticImageUrl(DIAGNOSTIC_HERO_SERP_IMAGE);

export const metadata: Metadata = {
  title: { absolute: 'Diagnostic Services Hub — Center, Lab & Radiology | Henotic' },
  description:
    'NABL, ISO 15189, AERB & PCPNDT Diagnostic Services hub: 5 core pillars uniting Multi-Specialty Diagnostic Center, Radiology, Medical Imaging, Pathology Lab & 24/7 home pickup.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Diagnostic Services Hub — Center, Lab & Radiology | Henotic',
    description:
      'Explore 5 core Diagnostic Services pillars, 10 integrated services, comparison guide, and 9 regional Maharashtra macro-hubs across 126 verified centers.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('diagnostic-services').images,
      [
        {
          url: HERO_ABS,
          width: 1200,
          height: 630,
          alt: 'Henotic Diagnostics Multi-Specialty Diagnostic Services Hub',
          type: 'image/jpeg',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diagnostic Services Hub — Center, Lab & Radiology | Henotic',
    images: [HERO_ABS],
  },
};

export default function DiagnosticServicesHubPage() {
  const guide = STATIC_DIAGNOSTIC_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildDiagnosticCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Diagnostic Services — Multi-Specialty Center, Lab & Radiology Hub"
        subtitle="Unified NABL, ISO 15189, AERB & PCPNDT diagnostic ecosystem across 5 clinical pillars, 126 verified centers, 9 macro-hubs, and 349 Maharashtra localities — 24/7 home blood pickup & walk-in imaging suites."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Diagnostic Services', url: DIAGNOSTIC_SILO_BASE_PATH },
        ]}
        heroImageOverride={DIAGNOSTIC_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="diagnostic-services" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-emerald-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-800">
            <Sparkles className="w-4 h-4 text-amber-600" aria-hidden="true" />
            Category Silo Overview · {ALL_DIAGNOSTIC_SERVICES.length} Integrated Diagnostic Services
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; flagship <strong>Sector 15, Kharghar</strong> center and{' '}
            <strong>126 verified partner centers</strong> deliver automated blood pathology from{' '}
            <strong>₹150</strong>, Master Blood Profiles (80+ parameters) at{' '}
            <strong>₹1,999</strong>, Executive Blood + Whole Abdomen USG combos at{' '}
            <strong>₹4,999</strong>, and AERB/PCPNDT-compliant X-Ray, Ultrasound, Color Doppler,
            CT, MRI &amp; PET-CT — unified inside one digital PACS + LIMS record.
          </p>
        </section>

        {/* 5 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Building2 className="w-7 h-7 text-emerald-700" aria-hidden="true" />
              Core Diagnostic Services Clinical Pillars (5)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated non-cannibalizing clinical landing pages consolidating all 10 diagnostic,
              imaging, radiology, pathology, and laboratory keywords with transparent tariffs and
              dual MD governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_DIAGNOSTIC_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${DIAGNOSTIC_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-emerald-100 hover:border-emerald-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-900 relative overflow-hidden">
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
                    {pillar.startingPriceLabel ?? 'From ₹150'}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-700">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 text-lg font-black text-slate-950 group-hover:text-emerald-800">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {pillar.heroSubtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                    Open Clinical Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}

            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-900 text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between md:col-span-2 lg:col-span-1"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-amber-300">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    14-Dimension Comparison Guide
                  </span>
                  <h3 className="text-xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                    Side-by-side matrix comparing a Multi-Specialty Diagnostic Center, Automated
                    Pathology Lab, and Radiology &amp; Imaging Center across tests, home pickup,
                    accreditations, TAT, and India pricing.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-300 group-hover:translate-x-1 transition-transform">
                  Read Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-emerald-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-emerald-700" aria-hidden="true" />
              Diagnostic Center — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore hybrid 24/7 home blood pickup, walk-in imaging suites, and PIN-matched
              partner center rate cards across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {DIAGNOSTIC_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-emerald-400 bg-slate-50 hover:bg-emerald-50/70 px-4 py-3 text-center transition"
              >
                <span className="block text-sm font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[11px] text-emerald-700 font-semibold mt-0.5">
                  {hub.coldChainEta}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Cross-Ecosystem Specialty Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            Explore Specialized 4-Level Diagnostic Silos
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CROSS_SILO_HUBS.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 hover:border-emerald-400 bg-slate-50 hover:bg-white p-3.5 transition"
              >
                <span className="block text-[10px] font-black uppercase text-amber-700">
                  {item.tag}
                </span>
                <span className="block text-xs font-black text-slate-900 mt-0.5">{item.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Hub FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-emerald-100 p-6 sm:p-8 shadow-sm space-y-4">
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
