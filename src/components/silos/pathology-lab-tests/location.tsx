/**
 * pathology-lab-tests silo — location module (moved from src/app/services/pathology-lab-tests during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pathologySlug` / `locationSlug`.
 */
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  PATHOLOGY_MACRO_REGIONS,
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  getAllCanonicalPathologyLocalities,
  getCanonicalPathologyLocality,
  getPathologyMacroRegion,
  type PathologyLocationContext,
} from '@/config/pathology-test';
import { getPathologyPageData } from '@/lib/payload/pathology-tests';
import { getPricingForService } from '@/config/pricing';
import {
  computePathologyHubLogistics,
  computePathologyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluatePathologyDoorwayGuard } from '@/lib/pseo/quality-gate';
import {
  getCanonicalPathologyLocationSlug,
  isPathologyLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import PathologyAuthorityPage, {
  buildPathologyMetadata,
} from '@/components/pathology-test/PathologyAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { canonicalRegionForLocation, isSiloLocationEnabled, toMacroSlug } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';
import MicroGeoCoverageCard from '@/components/seo/MicroGeoCoverageCard';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = PATHOLOGY_MACRO_REGIONS.map((hub) => ({
    pathologySlug: PRIMARY_PATHOLOGY_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 priority metro localities; remaining render on-demand via ISR
  const priorityLocalities = getAllCanonicalPathologyLocalities()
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
      pathologySlug: PRIMARY_PATHOLOGY_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(pathologySlug: string, locationSlug: string, regionSlug?: string) {
  // CRITICAL: Do NOT multiply 349 cities × 10 variant clinical pillars
  const activeSlug = pathologySlug.toLowerCase();
  if (!isSiloLocationEnabled('pathology-lab-tests', activeSlug)) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isPathologyLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: (() => {
        const canonicalLoc = getCanonicalPathologyLocationSlug(rawLoc);
        const macro = canonicalRegionForLocation(canonicalLoc);
        return macro
          ? `${PATHOLOGY_SILO_BASE_PATH}/${activeSlug}/${macro}/${canonicalLoc}`
          : `${PATHOLOGY_SILO_BASE_PATH}/${activeSlug}/${canonicalLoc}`;
      })(),
    };
  }

  const macroHub = getPathologyMacroRegion(rawLoc);
  if (macroHub) {
    if (regionSlug) {
      return { kind: 'not-found' as const };
    }
    const macroLogistics = computePathologyMacroHubLogistics(macroHub.slug)!;
    const locCtx: PathologyLocationContext = {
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
      canonicalPath: `${PATHOLOGY_SILO_BASE_PATH}/${activeSlug}/${macroHub.slug}`,
    };
    const data = await getPathologyPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluatePathologyDoorwayGuard({
      pathologySlug: activeSlug,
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

  const loc = getCanonicalPathologyLocality(rawLoc);
  if (loc) {
    const canonicalMacro = toMacroSlug(loc.region);
    if (!regionSlug) {
      return {
        kind: 'redirect' as const,
        destination: `${PATHOLOGY_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      };
    }
    if (regionSlug.toLowerCase() !== canonicalMacro) {
      return { kind: 'not-found' as const };
    }
    const logistics = computePathologyHubLogistics(loc.slug)!;
    const locCtx: PathologyLocationContext = {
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
      canonicalPath: `${PATHOLOGY_SILO_BASE_PATH}/${activeSlug}/${canonicalMacro}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings.map((sib) => ({
        ...sib,
        href: `${PATHOLOGY_SILO_BASE_PATH}/${activeSlug}/${canonicalRegionForLocation(sib.slug) || canonicalMacro}/${sib.slug}`,
      })),
    };
    const data = await getPathologyPageData(activeSlug, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluatePathologyDoorwayGuard({
      pathologySlug: activeSlug,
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
  params: Promise<{ pathologySlug: string; locationSlug: string; regionSlug?: string }>;
}): Promise<Metadata> {
  const { pathologySlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(pathologySlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;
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
  return buildPathologyMetadata(enrichedData, {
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

export default async function PathologyLocationPage({
  params,
}: {
  params: Promise<{ pathologySlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { pathologySlug, locationSlug, regionSlug } = await params;
  const resolved = await resolveLocalNode(pathologySlug, locationSlug, regionSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = resolved.kind === 'macro' ? `${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.macroHub.slug}` : `${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}/${resolved.activeSlug}/${resolved.canonicalMacro}/${resolved.loc.slug}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <PathologyAuthorityPage
        data={data}
        basePath={PATHOLOGY_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Pathology & Lab Tests', url: PATHOLOGY_SILO_BASE_PATH },
          {
            name: 'Blood Test',
            url: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}`,
          },
          {
            name: macroHub.name,
            url: `${PATHOLOGY_SILO_BASE_PATH}/${resolved.activeSlug}/${macroHub.slug}`,
          },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-rose-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Blood Test &amp; Home Collection Localities in {macroHub.name} (
                  {macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified
                  PIN codes for nearest NABL hub distance, 24/7 home pickup window (
                  {macroLogistics.coldChainEtaMinutes}), and PIN-matched partner rate cards.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${PATHOLOGY_SILO_BASE_PATH}/${resolved.activeSlug}/${toMacroSlug(loc.region)}/${loc.slug}`}
                    prefetch={false}
                    className="l2-loc flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{loc.name}</span>
                    <span className="text-[10px] font-mono text-[#9f1239] shrink-0">
                      {loc.pincode}
                    </span>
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
            pricing={getPricingForService(resolved.activeSlug) ?? getPricingForService(PRIMARY_PATHOLOGY_SLUG)}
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
    <PathologyAuthorityPage
      data={enrichedLocalityData}
      basePath={PATHOLOGY_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Pathology & Lab Tests', url: PATHOLOGY_SILO_BASE_PATH },
        {
          name: 'Blood Test',
          url: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}`,
        },
        {
          name: logistics.macroRegionName,
          url: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${logistics.macroRegionSlug}`,
        },
        {
          name: loc.name,
          url: `${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${loc.slug}`,
        },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <div className="rounded-3xl bg-white/95 border border-rose-100 shadow-sm p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-[#881337] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-[#9f1239]">
                  Nearest Verified Lab Hub · PIN {loc.pincode}
                </p>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  {logistics.nearestHubName}
                </p>
                <p className="text-xs text-slate-600">
                  ~{logistics.distanceToNearestHubKm.toFixed(1)} km · {logistics.nearestHubLocality}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-teal-700">
                  Home Pickup &amp; Report TAT
                </p>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  {logistics.coldChainEtaMinutes}
                </p>
                <p className="text-xs text-slate-600">
                  Routine 4–8h · STAT Fever 2–4h PDF
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-amber-700">
                  Accreditations &amp; Safety
                </p>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  NABL · ISO 15189:2022 · CAP Standards
                </p>
                <p className="text-xs text-slate-600">
                  Single-use vacutainers · 2–8°C LIMS barcode
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <>
          <MicroGeoCoverageCard
            category="pathology-lab-tests"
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
          pricing={getPricingForService(resolved.activeSlug) ?? getPricingForService(PRIMARY_PATHOLOGY_SLUG)}
          compact
          uniqueTriplet
        />
        </>
      }
    />
  );
}
