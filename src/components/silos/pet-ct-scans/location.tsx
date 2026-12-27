import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  PET_CT_MACRO_HUBS,
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  getAllCanonicalPetCtLocalities,
  getPetCtLocationDetails,
  getPetCtMacroRegion,
  type PetCtLocationContext,
} from '@/config/pet-ct-scans';
import { getPetCtPageData } from '@/lib/payload/pet-ct-scans';
import { getPricingForService } from '@/config/pricing';
import {
  computePetCtLocalityLogistics,
  computePetCtMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluatePetCtLocationGate } from '@/lib/pseo/quality-gate';
import {
  getCanonicalPetCtLocationSlug,
  isPetCtLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import PetCtAuthorityPage, { buildPetCtMetadata } from '@/components/pet-ct-scans/PetCtAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { canonicalRegionForLocation, isSiloLocationEnabled, toMacroSlug } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';

const BASE_URL = 'https://www.henoticdiagnostics.com';

const FALLBACK_PET_PRICING = {
  serviceSlug: 'pet-ct',
  serviceName: 'PET-CT Scan',
  henoticPrice: 18000,
  marketPrice: 24000,
  savings: 25,
  currency: 'INR',
  category: 'PET CT & Nuclear Medicine',
};

export async function generateStaticParams() {
  const macroParams = PET_CT_MACRO_HUBS.map((hub) => ({
    petSlug: PRIMARY_PET_CT_SLUG,
    locationSlug: hub.slug,
  }));

  const priorityLocalities = getAllCanonicalPetCtLocalities()
    .filter(
      (l) =>
        l.region === 'navi-mumbai' ||
        [
          'dadar', 'worli', 'parel', 'colaba', 'bandra', 'andheri-west', 'powai',
          'chembur', 'ghatkopar', 'thane-west', 'kalyan-west', 'dombivli', 'mira-road',
          'bavdhan', 'wakad', 'baner', 'hinjewadi', 'kothrud', 'kharadi', 'hadapsar',
          'ravet', 'alibag', 'karjat',
        ].includes(l.slug),
    )
    .slice(0, 50)
    .map((loc) => ({
      petSlug: PRIMARY_PET_CT_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(petSlug: string, locationSlug: string, regionSlug?: string) {
  const activeSlug = petSlug.toLowerCase();
  if (!isSiloLocationEnabled('pet-ct-scans', activeSlug)) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isPetCtLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: (() => {
        const canonicalLoc = getCanonicalPetCtLocationSlug(rawLoc);
        const macro = canonicalRegionForLocation(canonicalLoc);
        return macro
          ? `${PET_CT_SILO_BASE_PATH}/${activeSlug}/${macro}/${canonicalLoc}`
          : `${PET_CT_SILO_BASE_PATH}/${activeSlug}/${canonicalLoc}`;
      })(),
    };
  }

  const macroHub = getPetCtMacroRegion(rawLoc);
  if (macroHub) {
    if (regionSlug) {
      return { kind: 'not-found' as const };
    }
    const macroLogistics = computePetCtMacroHubLogistics(macroHub.slug)!;
    const locCtx: PetCtLocationContext = {
      regionSlug: macroHub.primaryLegacyRegion,
      regionName: macroHub.name,
      macroRegionSlug: macroHub.slug,
      macroRegionName: macroHub.name,
      isMacroHub: true,
      coldChainEta: macroLogistics.coldChainEtaMinutes,
      nearestPartnerHub: macroLogistics.nearestHubName,
      nearestHubLocality: macroLogistics.nearestHubLocality,
      nearestHubPincode: macroLogistics.nearestHubPincode,
      corridorSummary: macroLogistics.corridorSummary,
      canonicalPath: `${PET_CT_SILO_BASE_PATH}/${activeSlug}/${macroHub.slug}`,
    };
    const data = await getPetCtPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluatePetCtLocationGate({
      petSlug: activeSlug,
      locationSlug: macroHub.slug,
      isMacroHub: true,
      coveredPincodeCount: macroLogistics.uniquePincodes.length,
      coldChainEta: macroLogistics.coldChainEtaMinutes,
      corridorSummary: macroLogistics.corridorSummary,
      metaTitle: data.page.metaTitle,
      metaDescription: data.page.metaDescription,
      h1: data.page.h1,
      quickAnswer: data.page.quickAnswer,
      faqCount: data.page.faqs.length,
      macroLocalityCount: macroLogistics.localityCount,
    });
    return { kind: 'macro' as const, activeSlug, macroHub, macroLogistics, data, guard };
  }

  const loc = getPetCtLocationDetails(rawLoc);
  if (loc) {
    const canonicalMacro = toMacroSlug(loc.region);
    if (!regionSlug) {
      return {
        kind: 'redirect' as const,
        destination: `${PET_CT_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      };
    }
    if (regionSlug.toLowerCase() !== canonicalMacro) {
      return { kind: 'not-found' as const };
    }
    const logistics = computePetCtLocalityLogistics(loc.slug)!;
    const locCtx: PetCtLocationContext = {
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
      canonicalPath: `${PET_CT_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings.map((sib) => ({
        ...sib,
        href: `${PET_CT_SILO_BASE_PATH}/${activeSlug}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
      })),
    };
    const data = await getPetCtPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluatePetCtLocationGate({
      petSlug: activeSlug,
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
    return { kind: 'locality' as const, activeSlug, canonicalMacro, loc, logistics, data, guard };
  }

  return { kind: 'not-found' as const };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ petSlug: string; locationSlug: string; regionSlug?: string }>;
}): Promise<Metadata> {
  const { petSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(petSlug, locationSlug, regionSlug);
  if (resolved.kind === 'not-found' || resolved.kind === 'redirect') return {};

  const placeName = resolved.kind === 'macro' ? resolved.macroHub.name : resolved.loc.name;
  const canonicalUrl =
    resolved.kind === 'macro'
      ? `${BASE_URL}${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}`
      : `${BASE_URL}${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;

  const enrichedData =
    resolved.kind === 'locality' &&
    !resolved.data.page.h1.toLowerCase().includes(resolved.logistics.macroRegionName.toLowerCase())
      ? {
          ...resolved.data,
          page: {
            ...resolved.data.page,
            h1: `${resolved.data.page.h1}, ${resolved.logistics.macroRegionName}`,
            metaTitle: resolved.data.page.metaTitle.includes(resolved.logistics.macroRegionName)
              ? resolved.data.page.metaTitle
              : resolved.data.page.metaTitle.replace(
                  /\s*\|\s*Henotic(?:\s+Diagnostics)?$/i,
                  `, ${resolved.logistics.macroRegionName} | Henotic`,
                ),
          },
        }
      : resolved.data;

  return buildPetCtMetadata(enrichedData, {
    canonicalUrl,
    index: resolved.guard.isIndexable,
    extraOgImages: [
      {
        url: `${canonicalUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${formatSlug(resolved.activeSlug)} in ${placeName}${resolved.kind === 'locality' ? `, ${resolved.logistics.macroRegionName}` : ''} — Henotic Diagnostics`,
        type: 'image/png',
      },
    ],
  });
}

export default async function PetCtLocalPage({
  params,
}: {
  params: Promise<{ petSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { petSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(petSlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') {
    notFound();
  }

  const displayPricing = getPricingForService(resolved.activeSlug) ?? FALLBACK_PET_PRICING;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    const canonicalUrl = `${BASE_URL}${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}`;
    const breadcrumbs = [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'PET CT & Nuclear Medicine', url: PET_CT_SILO_BASE_PATH },
      { name: formatSlug(resolved.activeSlug), url: `${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}` },
      { name: macroHub.name, url: `${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}` },
    ];

    return (
      <PetCtAuthorityPage
        data={data}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={breadcrumbs}
        afterHeroSlot={
          <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">Regional Hub</p>
                  <p className="font-extrabold text-slate-950">{macroLogistics.nearestHubName}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">Suite Coverage</p>
                  <p className="font-extrabold text-slate-950">
                    {macroLogistics.localityCount} localities · {macroLogistics.uniquePincodes.length} PINs
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">Corridor</p>
                  <p className="font-semibold text-slate-700">{macroLogistics.corridorSummary}</p>
                </div>
              </div>
            </div>
            {macroLogistics.localities.length > 0 && (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-purple-800">
                  Areas Covered Under {macroHub.name} ({macroLogistics.localities.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {macroLogistics.localities.slice(0, 48).map((l) => (
                    <Link
                      key={l.slug}
                      href={`${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${toMacroSlug(l.region)}/${l.slug}`}
                      prefetch={false}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-800"
                    >
                      {l.name} ({l.pincode})
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        }
        afterSuiteSlot={
          <PartnerCenters
            service={resolved.activeSlug}
            serviceName={formatSlug(resolved.activeSlug)}
            pricing={displayPricing}
            region={macroHub.primaryLegacyRegion}
            locationName={macroHub.name}
            compact
            uniqueTriplet
          />
        }
        showRegionDirectory
      />
    );
  }

  const { loc, logistics, data } = resolved;
  const enrichedLocalityData = !data.page.h1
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
  const canonicalUrl = `${BASE_URL}${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${loc.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'PET CT & Nuclear Medicine', url: PET_CT_SILO_BASE_PATH },
    { name: formatSlug(resolved.activeSlug), url: `${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}` },
    { name: logistics.macroRegionName, url: `${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}` },
    { name: loc.name, url: `${PET_CT_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${loc.slug}` },
  ];

  return (
    <PetCtAuthorityPage
      data={enrichedLocalityData}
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
                  Nearest PET-CT &amp; Nuclear Suite · PIN {loc.pincode}
                </p>
                <p className="font-extrabold text-slate-950">
                  {logistics.nearestHubName} ({logistics.distanceToNearestHubKm.toFixed(1)} km)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Batches &amp; Reporting</p>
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
            category="pet-ct-scans"
            serviceSlug={resolved.activeSlug}
            serviceName={formatSlug(resolved.activeSlug)}
            regionSlug={loc.region}
            macroRegionSlug={resolved.canonicalMacro}
            regionName={logistics.macroRegionName}
            locationSlug={loc.slug}
            locationName={loc.name}
            pincode={loc.pincode}
            microNeighborhoods={logistics.microNeighborhoods}
          />
          <PartnerCenters
            service={resolved.activeSlug}
            serviceName={formatSlug(resolved.activeSlug)}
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
