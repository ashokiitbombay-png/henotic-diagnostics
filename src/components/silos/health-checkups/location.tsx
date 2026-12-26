/**
 * health-checkups silo — location module (moved from src/app/services/health-checkups during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `healthCheckupSlug` / `locationSlug`.
 */
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck, FlaskConical } from 'lucide-react';
import {
  HEALTH_CHECKUP_MACRO_REGIONS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  getAllCanonicalHealthCheckupLocalities,
  getCanonicalHealthCheckupLocality,
  getHealthCheckupMacroRegion,
  type HealthCheckupLocationContext,
} from '@/config/health-checkup';
import { getHealthCheckupPageData } from '@/lib/payload/health-checkups';
import { getPricingForService } from '@/config/pricing';
import {
  computeHealthCheckupHubLogistics,
  computeHealthCheckupMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateHealthCheckupDoorwayGuard } from '@/lib/pseo/quality-gate';
import {
  getCanonicalHealthCheckupLocationSlug,
  isHealthCheckupLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import HealthCheckupAuthorityPage, {
  buildHealthCheckupMetadata,
} from '@/components/health-checkup/HealthCheckupAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { canonicalRegionForLocation, isSiloLocationEnabled, toMacroSlug } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = HEALTH_CHECKUP_MACRO_REGIONS.map((hub) => ({
    healthCheckupSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top priority metro localities; remaining 349 canonical nodes serve via ISR
  const priorityLocalities = getAllCanonicalHealthCheckupLocalities()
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
      healthCheckupSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(healthCheckupSlug: string, locationSlug: string, regionSlug?: string) {
  // CRITICAL: Do NOT multiply 349 cities × 8 clinical variant pillars
  const activeSlug = healthCheckupSlug.toLowerCase();
  if (!isSiloLocationEnabled('health-checkups', activeSlug)) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isHealthCheckupLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: (() => {
        const canonicalLoc = getCanonicalHealthCheckupLocationSlug(rawLoc);
        const macro = canonicalRegionForLocation(canonicalLoc);
        return macro
          ? `${HEALTH_CHECKUP_SILO_BASE_PATH}/${activeSlug}/${macro}/${canonicalLoc}`
          : `${HEALTH_CHECKUP_SILO_BASE_PATH}/${activeSlug}/${canonicalLoc}`;
      })(),
    };
  }

  const macroHub = getHealthCheckupMacroRegion(rawLoc);
  if (macroHub) {
    if (regionSlug) {
      return { kind: 'not-found' as const };
    }
    const macroLogistics = computeHealthCheckupMacroHubLogistics(macroHub.slug)!;
    const locCtx: HealthCheckupLocationContext = {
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
      canonicalPath: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${activeSlug}/${macroHub.slug}`,
    };
    const data = await getHealthCheckupPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateHealthCheckupDoorwayGuard({
      healthCheckupSlug: activeSlug,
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

  const loc = getCanonicalHealthCheckupLocality(rawLoc);
  if (loc) {
    const canonicalMacro = toMacroSlug(loc.region);
    if (!regionSlug) {
      return {
        kind: 'redirect' as const,
        destination: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      };
    }
    if (regionSlug.toLowerCase() !== canonicalMacro) {
      return { kind: 'not-found' as const };
    }
    const logistics = computeHealthCheckupHubLogistics(loc.slug)!;
    const locCtx: HealthCheckupLocationContext = {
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
      canonicalPath: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings.map((sib) => ({
        ...sib,
        href: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${activeSlug}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
      })),
    };
    const data = await getHealthCheckupPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateHealthCheckupDoorwayGuard({
      healthCheckupSlug: activeSlug,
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
    return { kind: 'locality' as const, activeSlug, canonicalMacro, loc, logistics, data, guard };
  }

  return { kind: 'not-found' as const };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ healthCheckupSlug: string; locationSlug: string; regionSlug?: string }>;
}): Promise<Metadata> {
  const { healthCheckupSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(healthCheckupSlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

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
  return buildHealthCheckupMetadata(enrichedData, {
    canonicalUrl,
    isIndexable: resolved.guard.isIndexable,
    ogImageUrl: ogDynamicUrl,
  });
}

export default async function HealthCheckupLocationPage({
  params,
}: {
  params: Promise<{ healthCheckupSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { healthCheckupSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(healthCheckupSlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <HealthCheckupAuthorityPage
        data={data}
        basePath={HEALTH_CHECKUP_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Health Checkups', url: HEALTH_CHECKUP_SILO_BASE_PATH },
          { name: formatSlug(resolved.activeSlug), url: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}` },
          { name: macroHub.name, url: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}` },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-purple-100 relative -mt-4 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Full Body Checkup Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified PIN codes for free 24/7 fasting home sample collection ({macroLogistics.coldChainEtaMinutes}) and PIN-matched partner hubs.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${resolved.activeSlug}/${toMacroSlug(loc.region)}/${loc.slug}`}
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
            service={resolved.activeSlug}
            serviceName={formatSlug(resolved.activeSlug)}
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(resolved.activeSlug) ?? getPricingForService(PRIMARY_HEALTH_CHECKUP_SLUG)}
            compact
            uniqueTriplet
          />
        }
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

  return (
    <HealthCheckupAuthorityPage
      data={enrichedLocalityData}
      basePath={HEALTH_CHECKUP_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Health Checkups', url: HEALTH_CHECKUP_SILO_BASE_PATH },
        {
          name: logistics.macroRegionName,
          url: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${logistics.macroRegionSlug}`,
        },
        {
          name: loc.name,
          url: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${loc.slug}`,
        },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-2 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-200 p-5 sm:p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-purple-700">
                  Nearest Dispatch Lab Hub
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
                  24/7 Home Pickup ETA
                </p>
                <p className="text-sm font-black text-slate-950">{logistics.coldChainEtaMinutes}</p>
                <p className="text-xs text-slate-600 mt-0.5">Free fasting blood &amp; urine pickup</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                <FlaskConical className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-sky-700">
                  NABL-Aligned Automation
                </p>
                <p className="text-sm font-black text-slate-950">Reports in 8–12 Hours</p>
                <p className="text-xs text-slate-600 mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  MD Pathologist Verified PDF
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <>
          <MicroGeoCoverageCard
            category="health-checkups"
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
          region={loc.region}
          locationSlug={loc.slug}
          locationName={loc.name}
          pincode={loc.pincode}
          pricing={getPricingForService(resolved.activeSlug) ?? getPricingForService(PRIMARY_HEALTH_CHECKUP_SLUG)}
          compact
          uniqueTriplet
        />
        </>
      }
    />
  );
}
