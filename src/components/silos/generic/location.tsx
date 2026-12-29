/**
 * Generic L4 locality page (`/services/{category}/{service}/{location}`), e.g.
 * `/services/ct-scans/ct-scan/kharghar`. Carries the LocationTemplate content of the
 * retired flat `/services/[service]/[region]/[location]` route.
 */
import React from 'react';
import type { Metadata } from 'next';
import LocationTemplate from '@/templates/LocationTemplate';
import VerifiedSiloSpecBlock from '@/components/silos/VerifiedSiloSpecBlock';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';
import { isHealthCheckupService } from '@/config/health-packages';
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
import { buildRobotsMetadata, getL3IndexingDirective } from '@/lib/seo/indexing-policy';
import { absoluteUrl, serviceLocationPath, resolveService, toMacroSlug } from '@/lib/pseo/urls';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';

export function buildGenericLocationMetadata(service: string, region: string, location: string): Metadata {
  const directive = getL3IndexingDirective(service, region, location);
  const profile = getGenericSiloService(service);
  const resolvedCategory = profile?.category || resolveService(service)?.category;
  const serviceName = profile?.displayName ?? formatSlug(service);
  const locationName = formatSlug(location);
  const regionName = getRegionDisplayName(region);
  const canonical = absoluteUrl(serviceLocationPath(service, region, location));
  const heroImage = getHeroImageForService(service);

  const title = `Best ${serviceName} in ${locationName}, ${regionName} | Henotic Diagnostics`;
  const description = isHealthCheckupService(service)
    ? `Looking for ${serviceName} in ${locationName}, ${regionName}? Book certified health checkup packages with 24/7 home sample collection in ${locationName}. NABL-accredited pathology & same-day reports.`
    : `Book NABL-accredited ${serviceName} in ${locationName}, ${regionName} at Henotic Diagnostics with PIN-matched centers and fast digital reports.`;

  const gallery =
    resolvedCategory && isSerpGalleryCategorySlug(resolvedCategory)
      ? getSerpGalleryForCategory(resolvedCategory, { keyword: serviceName, locationLabel: locationName })
      : null;

  const ogImages = gallery
    ? buildOpenGraphSerpImages(gallery.images, [
        { url: `${canonical}/opengraph-image`, width: 1200, height: 630, alt: `${serviceName} in ${locationName} | Henotic Diagnostics`, type: 'image/png' },
      ])
    : [
        { url: `${canonical}/opengraph-image`, width: 1200, height: 630, alt: `${serviceName} in ${locationName} | Henotic Diagnostics`, type: 'image/png' },
        { url: heroImage, width: 1200, height: 630, alt: `${serviceName} in ${locationName}, ${regionName} | Henotic Diagnostics` },
      ];

  return {
    title,
    description,
    keywords: `${serviceName} in ${locationName}, best ${serviceName} near me, ${serviceName} cost in ${locationName}, diagnostic center in ${locationName} ${regionName}`,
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

export default function GenericLocationPage({
  category,
  service,
  region,
  location,
}: {
  category?: string;
  service: string;
  region: string;
  location: string;
}) {
  const profile = getGenericSiloService(service);
  const formattedService = profile?.displayName ?? formatSlug(service);
  const formattedLocation = formatSlug(location);
  const formattedRegion = getRegionDisplayName(region);
  const resolvedCategory = category || profile?.category || resolveService(service)?.category || 'diagnostic-services';
  const logistics = buildLocalLogistics({
    serviceSlug: service,
    serviceName: formattedService,
    regionSlug: region,
    regionName: formattedRegion,
    locationSlug: location,
    locationName: formattedLocation,
  });

  return (
    <>
      <LocationTemplate
        service={service}
        region={region}
        location={location}
        formattedService={formattedService}
        formattedLocation={formattedLocation}
        formattedRegion={formattedRegion}
      />
      {isSerpGalleryCategorySlug(resolvedCategory) && (
        <div className="bg-slate-50 pb-6">
          <SerpImageGalleryStrip
            category={resolvedCategory}
            canonicalUrl={absoluteUrl(serviceLocationPath(service, region, location))}
            keyword={getGenericSiloService(service)?.displayName ?? formattedService}
            locationLabel={formattedLocation}
          />
        </div>
      )}
      <MicroGeoCoverageCard
        category={resolvedCategory}
        serviceSlug={service}
        serviceName={formattedService}
        regionSlug={region}
        macroRegionSlug={toMacroSlug(region)}
        regionName={formattedRegion}
        locationSlug={location}
        locationName={formattedLocation}
        pincode={logistics.pincode}
        microNeighborhoods={logistics.microNeighborhoods}
      />
      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-8 empty:hidden">
        <VerifiedSiloSpecBlock
          category={resolvedCategory}
          serviceSlug={service}
          locationSlug={location}
          regionSlug={region}
          pincode={logistics.pincode}
        />
      </div>
    </>
  );
}
