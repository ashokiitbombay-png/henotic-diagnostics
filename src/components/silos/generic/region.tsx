/**
 * Generic L4 macro-hub page (`/services/{category}/{service}/{macro-hub}`), e.g.
 * `/services/ct-scans/ct-scan/navi-mumbai`. Carries the content & layout of the retired
 * flat regional hub `/services/[service]/[region]`.
 */
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceHero from '@/components/blocks/ServiceHero';
import HealthPackagesSection from '@/components/health-packages/HealthPackagesSection';
import HealthPackagesSchema from '@/components/health-packages/HealthPackagesSchema';
import LocalClinicalBrief from '@/components/clinical/LocalClinicalBrief';
import RelatedServices from '@/components/seo/RelatedServices';
import PricingTable from '@/components/blocks/PricingTable';
import LocationFAQ from '@/components/seo/LocationFAQ';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import VerifiedSiloSpecBlock from '@/components/silos/VerifiedSiloSpecBlock';
import MedicalPseoSchema from '@/components/seo/MedicalPseoSchema';
import AeoQuickAnswer from '@/components/seo/AeoQuickAnswer';
import { isHealthCheckupService } from '@/config/health-packages';
import { getPricingForService } from '@/config/pricing';
import { REGION_LOCATIONS } from '@/config/locations';
import { getHeroImageForService } from '@/config/services';
import { getGenericSiloService } from '@/config/generic-silos';
import {
  buildOpenGraphSerpImages,
  getSerpGalleryForCategory,
  isSerpGalleryCategorySlug,
} from '@/config/seo/serp-galleries';
import SerpImageGalleryStrip from '@/components/seo/SerpImageGalleryStrip';
import { formatSlug } from '@/lib/utils';
import { buildLocalLogistics } from '@/lib/seo/local-content-builder';
import {
  DUPLICATE_RAIGAD_LOCATIONS,
  buildRobotsMetadata,
  getL2IndexingDirective,
  getL3IndexingDirective,
} from '@/lib/seo/indexing-policy';
import { absoluteUrl, resolveService, serviceLocationPath } from '@/lib/pseo/urls';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';

const MUMBAI_SUB_REGIONS = ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'] as const;

export function buildGenericRegionMetadata(service: string, region: string): Metadata {
  const isMumbaiUmbrella = region === 'mumbai';
  const directive = isMumbaiUmbrella ? { index: true } : getL2IndexingDirective(service, region);
  const profile = getGenericSiloService(service);
  const resolvedCategory = profile?.category || resolveService(service)?.category;
  const serviceName = profile?.displayName ?? formatSlug(service);
  const regionName = isMumbaiUmbrella ? 'Mumbai' : getRegionDisplayName(region);
  const heroImage = getHeroImageForService(service);
  const canonical = absoluteUrl(serviceLocationPath(service, region));

  const title = `Best ${serviceName} in ${regionName} | Book Online | Henotic Diagnostics`;
  const description = isHealthCheckupService(service)
    ? `Book ${serviceName} in ${regionName} at up to 63% off. NABL-accredited health checkups with 24/7 home sample collection & same-day digital reports.`
    : `Book NABL-accredited ${serviceName} in ${regionName} at Henotic Diagnostics. Advanced imaging & pathology with same-day digital reports.`;

  const gallery =
    resolvedCategory && isSerpGalleryCategorySlug(resolvedCategory)
      ? getSerpGalleryForCategory(resolvedCategory, { keyword: serviceName, locationLabel: regionName })
      : null;
  const ogImages = gallery
    ? buildOpenGraphSerpImages(gallery.images)
    : [{ url: heroImage, width: 1200, height: 630, alt: `${serviceName} in ${regionName} | Henotic Diagnostics` }];

  return {
    title,
    description,
    keywords: `${serviceName} in ${regionName}, best ${serviceName} centers ${regionName}, ${serviceName} cost ${regionName}, diagnostic center in ${regionName}`,
    robots: buildRobotsMetadata(directive.index),
    alternates: { canonical, languages: { 'en-IN': canonical, 'x-default': canonical } },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'Henotic Diagnostics',
      locale: 'en_IN',
      url: canonical,
      images: ogImages,
    },
    twitter: { card: 'summary_large_image', title, description, images: [gallery?.images[0].url ?? heroImage] },
  };
}

