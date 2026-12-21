import React from "react";
import { Metadata } from "next";
import { notFound } from 'next/navigation';
import LocationTemplate from "@/templates/LocationTemplate";
import { formatSlug } from "@/lib/utils";
import { isValidServiceSlug, isValidLocationForRegion } from '@/lib/seo/slug-validator';
import { isHealthCheckupService } from '@/config/health-packages';
import { getHeroImageForService } from '@/config/services';
import { REGION_NAMES, CITY_MICRO_NEIGHBORHOODS } from '@/config/locations';
import { getPayloadLocation } from '@/lib/payload/locations';
import { isNiptService, type NiptLocationContext } from '@/config/nipt-test';
import { getNiptPageData } from '@/lib/payload/nipt-tests';
import NiptAuthorityPage, { buildNiptMetadata } from '@/components/nipt-test/NiptAuthorityPage';
import { isDexaService, type DexaLocationContext } from '@/config/dexa-scan';
import { getDexaPageData } from '@/lib/payload/dexa-scans';
import DexaAuthorityPage, { buildDexaMetadata } from '@/components/dexa-scan/DexaAuthorityPage';
import { isAllergyService, type AllergyLocationContext } from '@/config/allergy-test';
import { getAllergyPageData } from '@/lib/payload/allergy-tests';
import AllergyAuthorityPage, { buildAllergyMetadata } from '@/components/allergy-test/AllergyAuthorityPage';
import { isLiquidBiopsyService, type LiquidBiopsyLocationContext } from '@/config/liquid-biopsy';
import { getLiquidBiopsyPageData } from '@/lib/payload/liquid-biopsy';
import LiquidBiopsyAuthorityPage, { buildLiquidBiopsyMetadata } from '@/components/liquid-biopsy/LiquidBiopsyAuthorityPage';
import { isWesService, type WesLocationContext } from '@/config/wes-test';
import { getWesPageData } from '@/lib/payload/wes-tests';
import { getPricingForService } from '@/config/pricing';
import { computeWesHubLogistics, type WesHubLogistics } from '@/lib/pseo/haversine-hub';
import WesAuthorityPage, { buildWesMetadata } from '@/components/wes-test/WesAuthorityPage';
import CrossLocationLinks from '@/components/seo/CrossLocationLinks';
import ServiceAreaTargeting from '@/components/seo/ServiceAreaTargeting';
import PeopleAlsoSearchFor from '@/components/seo/PeopleAlsoSearchFor';
import RelatedServices from '@/components/seo/RelatedServices';
import LocalSEOMastery from '@/components/seo/LocalSEOMastery';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { buildRobotsMetadata, getL3IndexingDirective } from '@/lib/seo/indexing-policy';

export const revalidate = 604800; // 7 days cache revalidation

async function resolveNiptLocationContext(region: string, location: string): Promise<NiptLocationContext> {
  const locMeta = await getPayloadLocation(location, region);
  return {
    regionSlug: region,
    regionName: locMeta?.regionName || REGION_NAMES[region] || formatSlug(region),
    locationSlug: location,
    locationName: locMeta?.name || formatSlug(location),
    cityName: locMeta?.city || REGION_NAMES[region] || formatSlug(region),
    pincode: locMeta?.pincode,
    homeCollectionTurnaround: locMeta?.homeCollectionTurnaround,
    nearestPartnerHub: locMeta?.nearestPartnerHub,
    serviceTier: locMeta?.serviceTier,
    latitude: locMeta?.latitude,
    longitude: locMeta?.longitude,
    microNeighborhoods: CITY_MICRO_NEIGHBORHOODS[location.toLowerCase()] || [],
  };
}

