import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck, Thermometer } from 'lucide-react';
import {
  LIQUID_BIOPSY_MACRO_REGIONS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  getAllCanonicalLiquidBiopsyLocalities,
  getCanonicalLiquidBiopsyLocality,
  getLiquidBiopsyMacroRegion,
  type LiquidBiopsyLocationContext,
} from '@/config/liquid-biopsy';
import { getLiquidBiopsyPageData } from '@/lib/payload/liquid-biopsy';
import { getPricingForService } from '@/config/pricing';
import {
  computeLiquidBiopsyHubLogistics,
  computeLiquidBiopsyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateLiquidBiopsyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalLiquidBiopsyLocationSlug,
  isLiquidBiopsyLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import LiquidBiopsyAuthorityPage, {
  buildLiquidBiopsyMetadata,
} from '@/components/liquid-biopsy/LiquidBiopsyAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 86400;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = LIQUID_BIOPSY_MACRO_REGIONS.map((hub) => ({
    liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top priority metro localities; remaining 349 canonical nodes serve via ISR
  const priorityLocalities = getAllCanonicalLiquidBiopsyLocalities()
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
      liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(liquidBiopsySlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 349 cities × 4 clinical variant pillars
  if (liquidBiopsySlug.toLowerCase() !== PRIMARY_LIQUID_BIOPSY_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isLiquidBiopsyLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${getCanonicalLiquidBiopsyLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getLiquidBiopsyMacroRegion(rawLoc);
  if (macroHub) {
    const macroLogistics = computeLiquidBiopsyMacroHubLogistics(macroHub.slug)!;
    const locCtx: LiquidBiopsyLocationContext = {
      regionSlug: macroHub.primaryLegacyRegion,
      regionName: macroHub.name,
      macroRegionSlug: macroHub.slug,
      macroRegionName: macroHub.name,
      isMacroHub: true,
      homeCollectionTurnaround: macroLogistics.coldChainEtaMinutes,
      coldChainEtaMinutes: macroLogistics.coldChainEtaMinutes,
      nearestPartnerHub: macroLogistics.nearestHubName,
      nearestHubName: macroLogistics.nearestHubName,
      corridorSummary: macroLogistics.corridorSummary,
      canonicalPath: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${macroHub.slug}`,
    };
    const data = await getLiquidBiopsyPageData(PRIMARY_LIQUID_BIOPSY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateLiquidBiopsyDoorwayGuard({
      liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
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

  const loc = getCanonicalLiquidBiopsyLocality(rawLoc);
  if (loc) {
    const logistics = computeLiquidBiopsyHubLogistics(loc.slug)!;
    const locCtx: LiquidBiopsyLocationContext = {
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
      homeCollectionTurnaround: logistics.coldChainEtaMinutes,
      coldChainEtaMinutes: logistics.coldChainEtaMinutes,
      nearestPartnerHub: logistics.nearestHubName,
      nearestHubName: logistics.nearestHubName,
      nearestHubDistanceKm: logistics.distanceToNearestHubKm,
      corridorSummary: logistics.corridorSummary,
      canonicalPath: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    };
    const data = await getLiquidBiopsyPageData(PRIMARY_LIQUID_BIOPSY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateLiquidBiopsyDoorwayGuard({
      liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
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
  params: Promise<{ liquidBiopsySlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { liquidBiopsySlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(liquidBiopsySlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${locationSlug.toLowerCase()}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

  return buildLiquidBiopsyMetadata(resolved.data, {
    canonicalUrl,
    isIndexable: resolved.guard.isIndexable,
    ogImageUrl: ogDynamicUrl,
  });
}

export default async function LiquidBiopsyLocationPage({
  params,
}: {
  params: Promise<{ liquidBiopsySlug: string; locationSlug: string }>;
}) {
  const { liquidBiopsySlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(liquidBiopsySlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${locationSlug.toLowerCase()}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <LiquidBiopsyAuthorityPage
        data={data}
        basePath={LIQUID_BIOPSY_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Liquid Biopsy', url: LIQUID_BIOPSY_SILO_BASE_PATH },
          { name: 'Liquid Biopsy NGS', url: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}` },
          { name: macroHub.name, url: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${macroHub.slug}` },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-purple-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Liquid Biopsy NGS Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified PIN codes for 24/7 ambient Streck/PAXgene cfDNA pickup ({macroLogistics.coldChainEtaMinutes}) and PIN-matched partner hubs.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${loc.slug}`}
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
            service={PRIMARY_LIQUID_BIOPSY_SLUG}
            serviceName="Liquid Biopsy NGS"
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(PRIMARY_LIQUID_BIOPSY_SLUG)}
            compact
            uniqueTriplet
          />
        }
      />
    );
  }

  const { loc, logistics, data } = resolved;

  return (
    <LiquidBiopsyAuthorityPage
      data={data}
      basePath={LIQUID_BIOPSY_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Liquid Biopsy', url: LIQUID_BIOPSY_SILO_BASE_PATH },
        {
          name: logistics.macroRegionName,
          url: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${logistics.macroRegionSlug}`,
        },
        {
          name: loc.name,
          url: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${loc.slug}`,
        },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-200 p-5 sm:p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-purple-700">
                  Nearest Molecular Hub
                </p>
                <p className="text-sm font-black text-slate-950">{logistics.nearestHubName}</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {logistics.distanceToNearestHubKm.toFixed(1)} km · PIN {loc.pincode}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                  24/7 Ambient Pickup ETA
                </p>
                <p className="text-sm font-black text-slate-950">{logistics.coldChainEtaMinutes}</p>
                <p className="text-xs text-slate-600 mt-0.5">Zero fasting · 2 × 10 mL blood draw</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                <Thermometer className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-sky-700">
                  Streck/PAXgene Stability
                </p>
                <p className="text-sm font-black text-slate-950">18–25°C Ambient (Never Frozen)</p>
                <p className="text-xs text-slate-600 mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Dual MD Molecular Sign-Off
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <PartnerCenters
          service={PRIMARY_LIQUID_BIOPSY_SLUG}
          serviceName="Liquid Biopsy NGS"
          region={loc.region}
          locationSlug={loc.slug}
          locationName={loc.name}
          pincode={loc.pincode}
          pricing={getPricingForService(PRIMARY_LIQUID_BIOPSY_SLUG)}
          compact
          uniqueTriplet
        />
      }
    />
  );
}