export default async function GenericRegionPage({
  category,
  service,
  region,
}: {
  category?: string;
  service: string;
  region: string;
}) {
  const resolvedCategory = category || resolveService(service)?.category || 'diagnostic-services';
  const profile = getGenericSiloService(service);
  const isMumbaiUmbrella = region === 'mumbai';
  const effectiveRegion = isMumbaiUmbrella ? 'south-mumbai' : region;
  const serviceName = profile?.displayName ?? formatSlug(service);
  const regionName = isMumbaiUmbrella ? 'Mumbai' : getRegionDisplayName(region);

  const rawEntries: Array<{ subRegion: string; loc: string }> = isMumbaiUmbrella
    ? MUMBAI_SUB_REGIONS.flatMap((sr) => (REGION_LOCATIONS[sr] || []).map((loc) => ({ subRegion: sr, loc })))
    : (REGION_LOCATIONS[region] || []).map((loc) => ({ subRegion: region, loc }));
  const cleanEntries = rawEntries.filter(
    ({ subRegion, loc }) => !(subRegion === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc)),
  );
  const indexableLocations = cleanEntries.filter(
    ({ subRegion, loc }) => getL3IndexingDirective(service, subRegion, loc).includeInSitemap,
  );
  const coverageOnlyLocations = cleanEntries.filter(
    ({ subRegion, loc }) => !getL3IndexingDirective(service, subRegion, loc).includeInSitemap,
  );

  const pricing = getPricingForService(service);
  const logistics = buildLocalLogistics({
    serviceSlug: service,
    serviceName,
    regionSlug: effectiveRegion,
    regionName,
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px]">
      <MedicalPseoSchema type="service" serviceSlug={service} serviceName={serviceName} regionSlug={effectiveRegion} />
      <ServiceHero service={service} region={isMumbaiUmbrella ? 'mumbai' : region} subtitle={logistics.heroSubtitle} hideBreadcrumbSchema />

      {isSerpGalleryCategorySlug(resolvedCategory) && (
        <div className="pb-12 bg-slate-50">
          <SerpImageGalleryStrip
            category={resolvedCategory}
            canonicalUrl={absoluteUrl(serviceLocationPath(service, region))}
            keyword={getGenericSiloService(service)?.displayName ?? serviceName}
            locationLabel={regionName}
          />
        </div>
      )}

      <section className="py-12 bg-white border-b border-slate-200 relative -mt-10 rounded-t-[3rem] z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <AeoQuickAnswer
            mode="region"
            serviceSlug={service}
            serviceName={serviceName}
            regionSlug={effectiveRegion}
            regionName={regionName}
            pricing={pricing}
            logistics={logistics}
          />
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              {indexableLocations.length > 0
                ? `Areas Covered Near ${regionName}`
                : `${serviceName} Coverage Across ${regionName}`}
            </h2>
            <p className="text-slate-500 mt-2 font-medium">
              {indexableLocations.length > 0
                ? 'Select a neighbourhood below for priority slot availability, PIN-level timings, and hub directions.'
                : logistics.supportsHomeCollection
                  ? `24/7 doorstep sample collection across ${regionName} processed via ${logistics.nearestHubName} (${logistics.nearestHubLocality}).`
                  : `Scheduled at ${logistics.nearestHubName} (${logistics.nearestHubLocality}) serving ${regionName}.`}
            </p>
          </div>

          {indexableLocations.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {indexableLocations.map(({ subRegion, loc }) => (
                  <Link key={`${subRegion}/${loc}`} href={serviceLocationPath(service, subRegion, loc)} prefetch={false} className="l2-loc">
                    {formatSlug(loc)}
                  </Link>
                ))}
              </div>
              {coverageOnlyLocations.length > 0 && (
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2 text-center">
                    Additional Covered Localities &amp; Sectors in {regionName}
                  </p>
                  <p className="text-xs text-slate-600 font-semibold text-center leading-relaxed max-w-5xl mx-auto">
                    {coverageOnlyLocations.map(({ loc }) => formatSlug(loc)).join(' · ')}
                  </p>
                </div>
              )}
            </>
          ) : coverageOnlyLocations.length > 0 ? (
            <div className="space-y-6">
              <p className="text-xs sm:text-sm text-slate-600 font-semibold text-center leading-relaxed max-w-4xl mx-auto">
                {coverageOnlyLocations.map(({ loc }) => formatSlug(loc)).join(' · ')}
              </p>
              <div className="text-center">
                <Link
                  prefetch={false}
                  href="/contact#booking"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition"
                >
                  Book {serviceName} for {regionName} Patients →
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center p-8 bg-amber-50 rounded-2xl text-amber-800 border border-amber-100 font-medium">
              We are expanding! Specific location pages for this region are currently being updated.
            </div>
          )}
        </div>
      </section>

      {isHealthCheckupService(service) && (
        <>
          <HealthPackagesSchema
            serviceSlug={service}
            heading={`${serviceName} Packages`}
            regionName={regionName}
            regionSlug={region}
          />
          <HealthPackagesSection key={service} serviceSlug={service} serviceName={serviceName} regionName={regionName} />
        </>
      )}

      <section className="py-12 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-sm border border-slate-100">
          <div className="mb-5 pb-4 border-b border-slate-100">
            <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-500">
              {regionName} Clinical Summary &amp; Service Specifications
            </span>
          </div>
          {profile && (
            <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="rounded-full bg-white border border-indigo-200 px-2.5 py-0.5 text-indigo-900">
                  {profile.sampleOrModality}
                </span>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-emerald-800">
                  TAT: {profile.reportTat}
                </span>
                <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 font-mono text-slate-700">
                  {profile.snomedOrLoincCode.system}: {profile.snomedOrLoincCode.code}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {profile.quickAnswer}
              </p>
            </div>
          )}
          <LocalClinicalBrief
            mode="region"
            serviceSlug={service}
            formattedService={serviceName}
            regionSlug={effectiveRegion}
            regionName={regionName}
          />
          <div className="mt-6 empty:hidden">
            <VerifiedSiloSpecBlock
              category={resolvedCategory}
              serviceSlug={service}
              regionSlug={effectiveRegion}
            />
          </div>
        </div>
      </section>

      {!isHealthCheckupService(service) && (
        <PricingTable serviceSlug={service} serviceName={serviceName} locationName={regionName} />
      )}

      <LocationFAQ
        serviceName={serviceName}
        serviceSlug={service}
        locationName={regionName}
        regionName={regionName}
        price={pricing?.henoticPrice}
        locationSlug={effectiveRegion}
        regionSlug={effectiveRegion}
        pincode={logistics.pincode}
        turnaround={logistics.homeCollectionTurnaround}
        microNeighborhoods={logistics.microNeighborhoods}
        nearestHubName={logistics.nearestHubName}
        nearestHubLocality={logistics.nearestHubLocality}
        corridorSummary={logistics.travelSummary}
        isRegionalPartner={logistics.isRegionalPartner}
      />

      <RelatedServices currentService={service} region={effectiveRegion} />

      <section className="py-10 px-4 md:px-8 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-slate-50 border border-slate-200 p-6">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              NABL · ISO 15189 Accredited Diagnostic Network Across {regionName}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Trusted by 1,00,000+ patients · Same-day digital PDF &amp; WhatsApp reports
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-white border border-amber-200 shrink-0 text-sm font-black text-slate-900">
            ★ 4.9 / 5 <span className="text-xs font-semibold text-slate-500">Verified Google Reviews</span>
          </div>
        </div>
      </section>

      <PartnerCenters
        service={service}
        serviceName={serviceName}
        region={effectiveRegion}
        pricing={pricing}
        compact
        strictRegionOnly={!isMumbaiUmbrella}
        limit={6}
      />
    </div>
  );
}
