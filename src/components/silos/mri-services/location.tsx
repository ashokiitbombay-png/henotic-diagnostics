/**
 * mri-services silo — location module (moved from src/app/services/mri-services during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `mriSlug` / `locationSlug`.
 */
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  MRI_MACRO_HUBS,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  getAllCanonicalMriLocalities,
  getMriLocationDetails,
  getMriMacroRegion,
  type MriLocationContext,
} from '@/config/mri-services';
import { getMriPageData } from '@/lib/payload/mri-services';
import {
  computeMriLocalityLogistics,
  computeMriMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateMriLocationGate } from '@/lib/pseo/quality-gate';
import {
  getCanonicalMriLocationSlug,
  isMriLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import MriAuthorityPage, { buildMriMetadata } from '@/components/mri-services/MriAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { canonicalRegionForLocation, isSiloLocationEnabled, toMacroSlug } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';

const BASE_URL = 'https://www.henoticdiagnostics.com';

const MRI_DISPLAY_PRICING = {
  serviceSlug: 'mri-scan',
  serviceName: '3.0T MRI Scan',
  henoticPrice: 7700,
  marketPrice: 10000,
  savings: 23,
  currency: 'INR',
  category: 'MRI',
};

export async function generateStaticParams() {
  const macroParams = MRI_MACRO_HUBS.map((hub) => ({
    mriSlug: PRIMARY_MRI_SLUG,
    locationSlug: hub.slug,
  }));

  const priorityLocalities = getAllCanonicalMriLocalities()
    .filter(
      (l) =>
        l.region === 'navi-mumbai' ||
        [
          'dadar', 'worli', 'parel', 'colaba', 'bandra', 'andheri-west', 'powai',
          'chembur', 'ghatkopar', 'thane-west', 'kalyan-west', 'dombivli', 'mira-road',
          'bavdhan', 'wakad', 'baner', 'hinjewadi', 'kothrud', 'kharadi', 'hadapsar',
          'alibag', 'karjat',
        ].includes(l.slug),
    )
    .slice(0, 50)
    .map((loc) => ({
      mriSlug: PRIMARY_MRI_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(mriSlug: string, locationSlug: string, regionSlug?: string) {
  // CRITICAL: Do NOT multiply 349 cities × 13 variant clinical pillars
  const activeSlug = mriSlug.toLowerCase();
  if (!isSiloLocationEnabled('mri-services', activeSlug)) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isMriLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: (() => {
        const canonicalLoc = getCanonicalMriLocationSlug(rawLoc);
        const macro = canonicalRegionForLocation(canonicalLoc);
        return macro
          ? `${MRI_SILO_BASE_PATH}/${activeSlug}/${macro}/${canonicalLoc}`
          : `${MRI_SILO_BASE_PATH}/${activeSlug}/${canonicalLoc}`;
      })(),
    };
  }

  const macroHub = getMriMacroRegion(rawLoc);
  if (macroHub) {
    if (regionSlug) {
      return { kind: 'not-found' as const };
    }
    const macroLogistics = computeMriMacroHubLogistics(macroHub.slug)!;
    const locCtx: MriLocationContext = {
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
      canonicalPath: `${MRI_SILO_BASE_PATH}/${activeSlug}/${macroHub.slug}`,
    };
    const data = await getMriPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateMriLocationGate({
      mriSlug: activeSlug,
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

  const loc = getMriLocationDetails(rawLoc);
  if (loc) {
    const canonicalMacro = toMacroSlug(loc.region);
    if (!regionSlug) {
      return {
        kind: 'redirect' as const,
        destination: `${MRI_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      };
    }
    if (regionSlug.toLowerCase() !== canonicalMacro) {
      return { kind: 'not-found' as const };
    }
    const logistics = computeMriLocalityLogistics(loc.slug)!;
    const locCtx: MriLocationContext = {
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
      canonicalPath: `${MRI_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings.map((sib) => ({
        ...sib,
        href: `${MRI_SILO_BASE_PATH}/${activeSlug}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
      })),
    };
    const data = await getMriPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateMriLocationGate({
      mriSlug: activeSlug,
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
  params: Promise<{ mriSlug: string; locationSlug: string; regionSlug?: string }>;
}): Promise<Metadata> {
  const { mriSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(mriSlug, locationSlug, regionSlug);
  if (resolved.kind === 'not-found' || resolved.kind === 'redirect') return {};

  const slug = resolved.kind === 'macro' ? resolved.macroHub.slug : resolved.loc.slug;
  const placeName = resolved.kind === 'macro' ? resolved.macroHub.name : resolved.loc.name;
  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;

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
                  /\s*\|\s*Henotic Diagnostics$/i,
                  `, ${resolved.logistics.macroRegionName} | Henotic Diagnostics`,
                ),
          },
        }
      : resolved.data;
  return buildMriMetadata(enrichedData, {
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

export default async function MriLocalPage({
  params,
}: {
  params: Promise<{ mriSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { mriSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(mriSlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') {
    notFound();
  }

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    const canonicalUrl = `${BASE_URL}${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}`;
    const breadcrumbs = [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'MRI Services', url: MRI_SILO_BASE_PATH },
      { name: formatSlug(resolved.activeSlug), url: `${MRI_SILO_BASE_PATH}/${resolved.activeSlug}` },
      { name: macroHub.name, url: `${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}` },
    ];

    return (
      <MriAuthorityPage
        data={data}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={breadcrumbs}
        afterHeroSlot={
          <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#0F4C81]/20 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">Regional Hub</p>
                  <p className="font-extrabold text-[#061428]">{macroLogistics.nearestHubName}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">Suite Coverage</p>
                  <p className="font-extrabold text-[#061428]">
                    {macroLogistics.localityCount} localities · {macroLogistics.uniquePincodes.length} PINs
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">Corridor</p>
                  <p className="font-semibold text-slate-700">{macroLogistics.corridorSummary}</p>
                </div>
              </div>
            </div>
            {macroLogistics.localities.length > 0 && (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#0F4C81]">
                  Areas Covered Under {macroHub.name} ({macroLogistics.localities.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {macroLogistics.localities.slice(0, 48).map((l) => (
                    <Link
                      key={l.slug}
                      href={`${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${toMacroSlug(l.region)}/${l.slug}`}
                      prefetch={false}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#0F4C81]/40 hover:bg-[#F1F6FC] hover:text-[#0F4C81]"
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
            pricing={MRI_DISPLAY_PRICING}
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
  const enrichedLocalityData = !data.page.h1.toLowerCase().includes(logistics.macroRegionName.toLowerCase())
    ? {
        ...data,
        page: {
          ...data.page,
          h1: `${data.page.h1}, ${logistics.macroRegionName}`,
        },
      }
    : data;
  const canonicalUrl = `${BASE_URL}${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${loc.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'MRI Services', url: MRI_SILO_BASE_PATH },
    { name: formatSlug(resolved.activeSlug), url: `${MRI_SILO_BASE_PATH}/${resolved.activeSlug}` },
    { name: logistics.macroRegionName, url: `${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}` },
    { name: loc.name, url: `${MRI_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${loc.slug}` },
  ];

  return (
    <MriAuthorityPage
      data={enrichedLocalityData}
      canonicalUrl={canonicalUrl}
      customBreadcrumbs={breadcrumbs}
      logistics={logistics}
      afterHeroSlot={
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#0F4C81]/20 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">
                  Nearest 3.0T Suite · PIN {loc.pincode}
                </p>
                <p className="font-extrabold text-[#061428]">
                  {logistics.nearestHubName} ({logistics.distanceToNearestHubKm.toFixed(1)} km)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Reporting &amp; Access</p>
                <p className="font-extrabold text-[#061428]">{logistics.coldChainEtaMinutes}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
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
            category="mri-services"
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
          pricing={MRI_DISPLAY_PRICING}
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