async function resolveDexaLocationContext(region: string, location: string): Promise<DexaLocationContext> {
  const locMeta = await getPayloadLocation(location, region);
  return {
    regionSlug: region,
    regionName: locMeta?.regionName || REGION_NAMES[region] || formatSlug(region),
    locationSlug: location,
    locationName: locMeta?.name || formatSlug(location),
    pincode: locMeta?.pincode,
    latitude: locMeta?.latitude,
    longitude: locMeta?.longitude,
    homeCollectionTurnaround: locMeta?.homeCollectionTurnaround,
    nearestPartnerHub: locMeta?.nearestPartnerHub,
    microNeighborhoods: CITY_MICRO_NEIGHBORHOODS[location.toLowerCase()] || [],
  };
}

async function resolveAllergyLocationContext(region: string, location: string): Promise<AllergyLocationContext> {
  const locMeta = await getPayloadLocation(location, region);
  return {
    regionSlug: region,
    regionName: locMeta?.regionName || REGION_NAMES[region] || formatSlug(region),
    locationSlug: location,
    locationName: locMeta?.name || formatSlug(location),
    pincode: locMeta?.pincode,
    latitude: locMeta?.latitude,
    longitude: locMeta?.longitude,
    homeCollectionTurnaround: locMeta?.homeCollectionTurnaround,
    nearestPartnerHub: locMeta?.nearestPartnerHub,
    microNeighborhoods: CITY_MICRO_NEIGHBORHOODS[location.toLowerCase()] || [],
  };
}

async function resolveLiquidBiopsyLocationContext(region: string, location: string): Promise<LiquidBiopsyLocationContext> {
  const locMeta = await getPayloadLocation(location, region);
  return {
    regionSlug: region,
    regionName: locMeta?.regionName || REGION_NAMES[region] || formatSlug(region),
    locationSlug: location,
    locationName: locMeta?.name || formatSlug(location),
    pincode: locMeta?.pincode,
    latitude: locMeta?.latitude,
    longitude: locMeta?.longitude,
    homeCollectionTurnaround: locMeta?.homeCollectionTurnaround,
    nearestPartnerHub: locMeta?.nearestPartnerHub,
    microNeighborhoods: CITY_MICRO_NEIGHBORHOODS[location.toLowerCase()] || [],
  };
}

async function resolveWesLocationContext(
  region: string,
  location: string,
): Promise<{ locCtx: WesLocationContext; logistics?: WesHubLogistics }> {
  const [locMeta, logisticsRaw] = await Promise.all([
    getPayloadLocation(location, region),
    Promise.resolve(computeWesHubLogistics(location)),
  ]);
  const logistics = logisticsRaw ?? undefined;
  const locCtx: WesLocationContext = {
    regionSlug: region,
    regionName: locMeta?.regionName || logistics?.location.regionName || REGION_NAMES[region] || formatSlug(region),
    macroRegionSlug: logistics?.macroRegionSlug,
    macroRegionName: logistics?.macroRegionName,
    locationSlug: location,
    locationName: locMeta?.name || logistics?.location.name || formatSlug(location),
    cityName: locMeta?.city || logistics?.location.city || REGION_NAMES[region] || formatSlug(region),
    pincode: locMeta?.pincode || logistics?.location.pincode,
    latitude: locMeta?.latitude ?? logistics?.location.latitude,
    longitude: locMeta?.longitude ?? logistics?.location.longitude,
    homeCollectionTurnaround:
      locMeta?.homeCollectionTurnaround ||
      (logistics ? `Cold-chain EDTA pickup in ${logistics.coldChainEtaMinutes}` : undefined),
    coldChainEta: logistics?.coldChainEtaMinutes,
    coldChainProtocol: logistics?.coldChainProtocol,
    nearestPartnerHub: locMeta?.nearestPartnerHub || logistics?.nearestHubName,
    nearestHubLocality: logistics?.nearestHubLocality,
    nearestHubPincode: logistics?.nearestHubPincode,
    distanceToNearestHubKm: logistics?.distanceToNearestHubKm ?? null,
    distanceToFlagshipKm: logistics?.distanceToFlagshipKm ?? null,
    corridorSummary: logistics?.corridorSummary,
    serviceTier: locMeta?.serviceTier,
    microNeighborhoods: logistics?.microNeighborhoods?.length
      ? logistics.microNeighborhoods
      : CITY_MICRO_NEIGHBORHOODS[location.toLowerCase()] || [],
    nearestSiblings: logistics?.nearestSiblings,
  };
  return { locCtx, logistics };
}

