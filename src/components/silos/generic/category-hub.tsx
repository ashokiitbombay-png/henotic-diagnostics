/**
 * Generic category hub (L2) for the 4 specialty authority categories (Cardiology,
 * Genomic Sequencing, Microbiome Testing, Urology Tests) and the "more genetic tests"
 * extension of the Genetic Testing silo.
 *
 * Strictly zero Partner Center Rate Cards on L2 (reserved strictly for L4/L5).
 */
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronDown, Clock, HelpCircle, MapPin, ShieldCheck } from 'lucide-react';
import type { GenericCategoryDef } from '@/config/taxonomy/generic-categories';
import { getHeroImageForService } from '@/config/services';
import { getPricingForService } from '@/config/pricing';
import { getGenericSiloCategory, getGenericSiloService } from '@/config/generic-silos';
import { getSpecialtyCategoryData } from '@/lib/payload/generic-silos';
import SpecialtyInteractiveSuite, {
  type SpecialtySuiteServiceItem,
} from './SpecialtyInteractiveSuite';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForCategory,
  isSerpGalleryCategorySlug,
} from '@/config/seo/serp-galleries';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import PatientBookingForm from '@/components/public/PatientBookingForm';
import { buildCategoryFAQs, truncateMeta } from '@/lib/seo/aeo-helpers';
import { absoluteUrl, categoryPath, serviceLocationPath, servicePath } from '@/lib/pseo/urls';
import { getMacroHubSlugs, getRegionDisplayName } from '@/lib/pseo/locations-index';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import { safeJsonLd } from '@/lib/pseo/schema-graph';

const FALLBACK_HERO =
  'https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp';

export const formatServiceName = (t: string) =>
  t
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

function heroFor(def: GenericCategoryDef): string {
  if (isSerpGalleryCategorySlug(def.slug)) {
    return getSerpGalleryForCategory(def.slug).images[0].url;
  }
  return def.services[0] ? getHeroImageForService(def.services[0]) : FALLBACK_HERO;
}

