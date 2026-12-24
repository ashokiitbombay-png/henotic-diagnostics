import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Activity, Baby, Bone, Building2, Dna, FlaskConical, HeartPulse, Radio, CheckCircle2, Sparkles } from 'lucide-react';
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
  buildAllergyGuideSchema,
  buildDexaGuideSchema,
  buildDiagnosticGuideSchema,
  buildDopplerGuideSchema,
  buildGeneticGuideSchema,
  buildHealthCheckupGuideSchema,
  buildLiquidBiopsyGuideSchema,
  buildNiptGuideSchema,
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
    diagnosticGuide;
  if (!guide) notFound();

  const url = `${BASE_URL}/guides/${guide.slug}`;
  const ogImg = pregnancyGuide
    ? toAbsolutePregnancyImageUrl(guide.heroImage)
    : dopplerGuide
      ? toAbsoluteDopplerImageUrl(guide.heroImage)
      : diagnosticGuide
        ? toAbsoluteDiagnosticImageUrl(guide.heroImage)
        : guide.heroImage;
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: url },
    robots: buildRobotsMetadata(true),
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      siteName: 'Henotic Diagnostics',
      url,
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [{ url: ogImg, width: 1200, height: 630, alt: guide.heroImageAlt }],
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
    diagnosticGuide;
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
                    : buildDiagnosticGuideSchema(diagnosticGuide!);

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
                    : diagnosticGuide!.comparisonRows.map((r) => ({
                        label: r.dimension,
                        col1: r.diagnosticCenter,
                        col2: r.pathologyLab,
                        col3: r.radiologyCenter,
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
                              : 'Side-by-Side Matrix: CES vs WES vs WGS'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
                  <th className="p-4">{tableHeaders[0]}</th>
                  <th className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic ? 'p-4 bg-purple-800' : 'p-4'}>{tableHeaders[1]}</th>
                  <th className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic ? 'p-4' : 'p-4 bg-purple-800'}>{tableHeaders[2]}</th>
                  <th className="p-4">{tableHeaders[3]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {tableRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="p-4 font-extrabold text-slate-900">{row.label}</td>
                    <td className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic ? 'p-4 font-semibold text-purple-950 bg-purple-50/60' : 'p-4 text-slate-700'}>
                      {row.col1}
                    </td>
                    <td className={isAllergy || isNipt || isDexa || isLiquidBiopsy || isHealthCheckup || isUltrasound || isPregnancy || isDoppler || isDiagnostic ? 'p-4 text-slate-700' : 'p-4 font-semibold text-purple-950 bg-purple-50/60'}>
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
                              : 'Which Sequencing Test Should You Choose?'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {liquidBiopsyGuide || healthCheckupGuide || ultrasoundGuide || pregnancyGuide || dopplerGuide || diagnosticGuide
              ? (liquidBiopsyGuide ?? healthCheckupGuide ?? ultrasoundGuide ?? pregnancyGuide ?? dopplerGuide ?? diagnosticGuide!).decisionCards.map((card, i) => (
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
                  href={ALLERGY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Allergy Testing Hub
                </Link>
                {ALLERGY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={NIPT_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Prenatal Testing (NIPT) Hub
                </Link>
                {NIPT_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={DEXA_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Bone Health &amp; DEXA Hub
                </Link>
                {DEXA_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={LIQUID_BIOPSY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Liquid Biopsy Hub
                </Link>
                {LIQUID_BIOPSY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={HEALTH_CHECKUP_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Health Checkups Hub
                </Link>
                {HEALTH_CHECKUP_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={ULTRASOUND_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Ultrasound &amp; Sonography Hub
                </Link>
                {ULTRASOUND_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={PREGNANCY_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-rose-800 transition"
                >
                  Pregnancy &amp; Fetal Medicine Hub
                </Link>
                {PREGNANCY_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={DOPPLER_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-blue-900 transition"
                >
                  Doppler Studies Hub
                </Link>
                {DOPPLER_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
                  href={DIAGNOSTIC_SILO_BASE_PATH}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-emerald-900 transition"
                >
                  Diagnostic Services Hub
                </Link>
                {DIAGNOSTIC_CORE_PILLAR_LINKS.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-extrabold text-emerald-900 transition"
                  >
                    {p.label}
                  </Link>
                ))}
              </>
            ) : (
              <>
                <Link
                  href="/services/genetic-testing"
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
                >
                  Genetic Testing Hub
                </Link>
                {WES_CORE_PILLAR_LINKS.map((p) => (
                  <Link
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