// ==========================================
// 1. DYNAMIC SEO METADATA GENERATOR
// ==========================================
export async function generateMetadata({ params }: { params: Promise<{ service: string, region: string, location: string }> }): Promise<Metadata> {
  const resolvedParams = await params;

  if (isNiptService(resolvedParams.service)) {
    const locCtx = await resolveNiptLocationContext(resolvedParams.region, resolvedParams.location);
    const niptData = await getNiptPageData(resolvedParams.service, locCtx);
    if (niptData) return buildNiptMetadata(niptData);
  }

  if (isDexaService(resolvedParams.service)) {
    const locCtx = await resolveDexaLocationContext(resolvedParams.region, resolvedParams.location);
    const dexaData = await getDexaPageData(resolvedParams.service, locCtx);
    if (dexaData) return buildDexaMetadata(dexaData);
  }

  if (isAllergyService(resolvedParams.service)) {
    const locCtx = await resolveAllergyLocationContext(resolvedParams.region, resolvedParams.location);
    const allergyData = await getAllergyPageData(resolvedParams.service, locCtx);
    if (allergyData) return buildAllergyMetadata(allergyData);
  }

  if (isLiquidBiopsyService(resolvedParams.service)) {
    const locCtx = await resolveLiquidBiopsyLocationContext(resolvedParams.region, resolvedParams.location);
    const lbData = await getLiquidBiopsyPageData(resolvedParams.service, locCtx);
    if (lbData) return buildLiquidBiopsyMetadata(lbData);
  }

  if (isWesService(resolvedParams.service)) {
    const wesDirective = getL3IndexingDirective(
      resolvedParams.service,
      resolvedParams.region,
      resolvedParams.location,
    );
    const { locCtx } = await resolveWesLocationContext(resolvedParams.region, resolvedParams.location);
    const wesData = await getWesPageData(resolvedParams.service, locCtx);
    if (wesData) {
      return buildWesMetadata(wesData, {
        canonicalUrl: wesDirective.canonicalUrl,
        index: wesDirective.index,
      });
    }
  }

  const directive = getL3IndexingDirective(
    resolvedParams.service,
    resolvedParams.region,
    resolvedParams.location
  );

  const serviceName = formatSlug(resolvedParams.service);
  const locationName = formatSlug(resolvedParams.location);
  const regionName = formatSlug(resolvedParams.region);

  const title = `Best ${serviceName} in ${locationName}, ${regionName} | Henotic Diagnostics`;
  const isHealth = isHealthCheckupService(resolvedParams.service);
  const description = isHealth
    ? `Looking for ${serviceName} in ${locationName}, ${regionName}? Book certified health checkup packages with 24/7 home sample collection in ${locationName}. NABL-accredited pathology & same-day reports.`
    : `Looking for a ${serviceName} in ${locationName}? Henotic Diagnostics offers highly accurate, NABL-accredited imaging and pathology with same-day reports. Book now!`;
  const canonicalUrl = directive.canonicalUrl;
  const heroImage = getHeroImageForService(resolvedParams.service);

  return {
    title,
    description,
    keywords: `${serviceName} in ${locationName}, best ${serviceName} near me, ${serviceName} cost in ${locationName}, diagnostic center in ${locationName} ${regionName}`,
    robots: buildRobotsMetadata(directive.index),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalUrl,
      images: [{
        url: heroImage,
        width: 1200,
        height: 630,
        alt: `${serviceName} in ${locationName}, ${regionName} | Henotic Diagnostics`,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [heroImage],
    },
  };
}

// ==========================================
// 2. STATIC PARAMETERS GENERATOR (PRE-RENDERING)
// ==========================================
// Pre-render top priority service×location combos from the ISR manifest.
// Remaining combos render on-demand via ISR (dynamicParams = true).
import { getLocationPriorities } from '@/lib/seo/build-priorities';

export async function generateStaticParams() {
  return getLocationPriorities();
}

// ==========================================
// 3. MAIN LANDING PAGE COMPONENT
// ==========================================
export default async function ServiceLocationPage({ params }: { params: Promise<{ service: string, region: string, location: string }> }) {
  const resolvedParams = await params;

  // Slug validation: prevent CDN cache pollution + cross-region injection
  if (!isValidServiceSlug(resolvedParams.service) || !isValidLocationForRegion(resolvedParams.region, resolvedParams.location)) {
    notFound();
  }

  // 🧬 NIPT hyper-local micro-city authority experience across all 361 cities
  if (isNiptService(resolvedParams.service)) {
    const locCtx = await resolveNiptLocationContext(resolvedParams.region, resolvedParams.location);
    const niptData = await getNiptPageData(resolvedParams.service, locCtx);
    if (niptData) {
      return (
        <NiptAuthorityPage
          data={niptData}
          afterSuiteSlot={
            <div className="space-y-4">
              <CrossLocationLinks
                service={resolvedParams.service}
                region={resolvedParams.region}
                currentLocation={resolvedParams.location}
              />
              <ServiceAreaTargeting
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PeopleAlsoSearchFor currentServiceSlug={resolvedParams.service} />
              <RelatedServices
                currentService={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <LocalSEOMastery
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PartnerCenters
                service={resolvedParams.service}
                serviceName={formatSlug(resolvedParams.service)}
                region={resolvedParams.region}
                locationSlug={resolvedParams.location}
                locationName={formatSlug(resolvedParams.location)}
                pincode={locCtx.pincode}
                compact
                strictPincodeOnly
                limit={6}
              />
            </div>
          }
        />
      );
    }
  }

  // 🦴 DEXA hyper-local micro-city authority experience across all 350+ locations
  if (isDexaService(resolvedParams.service)) {
    const locCtx = await resolveDexaLocationContext(resolvedParams.region, resolvedParams.location);
    const dexaData = await getDexaPageData(resolvedParams.service, locCtx);
    if (dexaData) {
      return (
        <DexaAuthorityPage
          data={dexaData}
          afterSuiteSlot={
            <div className="space-y-4">
              <CrossLocationLinks
                service={resolvedParams.service}
                region={resolvedParams.region}
                currentLocation={resolvedParams.location}
              />
              <ServiceAreaTargeting
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PeopleAlsoSearchFor currentServiceSlug={resolvedParams.service} />
              <RelatedServices
                currentService={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <LocalSEOMastery
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PartnerCenters
                service={resolvedParams.service}
                serviceName={formatSlug(resolvedParams.service)}
                region={resolvedParams.region}
                locationSlug={resolvedParams.location}
                locationName={formatSlug(resolvedParams.location)}
                pincode={locCtx.pincode}
                compact
                strictPincodeOnly
                limit={6}
              />
            </div>
          }
        />
      );
    }
  }

  // 🧪 Allergy hyper-local micro-city authority experience across all 350+ locations
  if (isAllergyService(resolvedParams.service)) {
    const locCtx = await resolveAllergyLocationContext(resolvedParams.region, resolvedParams.location);
    const allergyData = await getAllergyPageData(resolvedParams.service, locCtx);
    if (allergyData) {
      return (
        <AllergyAuthorityPage
          data={allergyData}
          afterSuiteSlot={
            <div className="space-y-4">
              <CrossLocationLinks
                service={resolvedParams.service}
                region={resolvedParams.region}
                currentLocation={resolvedParams.location}
              />
              <ServiceAreaTargeting
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PeopleAlsoSearchFor currentServiceSlug={resolvedParams.service} />
              <RelatedServices
                currentService={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <LocalSEOMastery
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PartnerCenters
                service={resolvedParams.service}
                serviceName={formatSlug(resolvedParams.service)}
                region={resolvedParams.region}
                locationSlug={resolvedParams.location}
                locationName={formatSlug(resolvedParams.location)}
                pincode={locCtx.pincode}
                compact
                strictPincodeOnly
                limit={6}
              />
            </div>
          }
        />
      );
    }
  }

  // 🧬 Liquid Biopsy NGS hyper-local micro-city authority experience across all 350/361 locations
  if (isLiquidBiopsyService(resolvedParams.service)) {
    const locCtx = await resolveLiquidBiopsyLocationContext(resolvedParams.region, resolvedParams.location);
    const lbData = await getLiquidBiopsyPageData(resolvedParams.service, locCtx);
    if (lbData) {
      return (
        <LiquidBiopsyAuthorityPage
          data={lbData}
          afterSuiteSlot={
            <div className="space-y-4">
              <CrossLocationLinks
                service={resolvedParams.service}
                region={resolvedParams.region}
                currentLocation={resolvedParams.location}
              />
              <ServiceAreaTargeting
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PeopleAlsoSearchFor currentServiceSlug={resolvedParams.service} />
              <RelatedServices
                currentService={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <LocalSEOMastery
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PartnerCenters
                service={resolvedParams.service}
                serviceName={formatSlug(resolvedParams.service)}
                region={resolvedParams.region}
                locationSlug={resolvedParams.location}
                locationName={formatSlug(resolvedParams.location)}
                pincode={locCtx.pincode}
                compact
                strictPincodeOnly
                limit={6}
              />
            </div>
          }
        />
      );
    }
  }

  // 🧬 Whole Exome Sequencing (WES) hyper-local micro-city authority experience
  if (isWesService(resolvedParams.service)) {
    const wesDirective = getL3IndexingDirective(
      resolvedParams.service,
      resolvedParams.region,
      resolvedParams.location,
    );
    const { locCtx, logistics } = await resolveWesLocationContext(resolvedParams.region, resolvedParams.location);
    const wesData = await getWesPageData(resolvedParams.service, locCtx);
    if (wesData) {
      const regionName = locCtx.regionName || REGION_NAMES[resolvedParams.region] || formatSlug(resolvedParams.region);
      const locationName = locCtx.locationName || formatSlug(resolvedParams.location);
      return (
        <WesAuthorityPage
          data={wesData}
          basePath="/services"
          canonicalUrl={wesDirective.canonicalUrl}
          logistics={logistics}
          customBreadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services' },
            { name: wesData.page.keyword, url: `/services/${resolvedParams.service}` },
            { name: regionName, url: `/services/${resolvedParams.service}/${resolvedParams.region}` },
            { name: locationName, url: `/services/${resolvedParams.service}/${resolvedParams.region}/${resolvedParams.location}` },
          ]}
          afterSuiteSlot={
            <div className="space-y-4">
              <CrossLocationLinks
                service={resolvedParams.service}
                region={resolvedParams.region}
                currentLocation={resolvedParams.location}
              />
              <ServiceAreaTargeting
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PeopleAlsoSearchFor currentServiceSlug={resolvedParams.service} />
              <RelatedServices
                currentService={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <LocalSEOMastery
                service={resolvedParams.service}
                region={resolvedParams.region}
                location={resolvedParams.location}
              />
              <PartnerCenters
                service={resolvedParams.service}
                serviceName={formatSlug(resolvedParams.service)}
                region={resolvedParams.region}
                locationSlug={resolvedParams.location}
                locationName={locationName}
                pincode={locCtx.pincode}
                pricing={getPricingForService(resolvedParams.service)}
                compact
                uniqueTriplet
                limit={3}
              />
            </div>
          }
        />
      );
    }
  }

  const serviceName = formatSlug(resolvedParams.service);
  const locationName = formatSlug(resolvedParams.location);
  const regionName = formatSlug(resolvedParams.region);

  return (
    <LocationTemplate
      service={resolvedParams.service}
      region={resolvedParams.region}
      location={resolvedParams.location}
      formattedService={serviceName}
      formattedLocation={locationName}
      formattedRegion={regionName}
    />
  );
}