export function buildGenericCategoryMetadata(def: GenericCategoryDef): Metadata {
  const catConfig = getGenericSiloCategory(def.slug);
  const canonical = absoluteUrl(categoryPath(def.slug));
  const pageTitle = catConfig
    ? truncateMeta(catConfig.metaTitle, 60)
    : truncateMeta(`${def.title} Services | Henotic Diagnostics`, 60);
  const description = catConfig
    ? truncateMeta(catConfig.metaDescription, 155)
    : truncateMeta(
        def.description ||
          `Browse NABL-accredited ${def.title} diagnostic tests and imaging at Henotic Diagnostics with same-day digital reports.`,
        155,
      );

  const gallery = isSerpGalleryCategorySlug(def.slug) ? getSerpGalleryForCategory(def.slug) : null;
  const heroImage = gallery?.images[0].url ?? heroFor(def);
  const ogImages = gallery
    ? buildOpenGraphSerpImages(gallery.images)
    : [{ url: heroImage, width: 1200, height: 630, alt: `${def.title} Services — Henotic Diagnostics` }];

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
      images: ogImages,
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {def.services.map((slug) => {
            const profile = getGenericSiloService(slug);
            const pricing = getPricingForService(slug);
            return (
              <Link
                prefetch={false}
                key={slug}
                href={servicePath(slug)}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-black text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                      {profile?.displayName ?? formatServiceName(slug)}
                    </h3>
                    <ArrowRight size={18} className="text-slate-400 group-hover:text-blue-600 shrink-0 mt-0.5 transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {profile?.tagline ?? 'View test details, preparation checklist & pricing'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                  {pricing && (
                    <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      From ₹{pricing.henoticPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {profile?.reportTat && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      <Clock size={11} aria-hidden="true" />
                      {profile.reportTat}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default async function GenericCategoryHub({ def }: { def: GenericCategoryDef }) {
  const catConfig = await getSpecialtyCategoryData(def.slug);
  const canonical = absoluteUrl(categoryPath(def.slug));
  const gallery = isSerpGalleryCategorySlug(def.slug) ? getSerpGalleryForCategory(def.slug) : null;
  const heroImage = gallery?.images[0].url ?? heroFor(def);
  const schemaImages = gallery ? gallery.images.map((i) => i.url) : [heroImage];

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
    '@id': `${canonical}#webpage`,
    name: catConfig?.metaTitle ?? `${def.title} Services | Henotic Diagnostics`,
    description: catConfig?.metaDescription ?? def.description,
    url: canonical,
    inLanguage: 'en-IN',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: heroImage,
      contentUrl: heroImage,
      caption: `${def.title} Services at Henotic Diagnostics`,
      width: 1200,
      height: 675,
    },
    image: schemaImages,
    ...(catConfig
      ? {
          reviewedBy: {
            '@type': 'Person',
            name: catConfig.clinicalReviewer.name,
            jobTitle: `${catConfig.clinicalReviewer.credentials} — ${catConfig.clinicalReviewer.role}`,
          },
        }
      : {}),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#quick-answer'] },
    publisher: { '@id': 'https://www.henoticdiagnostics.com/#diagnosticlab' },
    hasPart: def.services.map((s) => ({ '@type': 'MedicalWebPage', url: absoluteUrl(servicePath(s)) })),
  };

  const categoryFaqs =
    catConfig?.faqs ??
    buildCategoryFAQs({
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

  const primarySlugForRegions = catConfig?.featuredSlugs[0] ?? def.services[0];
  const macroHubs = ['mumbai', ...getMacroHubSlugs()];

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }} />

      <section className={`bg-gradient-to-r ${catConfig?.heroGradientClass ?? 'from-blue-950 to-[#1e1b4b]'} py-16 md:py-20 px-4 md:px-8 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#b06ab3] rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold text-blue-200">
            <Link prefetch={false} href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link prefetch={false} href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{def.shortTitle}</span>
          </nav>
          <span
            className={`inline-block py-1.5 px-5 rounded-full border font-extrabold text-xs tracking-widest uppercase mb-5 backdrop-blur-md ${
              catConfig?.accentBadgeClass ?? 'bg-white/10 text-blue-200 border-white/20'
            }`}
          >
            {catConfig?.eyebrow ?? 'Service Category'}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5 tracking-tight">
            {catConfig?.h1 ?? def.title}
          </h1>
          <p id="quick-answer" className="text-base sm:text-lg text-blue-50/95 font-medium max-w-3xl mx-auto leading-relaxed">
            {catConfig?.quickAnswer ?? def.description}
          </p>

          {catConfig && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {catConfig.accreditationBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm"
                >
                  <ShieldCheck size={13} className="text-emerald-300" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          )}

          {catConfig && (
            <p className="mt-5 text-xs font-semibold text-blue-200/90">
              Clinically reviewed by {catConfig.clinicalReviewer.name}, {catConfig.clinicalReviewer.credentials} ({catConfig.clinicalReviewer.role}) · {catConfig.reportTatSummary}
            </p>
          )}
        </div>
      </section>

      {isSerpGalleryCategorySlug(def.slug) && (
        <SerpImageGalleryStrip category={def.slug} canonicalUrl={canonical} />
      )}

      {def.slug === 'cardiology' && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-10">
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
                prefetch={false}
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
                  prefetch={false}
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

      {catConfig && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 space-y-8">
          <div className="rounded-[2rem] bg-white border border-slate-200/80 shadow-sm p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-5">
              {catConfig.modalityComparisonTitle}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200 bg-slate-50">
                    {catConfig.modalityComparisonHeaders.map((hdr) => (
                      <th key={hdr} className="p-3.5 font-black text-slate-900">
                        {hdr}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {catConfig.modalityComparisonRows.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50/60">
                      <td className="p-3.5 font-bold text-slate-900">{row.label}</td>
                      <td className="p-3.5 text-slate-700">{row.col1}</td>
                      <td className="p-3.5 text-slate-700">{row.col2}</td>
                      <td className="p-3.5 text-slate-700">{row.col3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {catConfig.prepProtocolCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-1.5"
              >
                <h3 className="text-sm font-black text-slate-900">{card.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{card.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {catConfig ? (
        <SpecialtyInteractiveSuite
          categorySlug={def.slug}
          categoryTitle={def.title}
          collectionMode={catConfig.collectionMode}
          services={def.services.map((slug): SpecialtySuiteServiceItem => {
            const profile = getGenericSiloService(slug);
            const pricing = getPricingForService(slug);
            return {
              slug,
              displayName: profile?.displayName ?? formatServiceName(slug),
              tagline: profile?.tagline ?? 'View test details, preparation checklist & pricing',
              sampleOrModality: profile?.sampleOrModality ?? 'Accredited Clinical Protocol',
              reportTat: profile?.reportTat ?? catConfig.reportTatSummary,
              snomedCode: profile?.snomedOrLoincCode.code ?? 'N/A',
              snomedSystem: profile?.snomedOrLoincCode.system ?? 'SNOMED-CT',
              henoticPrice: pricing?.henoticPrice ?? 0,
              marketPrice: pricing?.marketPrice ?? 0,
              savingsPct: pricing?.savings ?? 0,
              href: servicePath(slug),
            };
          })}
          prepProtocolCards={catConfig.prepProtocolCards}
          clinicalReviewer={catConfig.clinicalReviewer}
        />
      ) : (
        <GenericServicesGrid def={def} />
      )}

      {catConfig && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12 space-y-10">
          <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 md:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-amber-300">
                <BookOpen size={14} aria-hidden="true" /> Clinical Comparison Guide
              </span>
              <h2 className="text-xl md:text-2xl font-black">{catConfig.guideTitle}</h2>
              <p className="text-sm text-slate-200 leading-relaxed">{catConfig.guideCtaSummary}</p>
            </div>
            <Link
              prefetch={false}
              href={`/guides/${catConfig.guideSlug}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-slate-950 hover:bg-blue-50 transition"
            >
              Read Guide <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {primarySlugForRegions && (
            <div className="rounded-[2rem] bg-white border border-slate-200/80 p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={18} className="text-blue-600" aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">
                  {def.shortTitle} Across 9 Regional Macro-Hubs
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                {macroHubs.map((hubSlug) => (
                  <Link
                    prefetch={false}
                    key={hubSlug}
                    href={serviceLocationPath(primarySlugForRegions, hubSlug)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 transition text-center"
                  >
                    {def.shortTitle} in {hubSlug === 'mumbai' ? 'Mumbai' : getRegionDisplayName(hubSlug)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-[2rem] bg-white border border-slate-200/80 p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-2">
              Book {def.shortTitle} Appointment
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Submit your preferred test and slot — receive instant confirmation via our WhatsApp care desk.
            </p>
            <PatientBookingForm
              mode="inline"
              title={`Book ${def.title}`}
              defaultService={def.title}
              defaultServiceSlug={primarySlugForRegions}
              collectionMode={catConfig.collectionMode}
            />
          </div>
        </section>
      )}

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
