/**
 * Generic category hub (L2) for non-silo categories (CT, PET-CT, Cardiology, Liver,
 * Genomic Sequencing, Microbiome, Urology) and the "more genetic tests" extension of
 * the Genetic Testing silo. Carries the design & content of the retired
 * /services/category/[category] route.
 */
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import type { GenericCategoryDef } from '@/config/taxonomy/generic-categories';
import { getHeroImageForService } from '@/config/services';
import { buildCategoryFAQs, truncateMeta } from '@/lib/seo/aeo-helpers';
import { absoluteUrl, categoryPath, servicePath } from '@/lib/pseo/urls';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

const FALLBACK_HERO =
  'https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp';

export const formatServiceName = (t: string) =>
  t
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

function heroFor(def: GenericCategoryDef): string {
  return def.services[0] ? getHeroImageForService(def.services[0]) : FALLBACK_HERO;
}

export function buildGenericCategoryMetadata(def: GenericCategoryDef): Metadata {
  const canonical = absoluteUrl(categoryPath(def.slug));
  const pageTitle = truncateMeta(`${def.title} Services | Henotic Diagnostics`, 60);
  const description = truncateMeta(
    def.description ||
      `Browse NABL-accredited ${def.title} diagnostic tests and imaging at Henotic Diagnostics with same-day digital reports.`,
    155,
  );
  const heroImage = heroFor(def);
  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical, languages: { 'en-IN': canonical, 'x-default': canonical } },
    robots: buildRobotsMetadata(true),
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Henotic Diagnostics',
      locale: 'en_IN',
      images: [{ url: heroImage, width: 1200, height: 630, alt: `${def.title} Services — Henotic Diagnostics` }],
    },
    twitter: { card: 'summary_large_image', title: pageTitle, description, images: [heroImage] },
  };
}

/** Service link grid — reused standalone under silo hubs that also own generic services. */
export function GenericServicesGrid({
  def,
  heading,
}: {
  def: GenericCategoryDef;
  heading?: string;
}) {
  if (def.services.length === 0) return null;
  return (
    <section className="py-16 px-4 md:px-8" aria-labelledby={`more-${def.slug}`}>
      <div className="max-w-7xl mx-auto">
        {heading && (
          <h2 id={`more-${def.slug}`} className="text-2xl md:text-3xl font-black text-slate-900 mb-8 text-center">
            {heading}
          </h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {def.services.map((slug) => (
            <Link
              key={slug}
              href={servicePath(slug)}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all duration-300 group flex items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                  {formatServiceName(slug)}
                </h3>
                <p className="text-sm text-slate-500 mt-1">View test details &amp; pricing →</p>
              </div>
              <ArrowRight size={18} className="text-slate-400 group-hover:text-blue-500 shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GenericCategoryHub({ def }: { def: GenericCategoryDef }) {
  const canonical = absoluteUrl(categoryPath(def.slug));
  const heroImage = heroFor(def);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Services', item: absoluteUrl('/services') },
      { '@type': 'ListItem', position: 3, name: def.title, item: canonical },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': canonical,
    name: `${def.title} Services | Henotic Diagnostics`,
    description: def.description,
    url: canonical,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: heroImage,
      contentUrl: heroImage,
      caption: `${def.title} Services at Henotic Diagnostics`,
      width: 1200,
      height: 630,
    },
    image: [heroImage],
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#quick-answer'] },
    publisher: { '@id': 'https://www.henoticdiagnostics.com/#organization' },
    hasPart: def.services.map((s) => ({ '@type': 'MedicalWebPage', url: absoluteUrl(servicePath(s)) })),
  };

  const categoryFaqs = buildCategoryFAQs({
    id: def.legacyCategoryId,
    title: def.title,
    description: def.description,
    icon: def.icon,
    services: def.services,
  } as Parameters<typeof buildCategoryFAQs>[0]);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categoryFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-gradient-to-r from-blue-950 to-[#1e1b4b] py-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#b06ab3] rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold text-blue-200">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{def.shortTitle}</span>
          </nav>
          <span className="inline-block py-1.5 px-5 rounded-full bg-white/10 text-blue-200 border border-white/20 font-extrabold text-xs tracking-widest uppercase mb-6 backdrop-blur-md">
            Service Category
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{def.title}</h1>
          <p id="quick-answer" className="text-lg text-blue-100 font-medium max-w-2xl mx-auto">
            {def.description}
          </p>
          <p className="text-sm text-blue-300 font-bold mt-4">{def.services.length} Services Available</p>
        </div>
      </section>

      {def.slug === 'cardiology' && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
          <div className="rounded-[2rem] border border-purple-200 bg-gradient-to-br from-[#1b1038] via-[#341c64] to-[#4c1d95] p-6 md:p-8 text-white shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div className="max-w-2xl space-y-2">
                <span className="inline-block rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1 text-[11px] font-black uppercase tracking-widest text-amber-200">
                  Dedicated Sub-Silo · 26 Procedures · 28 Protocols
                </span>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                  Interventional Cardiology &amp; Cardiac Catheterization
                </h2>
                <p className="text-sm text-purple-100 leading-relaxed">
                  Explore transradial coronary angiography (₹40,000+), angioplasty &amp; NPPA-aligned DES stenting, CTO/Bifurcation PCI, Rotational Atherectomy, Shockwave IVL, FFR/iFR/IVUS/OCT, TAVR/TMVR, ASD/PFO/VSD/PDA device closures, BMV/BAV/BPV valvuloplasty, IABP &amp; Impella support.
                </p>
              </div>
              <Link
                href="/services/cardiology/interventional-cardiology"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300"
              >
                <span>Open Interventional Hub</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'Coronary Angioplasty', href: '/services/cardiology/interventional-cardiology/coronary-angioplasty' },
                { label: 'Coronary Angiography', href: '/services/cardiology/interventional-cardiology/coronary-angiography' },
                { label: 'Drug-Eluting Stent', href: '/services/cardiology/interventional-cardiology/drug-eluting-stent' },
                { label: 'CTO PCI', href: '/services/cardiology/interventional-cardiology/chronic-total-occlusion-pci' },
                { label: 'Coronary FFR', href: '/services/cardiology/interventional-cardiology/coronary-ffr' },
                { label: 'IVUS / OCT', href: '/services/cardiology/interventional-cardiology/intravascular-ultrasound' },
                { label: 'TAVR / TAVI', href: '/services/cardiology/interventional-cardiology/transcatheter-aortic-valve-replacement' },
                { label: 'ASD / PFO Closure', href: '/services/cardiology/interventional-cardiology/asd-device-closure' },
                { label: 'Impella / IABP', href: '/services/cardiology/interventional-cardiology/impella-device-insertion' },
              ].map((chip) => (
                <Link
                  key={chip.href}
                  href={chip.href}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  {chip.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <GenericServicesGrid def={def} />

      <section className="pb-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-extrabold uppercase tracking-widest mb-3">
              <HelpCircle size={14} /> Category FAQs
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">
              Frequently Asked Questions — {def.title}
            </h2>
          </div>
          <div className="space-y-3">
            {categoryFaqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer font-bold text-slate-800 list-none select-none">
                  <span>{faq.question}</span>
                  <ChevronDown size={18} className="shrink-0 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-sm text-slate-600 font-medium leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
