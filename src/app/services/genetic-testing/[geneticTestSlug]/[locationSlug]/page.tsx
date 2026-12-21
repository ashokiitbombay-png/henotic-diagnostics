import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { MapPin, ShieldCheck, Truck } from 'lucide-react';
import {
  PRIMARY_WES_SLUG,
  WES_MACRO_REGIONS,
  getAllCanonicalWesLocalities,
  getCanonicalWesLocality,
  getWesMacroRegion,
  type WesLocationContext,
} from '@/config/wes-test';
import { getWesPageData } from '@/lib/payload/wes-tests';
import { getPricingForService } from '@/config/pricing';
import { computeMacroHubLogistics, computeWesHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateWesDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalWesLocationSlug,
  isWesLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import WesAuthorityPage, { buildWesMetadata } from '@/components/wes-test/WesAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 604800;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = WES_MACRO_REGIONS.map((hub) => ({
    geneticTestSlug: PRIMARY_WES_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 high-priority Tier 1A / major metro localities; remainder render on-demand via ISR
  const priorityLocalities = getAllCanonicalWesLocalities()
    .filter((l) => l.region === 'navi-mumbai' || ['dadar', 'worli', 'parel', 'colaba', 'bandra', 'andheri-west', 'powai', 'chembur', 'ghatkopar', 'thane-west', 'kalyan-west', 'dombivli', 'mira-road', 'bavdhan', 'wakad', 'baner', 'hinjewadi', 'kothrud', 'kharadi', 'hadapsar', 'alibag', 'karjat'].includes(l.slug))
    .slice(0, 50)
    .map((loc) => ({
      geneticTestSlug: PRIMARY_WES_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(geneticTestSlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 350 cities × 4 clinical variant pillars
  if (geneticTestSlug.toLowerCase() !== PRIMARY_WES_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isWesLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `/services/genetic-testing/${PRIMARY_WES_SLUG}/${getCanonicalWesLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getWesMacroRegion(rawLoc);
  if (macroHub) {
    const macroLogistics = computeMacroHubLogistics(macroHub.slug)!;
    const locCtx: WesLocationContext = {
      regionSlug: macroHub.primaryLegacyRegion,
      regionName: macroHub.name,
      macroRegionSlug: macroHub.slug,
      macroRegionName: macroHub.name,
      coldChainEta: macroLogistics.coldChainEtaMinutes,
      coldChainProtocol: macroLogistics.coldChainProtocol,
      nearestPartnerHub: macroLogistics.nearestHubName,
      nearestHubLocality: macroLogistics.nearestHubLocality,
      nearestHubPincode: macroLogistics.nearestHubPincode,
      corridorSummary: macroLogistics.corridorSummary,
    };
    const data = await getWesPageData(PRIMARY_WES_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateWesDoorwayGuard({
      geneticTestSlug: PRIMARY_WES_SLUG,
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

  const loc = getCanonicalWesLocality(rawLoc);
  if (loc) {
    const logistics = computeWesHubLogistics(loc.slug)!;
    const locCtx: WesLocationContext = {
      regionSlug: loc.region,
      regionName: loc.regionName,
      macroRegionSlug: logistics.macroRegionSlug,
      macroRegionName: logistics.macroRegionName,
      locationSlug: loc.slug,
      locationName: loc.name,
      cityName: loc.city,
      pincode: loc.pincode,
      latitude: loc.latitude,
      longitude: loc.longitude,
      homeCollectionTurnaround: loc.homeCollectionTurnaround,
      coldChainEta: logistics.coldChainEtaMinutes,
      coldChainProtocol: logistics.coldChainProtocol,
      nearestPartnerHub: logistics.nearestHubName,
      nearestHubLocality: logistics.nearestHubLocality,
      nearestHubPincode: logistics.nearestHubPincode,
      distanceToNearestHubKm: logistics.distanceToNearestHubKm,
      distanceToFlagshipKm: logistics.distanceToFlagshipKm,
      corridorSummary: logistics.corridorSummary,
      serviceTier: loc.serviceTier,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    };
    const data = await getWesPageData(PRIMARY_WES_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateWesDoorwayGuard({
      geneticTestSlug: PRIMARY_WES_SLUG,
      locationSlug: loc.slug,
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
  params: Promise<{ geneticTestSlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { geneticTestSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(geneticTestSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}/services/genetic-testing/${PRIMARY_WES_SLUG}/${locationSlug.toLowerCase()}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

  return buildWesMetadata(resolved.data, {
    canonicalUrl,
    index: resolved.guard.isIndexable,
    extraOgImages: [
      {
        url: ogDynamicUrl,
        width: 1200,
        height: 630,
        alt: resolved.data.page.h1,
        type: 'image/png',
      },
    ],
  });
}

export default async function WesLocationPage({
  params,
}: {
  params: Promise<{ geneticTestSlug: string; locationSlug: string }>;
}) {
  const { geneticTestSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(geneticTestSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}/services/genetic-testing/${PRIMARY_WES_SLUG}/${locationSlug.toLowerCase()}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <WesAuthorityPage
        data={data}
        basePath="/services/genetic-testing"
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Genetic Testing', url: '/services/genetic-testing' },
          { name: 'Whole Exome Sequencing', url: `/services/genetic-testing/${PRIMARY_WES_SLUG}` },
          { name: macroHub.name, url: `/services/genetic-testing/${PRIMARY_WES_SLUG}/${macroHub.slug}` },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-purple-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Whole Exome Sequencing Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified PIN codes for Haversine lab distance, cold-chain EDTA pickup ETA ({macroLogistics.coldChainEtaMinutes}), and PIN-matched partner hubs.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/services/genetic-testing/${PRIMARY_WES_SLUG}/${loc.slug}`}
                    prefetch={false}
                    className="l2-loc flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{loc.name}</span>
                    <span className="text-[10px] font-mono text-purple-700 shrink-0">{loc.pincode}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        }
        afterSuiteSlot={
          <PartnerCenters
            service={PRIMARY_WES_SLUG}
            serviceName="Whole Exome Sequencing"
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(PRIMARY_WES_SLUG)}
            compact
            uniqueTriplet
            limit={3}
          />
        }
      />
    );
  }

  // Hyperlocal Maharashtra Node (350 localities)
  const { loc, logistics, data } = resolved;

  return (
    <WesAuthorityPage
      data={data}
      basePath="/services/genetic-testing"
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Genetic Testing', url: '/services/genetic-testing' },
        { name: 'Whole Exome Sequencing', url: `/services/genetic-testing/${PRIMARY_WES_SLUG}` },
        { name: loc.name, url: `/services/genetic-testing/${PRIMARY_WES_SLUG}/${loc.slug}` },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <div className="rounded-2xl bg-white/95 border border-purple-200/80 shadow-sm p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">Nearest Verified Lab</p>
                <p className="font-black text-slate-900 mt-0.5">{logistics.nearestHubName}</p>
                <p className="text-slate-600">{logistics.distanceToNearestHubKm.toFixed(1)} km · PIN {logistics.nearestHubPincode}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Cold-Chain EDTA Pickup</p>
                <p className="font-black text-slate-900 mt-0.5">{logistics.coldChainEtaMinutes}</p>
                <p className="text-slate-600">2–8°C Barcode-Tracked Transit</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-pink-700">Locality &amp; PIN Match</p>
                <p className="font-black text-slate-900 font-mono mt-0.5">{loc.name} — {loc.pincode}</p>
                <Link
                  href={`/services/genetic-testing/${PRIMARY_WES_SLUG}/${logistics.macroRegionSlug}`}
                  className="text-purple-700 font-bold hover:underline"
                >
                  Part of {logistics.macroRegionName} Hub →
                </Link>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-indigo-700">Micro-Neighborhoods</p>
                <p className="font-semibold text-slate-700 mt-0.5 line-clamp-2">
                  {logistics.microNeighborhoods.length > 0
                    ? logistics.microNeighborhoods.slice(0, 4).join(', ')
                    : `${loc.name} & surrounding ${loc.city} sectors`}
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <div className="mt-10 space-y-6">
          {/* 3 Unique PIN-matched Physical Partner Rate Cards at the very bottom of location content */}
          <PartnerCenters
            service={PRIMARY_WES_SLUG}
            serviceName="Whole Exome Sequencing"
            region={loc.region}
            locationSlug={loc.slug}
            locationName={loc.name}
            pincode={loc.pincode}
            pricing={getPricingForService(PRIMARY_WES_SLUG)}
            compact
            uniqueTriplet
            limit={3}
          />
        </div>
      }
    />
  );
}
