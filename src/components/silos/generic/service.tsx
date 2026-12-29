/**
 * Generic L3 service pillar (`/services/{category}/{service}`) for non-silo categories
 * plus the 17 non-WES generic services under `/services/genetic-testing`.
 *
 * Strictly zero Partner Center Rate Cards on L3 (reserved strictly for L4/L5).
 * Only emits `ImageGallery` JSON-LD via `SerpImageGalleryStrip` — `ServiceTemplate`
 * already emits `MedicalPseoSchema` (`DiagnosticProcedure`, `MedicalTest`,
 * `MedicalWebPage`, `BreadcrumbList`, `FAQPage`).
 */
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Clock, MapPin, Stethoscope } from 'lucide-react';
import ServiceTemplate from '@/templates/ServiceTemplate';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import { getService } from '@/lib/wordpress/getService';
import { formatSlug } from '@/lib/utils';
import { isHealthCheckupService } from '@/config/health-packages';
import { getHeroImageForService } from '@/config/services';
import {
  getGenericSiloService,
  getGenericSiloServicesForCategory,
} from '@/config/generic-silos';
import { getSpecialtyCategoryData, getSpecialtyServiceData } from '@/lib/payload/generic-silos';
import { getPricingForService } from '@/config/pricing';
import SpecialtyServiceInteractiveBar from './SpecialtyServiceInteractiveBar';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForCategory,
  isSerpGalleryCategorySlug,
} from '@/config/seo/serp-galleries';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import { truncateMeta } from '@/lib/seo/aeo-helpers';
import { getMacroHubSlugs, getRegionDisplayName } from '@/lib/pseo/locations-index';
import { absoluteUrl, resolveService, serviceLocationPath, servicePath } from '@/lib/pseo/urls';

export function buildGenericServiceMetadata(service: string): Metadata {
  const canonical = absoluteUrl(servicePath(service));
  const profile = getGenericSiloService(service);
  const resolvedCategory = profile?.category || resolveService(service)?.category;
  const serviceName = profile?.displayName ?? formatSlug(service);
  const heroImage = getHeroImageForService(service);

  const pageTitle = profile
    ? truncateMeta(profile.metaTitle, 60)
    : `Best ${serviceName} | Book Online | Henotic Diagnostics`;
  const description = profile
    ? truncateMeta(profile.metaDescription, 155)
    : isHealthCheckupService(service)
      ? `Book comprehensive ${serviceName} packages at Henotic Diagnostics. Up to 63% off on 17 certified profiles with NABL-accredited pathology, 24/7 home blood sample pickup, and same-day digital reports.`
      : `Book ${serviceName} at Henotic Diagnostics with NABL-accredited lab partners, transparent pricing, and fast digital reports.`;

  const gallery =
    resolvedCategory && isSerpGalleryCategorySlug(resolvedCategory)
      ? getSerpGalleryForCategory(resolvedCategory, { keyword: serviceName })
      : null;

  const ogImages = gallery
    ? buildOpenGraphSerpImages(gallery.images)
    : [{ url: heroImage, width: 1200, height: 630, alt: `${serviceName} at Henotic Diagnostics` }];

  return {
    title: profile ? { absolute: pageTitle } : pageTitle,
    description,
    robots: buildRobotsMetadata(true),
    alternates: { canonical, languages: { 'en-IN': canonical, 'x-default': canonical } },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Henotic Diagnostics',
      locale: 'en_IN',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: [gallery?.images[0].url ?? heroImage],
    },
  };
}

