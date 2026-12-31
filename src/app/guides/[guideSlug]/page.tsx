import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Activity, Baby, Bone, Building2, Dna, FlaskConical, HeartPulse, Radio, Scan, CheckCircle2, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import {
  STATIC_GENETIC_GUIDES,
  WES_CORE_PILLAR_LINKS,
  getStaticGeneticGuide,
} from '@/config/wes-test';
import {
  ALLERGY_CORE_PILLAR_LINKS,
  ALLERGY_SILO_BASE_PATH,
  STATIC_ALLERGY_GUIDES,
  getStaticAllergyGuide,
} from '@/config/allergy-test';
import {
  NIPT_CORE_PILLAR_LINKS,
  NIPT_SILO_BASE_PATH,
  STATIC_NIPT_GUIDES,
  getStaticNiptGuide,
} from '@/config/nipt-test';
import {
  DEXA_CORE_PILLAR_LINKS,
  DEXA_SILO_BASE_PATH,
  STATIC_DEXA_GUIDES,
  getDexaGuide,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_CORE_PILLAR_LINKS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  STATIC_LIQUID_BIOPSY_GUIDES,
  getLiquidBiopsyGuideBySlug,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_CORE_PILLAR_LINKS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  STATIC_HEALTH_CHECKUP_GUIDES,
  getHealthCheckupGuideBySlug,
} from '@/config/health-checkup';
import {
  STATIC_ULTRASOUND_GUIDES,
  ULTRASOUND_CORE_PILLAR_LINKS,
  ULTRASOUND_SILO_BASE_PATH,
  getUltrasoundGuideBySlug,
} from '@/config/ultrasound-scan';
import {
  PREGNANCY_CORE_PILLAR_LINKS,
  PREGNANCY_SILO_BASE_PATH,
  STATIC_PREGNANCY_GUIDES,
  getPregnancyGuideBySlug,
  toAbsolutePregnancyImageUrl,
} from '@/config/pregnancy-scan';
import {
  DOPPLER_CORE_PILLAR_LINKS,
  DOPPLER_SILO_BASE_PATH,
  STATIC_DOPPLER_GUIDES,
  getDopplerGuideBySlug,
  toAbsoluteDopplerImageUrl,
} from '@/config/doppler-scan';
import {
  DIAGNOSTIC_CORE_PILLAR_LINKS,
  DIAGNOSTIC_SILO_BASE_PATH,
  STATIC_DIAGNOSTIC_GUIDES,
  getDiagnosticGuideBySlug,
  toAbsoluteDiagnosticImageUrl,
} from '@/config/diagnostic-center';
import {
  PATHOLOGY_CORE_PILLAR_LINKS,
  PATHOLOGY_SILO_BASE_PATH,
  STATIC_PATHOLOGY_GUIDES,
  getPathologyGuideBySlug,
  toAbsolutePathologyImageUrl,
} from '@/config/pathology-test';
import {
  BREAST_CORE_PILLAR_LINKS,
  BREAST_SILO_BASE_PATH,
  STATIC_BREAST_GUIDES,
  getBreastGuideBySlug,
  toAbsoluteBreastImageUrl,
} from '@/config/breast-imaging';
import {
  FERTILITY_CORE_PILLAR_LINKS,
  FERTILITY_SILO_BASE_PATH,
  STATIC_FERTILITY_GUIDES,
  getFertilityGuideBySlug,
  toAbsoluteFertilityImageUrl,
} from '@/config/womens-fertility';
import {
  MRI_CORE_PILLAR_LINKS,
  MRI_SILO_BASE_PATH,
  STATIC_MRI_GUIDES,
  getMriGuideBySlug,
  toAbsoluteMriImageUrl,
} from '@/config/mri-services';
import {
  CT_CORE_PILLAR_LINKS,
  CT_SILO_BASE_PATH,
  STATIC_CT_GUIDES,
  getCtGuideBySlug,
  toAbsoluteCtImageUrl,
} from '@/config/ct-scans';
import {
  PET_CT_CORE_PILLAR_LINKS,
  PET_CT_SILO_BASE_PATH,
  STATIC_PET_CT_GUIDES,
  getPetCtGuideBySlug,
  toAbsolutePetCtImageUrl,
} from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_CORE_PILLAR_LINKS,
  INTERVENTIONAL_SILO_BASE_PATH,
  STATIC_INTERVENTIONAL_GUIDES,
  getInterventionalGuideBySlug,
  toAbsoluteInterventionalImageUrl,
} from '@/config/interventional-cardiology';
import {
  LIVER_CORE_PILLAR_LINKS,
  LIVER_SILO_BASE_PATH,
  STATIC_LIVER_GUIDES,
  getLiverGuideBySlug,
  toAbsoluteLiverImageUrl,
} from '@/config/liver-fibroscan';
import {
  STATIC_GENERIC_SILO_GUIDES,
} from '@/config/generic-silos';
import { getSpecialtyGuideData } from '@/lib/payload/generic-silos';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import LiverFibroscanSerpGalleryStrip from '@/components/liver-fibroscan/LiverFibroscanSerpGalleryStrip';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForCategory,
} from '@/config/seo/serp-galleries';
import {
  buildAllergyGuideSchema,
  buildBreastGuideSchema,
  buildDexaGuideSchema,
  buildDiagnosticGuideSchema,
  buildDopplerGuideSchema,
  buildFertilityGuideSchema,
  buildGeneticGuideSchema,
  buildHealthCheckupGuideSchema,
  buildCtGuideSchemaGraph,
  buildInterventionalGuideSchemaGraph,
  buildLiverGuideSchemaGraph,
  buildPetCtGuideSchemaGraph,
  buildMriGuideSchemaGraph,
  buildLiquidBiopsyGuideSchema,
  buildNiptGuideSchema,
  buildPathologyGuideSchema,
  buildPregnancyGuideSchema,
  buildUltrasoundGuideSchema,
  safeJsonLd,
} from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

