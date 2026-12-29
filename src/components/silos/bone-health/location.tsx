/**
 * bone-health silo — location module (moved from src/app/services/bone-health during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `dexaScanSlug` / `locationSlug`.
 */
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  DEXA_MACRO_REGIONS,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  getAllCanonicalDexaLocalities,
  getCanonicalDexaLocality,
  getDexaMacroRegion,
  type DexaLocationContext,
} from '@/config/dexa-scan';
import { getDexaPageData } from '@/lib/payload/dexa-scans';
import { getPricingForService } from '@/config/pricing';
import {
  computeDexaHubLogistics,
  computeDexaMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateDexaDoorwayGuard } from '@/lib/pseo/quality-gate';
import {
  getCanonicalDexaLocationSlug,
  isDexaLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import DexaAuthorityPage, { buildDexaMetadata } from '@/components/dexa-scan/DexaAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { canonicalRegionForLocation, isSiloLocationEnabled, toMacroSlug } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = DEXA_MACRO_REGIONS.map((hub) => ({
    dexaScanSlug: PRIMARY_DEXA_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 high-priority Tier 1A / major metro localities; remainder render on-demand via ISR
  const priorityLocalities = getAllCanonicalDexaLocalities()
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
      dexaScanSlug: PRIMARY_DEXA_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(dexaScanSlug: string, locationSlug: string, regionSlug?: string) {
  // CRITICAL: Do NOT multiply 349 cities × 4 clinical variant pillars
  const activeSlug = dexaScanSlug.toLowerCase();
  if (!isSiloLocationEnabled('bone-health', activeSlug)) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isDexaLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: (() => {
        const canonicalLoc = getCanonicalDexaLocationSlug(rawLoc);
        const macro = canonicalRegionForLocation(canonicalLoc);
        return macro
          ? `${DEXA_SILO_BASE_PATH}/${activeSlug}/${macro}/${canonicalLoc}`
          : `${DEXA_SILO_BASE_PATH}/${activeSlug}/${canonicalLoc}`;
      })(),
    };
  }

  const macroHub = getDexaMacroRegion(rawLoc);
  if (macroHub) {
    if (regionSlug) {
      return { kind: 'not-found' as const };
    }
    const macroLogistics = computeDexaMacroHubLogistics(macroHub.slug)!;
    const locCtx: DexaLocationContext = {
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
      canonicalPath: `${DEXA_SILO_BASE_PATH}/${activeSlug}/${macroHub.slug}`,
    };
    const data = await getDexaPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateDexaDoorwayGuard({
      dexaScanSlug: activeSlug,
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

  const loc = getCanonicalDexaLocality(rawLoc);
  if (loc) {
    const canonicalMacro = toMacroSlug(loc.region);
    if (!regionSlug) {
      return {
        kind: 'redirect' as const,
        destination: `${DEXA_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      };
    }
    if (regionSlug.toLowerCase() !== canonicalMacro) {
      return { kind: 'not-found' as const };
    }
    const logistics = computeDexaHubLogistics(loc.slug)!;
    const locCtx: DexaLocationContext = {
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
      canonicalPath: `${DEXA_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings.map((sib) => ({
        ...sib,
        href: `${DEXA_SILO_BASE_PATH}/${activeSlug}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
      })),
      siblingLocations: logistics.nearestSiblings.map((sib) => ({
        ...sib,
        href: `${DEXA_SILO_BASE_PATH}/${activeSlug}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
      })),
    };
    const data = await getDexaPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateDexaDoorwayGuard({
      dexaScanSlug: activeSlug,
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
  params: Promise<{ dexaScanSlug: string; locationSlug: string; regionSlug?: string }>;
}): Promise<Metadata> {
  const { dexaScanSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(dexaScanSlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;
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
  return buildDexaMetadata(enrichedData, {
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

export default async function DexaLocationPage({
  params,
}: {
  params: Promise<{ dexaScanSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { dexaScanSlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(dexaScanSlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <DexaAuthorityPage
        data={data}
        basePath={DEXA_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Bone Health & DEXA', url: DEXA_SILO_BASE_PATH },
          { name: formatSlug(resolved.activeSlug), url: `${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}` },
          { name: macroHub.name, url: `${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}` },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-purple-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  DEXA Bone Scan Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified PIN codes for nearest in-center open-table DXA scanner hub distance, slot availability ({macroLogistics.coldChainEtaMinutes}), and PIN-matched partner centers.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${toMacroSlug(loc.region)}/${loc.slug}`}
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
            pricing={getPricingForService(resolved.activeSlug) ?? getPricingForService(PRIMARY_DEXA_SLUG)}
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
    <DexaAuthorityPage
      data={enrichedLocalityData}
      basePath={DEXA_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Bone Health & DEXA', url: DEXA_SILO_BASE_PATH },
        { name: formatSlug(resolved.activeSlug), url: `${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}` },
        { name: logistics.macroRegionName, url: `${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}` },
        { name: loc.name, url: `${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${loc.slug}` },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <div className="rounded-2xl bg-white/95 border border-purple-200/80 shadow-sm p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">Nearest DEXA Scanner Hub</p>
                <p className="font-black text-slate-900 mt-0.5">{logistics.nearestHubName}</p>
                <p className="text-slate-600">{logistics.distanceToNearestHubKm.toFixed(1)} km · PIN {logistics.nearestHubPincode}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">In-Center Open-Table Scan</p>
                <p className="font-black text-slate-900 mt-0.5">{logistics.coldChainEtaMinutes}</p>
                <p className="text-slate-600">10–15 Mins · No Fasting · Pause Ca 24h</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-pink-700">Locality &amp; PIN Match</p>
                <p className="font-black text-slate-900 font-mono mt-0.5">{loc.name} — {loc.pincode}</p>
                <Link
                  prefetch={false}
                  href={`${DEXA_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}`}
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
          <MicroGeoCoverageCard
            category="bone-health"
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
            pricing={getPricingForService(resolved.activeSlug) ?? getPricingForService(PRIMARY_DEXA_SLUG)}
            compact
            uniqueTriplet
            limit={3}
          />
        </div>
      }
    />
  );
}