export default async function GenericServicePage({ service }: { service: string }) {
  const profile = await getSpecialtyServiceData(service);
  const resolvedCategory = profile?.category || resolveService(service)?.category;
  const canonical = absoluteUrl(servicePath(service));
  const pricing = getPricingForService(service);

  let wpContent: unknown = null;
  let wpTitle: string = formatSlug(service);

  try {
    const serviceData = await getService(service);
    if (serviceData) {
      wpContent = serviceData.content;
      wpTitle = serviceData.title || wpTitle;
    }
  } catch (error) {
    console.error('Failed to fetch WordPress content:', error);
  }

  const displayTitle = profile?.displayName ?? wpTitle;
  const catConfig =
    resolvedCategory && resolvedCategory !== 'genetic-testing'
      ? await getSpecialtyCategoryData(resolvedCategory)
      : undefined;

  const guideHref = catConfig
    ? `/guides/${catConfig.guideSlug}`
    : resolvedCategory === 'genetic-testing'
      ? '/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs'
      : undefined;
  const guideTitle = catConfig
    ? catConfig.guideTitle
    : resolvedCategory === 'genetic-testing'
      ? 'Whole Exome Sequencing vs Clinical Exome vs WGS Guide'
      : undefined;

  const siblingServices = profile
    ? getGenericSiloServicesForCategory(profile.category)
        .filter((s) => s.slug !== profile.slug)
        .slice(0, 6)
    : [];
  const macroHubs = ['mumbai', ...getMacroHubSlugs()];

  const topSlot =
    resolvedCategory && isSerpGalleryCategorySlug(resolvedCategory) ? (
      <SerpImageGalleryStrip
        category={resolvedCategory}
        canonicalUrl={canonical}
        keyword={displayTitle}
      />
    ) : undefined;

  const authorityOverviewSlot = profile ? (
    <div className="px-4 pt-6 sm:px-8 sm:pt-8 md:px-12 space-y-6 border-b border-slate-100 pb-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-bold text-indigo-900">
          <Stethoscope size={13} aria-hidden="true" />
          {profile.sampleOrModality}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-900">
          <Clock size={13} aria-hidden="true" />
          Report TAT: {profile.reportTat}
        </span>
        <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-[11px] font-mono font-bold text-slate-700">
          {profile.snomedOrLoincCode.system}: {profile.snomedOrLoincCode.code}
        </span>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-2">
        <p className="text-xs font-black uppercase tracking-wider text-blue-700">
          Clinical Overview &amp; Scope
        </p>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
          {profile.quickAnswer}
        </p>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 border-t border-slate-200/70">
          <strong className="text-slate-800">Clinical Distinction:</strong> {profile.clinicalNote}
        </p>
      </div>

      <SpecialtyServiceInteractiveBar
        serviceSlug={profile.slug}
        serviceName={profile.displayName}
        categoryLabel={catConfig?.h1 ?? 'Specialty Diagnostics'}
        henoticPrice={pricing?.henoticPrice}
        marketPrice={pricing?.marketPrice}
        savingsPct={pricing?.savings}
        reportTat={profile.reportTat}
        preparationSteps={profile.preparationSteps}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3">
          <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" aria-hidden="true" />
            Key Clinical Indications
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {profile.clinicalIndications.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3">
          <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <ClipboardCheck size={16} className="text-blue-600 shrink-0" aria-hidden="true" />
            Patient Preparation Checklist
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {profile.preparationSteps.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  ) : undefined;

  const bottomSlot = profile ? (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {guideHref && guideTitle && (
        <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 md:p-7 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-amber-300">
              <BookOpen size={13} aria-hidden="true" /> Clinical Comparison Guide
            </span>
            <h3 className="text-lg sm:text-xl font-black">{guideTitle}</h3>
          </div>
          <Link
            prefetch={false}
            href={guideHref}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-black text-slate-950 hover:bg-blue-50 transition"
          >
            Read Guide <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="rounded-[2rem] bg-white border border-slate-200/80 p-6 shadow-xs">
        <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
          <MapPin size={17} className="text-blue-600" aria-hidden="true" />
          {displayTitle} Across 9 Regional Macro-Hubs
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {macroHubs.map((hubSlug) => (
            <Link
              prefetch={false}
              key={hubSlug}
              href={serviceLocationPath(service, hubSlug)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 transition text-center"
            >
              {hubSlug === 'mumbai' ? 'Mumbai' : getRegionDisplayName(hubSlug)}
            </Link>
          ))}
        </div>
      </div>

      {siblingServices.length > 0 && (
        <div className="rounded-[2rem] bg-white border border-slate-200/80 p-6 shadow-xs">
          <h3 className="text-base sm:text-lg font-black text-slate-900 mb-4">
            Related Tests in This Specialty
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {siblingServices.map((sib) => (
              <Link
                prefetch={false}
                key={sib.slug}
                href={servicePath(sib.slug)}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:border-blue-300 hover:text-blue-700 transition"
              >
                <span className="truncate">{sib.displayName}</span>
                <ArrowRight size={13} className="shrink-0 text-slate-400" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  ) : undefined;

  return (
    <ServiceTemplate
      service={service}
      content={wpContent as React.ComponentProps<typeof ServiceTemplate>['content']}
      formattedService={displayTitle}
      heroTitle={profile?.h1}
      heroSubtitle={profile?.tagline}
      topSlot={topSlot}
      authorityOverviewSlot={authorityOverviewSlot}
      bottomSlot={bottomSlot}
    />
  );
}
