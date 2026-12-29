/**
 * doppler-studies silo — hub module (moved from src/app/services/doppler-studies during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `dopplerSlug` / `locationSlug`.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Activity, ArrowRight, BookOpen, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForSilo,
} from '@/config/seo/serp-galleries';
import {
  ALL_DOPPLER_SERVICES,
  DOPPLER_HERO_SERP_IMAGE,
  DOPPLER_MACRO_REGIONS,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  STATIC_DOPPLER_GUIDES,
  STATIC_DOPPLER_PAGES,
  toAbsoluteDopplerImageUrl,
} from '@/config/doppler-scan';
import { buildDopplerCategoryHubSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const CANONICAL = `${BASE_URL}${DOPPLER_SILO_BASE_PATH}`;

const PAGE_BACKGROUND =
  'radial-gradient(at 10% 18%, rgba(225,29,72,0.12) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(2,132,199,0.18) 0px, transparent 48%), radial-gradient(at 52% 68%, rgba(56,189,248,0.14) 0px, transparent 52%), linear-gradient(135deg, #f8fafc 0%, #eff6ff 38%, #f0f9ff 72%, #fff1f2 100%)';

const HUB_FAQS = [
  {
    question: 'Which Doppler Studies are included under this 4-level hub?',
    answer:
      'Henotic Diagnostics organizes all 21 arterial, venous, and obstetric Color Doppler scans into 9 non-cannibalizing clinical pillars: Color Doppler (vascular hub), Carotid & Vertebral Doppler, Renal Artery Doppler, Arterial & Peripheral PAD Doppler, Lower Limb Doppler, Upper Limb & AV Fistula Doppler, Deep Vein Thrombosis (DVT) Scan, Venous Doppler & Varicose Reflux Mapping, and Pregnancy & Obstetric Doppler (UtA, UA, MCA).',
  },
  {
    question: 'Is Color Doppler safe for kidney disease and pregnancy?',
    answer:
      'Yes. Color Duplex Doppler uses zero iodinated contrast dye and zero ionizing radiation — making it completely safe for CKD patients, diabetics, elderly patients, and expectant mothers. Obstetric Dopplers are performed strictly in-center under PCPNDT Form F governance with zero fetal sex determination.',
  },
  {
    question: 'How fast are Urgent DVT and routine Doppler reports delivered?',
    answer:
      'Suspected Deep Vein Thrombosis (DVT) scans receive priority same-day triage with verbal confirmation and MD-signed PDFs within 15–30 minutes. Carotid, Renal, PAD, Venous Reflux, and Obstetric Doppler waveform reports are delivered within 25–45 minutes.',
  },
];

const COMPLEMENTARY_VASCULAR = [
  { name: 'Ultrasound & Sonography Hub', href: '/services/ultrasound-sonography', tag: 'General USG' },
  { name: 'Pregnancy & Fetal Medicine', href: '/services/pregnancy-fetal-medicine', tag: 'Obstetric Wing' },
  { name: '2D Echocardiography', href: '/services/2d-echo', tag: 'Cardiac Flow' },
  { name: 'Bone Health & DEXA Hub', href: '/services/bone-health', tag: 'Bone & Body' },
  { name: 'NIPT Prenatal Testing Hub', href: '/services/prenatal-testing', tag: 'cfDNA Screen' },
  { name: 'Liquid Biopsy NGS Hub', href: '/services/liquid-biopsy', tag: 'Oncology' },
  { name: 'Health Checkups Hub', href: '/services/health-checkups', tag: 'Preventive' },
  { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing', tag: 'Molecular' },
];

const HERO_ABS = toAbsoluteDopplerImageUrl(DOPPLER_HERO_SERP_IMAGE);

export const metadata: Metadata = {
  title: { absolute: 'Doppler Studies & Color Doppler Hub (21 Scans) | Henotic' },
  description:
    'Contrast-free Color Doppler hub covering 9 clinical pillars & 21 vascular/obstetric scans from ₹3,000: Carotid, Renal, PAD, Venous Reflux, Urgent DVT & Obstetric Doppler.',
  alternates: { canonical: CANONICAL },
  robots: buildRobotsMetadata(true),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Henotic Diagnostics',
    url: CANONICAL,
    title: 'Doppler Studies & Color Doppler Hub (21 Scans) | Henotic',
    description:
      'Explore 9 core Color Doppler pillars, 21 contrast-free vascular & obstetric scans, Doppler vs CT Angio vs MR Angio guide, and 9 regional Maharashtra macro-hubs.',
    images: buildOpenGraphSerpImages(
      getSerpGalleryForSilo('doppler-studies').images,
      [
        {
          url: HERO_ABS,
          width: 1200,
          height: 630,
          alt: 'Henotic Diagnostics Color Doppler & Vascular Hemodynamics Hub',
          type: 'image/jpeg',
        },
      ],
    ),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doppler Studies & Color Doppler Hub (21 Scans) | Henotic',
    images: [HERO_ABS],
  },
};

export default function DopplerStudiesHubPage() {
  const guide = STATIC_DOPPLER_GUIDES[0];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{ background: PAGE_BACKGROUND }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildDopplerCategoryHubSchema(HUB_FAQS)) }}
      />

      <ServiceHero
        title="Doppler Studies & Color Doppler Hub (21 Scans)"
        subtitle="Contrast-free, radiation-free triplex Color Doppler across 9 clinical pillars, 9 regional macro-hubs, and 349 Maharashtra localities — Urgent DVT 15–30 min, MD reports in 25–45 min. Obstetric Dopplers strictly PCPNDT Form F compliant."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Doppler Studies', url: DOPPLER_SILO_BASE_PATH },
        ]}
        heroImageOverride={DOPPLER_HERO_SERP_IMAGE}
        hideBreadcrumbSchema
      />

      <SerpImageGalleryStrip category="doppler-studies" canonicalUrl={CANONICAL} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Overview */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-sky-200/80 p-6 sm:p-8 shadow-sm space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-blue-800">
            <Sparkles className="w-4 h-4 text-rose-600" aria-hidden="true" />
            Category Silo Overview · {ALL_DOPPLER_SERVICES.length} Contrast-Free Vascular &amp; Obstetric Dopplers
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            Henotic Diagnostics&apos; Vascular Hemodynamics &amp; Doppler division delivers
            angle-corrected triplex imaging starting from <strong>₹3,000</strong> — anchored by{' '}
            <strong>Carotid &amp; Vertebral NASCET Duplex (₹3,500)</strong>,{' '}
            <strong>Bilateral Renal Artery RAR Doppler (₹3,500)</strong>,{' '}
            <strong>Urgent Lower Limb DVT Triage (₹3,000)</strong>,{' '}
            <strong>Standing Venous Reflux Mapping (₹3,000)</strong>, and{' '}
            <strong>PCPNDT-compliant Obstetric UtA/UA/MCA Doppler (₹3,500)</strong>. Zero contrast
            dye, zero ionizing radiation, MD Radiologist waveforms in 15–45 minutes.
          </p>
        </section>

        {/* 9 Core Clinical Pillars */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
              <Activity className="w-7 h-7 text-rose-600" aria-hidden="true" />
              Core Doppler Studies Clinical Pillars (9)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dedicated non-cannibalizing clinical landing pages consolidating all 21 arterial,
              venous, DVT, and obstetric Doppler keywords with transparent tariffs and SRU/ESVS/ISUOG
              protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_DOPPLER_PAGES.map((pillar) => (
              <Link
                prefetch={false}
                key={pillar.slug}
                href={`${DOPPLER_SILO_BASE_PATH}/${pillar.slug}`}
                className="group rounded-[2rem] bg-white border border-sky-100 hover:border-blue-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-slate-900 via-blue-950 to-rose-950 relative overflow-hidden">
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
                    {pillar.startingPriceLabel ?? 'From ₹3,000'}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-rose-700">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 text-lg font-black text-slate-950 group-hover:text-blue-800">
                    {pillar.keyword}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {pillar.heroSubtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-800">
                    Open Clinical Pillar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}

            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="group rounded-[2rem] bg-gradient-to-br from-slate-950 via-blue-950 to-rose-950 text-white shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between md:col-span-2 lg:col-span-3"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-sky-300">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Vascular Imaging Comparison Guide
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black leading-snug">{guide.keyword}</h3>
                  <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                    Side-by-side 14-dimension matrix comparing Color Duplex Doppler, CT Angiography
                    (CTA), and MR Angiography (MRA) across contrast dye, CKD safety, radiation dose,
                    real-time hemodynamics, turnaround time, and India pricing.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-sky-300 group-hover:translate-x-1 transition-transform">
                  Read Full Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* 9 Regional Macro-Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-sky-100 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-rose-600" aria-hidden="true" />
              Color Doppler — 9 Regional Macro-Hubs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore contrast-free in-center vascular duplex suites and PIN-matched partner rate
              cards across 349 Maharashtra localities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {DOPPLER_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-rose-400 bg-slate-50 hover:bg-rose-50/70 px-4 py-3 text-center transition"
              >
                <span className="block text-sm font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[11px] text-blue-700 font-semibold mt-0.5">
                  {hub.coldChainEta}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Complementary Vascular, Obstetric & Diagnostic Hubs */}
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            Complementary Imaging, Obstetric &amp; Diagnostic Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COMPLEMENTARY_VASCULAR.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50 hover:bg-white p-3.5 transition"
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
        <section className="rounded-[2rem] bg-white/95 border border-sky-100 p-6 sm:p-8 shadow-sm space-y-4">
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
