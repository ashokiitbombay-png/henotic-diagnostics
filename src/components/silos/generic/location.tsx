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
import { formatSlug } from '@/lib/utils';
import { buildLocalLogistics } from '@/lib/seo/local-content-builder';
import { buildRobotsMetadata, getL3IndexingDirective } from '@/lib/seo/indexing-policy';
import { absoluteUrl, serviceLocationPath, resolveService, toMacroSlug } from '@/lib/pseo/urls';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';

export function buildGenericLocationMetadata(service: string, region: string, location: string): Metadata {
  const directive = getL3IndexingDirective(service, region, location);
  const serviceName = formatSlug(service);
  const locationName = formatSlug(location);
  const regionName = getRegionDisplayName(region);
  const canonical = absoluteUrl(serviceLocationPath(service, region, location));
  const heroImage = getHeroImageForService(service);

  const title = `Best ${serviceName} in ${locationName}, ${regionName} | Henotic Diagnostics`;
  const description = isHealthCheckupService(service)
    ? `Looking for ${serviceName} in ${locationName}, ${regionName}? Book certified health checkup packages with 24/7 home sample collection in ${locationName}. NABL-accredited pathology & same-day reports.`
    : `Looking for a ${serviceName} in ${locationName}? Henotic Diagnostics offers highly accurate, NABL-accredited imaging and pathology with same-day reports. Book now!`;

  return {
    title,
    description,
    keywords: `${serviceName} in ${locationName}, best ${serviceName} near me, ${serviceName} cost in ${locationName}, diagnostic center in ${locationName} ${regionName}`,
    robots: buildRobotsMetadata(directive.index),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonical,
      images: [
        { url: `${canonical}/opengraph-image`, width: 1200, height: 630, alt: `${serviceName} in ${locationName} | Henotic Diagnostics`, type: 'image/png' },
        { url: heroImage, width: 1200, height: 630, alt: `${serviceName} in ${locationName}, ${regionName} | Henotic Diagnostics` },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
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
  const formattedService = formatSlug(service);
  const formattedLocation = formatSlug(location);
  const formattedRegion = getRegionDisplayName(region);
  const resolvedCategory = category || resolveService(service)?.category || 'diagnostic-services';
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