export const revalidate = 604800;
export const dynamicParams = false;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return [
    ...STATIC_GENETIC_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_ALLERGY_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_NIPT_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_DEXA_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_LIQUID_BIOPSY_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_HEALTH_CHECKUP_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_ULTRASOUND_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_PREGNANCY_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_DOPPLER_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_DIAGNOSTIC_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_PATHOLOGY_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_BREAST_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_FERTILITY_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_MRI_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_CT_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_PET_CT_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_INTERVENTIONAL_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_LIVER_GUIDES.map((g) => ({ guideSlug: g.slug })),
    ...STATIC_GENERIC_SILO_GUIDES.map((g) => ({ guideSlug: g.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ guideSlug: string }>;
}): Promise<Metadata> {
  const { guideSlug } = await params;
  const pregnancyGuide = getPregnancyGuideBySlug(guideSlug);
  const dopplerGuide = getDopplerGuideBySlug(guideSlug);
  const diagnosticGuide = getDiagnosticGuideBySlug(guideSlug);
  const pathologyGuide = getPathologyGuideBySlug(guideSlug);
  const breastGuide = getBreastGuideBySlug(guideSlug);
  const fertilityGuide = getFertilityGuideBySlug(guideSlug);
  const mriGuide = getMriGuideBySlug(guideSlug);
  const ctGuide = getCtGuideBySlug(guideSlug);
  const petCtGuide = getPetCtGuideBySlug(guideSlug);
  const interventionalGuide = getInterventionalGuideBySlug(guideSlug);
  const liverGuide = getLiverGuideBySlug(guideSlug);
  const genericSiloGuide = await getSpecialtyGuideData(guideSlug);
  const guide =
    getStaticGeneticGuide(guideSlug) ??
    getStaticAllergyGuide(guideSlug) ??
    getStaticNiptGuide(guideSlug) ??
    getDexaGuide(guideSlug) ??
    getLiquidBiopsyGuideBySlug(guideSlug) ??
    getHealthCheckupGuideBySlug(guideSlug) ??
    getUltrasoundGuideBySlug(guideSlug) ??
    pregnancyGuide ??
    dopplerGuide ??
    diagnosticGuide ??
    pathologyGuide ??
    breastGuide ??
    fertilityGuide ??
    mriGuide ??
    ctGuide ??
    petCtGuide ??
    interventionalGuide ??
    liverGuide ??
    genericSiloGuide;
  if (!guide) notFound();

  const url = `${BASE_URL}/guides/${guide.slug}`;
  const ogImg = pregnancyGuide
    ? toAbsolutePregnancyImageUrl(guide.heroImage)
    : dopplerGuide
      ? toAbsoluteDopplerImageUrl(guide.heroImage)
      : diagnosticGuide
        ? toAbsoluteDiagnosticImageUrl(guide.heroImage)
        : pathologyGuide
          ? toAbsolutePathologyImageUrl(guide.heroImage)
          : breastGuide
            ? toAbsoluteBreastImageUrl(guide.heroImage)
            : fertilityGuide
              ? toAbsoluteFertilityImageUrl(guide.heroImage)
              : mriGuide
                ? toAbsoluteMriImageUrl(guide.heroImage)
                : ctGuide
                  ? toAbsoluteCtImageUrl(guide.heroImage)
                  : petCtGuide
                    ? toAbsolutePetCtImageUrl(guide.heroImage)
                    : interventionalGuide
                      ? toAbsoluteInterventionalImageUrl(guide.heroImage)
                      : liverGuide
                        ? toAbsoluteLiverImageUrl(guide.heroImage)
                        : guide.heroImage;
  const ogImages = liverGuide
    ? buildOpenGraphSerpImages(liverGuide.serpGallery)
    : genericSiloGuide
      ? buildOpenGraphSerpImages(
          getSerpGalleryForCategory(genericSiloGuide.categorySlug, {
            keyword: genericSiloGuide.keyword,
          }).images,
        )
      : [{ url: ogImg, width: 1200, height: 630, alt: 'heroImageAlt' in guide ? guide.heroImageAlt : guide.keyword }];
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: genericSiloGuide
      ? { canonical: url, languages: { 'en-IN': url, 'x-default': url } }
      : { canonical: url },
    robots: buildRobotsMetadata(true),
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url,
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [ogImg],
    },
  };
}

