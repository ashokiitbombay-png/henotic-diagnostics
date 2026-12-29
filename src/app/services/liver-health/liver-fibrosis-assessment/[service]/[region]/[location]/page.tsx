import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  LIVER_HEALTH_HUB_PATH,
  LIVER_REGION_ALIASES,
  LIVER_SILO_BASE_PATH,
  getLiverLocationDetails,
  getLiverPricingForSlug,
  isLiverPillarSlug,
  resolveCanonicalLiverPillarSlug,
  type LiverLocationContext,
} from '@/config/liver-fibroscan';
import { getLiverPageData } from '@/lib/payload/liver-fibroscan';
import { computeLiverLocalityLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateLiverLocationGate } from '@/lib/pseo/quality-gate';
import LiverFibroscanAuthorityPage, {
  buildLiverFibroscanMetadata,
} from '@/components/liver-fibroscan/LiverFibroscanAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';
import { canonicalRegionForLocation, toMacroSlug } from '@/lib/pseo/urls';

export const revalidate = 86400;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export function generateStaticParams() {
  return [];
}

async function resolveLocalityNode(service: string, region: string, location: string) {
  const rawSvc = service.toLowerCase();
  const rawReg = region.toLowerCase();
  const rawLoc = location.toLowerCase();

  if (!isLiverPillarSlug(rawSvc)) {
    const canonicalSvc = resolveCanonicalLiverPillarSlug(rawSvc);
    if (canonicalSvc) {
      const targetLoc = getLiverLocationDetails(rawLoc);
      const targetReg = targetLoc
        ? toMacroSlug(targetLoc.region)
        : (LIVER_REGION_ALIASES[rawReg] ?? rawReg);
      return {
        kind: 'redirect' as const,
        destination: `${LIVER_SILO_BASE_PATH}/${canonicalSvc}/${targetReg}/${targetLoc?.slug ?? rawLoc}`,
      };
    }
    return { kind: 'not-found' as const };
  }

  const loc = getLiverLocationDetails(rawLoc);
  if (!loc) return { kind: 'not-found' as const };

  const canonicalMacro = toMacroSlug(loc.region);
  if (rawReg !== canonicalMacro) {
    return {
      kind: 'redirect' as const,
      destination: `${LIVER_SILO_BASE_PATH}/${rawSvc}/${canonicalMacro}/${loc.slug}`,
    };
  }

  const logistics = computeLiverLocalityLogistics(loc.slug);
  if (!logistics) return { kind: 'not-found' as const };

  const locCtx: LiverLocationContext = {
    regionSlug: loc.region,
    regionName: loc.regionName,
    macroRegionSlug: logistics.macroRegionSlug,
    macroRegionName: logistics.macroRegionName,
    isMacroHub: false,
    locationSlug: loc.slug,
    locationName: loc.name,
    pincode: loc.pincode,
    latitude: loc.latitude,
    longitude: loc.longitude,
    coldChainEta: logistics.coldChainEtaMinutes,
    nearestPartnerHub: logistics.nearestHubName,
    nearestHubLocality: logistics.nearestHubLocality,
    nearestHubPincode: logistics.nearestHubPincode,
    distanceToNearestHubKm: logistics.distanceToNearestHubKm,
    distanceToFlagshipKm: logistics.distanceToFlagshipKm,
    corridorSummary: logistics.corridorSummary,
    canonicalPath: `${LIVER_SILO_BASE_PATH}/${rawSvc}/${canonicalMacro}/${loc.slug}`,
    microNeighborhoods: logistics.microNeighborhoods,
    nearestSiblings: logistics.nearestSiblings.map((sib) => ({
      ...sib,
      href: `${LIVER_SILO_BASE_PATH}/${rawSvc}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
    })),
  };

  const data = await getLiverPageData(rawSvc, locCtx);
  if (!data) return { kind: 'not-found' as const };

  const guard = evaluateLiverLocationGate({
    serviceSlug: rawSvc,
    locationSlug: loc.slug,
    isMacroHub: false,
    latitude: loc.latitude,
    longitude: loc.longitude,
    pincode: loc.pincode,
    distanceToNearestHubKm: logistics.distanceToNearestHubKm,
    coldChainEta: logistics.coldChainEtaMinutes,
    corridorSummary: logistics.corridorSummary,
    metaTitle: data.page.metaTitle,
    metaDescription: data.page.metaDescription,
    h1: data.page.h1,
    quickAnswer: data.page.quickAnswer,
    faqCount: data.page.faqs.length,
    nearestSiblingCount: logistics.nearestSiblings.length,
    microNeighborhoodCount: logistics.microNeighborhoods.length,
    exactPincodePartnersCount: logistics.exactPincodePartnersCount,
  });

  return { kind: 'locality' as const, service: rawSvc, canonicalMacro, loc, logistics, data, guard };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string; region: string; location: string }>;
}): Promise<Metadata> {
  const { service, region, location } = await params;
  const resolved = await resolveLocalityNode(service, region, location);
  if (resolved.kind !== 'locality') return {};

  const { loc, logistics, data, guard } = resolved;
  const canonicalUrl = `${BASE_URL}${LIVER_SILO_BASE_PATH}/${resolved.service}/${resolved.canonicalMacro}/${loc.slug}`;
  const enrichedData = !data.page.h1
    .toLowerCase()
    .includes(logistics.macroRegionName.toLowerCase())
    ? {
        ...data,
        page: {
          ...data.page,
          h1: `${data.page.h1}, ${logistics.macroRegionName}`,
          metaTitle: data.page.metaTitle.includes(logistics.macroRegionName)
            ? data.page.metaTitle
            : data.page.metaTitle.replace(
                /\s*\|\s*Henotic(?:\s+Diagnostics)?$/i,
                `, ${logistics.macroRegionName} | Henotic`,
              ),
        },
      }
    : data;

  return buildLiverFibroscanMetadata(enrichedData, {
    canonicalUrl,
    index: guard.isIndexable,
    extraOgImages: [
      {
        url: `${canonicalUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${data.page.keyword} in ${loc.name}, ${logistics.macroRegionName} — Henotic Diagnostics`,
        type: 'image/png',
      },
    ],
  });
}

/**
 * L5 Locality Page (`/services/liver-health/liver-fibrosis-assessment/[service]/[region]/[location]`).
 * Displays PIN-matched Partner Center Rate Cards & MicroGeoCoverageCard strictly here.
 */
export default async function LiverLocalityPage({
  params,
}: {
  params: Promise<{ service: string; region: string; location: string }>;
}) {
  const { service, region, location } = await params;
  const resolved = await resolveLocalityNode(service, region, location);

  if (resolved.kind === 'redirect') permanentRedirect(resolved.destination);
  if (resolved.kind === 'not-found') notFound();

  const { canonicalMacro, loc, logistics, data } = resolved;
  const displayPricing = getLiverPricingForSlug(resolved.service);
  const canonicalUrl = `${BASE_URL}${LIVER_SILO_BASE_PATH}/${resolved.service}/${canonicalMacro}/${loc.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Liver Health', url: LIVER_HEALTH_HUB_PATH },
    { name: 'Liver Fibrosis Assessment', url: LIVER_SILO_BASE_PATH },
    { name: data.page.keyword, url: `${LIVER_SILO_BASE_PATH}/${resolved.service}` },
    { name: logistics.macroRegionName, url: `${LIVER_SILO_BASE_PATH}/${resolved.service}/${canonicalMacro}` },
    { name: loc.name, url: `${LIVER_SILO_BASE_PATH}/${resolved.service}/${canonicalMacro}/${loc.slug}` },
  ];

  return (
    <LiverFibroscanAuthorityPage
      data={data}
      canonicalUrl={canonicalUrl}
      customBreadcrumbs={breadcrumbs}
      logistics={logistics}
      afterHeroSlot={
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Nearest Verified Hub</p>
                <p className="font-extrabold text-slate-950">{logistics.nearestHubName}</p>
                <p className="text-[11px] font-semibold text-purple-700">
                  ~{logistics.distanceToNearestHubKm.toFixed(1)} km · PIN {logistics.nearestHubPincode}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Area &amp; PIN Covered</p>
                <p className="font-extrabold text-slate-950">
                  {loc.name} · PIN {loc.pincode}
                </p>
                <p className="text-[11px] text-slate-600">{logistics.coldChainEtaMinutes}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Corridor &amp; Access</p>
                <p className="font-semibold text-slate-700">{logistics.corridorSummary}</p>
              </div>
            </div>
          </div>
        </div>
      }
      afterSuiteSlot={
        <div className="space-y-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <MicroGeoCoverageCard
              category="liver-health/liver-fibrosis-assessment"
              serviceSlug={resolved.service}
              serviceName={data.page.keyword}
              locationName={loc.name}
              regionSlug={loc.region}
              macroRegionSlug={canonicalMacro}
              regionName={logistics.macroRegionName}
              locationSlug={loc.slug}
              pincode={loc.pincode}
            />
          </div>
          <PartnerCenters
            service={resolved.service}
            serviceName={displayPricing.serviceName}
            pricing={displayPricing}
            region={loc.region}
            locationName={loc.name}
            pincode={loc.pincode}
            compact
            uniqueTriplet
          />
        </div>
      }
      showRegionDirectory
    />
  );
}
