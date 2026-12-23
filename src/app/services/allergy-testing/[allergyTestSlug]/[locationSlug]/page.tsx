import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { MapPin, ShieldCheck, Truck } from 'lucide-react';
import {
  ALLERGY_MACRO_REGIONS,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  getAllCanonicalAllergyLocalities,
  getAllergyMacroRegion,
  getCanonicalAllergyLocality,
  type AllergyLocationContext,
} from '@/config/allergy-test';
import { getAllergyPageData } from '@/lib/payload/allergy-tests';
import { getPricingForService } from '@/config/pricing';
import {
  computeAllergyHubLogistics,
  computeAllergyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateAllergyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalAllergyLocationSlug,
  isAllergyLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import AllergyAuthorityPage, { buildAllergyMetadata } from '@/components/allergy-test/AllergyAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 604800;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = ALLERGY_MACRO_REGIONS.map((hub) => ({
    allergyTestSlug: PRIMARY_ALLERGY_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 high-priority Tier 1A / major metro localities; remainder render on-demand via ISR
  const priorityLocalities = getAllCanonicalAllergyLocalities()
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
      allergyTestSlug: PRIMARY_ALLERGY_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(allergyTestSlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 349 cities × 4 clinical variant pillars
  if (allergyTestSlug.toLowerCase() !== PRIMARY_ALLERGY_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isAllergyLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${getCanonicalAllergyLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getAllergyMacroRegion(rawLoc);
  if (macroHub) {
    const macroLogistics = computeAllergyMacroHubLogistics(macroHub.slug)!;
    const locCtx: AllergyLocationContext = {
      regionSlug: macroHub.primaryLegacyRegion,
      regionName: macroHub.name,
      macroRegionSlug: macroHub.slug,
      macroRegionName: macroHub.name,
      coldChainEta: macroLogistics.coldChainEtaMinutes,
      sampleProtocol: macroLogistics.sampleProtocol,
      nearestPartnerHub: macroLogistics.nearestHubName,
      nearestHubLocality: macroLogistics.nearestHubLocality,
      nearestHubPincode: macroLogistics.nearestHubPincode,
      corridorSummary: macroLogistics.corridorSummary,
    };
    const data = await getAllergyPageData(PRIMARY_ALLERGY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateAllergyDoorwayGuard({
      allergyTestSlug: PRIMARY_ALLERGY_SLUG,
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

  const loc = getCanonicalAllergyLocality(rawLoc);
  if (loc) {
    const logistics = computeAllergyHubLogistics(loc.slug)!;
    const locCtx: AllergyLocationContext = {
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
      sampleProtocol: logistics.sampleProtocol,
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
    const data = await getAllergyPageData(PRIMARY_ALLERGY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateAllergyDoorwayGuard({
      allergyTestSlug: PRIMARY_ALLERGY_SLUG,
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
  params: Promise<{ allergyTestSlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { allergyTestSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(allergyTestSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${locationSlug.toLowerCase()}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

  return buildAllergyMetadata(resolved.data, {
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

export default async function AllergyLocationPage({
  params,
}: {
  params: Promise<{ allergyTestSlug: string; locationSlug: string }>;
}) {
  const { allergyTestSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(allergyTestSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${locationSlug.toLowerCase()}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <AllergyAuthorityPage
        data={data}
        basePath={ALLERGY_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Allergy Testing', url: ALLERGY_SILO_BASE_PATH },
          { name: 'Allergy Blood Test', url: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}` },
          { name: macroHub.name, url: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${macroHub.slug}` },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-purple-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Allergy Blood Test Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified PIN codes for Haversine lab distance, free doorstep serum pickup ETA ({macroLogistics.coldChainEtaMinutes}), and PIN-matched partner hubs.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${loc.slug}`}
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
            service={PRIMARY_ALLERGY_SLUG}
            serviceName="Allergy Blood Test"
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(PRIMARY_ALLERGY_SLUG)}
            compact
            uniqueTriplet
            limit={3}
          />
        }
      />
    );
  }

  // Hyperlocal Maharashtra Node (349 canonical localities)
  const { loc, logistics, data } = resolved;

  return (
    <AllergyAuthorityPage
      data={data}
      basePath={ALLERGY_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Allergy Testing', url: ALLERGY_SILO_BASE_PATH },
        { name: 'Allergy Blood Test', url: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}` },
        { name: loc.name, url: `${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${loc.slug}` },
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
                <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Free Home Serum Pickup</p>
                <p className="font-black text-slate-900 mt-0.5">{logistics.coldChainEtaMinutes}</p>
                <p className="text-slate-600">No Fasting · No Antihistamine Stop</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-pink-700">Locality &amp; PIN Match</p>
                <p className="font-black text-slate-900 font-mono mt-0.5">{loc.name} — {loc.pincode}</p>
                <Link
                  href={`${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${logistics.macroRegionSlug}`}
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
          <PartnerCenters
            service={PRIMARY_ALLERGY_SLUG}
            serviceName="Allergy Blood Test"
            region={loc.region}
            locationSlug={loc.slug}
            locationName={loc.name}
            pincode={loc.pincode}
            pricing={getPricingForService(PRIMARY_ALLERGY_SLUG)}
            compact
            uniqueTriplet
            limit={3}
          />
        </div>
      }
    />
  );
}
