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
import { evaluateMriLocationGate } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalMriLocationSlug,
  isMriLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import MriAuthorityPage, { buildMriMetadata } from '@/components/mri-services/MriAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 3600;
export const dynamicParams = true;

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

async function resolveLocalNode(mriSlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 349 cities × 13 variant clinical pillars
  if (mriSlug.toLowerCase() !== PRIMARY_MRI_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isMriLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${getCanonicalMriLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getMriMacroRegion(rawLoc);
  if (macroHub) {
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
      canonicalPath: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${macroHub.slug}`,
    };
    const data = await getMriPageData(PRIMARY_MRI_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateMriLocationGate({
      mriSlug: PRIMARY_MRI_SLUG,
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
    return { kind: 'macro' as const, macroHub, macroLogistics, data, guard };
  }

  const loc = getMriLocationDetails(rawLoc);
  if (loc) {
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
      canonicalPath: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    };
    const data = await getMriPageData(PRIMARY_MRI_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateMriLocationGate({
      mriSlug: PRIMARY_MRI_SLUG,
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
    return { kind: 'locality' as const, loc, logistics, data, guard };
  }

  return { kind: 'not-found' as const };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mriSlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { mriSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(mriSlug, locationSlug);
  if (resolved.kind === 'not-found' || resolved.kind === 'redirect') return {};

  const slug = resolved.kind === 'macro' ? resolved.macroHub.slug : resolved.loc.slug;
  const placeName = resolved.kind === 'macro' ? resolved.macroHub.name : resolved.loc.name;
  const canonicalUrl = `${BASE_URL}${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${slug}`;

  return buildMriMetadata(resolved.data, {
    canonicalUrl,
    index: resolved.guard.isIndexable,
    extraOgImages: [
      {
        url: `${canonicalUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `3.0T MRI Scan in ${placeName} — Henotic Diagnostics`,
        type: 'image/png',
      },
    ],
  });
}

export default async function MriLocalPage({
  params,
}: {
  params: Promise<{ mriSlug: string; locationSlug: string }>;
}) {
  const { mriSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(mriSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') {
    notFound();
  }

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    const canonicalUrl = `${BASE_URL}${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${macroHub.slug}`;
    const breadcrumbs = [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'MRI Services', url: MRI_SILO_BASE_PATH },
      { name: 'MRI Scan', url: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}` },
      { name: macroHub.name, url: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${macroHub.slug}` },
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
                      href={`${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${l.slug}`}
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
            service="mri-scan"
            serviceName="3.0T MRI Scan"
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
  const canonicalUrl = `${BASE_URL}${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${loc.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'MRI Services', url: MRI_SILO_BASE_PATH },
    { name: 'MRI Scan', url: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}` },
    { name: loc.name, url: `${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${loc.slug}` },
  ];

  return (
    <MriAuthorityPage
      data={data}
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
        <PartnerCenters
          service="mri-scan"
          serviceName="3.0T MRI Scan"
          pricing={MRI_DISPLAY_PRICING}
          region={loc.region}
          locationSlug={loc.slug}
          locationName={loc.name}
          pincode={loc.pincode}
          compact
          uniqueTriplet
        />
      }
      showRegionDirectory
    />
  );
}
