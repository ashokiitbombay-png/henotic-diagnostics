import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Dna, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import {
  STATIC_GENETIC_GUIDES,
  WES_CORE_PILLAR_LINKS,
  getStaticGeneticGuide,
} from '@/config/wes-test';
import { buildGeneticGuideSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

export const revalidate = 604800;
export const dynamicParams = false;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return STATIC_GENETIC_GUIDES.map((g) => ({ guideSlug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ guideSlug: string }>;
}): Promise<Metadata> {
  const { guideSlug } = await params;
  const guide = getStaticGeneticGuide(guideSlug);
  if (!guide) notFound();

  const url = `${BASE_URL}/guides/${guide.slug}`;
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
      images: [{ url: guide.heroImage, width: 1200, height: 630, alt: guide.heroImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [guide.heroImage],
    },
  };
}

export default async function ComparisonGuidePage({
  params,
}: {
  params: Promise<{ guideSlug: string }>;
}) {
  const { guideSlug } = await params;
  const guide = getStaticGeneticGuide(guideSlug);
  if (!guide) notFound();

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
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildGeneticGuideSchema(guide)) }}
      />

      <ServiceHero
        title={guide.h1}
        subtitle={guide.heroSubtitle}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/guides' },
          { name: 'WES vs CES vs WGS', url: `/guides/${guide.slug}` },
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
            Side-by-Side Matrix: CES vs WES vs WGS
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
                  <th className="p-4">Clinical Dimension</th>
                  <th className="p-4">Clinical Exome (CES)</th>
                  <th className="p-4 bg-purple-800">Whole Exome (WES)</th>
                  <th className="p-4">Whole Genome (WGS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {guide.comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="p-4 font-extrabold text-slate-900">{row.dimension}</td>
                    <td className="p-4 text-slate-700">{row.ces}</td>
                    <td className="p-4 font-semibold text-purple-950 bg-purple-50/60">{row.wes}</td>
                    <td className="p-4 text-slate-700">{row.wgs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Clinical Decision Cards */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Which Sequencing Test Should You Choose?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {guide.decisionCards.map((card) => (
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
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-10 shadow-sm space-y-6">
          {guide.sections.map((sec, idx) => (
            <article key={idx} className="space-y-2 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </section>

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
            <Dna className="w-5 h-5 text-purple-700" aria-hidden="true" />
            Explore All 5 WES &amp; Clinical Exome Pillars
          </h2>
          <div className="flex flex-wrap gap-2.5">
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
          </div>
        </section>
      </div>
    </div>
  );
}
