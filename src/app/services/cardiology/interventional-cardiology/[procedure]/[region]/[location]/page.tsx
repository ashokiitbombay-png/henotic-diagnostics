import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  INTERVENTIONAL_REGION_ALIASES,
  INTERVENTIONAL_SILO_BASE_PATH,
  getInterventionalLocationDetails,
  getInterventionalPricingForSlug,
  isInterventionalPillarSlug,
  resolveCanonicalInterventionalPillarSlug,
  type InterventionalLocationContext,
} from '@/config/interventional-cardiology';
import { getInterventionalPageData } from '@/lib/payload/interventional-cardiology';
import { computeInterventionalLocalityLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateInterventionalLocationGate } from '@/lib/pseo/quality-gate';
import InterventionalCardiologyAuthorityPage, {
  buildInterventionalCardiologyMetadata,
} from '@/components/interventional-cardiology/InterventionalCardiologyAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';
import { canonicalRegionForLocation, toMacroSlug } from '@/lib/pseo/urls';

export const revalidate = 86400;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export function generateStaticParams() {
  return [];
}

async function resolveLocalityNode(procedure: string, region: string, location: string) {
  const rawProc = procedure.toLowerCase();
  const rawReg = region.toLowerCase();
  const rawLoc = location.toLowerCase();

  if (!isInterventionalPillarSlug(rawProc)) {
    const canonicalProc = resolveCanonicalInterventionalPillarSlug(rawProc);
    if (canonicalProc) {
      const targetLoc = getInterventionalLocationDetails(rawLoc);
      const targetReg = targetLoc
        ? toMacroSlug(targetLoc.region)
        : INTERVENTIONAL_REGION_ALIASES[rawReg] ?? rawReg;
      return {
        kind: 'redirect' as const,
        destination: `${INTERVENTIONAL_SILO_BASE_PATH}/${canonicalProc}/${targetReg}/${targetLoc?.slug ?? rawLoc}`,
      };
    }
    return { kind: 'not-found' as const };
  }

  const loc = getInterventionalLocationDetails(rawLoc);
  if (!loc) return { kind: 'not-found' as const };

  const canonicalMacro = toMacroSlug(loc.region);
  if (rawReg !== canonicalMacro) {
    return {
      kind: 'redirect' as const,
      destination: `${INTERVENTIONAL_SILO_BASE_PATH}/${rawProc}/${canonicalMacro}/${loc.slug}`,
    };
  }

  const logistics = computeInterventionalLocalityLogistics(loc.slug);
  if (!logistics) return { kind: 'not-found' as const };

  const locCtx: InterventionalLocationContext = {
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
    canonicalPath: `${INTERVENTIONAL_SILO_BASE_PATH}/${rawProc}/${canonicalMacro}/${loc.slug}`,
    microNeighborhoods: logistics.microNeighborhoods,
    nearestSiblings: logistics.nearestSiblings.map((sib) => ({
      ...sib,
      href: `${INTERVENTIONAL_SILO_BASE_PATH}/${rawProc}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
    })),
  };

  const data = await getInterventionalPageData(rawProc, locCtx);
  if (!data) return { kind: 'not-found' as const };

  const guard = evaluateInterventionalLocationGate({
    procedureSlug: rawProc,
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

  return { kind: 'locality' as const, procedure: rawProc, canonicalMacro, loc, logistics, data, guard };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ procedure: string; region: string; location: string }>;
}): Promise<Metadata> {
  const { procedure, region, location } = await params;
  const resolved = await resolveLocalityNode(procedure, region, location);
  if (resolved.kind !== 'locality') return {};

  const { loc, logistics, data, guard } = resolved;
  const canonicalUrl = `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${resolved.canonicalMacro}/${loc.slug}`;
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

  return buildInterventionalCardiologyMetadata(enrichedData, {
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
 * L5 Hyperlocal Locality / Sector / Landmark Page:
 *   /services/cardiology/interventional-cardiology/[procedure]/[region]/[location]
 * Strictly renders PIN-code-matched Partner Center Rate Cards at bottom via `PartnerCenters`.
 */
export default async function InterventionalLocalityPage({
  params,
}: {
  params: Promise<{ procedure: string; region: string; location: string }>;
}) {
  const { procedure, region, location } = await params;
  const resolved = await resolveLocalityNode(procedure, region, location);

  if (resolved.kind === 'redirect') permanentRedirect(resolved.destination);
  if (resolved.kind === 'not-found') notFound();

  const { loc, logistics, data } = resolved;
  const displayPricing = getInterventionalPricingForSlug(resolved.procedure);
  const canonicalUrl = `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${resolved.canonicalMacro}/${loc.slug}`;

  const enrichedData = !data.page.h1
    .toLowerCase()
    .includes(logistics.macroRegionName.toLowerCase())
    ? {
        ...data,
        page: {
          ...data.page,
          h1: `${data.page.h1}, ${logistics.macroRegionName}`,
        },
      }
    : data;

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Cardiology', url: '/services/cardiology' },
    { name: 'Interventional Cardiology', url: INTERVENTIONAL_SILO_BASE_PATH },
    { name: displayPricing.serviceName, url: `${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}` },
    {
      name: logistics.macroRegionName,
      url: `${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${resolved.canonicalMacro}`,
    },
    { name: loc.name, url: `${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${resolved.canonicalMacro}/${loc.slug}` },
  ];

  return (
    <InterventionalCardiologyAuthorityPage
      data={enrichedData}
      canonicalUrl={canonicalUrl}
      customBreadcrumbs={breadcrumbs}
      logistics={logistics}
      afterHeroSlot={
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">
                  Nearest Cardiac Hub · PIN {loc.pincode}
                </p>
                <p className="font-extrabold text-slate-950">
                  {logistics.nearestHubName} ({logistics.distanceToNearestHubKm.toFixed(1)} km)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Cath Lab &amp; Reporting</p>
                <p className="font-extrabold text-slate-950">{logistics.coldChainEtaMinutes}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Route Corridor</p>
                <p className="font-semibold text-slate-700">{logistics.corridorSummary}</p>
              </div>
            </div>
          </div>
        </div>
      }
      afterSuiteSlot={
        <>
          <MicroGeoCoverageCard
            category="cardiology/interventional-cardiology"
            serviceSlug={resolved.procedure}
            serviceName={displayPricing.serviceName}
            regionSlug={loc.region}
            macroRegionSlug={resolved.canonicalMacro}
            regionName={logistics.macroRegionName}
            locationSlug={loc.slug}
            locationName={loc.name}
            pincode={loc.pincode}
            microNeighborhoods={logistics.microNeighborhoods}
          />
          <PartnerCenters
            service={resolved.procedure}
            serviceName={displayPricing.serviceName}
            pricing={displayPricing}
            region={loc.region}
            locationSlug={loc.slug}
            locationName={loc.name}
            pincode={loc.pincode}
            compact
            uniqueTriplet
          />
        </>
      }
      showRegionDirectory
    />
  );
}