export default async function ComparisonGuidePage({
  params,
}: {
  params: Promise<{ guideSlug: string }>;
}) {
  const { guideSlug } = await params;
  const liverGuide = getLiverGuideBySlug(guideSlug);
  if (liverGuide) {
    const schemaJson = buildLiverGuideSchemaGraph(liverGuide);
    return (
      <div
        className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
        style={{
          background:
            'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(16,185,129,0.14) 0px, transparent 48%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #ecfdf5 100%)',
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaJson) }}
        />
        <ServiceHero
          title={liverGuide.h1}
          subtitle={liverGuide.heroSubtitle}
          customBreadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Guides', url: '/guides' },
            { name: liverGuide.keyword, url: `/guides/${liverGuide.slug}` },
          ]}
          heroImageOverride={toAbsoluteLiverImageUrl(liverGuide.heroImage)}
          hideBreadcrumbSchema
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 mt-6">
          <div id="quick-answer" className="rounded-[2rem] bg-white/95 border border-purple-200 p-6 sm:p-8 shadow-sm">
            <p className="text-[11px] font-black uppercase tracking-widest text-purple-800">{liverGuide.eyebrow}</p>
            <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-slate-800">{liverGuide.quickAnswer}</p>
          </div>
          <LiverFibroscanSerpGalleryStrip
            images={liverGuide.serpGallery}
            heading="Inside Our Dedicated FibroScan® & Liver Diagnostics Suites"
          />
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-4 sm:p-6 shadow-sm overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  {liverGuide.comparisonHeaders.map((h) => (
                    <th key={h} className="px-4 py-3 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {liverGuide.comparisonRows.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-4 py-3 font-extrabold text-slate-900">{row.criterion}</td>
                    <td className="px-4 py-3 font-semibold text-purple-900">{row.fibroscan}</td>
                    <td className="px-4 py-3 text-slate-700">{row.ultrasound}</td>
                    <td className="px-4 py-3 text-slate-700">{row.lftFib4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liverGuide.decisionCards.map((card) => (
              <div key={card.title} className="rounded-2xl bg-white border border-purple-200 p-5 shadow-sm flex flex-col justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-black uppercase text-purple-900">{card.badge}</span>
                  <h2 className="mt-2 text-lg font-black text-slate-950">{card.title}</h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">{card.summary}</p>
                  <p className="mt-2 text-xs font-extrabold text-emerald-800">Recommended: {card.recommendedTest}</p>
                </div>
                <Link prefetch={false} href={card.href} className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-purple-900 text-white text-xs font-extrabold transition">
                  View Protocols <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </section>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-10 shadow-sm space-y-6">
            {liverGuide.sections.map((sec) => (
              <article key={sec.heading} className="space-y-2 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
              </article>
            ))}
          </section>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {liverGuide.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-black text-slate-900">{faq.question}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-black text-slate-950">Explore All 10 Liver &amp; FibroScan® Pillars</h2>
            <div className="flex flex-wrap gap-2">
              <Link prefetch={false} href={LIVER_SILO_BASE_PATH} className="px-4 py-2 rounded-full bg-[#1e1240] text-amber-200 text-xs font-extrabold hover:bg-purple-800 transition">
                Liver Fibrosis Assessment Hub
              </Link>
              {LIVER_CORE_PILLAR_LINKS.map((p) => (
                <Link prefetch={false} key={p.slug} href={`${LIVER_SILO_BASE_PATH}/${p.slug}`} className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition">
                  {p.keyword}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }
  const interventionalGuide = getInterventionalGuideBySlug(guideSlug);
  if (interventionalGuide) {
    const schemaJson = buildInterventionalGuideSchemaGraph(interventionalGuide);
    return (
      <div
        className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
        style={{
          background:
            'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)',
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaJson) }}
        />
        <ServiceHero
          title={interventionalGuide.h1}
          subtitle={interventionalGuide.heroSubtitle}
          customBreadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Guides', url: '/guides' },
            { name: interventionalGuide.keyword, url: `/guides/${interventionalGuide.slug}` },
          ]}
          heroImageOverride={toAbsoluteInterventionalImageUrl(interventionalGuide.heroImage)}
          hideBreadcrumbSchema
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <div id="quick-answer" className="rounded-[2rem] bg-white/95 border border-purple-200 p-6 sm:p-8 shadow-sm">
            <p className="text-[11px] font-black uppercase tracking-widest text-purple-800">{interventionalGuide.eyebrow}</p>
            <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-slate-800">{interventionalGuide.quickAnswer}</p>
          </div>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-slate-950">Side-by-Side Procedure Pathway Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-purple-200 bg-purple-50/70">
                    <th className="p-3 font-black text-slate-900">Clinical Dimension</th>
                    <th className="p-3 font-black text-emerald-900">Angiography / FFR / IVUS</th>
                    <th className="p-3 font-black text-purple-900">Angioplasty / PCI / DES</th>
                    <th className="p-3 font-black text-pink-900">Structural / Closures</th>
                    <th className="p-3 font-black text-blue-900">IABP / Impella MCS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {interventionalGuide.comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="p-3 font-bold text-slate-900">{row.dimension}</td>
                      <td className="p-3 text-slate-700">{row.angiographyFfr}</td>
                      <td className="p-3 text-slate-700">{row.pciStenting}</td>
                      <td className="p-3 text-slate-700">{row.structural}</td>
                      <td className="p-3 text-slate-700">{row.mcs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {interventionalGuide.decisionCards.map((card, i) => (
              <div
                key={card.id}
                className={`rounded-[2rem] border p-5 flex flex-col gap-3 shadow-sm ${
                  i % 2 === 0 ? 'bg-purple-50/60 border-purple-200' : 'bg-white border-slate-200'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-800">{card.badge}</span>
                <h3 className="text-lg font-black text-slate-950 leading-snug">{card.title}</h3>
                <p className="text-xs font-extrabold text-purple-900">{card.recommended}</p>
                <p className="text-xs text-slate-700 leading-relaxed flex-1">{card.reason}</p>
                <Link
                  prefetch={false}
                  href={card.href}
                  className="inline-flex items-center justify-center gap-1.5 mt-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-purple-900 text-white text-xs font-extrabold transition"
                >
                  {card.ctaLabel} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </section>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-10 shadow-sm space-y-6">
            {interventionalGuide.sections.map((sec, idx) => (
              <article key={idx} className="space-y-2 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
              </article>
            ))}
          </section>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {interventionalGuide.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-black text-slate-900">{faq.question}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-black text-slate-950 flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-purple-700" aria-hidden="true" />
              Explore All 26 Interventional Cardiology Procedures
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link
                prefetch={false}
                href={INTERVENTIONAL_SILO_BASE_PATH}
                className="px-4 py-2 rounded-full bg-[#1e1240] text-amber-200 text-xs font-extrabold hover:bg-purple-800 transition"
              >
                Interventional Cardiology Hub
              </Link>
              {INTERVENTIONAL_CORE_PILLAR_LINKS.map((p) => (
                <Link
                  prefetch={false}
                  key={p.href}
                  href={p.href}
                  className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                >
                  {p.keyword}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }
  const genericSiloGuide = await getSpecialtyGuideData(guideSlug);
  if (genericSiloGuide) {
    const guideUrl = `${BASE_URL}/guides/${genericSiloGuide.slug}`;
    const gallery = getSerpGalleryForCategory(genericSiloGuide.categorySlug, {
      keyword: genericSiloGuide.keyword,
    });
    const schemaJson = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${guideUrl}#article`,
          headline: genericSiloGuide.h1,
          description: genericSiloGuide.metaDescription,
          url: guideUrl,
          inLanguage: 'en-IN',
          image: gallery.images.map((i) => i.url),
          publisher: { '@id': `${BASE_URL}/#diagnosticlab` },
          author: { '@id': `${BASE_URL}/#diagnosticlab` },
          mainEntityOfPage: { '@id': `${guideUrl}#webpage` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
            { '@type': 'ListItem', position: 3, name: genericSiloGuide.keyword, item: guideUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: genericSiloGuide.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    };
    return (
      <div
        className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
        style={{
          background:
            'radial-gradient(at 10% 18%, rgba(167,139,250,0.16) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(59,130,246,0.14) 0px, transparent 48%), linear-gradient(135deg, #f8fafc 0%, #eff6ff 50%, #f5f3ff 100%)',
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaJson) }}
        />
        <ServiceHero
          title={genericSiloGuide.h1}
          subtitle={genericSiloGuide.heroSubtitle}
          customBreadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Guides', url: '/guides' },
            { name: genericSiloGuide.keyword, url: `/guides/${genericSiloGuide.slug}` },
          ]}
          heroImageOverride={genericSiloGuide.heroImage}
          hideBreadcrumbSchema
        />
        <SerpImageGalleryStrip
          category={genericSiloGuide.categorySlug}
          canonicalUrl={guideUrl}
          keyword={genericSiloGuide.keyword}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <div id="quick-answer" className="rounded-[2rem] bg-white border border-blue-200/80 p-6 sm:p-8 shadow-sm">
            <p className="text-[11px] font-black uppercase tracking-widest text-blue-800">{genericSiloGuide.eyebrow}</p>
            <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-slate-800">{genericSiloGuide.quickAnswer}</p>
          </div>
          <section className="rounded-[2rem] bg-white border border-slate-200/80 p-5 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-slate-950">Side-by-Side Clinical Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-blue-200 bg-blue-50/70">
                    {genericSiloGuide.comparisonHeaders.map((hdr) => (
                      <th key={hdr} className="p-3 font-black text-slate-900">{hdr}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {genericSiloGuide.comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="p-3 font-bold text-slate-900">{row.dimension}</td>
                      <td className="p-3 text-slate-700">{row.col1}</td>
                      <td className="p-3 text-slate-700">{row.col2}</td>
                      <td className="p-3 text-slate-700">{row.col3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {genericSiloGuide.decisionCards.map((card, i) => (
              <div
                key={card.id}
                className={`rounded-[2rem] border p-5 flex flex-col gap-3 shadow-sm ${
                  i % 2 === 0 ? 'bg-blue-50/60 border-blue-200' : 'bg-white border-slate-200'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-800">{card.badge}</span>
                <h3 className="text-lg font-black text-slate-950 leading-snug">{card.title}</h3>
                <p className="text-xs font-extrabold text-indigo-900">{card.recommended}</p>
                <p className="text-xs text-slate-700 leading-relaxed flex-1">{card.reason}</p>
                <Link
                  prefetch={false}
                  href={card.href}
                  className="inline-flex items-center justify-center gap-1.5 mt-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-blue-800 text-white text-xs font-extrabold transition"
                >
                  {card.ctaLabel} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </section>
          <section className="rounded-[2rem] bg-white border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
            {genericSiloGuide.sections.map((sec, idx) => (
              <article key={idx} className="space-y-2 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
              </article>
            ))}
          </section>
          <section className="rounded-[2rem] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {genericSiloGuide.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-black text-slate-900">{faq.question}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[2rem] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-black text-slate-950">
              Explore Related {genericSiloGuide.categoryTitle} Services
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link
                prefetch={false}
                href={`/services/${genericSiloGuide.categorySlug}`}
                className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-blue-800 transition"
              >
                {genericSiloGuide.categoryTitle} Hub
              </Link>
              {genericSiloGuide.relatedServiceLinks.map((lnk) => (
                <Link
                  prefetch={false}
                  key={lnk.href}
                  href={lnk.href}
                  className="px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-extrabold text-blue-900 transition"
                >
                  {lnk.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }
  const geneticGuide = getStaticGeneticGuide(guideSlug);
  const allergyGuide = geneticGuide ? undefined : getStaticAllergyGuide(guideSlug);
  const niptGuide = geneticGuide || allergyGuide ? undefined : getStaticNiptGuide(guideSlug);
  const dexaGuide =
    geneticGuide || allergyGuide || niptGuide ? undefined : getDexaGuide(guideSlug);
  const liquidBiopsyGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide
      ? undefined
      : getLiquidBiopsyGuideBySlug(guideSlug);
  const healthCheckupGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide
      ? undefined
      : getHealthCheckupGuideBySlug(guideSlug);
  const ultrasoundGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide
      ? undefined
      : getUltrasoundGuideBySlug(guideSlug);
  const pregnancyGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide
      ? undefined
      : getPregnancyGuideBySlug(guideSlug);
  const dopplerGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide
      ? undefined
      : getDopplerGuideBySlug(guideSlug);
  const diagnosticGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide
      ? undefined
      : getDiagnosticGuideBySlug(guideSlug);
  const pathologyGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide
      ? undefined
      : getPathologyGuideBySlug(guideSlug);
  const breastGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide || pathologyGuide
      ? undefined
      : getBreastGuideBySlug(guideSlug);
  const fertilityGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide || pathologyGuide || breastGuide
      ? undefined
      : getFertilityGuideBySlug(guideSlug);
  const mriGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide || pathologyGuide || breastGuide || fertilityGuide
      ? undefined
      : getMriGuideBySlug(guideSlug);
  const ctGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide || pathologyGuide || breastGuide || fertilityGuide || mriGuide
      ? undefined
      : getCtGuideBySlug(guideSlug);
  const petCtGuide =
    geneticGuide || allergyGuide || niptGuide || dexaGuide || liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide || pathologyGuide || breastGuide || fertilityGuide || mriGuide || ctGuide
      ? undefined
      : getPetCtGuideBySlug(guideSlug);
  const guide =
    geneticGuide ??
    allergyGuide ??
    niptGuide ??
    dexaGuide ??
    liquidBiopsyGuide ??
    healthCheckupGuide ??
    ultrasoundGuide ??
    pregnancyGuide ??
    dopplerGuide ??
    diagnosticGuide ??
    pathologyGuide ??
    breastGuide ??
    fertilityGuide ??
    mriGuide ??
    ctGuide ??
    petCtGuide;
  if (!guide) notFound();

  const isAllergy = Boolean(allergyGuide);
  const isNipt = Boolean(niptGuide);
  const isDexa = Boolean(dexaGuide);
  const isLiquidBiopsy = Boolean(liquidBiopsyGuide);
  const isHealthCheckup = Boolean(healthCheckupGuide);
  const isUltrasound = Boolean(ultrasoundGuide);
  const isPregnancy = Boolean(pregnancyGuide);
  const isDoppler = Boolean(dopplerGuide);
  const isDiagnostic = Boolean(diagnosticGuide);
  const isPathology = Boolean(pathologyGuide);
  const isBreast = Boolean(breastGuide);
  const isFertility = Boolean(fertilityGuide);
  const isMri = Boolean(mriGuide);
  const isCt = Boolean(ctGuide);
  const isPetCt = Boolean(petCtGuide);
  const schemaJson = geneticGuide
    ? buildGeneticGuideSchema(geneticGuide)
    : allergyGuide
      ? buildAllergyGuideSchema(allergyGuide)
      : niptGuide
        ? buildNiptGuideSchema(niptGuide)
        : dexaGuide
          ? buildDexaGuideSchema(dexaGuide)
          : liquidBiopsyGuide
            ? buildLiquidBiopsyGuideSchema(liquidBiopsyGuide)
            : healthCheckupGuide
              ? buildHealthCheckupGuideSchema(healthCheckupGuide)
              : ultrasoundGuide
                ? buildUltrasoundGuideSchema(ultrasoundGuide)
                : pregnancyGuide
                  ? buildPregnancyGuideSchema(pregnancyGuide)
                  : dopplerGuide
                    ? buildDopplerGuideSchema(dopplerGuide)
                    : diagnosticGuide
                      ? buildDiagnosticGuideSchema(diagnosticGuide)
                      : pathologyGuide
                        ? buildPathologyGuideSchema(pathologyGuide)
                        : breastGuide
                          ? buildBreastGuideSchema(breastGuide)
                          : fertilityGuide
                            ? buildFertilityGuideSchema(fertilityGuide)
                            : mriGuide
                              ? buildMriGuideSchemaGraph(mriGuide)
                              : ctGuide
                                ? buildCtGuideSchemaGraph(ctGuide)
                                : buildPetCtGuideSchemaGraph(petCtGuide!);

  const tableHeaders: [string, string, string, string] = isAllergy
    ? ['Clinical Dimension', 'Specific IgE Blood Test', 'Skin Prick Test (SPT)', 'Total Serum IgE']
    : isNipt
      ? ['Clinical Dimension', 'NIPT (cfDNA Blood)', 'Double Marker + NT', 'Amniocentesis / CVS']
      : isDexa
        ? ['Clinical Dimension', 'DEXA Bone Scan (DXA)', 'Nuclear Tc-99m Bone Scan', 'QCT / Heel QUS']
        : isLiquidBiopsy
          ? ['Clinical Dimension', 'Liquid Biopsy NGS (ctDNA)', 'Tissue Biopsy NGS', 'Single-Gene PCR']
          : isHealthCheckup
            ? ['Clinical Dimension', 'Full Body Checkup', 'Master Health Checkup', 'Executive Screening']
            : isUltrasound
              ? ['Clinical Dimension', 'Ultrasound / Sonography', 'Color & Spectral Doppler', 'CT Scan / 3T MRI']
              : isPregnancy
                ? ['Clinical Dimension', 'NT Scan & Dating (6–13+6w)', 'Level 2 Anomaly (18–22w)', 'Growth + Doppler + BPP (28–40w)']
                : isDoppler
                  ? ['Clinical Dimension', 'Color Duplex Doppler', 'CT Angiography (CTA)', 'MR Angiography (MRA)']
                  : isDiagnostic
                    ? ['Clinical Dimension', 'Multi-Specialty Diagnostic Center', 'Automated Pathology Lab', 'Radiology & Imaging Center']
                    : isPathology
                      ? ['Clinical Dimension', 'Fasting Metabolic Panels', 'Non-Fasting Routine Tests', 'Acute Fever & Infection Panels']
                      : isBreast
                        ? ['Clinical Dimension', '2D Digital (FFDM)', '3D Mammography (DBT)', 'Sonomammography']
                        : isFertility
                          ? ['Clinical Dimension', 'Follicular Study (TVS)', 'Digital HSG (X-Ray)', 'SSG Test (Saline US)']
                          : isMri
                            ? ['Clinical Dimension', '3.0 Tesla Wide-Bore MRI', '1.5 Tesla MRI', 'Multi-Slice CT Scan']
                            : isCt
                              ? ['Clinical Dimension', '128-Slice MDCT (NCCT/CECT)', 'HRCT & Low-Dose CT', '3.0T MRI / Ultrasound']
                              : isPetCt
                                ? ['Clinical Dimension', 'Digital ToF PET-CT', 'Gamma SPECT Scintigraphy', '128-Slice CT / 3.0T MRI']
                                : ['Clinical Dimension', 'Clinical Exome (CES)', 'Whole Exome (WES)', 'Whole Genome (WGS)'];

  const tableRows: Array<{ label: string; col1: string; col2: string; col3: string }> = geneticGuide
    ? geneticGuide.comparisonRows.map((r) => ({ label: r.dimension, col1: r.ces, col2: r.wes, col3: r.wgs }))
    : allergyGuide
      ? allergyGuide.comparisonRows.map((r) => ({
          label: r.dimension,
          col1: r.specificIge,
          col2: r.skinPrick,
          col3: r.totalIge,
        }))
      : niptGuide
        ? niptGuide.comparisonRows.map((r) => ({
            label: r.dimension,
            col1: r.nipt,
            col2: r.doubleMarker,
            col3: r.amniocentesis,
          }))
        : dexaGuide
          ? dexaGuide.comparisonRows.map((r) => ({
              label: r.dimension,
              col1: r.dexa,
              col2: r.nuclearBoneScan,
              col3: r.qctOrHeelQus,
            }))
          : liquidBiopsyGuide
            ? liquidBiopsyGuide.comparisonRows.map((r) => ({
                label: r.dimension,
                col1: r.liquidBiopsy,
                col2: r.tissueBiopsy,
                col3: r.singleGenePcr,
              }))
            : healthCheckupGuide
              ? healthCheckupGuide.comparisonRows.map((r) => ({
                  label: r.dimension,
                  col1: r.fullBody,
                  col2: r.masterCheckup,
                  col3: r.executiveScreening,
                }))
              : ultrasoundGuide
                ? ultrasoundGuide.comparisonRows.map((r) => ({
                    label: r.dimension,
                    col1: r.ultrasound,
                    col2: r.doppler,
                    col3: r.ctMri,
                  }))
                : pregnancyGuide
                  ? pregnancyGuide.comparisonRows.map((r) => ({
                      label: r.dimension,
                      col1: r.ntDating,
                      col2: r.level2Anomaly,
                      col3: r.growthDopplerBpp,
                    }))
                  : dopplerGuide
                    ? dopplerGuide.comparisonRows.map((r) => ({
                        label: r.dimension,
                        col1: r.colorDoppler,
                        col2: r.ctAngio,
                        col3: r.mrAngio,
                      }))
                    : diagnosticGuide
                      ? diagnosticGuide.comparisonRows.map((r) => ({
                          label: r.dimension,
                          col1: r.diagnosticCenter,
                          col2: r.pathologyLab,
                          col3: r.radiologyCenter,
                        }))
                    : pathologyGuide
                      ? pathologyGuide.comparisonRows.map((r) => ({
                          label: r.dimension,
                          col1: r.fastingMetabolic,
                          col2: r.nonFastingRoutine,
                          col3: r.feverInfection,
                        }))
                    : breastGuide
                      ? breastGuide.comparisonRows.map((r) => ({
                          label: r.dimension,
                          col1: r.ffdm2d,
                          col2: r.dbt3d,
                          col3: r.sonomammography,
                        }))
                      : fertilityGuide
                        ? fertilityGuide.comparisonRows.map((r) => ({
                            label: r.dimension,
                            col1: r.follicularStudy,
                            col2: r.hsgTest,
                            col3: r.ssgTest,
                          }))
                        : mriGuide
                          ? mriGuide.comparisonRows.map((r) => ({
                              label: r.dimension,
                              col1: r.mri3t,
                              col2: r.mri15t,
                              col3: r.ctScan,
                            }))
                          : ctGuide
                            ? ctGuide.comparisonRows.map((r) => ({
                                label: r.dimension,
                                col1: r.mdct,
                                col2: r.hrctLdct,
                                col3: r.mriUsg,
                              }))
                            : petCtGuide!.comparisonRows.map((r) => ({
                                label: r.dimension,
                                col1: r.petCt,
                                col2: r.spectGamma,
                                col3: r.ctMri,
                              }));

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16 overflow-x-hidden"
      style={{
        background:
          'radial-gradient(at 10% 18%, rgba(167,139,250,0.22) 0px, transparent 50%), radial-gradient(at 88% 12%, rgba(244,114,182,0.20) 0px, transparent 48%), linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaJson) }}
      />

      <ServiceHero
        title={guide.h1}
        subtitle={guide.heroSubtitle}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/guides' },
          {
            name: isAllergy
              ? 'Specific IgE vs Skin Prick vs Total IgE'
              : isNipt
                ? 'NIPT vs Double Marker vs Amniocentesis'
                : isDexa
                  ? 'DEXA Scan vs Bone Scan vs QCT'
                  : isLiquidBiopsy
                    ? 'Liquid Biopsy vs Tissue Biopsy vs PCR'
                    : isHealthCheckup
                      ? 'Full Body vs Master vs Executive Checkup'
                      : isUltrasound
                        ? 'Ultrasound vs Doppler vs CT & MRI'
                        : isPregnancy
                          ? 'NT Scan vs Level 2 Anomaly vs Growth Doppler BPP'
                          : isDoppler
                            ? 'Color Doppler vs CT Angiography vs MR Angiography'
                            : isDiagnostic
                              ? 'Diagnostic Center vs Pathology Lab vs Radiology Center'
                              : isPathology
                                ? 'Fasting vs Non-Fasting Blood Tests vs Fever Panels'
                                : isBreast
                                  ? '2D Digital Mammography vs 3D DBT vs Sonomammography'
                                  : isFertility
                                    ? 'Follicular Study vs HSG Test vs SSG Test'
                                    : isMri
                                      ? '3T MRI vs 1.5T MRI vs CT Scan'
                                      : isCt
                                        ? '128-Slice CT vs HRCT vs MRI & USG'
                                        : isPetCt
                                          ? 'PET-CT vs SPECT Gamma vs CT & MRI'
                                          : 'WES vs CES vs WGS',
            url: `/guides/${guide.slug}`,
          },
        ]}
        heroImageOverride={guide.heroImage}
        hideBreadcrumbSchema
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
        {/* AEO Quick Answer */}
        <section
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-purple-200 p-6 sm:p-8 shadow-sm space-y-2.5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
            Quick Clinical Answer
          </span>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
            {guide.quickAnswer}
          </p>
        </section>

        {/* 14-Row Side-by-Side Comparison Matrix */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            {isAllergy
              ? 'Side-by-Side Matrix: Specific IgE Blood vs Skin Prick vs Total IgE'
              : isNipt
                ? 'Side-by-Side Matrix: NIPT vs Double Marker vs Amniocentesis'
                : isDexa
                  ? 'Side-by-Side Matrix: DEXA Bone Scan vs Nuclear Bone Scan vs QCT / Heel QUS'
                  : isLiquidBiopsy
                    ? 'Side-by-Side Matrix: Liquid Biopsy NGS vs Tissue Biopsy NGS vs Single-Gene PCR'
                    : isHealthCheckup
                      ? 'Side-by-Side Matrix: Full Body vs Master Health Checkup vs Executive Screening'
                      : isUltrasound
                        ? 'Side-by-Side Matrix: Ultrasound / Sonography vs Color Doppler vs CT & 3T MRI'
                        : isPregnancy
                          ? 'Side-by-Side Matrix: NT Scan & Dating vs Level 2 Anomaly vs Growth + Doppler + BPP'
                          : isDoppler
                            ? 'Side-by-Side Matrix: Color Duplex Doppler vs CT Angiography vs MR Angiography'
                            : isDiagnostic
                              ? 'Side-by-Side Matrix: Diagnostic Center vs Pathology Lab vs Radiology Center'
                              : isPathology
                                ? 'Side-by-Side Matrix: Fasting Metabolic vs Non-Fasting Routine vs Fever Panels'
                                : isBreast
                                  ? 'Side-by-Side Matrix: 2D Digital (FFDM) vs 3D DBT vs Sonomammography'
                                  : isFertility
                                    ? 'Side-by-Side Matrix: Follicular Study vs HSG Test vs SSG Test'
                                    : isMri
                                      ? 'Side-by-Side Matrix: 3T MRI vs 1.5T MRI vs CT Scan'
                                      : isCt
                                        ? 'Side-by-Side Matrix: 128-Slice CT vs HRCT/LDCT vs MRI & Ultrasound'
                                        : isPetCt
                                          ? 'Side-by-Side Matrix: Digital ToF PET-CT vs SPECT Gamma vs CT & MRI'
                                          : 'Side-by-Side Matrix: CES vs WES vs WGS'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
                  <th className="p-4">{tableHeaders[0]}</th>
                  <th className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic || isMri ? 'p-4 bg-purple-800' : 'p-4'}>{tableHeaders[1]}</th>
                  <th className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic || isMri ? 'p-4' : 'p-4 bg-purple-800'}>{tableHeaders[2]}</th>
                  <th className="p-4">{tableHeaders[3]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {tableRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="p-4 font-extrabold text-slate-900">{row.label}</td>
                    <td className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic || isMri ? 'p-4 font-semibold text-purple-950 bg-purple-50/60' : 'p-4 text-slate-700'}>
                      {row.col1}
                    </td>
                    <td className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic || isPathology || isMri ? 'p-4 text-slate-700' : 'p-4 font-semibold text-purple-950 bg-purple-50/60'}>
                      {row.col2}
                    </td>
                    <td className="p-4 text-slate-700">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Clinical Decision Cards */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            {isAllergy
              ? 'Which Allergy Test Should You Choose?'
              : isNipt
                ? 'Which NIPT Panel Should You Choose?'
                : isDexa
                  ? 'Which DEXA Scan Package Should You Choose?'
                  : isLiquidBiopsy
                    ? 'Which Liquid Biopsy NGS Test Should You Choose?'
                    : isHealthCheckup
                      ? 'Which Health Checkup Package Should You Choose?'
                      : isUltrasound
                        ? 'Which Ultrasound Scan Should You Choose?'
                        : isPregnancy
                          ? 'Which Pregnancy Scan Matches Your Trimester?'
                          : isDoppler
                            ? 'Which Vascular Imaging Modality Should You Choose?'
                            : isDiagnostic
                              ? 'Which Diagnostic Department Should You Choose?'
                              : isPathology
                                ? 'Fasting vs Non-Fasting vs STAT Fever — Which Lab Path Fits?'
                                : isBreast
                                  ? 'Which Breast Imaging Scan Fits Your Age & Density?'
                                  : isFertility
                                    ? 'Which Fertility or Tubal Patency Scan Fits Your Cycle?'
                                    : isMri
                                      ? 'Which MRI or CT Modality Fits Your Diagnosis?'
                                      : isCt
                                        ? 'Which CT Scan Protocol Fits Your Symptoms?'
                                        : isPetCt
                                          ? 'Which PET-CT or Nuclear Medicine Scan Fits?'
                                          : 'Which Sequencing Test Should You Choose?'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide || pathologyGuide || breastGuide || fertilityGuide || mriGuide || ctGuide || petCtGuide
              ? (liquidBiopsyGuide ?? healthCheckupGuide ?? ultrasoundGuide ?? pregnancyGuide ?? dopplerGuide ?? diagnosticGuide ?? pathologyGuide ?? breastGuide ?? fertilityGuide ?? mriGuide ?? ctGuide ?? petCtGuide!).decisionCards.map((card, i) => (
                  <div
                    key={card.id}
                    className={`rounded-[2rem] border p-5 sm:p-6 flex flex-col gap-3 shadow-sm ${
                      i % 2 === 0
                        ? 'bg-purple-50/60 border-purple-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider text-purple-800">
                      {card.badge}
                    </span>
                    <h3 className="text-lg font-black text-slate-950 leading-snug">{card.title}</h3>
                    <p className="text-xs font-extrabold text-purple-900">{card.recommended}</p>
                    <p className="text-xs text-slate-700 leading-relaxed flex-1">{card.reason}</p>
                    <Link
                      prefetch={false}
                      href={card.href}
                      className="inline-flex items-center justify-center gap-1.5 mt-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-purple-900 text-white text-xs font-extrabold transition"
                    >
                      {card.ctaLabel} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))
              : (geneticGuide ?? allergyGuide ?? niptGuide ?? dexaGuide!).decisionCards.map((card) => (
                  <div key={card.id} className={`rounded-[2rem] border p-5 sm:p-6 flex flex-col gap-3 shadow-sm ${card.accentClass}`}>
                    <span className="text-[10px] font-black uppercase tracking-wider text-purple-800">{card.badge}</span>
                    <h3 className="text-lg font-black text-slate-950 leading-snug">{card.title}</h3>
                    <p className="text-xl font-black text-slate-900">{card.priceTag}</p>
                    <ul className="space-y-2 text-xs text-slate-700 font-medium flex-1">
                      {card.bestFor.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      prefetch={false}
                      href={card.href}
                      className="inline-flex items-center justify-center gap-1.5 mt-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-purple-900 text-white text-xs font-extrabold transition"
                    >
                      {card.ctaLabel} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
          </div>
        </section>

        {/* Deep-Dive Editorial Sections */}
        {'sections' in guide && Array.isArray(guide.sections) && guide.sections.length > 0 && (
          <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-10 shadow-sm space-y-6">
            {guide.sections.map((sec, idx) => (
              <article key={idx} className="space-y-2 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
              </article>
            ))}
          </section>
        )}

        {/* FAQs */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {guide.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-black text-slate-900">{faq.question}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Pillars Strip */}
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-950 flex items-center gap-2">
            {isAllergy ? (
              <>
                <FlaskConical className="w-5 h-5 text-purple-700" aria-hidden="true" />
                Explore All 5 Allergy Testing &amp; Specific IgE Pillars
              </>
            ) : isNipt ? (
              <>
                <Baby className="w-5 h-5 text-purple-700" aria-hidden="true" />
                Explore All 5 NIPT &amp; Prenatal Testing Pillars
              </>
            ) : isDexa ? (
              <>
                <Bone className="w-5 h-5 text-purple-700" aria-hidden="true" />
                Explore All 5 Bone Health &amp; DEXA Scan Pillars
              </>
            ) : isLiquidBiopsy ? (
              <>
                <Dna className="w-5 h-5 text-purple-700" aria-hidden="true" />
                Explore All 5 Liquid Biopsy NGS Pillars
              </>
            ) : isHealthCheckup ? (
              <>
                <HeartPulse className="w-5 h-5 text-pink-600" aria-hidden="true" />
                Explore All 9 Health Checkup &amp; Screening Pillars
              </>
            ) : isUltrasound ? (
              <>
                <Radio className="w-5 h-5 text-sky-700" aria-hidden="true" />
                Explore All 9 Ultrasound &amp; Sonography Pillars
              </>
            ) : isPregnancy ? (
              <>
                <Baby className="w-5 h-5 text-rose-600" aria-hidden="true" />
                Explore All 10 Pregnancy &amp; Fetal Medicine Pillars
              </>
            ) : isDoppler ? (
              <>
                <Activity className="w-5 h-5 text-rose-600" aria-hidden="true" />
                Explore All 9 Doppler Studies &amp; Vascular Pillars
              </>
            ) : isDiagnostic ? (
              <>
                <Building2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                Explore All 5 Diagnostic Services Pillars
              </>
            ) : isPathology ? (
              <>
                <FlaskConical className="w-5 h-5 text-[#9f1239]" aria-hidden="true" />
                Explore All 11 Pathology &amp; Lab Tests Pillars
              </>
            ) : isBreast ? (
              <>
                <HeartPulse className="w-5 h-5 text-[#be185d]" aria-hidden="true" />
                Explore All 5 Breast Imaging &amp; Mammography Pillars
              </>
            ) : isMri ? (
              <>
                <Scan className="w-5 h-5 text-[#0f4c81]" aria-hidden="true" />
                Explore All 14 MRI Services &amp; 3T Imaging Pillars
              </>
            ) : isCt ? (
              <>
                <Scan className="w-5 h-5 text-[#0f4c81]" aria-hidden="true" />
                Explore All 27 CT Scan &amp; 128-Slice MDCT Pillars
              </>
            ) : isPetCt ? (
              <>
                <Sparkles className="w-5 h-5 text-purple-700" aria-hidden="true" />
                Explore All 28 PET-CT &amp; Nuclear Medicine Pillars
              </>
            ) : isFertility ? (
              <>
                <HeartPulse className="w-5 h-5 text-[#115e59]" aria-hidden="true" />
                Explore All 6 Women&apos;s Health &amp; Fertility Pillars
              </>
            ) : (
              <>
                <Dna className="w-5 h-5 text-purple-700" aria-hidden="true" />
                Explore All 5 WES &amp; Clinical Exome Pillars
              </>
            )}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {isAllergy ? (
              <>
                <Link
                  prefetch={false}
                  href={ALLERGY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Allergy Testing Hub
                </Link>
                {ALLERGY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${ALLERGY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.keyword}
                  </Link>
                ))}
              </>
            ) : isNipt ? (
              <>
                <Link
                  prefetch={false}
                  href={NIPT_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Prenatal Testing (NIPT) Hub
                </Link>
                {NIPT_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${NIPT_SILO_BASE_PATH}/${p.slug}`}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.keyword}
                  </Link>
                ))}
              </>
            ) : isDexa ? (
              <>
                <Link
                  prefetch={false}
                  href={DEXA_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Bone Health &amp; DEXA Hub
                </Link>
                {DEXA_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.title}
                  </Link>
                ))}
              </>
            ) : isLiquidBiopsy ? (
              <>
                <Link
                  prefetch={false}
                  href={LIQUID_BIOPSY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Liquid Biopsy Hub
                </Link>
                {LIQUID_BIOPSY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isHealthCheckup ? (
              <>
                <Link
                  prefetch={false}
                  href={HEALTH_CHECKUP_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Health Checkups Hub
                </Link>
                {HEALTH_CHECKUP_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${p.slug}`}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.name}
                  </Link>
                ))}
              </>
            ) : isUltrasound ? (
              <>
                <Link
                  prefetch={false}
                  href={ULTRASOUND_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Ultrasound &amp; Sonography Hub
                </Link>
                {ULTRASOUND_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isPregnancy ? (
              <>
                <Link
                  prefetch={false}
                  href={PREGNANCY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-rose-800 transition"
                >
                  Pregnancy &amp; Fetal Medicine Hub
                </Link>
                {PREGNANCY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-extrabold text-rose-900 transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isDoppler ? (
              <>
                <Link
                  prefetch={false}
                  href={DOPPLER_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-blue-900 transition"
                >
                  Doppler Studies Hub
                </Link>
                {DOPPLER_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-extrabold text-blue-900 transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isDiagnostic ? (
              <>
                <Link
                  prefetch={false}
                  href={DIAGNOSTIC_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-emerald-900 transition"
                >
                  Diagnostic Services Hub
                </Link>
                {DIAGNOSTIC_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-extrabold text-emerald-900 transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isPathology ? (
              <>
                <Link
                  prefetch={false}
                  href={PATHOLOGY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-[#9f1239] transition"
                >
                  Pathology &amp; Lab Tests Hub
                </Link>
                {PATHOLOGY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-extrabold text-[#881337] transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isBreast ? (
              <>
                <Link
                  prefetch={false}
                  href={BREAST_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-[#be185d] transition"
                >
                  Breast Imaging Hub
                </Link>
                {BREAST_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-[#fdf2f8] hover:bg-pink-100 border border-[#fbcfe8] text-xs font-extrabold text-[#831843] transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isFertility ? (
              <>
                <Link
                  prefetch={false}
                  href={FERTILITY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-[#0f241e] text-white text-xs font-extrabold hover:bg-[#115e59] transition"
                >
                  Women&apos;s Fertility Hub
                </Link>
                {FERTILITY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-[#f0fdfa] hover:bg-teal-100 border border-[#99f6e4] text-xs font-extrabold text-[#115e59] transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : isMri ? (
              <>
                <Link
                  prefetch={false}
                  href={MRI_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-[#061428] text-[#f5e1b8] text-xs font-extrabold hover:bg-[#0f4c81] transition"
                >
                  MRI Services Hub
                </Link>
                {MRI_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-[#f1f6fc] hover:bg-blue-100 border border-[#0f4c81]/25 text-xs font-extrabold text-[#061428] transition"
                  >
                    {p.keyword}
                  </Link>
                ))}
              </>
            ) : isCt ? (
              <>
                <Link
                  prefetch={false}
                  href={CT_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-[#061428] text-[#f5e1b8] text-xs font-extrabold hover:bg-[#0f4c81] transition"
                >
                  CT Scan Services Hub
                </Link>
                {CT_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-[#f1f6fc] hover:bg-blue-100 border border-[#0f4c81]/25 text-xs font-extrabold text-[#061428] transition"
                  >
                    {p.keyword}
                  </Link>
                ))}
              </>
            ) : isPetCt ? (
              <>
                <Link
                  prefetch={false}
                  href={PET_CT_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-[#1e1240] text-amber-200 text-xs font-extrabold hover:bg-purple-800 transition"
                >
                  PET CT &amp; Nuclear Medicine Hub
                </Link>
                {PET_CT_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.keyword}
                  </Link>
                ))}
              </>
            ) : (
              <>
                <Link
                  prefetch={false}
                  href="/services/genetic-testing"
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Genetic Testing Hub
                </Link>
                {WES_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`/services/genetic-testing/${p.slug}`}
                    className="px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition"
                  >
                    {p.keyword}
                  </Link>
                ))}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
