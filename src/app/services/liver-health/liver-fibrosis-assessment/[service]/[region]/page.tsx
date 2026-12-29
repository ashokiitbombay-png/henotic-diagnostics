import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  LIVER_HEALTH_HUB_PATH,
  LIVER_MACRO_HUBS,
  LIVER_REGION_ALIASES,
  LIVER_SILO_BASE_PATH,
  PRIMARY_LIVER_SLUG,
  getLiverLocationDetails,
  getLiverMacroRegion,
  getLiverPricingForSlug,
  isLiverPillarSlug,
  resolveCanonicalLiverPillarSlug,
  type LiverLocationContext,
} from '@/config/liver-fibroscan';
import { getLiverPageData } from '@/lib/payload/liver-fibroscan';
import { computeLiverMacroHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateLiverLocationGate } from '@/lib/pseo/quality-gate';
import LiverFibroscanAuthorityPage, {
  buildLiverFibroscanMetadata,
} from '@/components/liver-fibroscan/LiverFibroscanAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { toMacroSlug } from '@/lib/pseo/urls';

export const revalidate = 86400;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export function generateStaticParams() {
  return LIVER_MACRO_HUBS.map((hub) => ({
    service: PRIMARY_LIVER_SLUG,
    region: hub.slug,
  }));
}

async function resolveRegionNode(service: string, region: string) {
  const rawSvc = service.toLowerCase();
  const rawReg = region.toLowerCase();

  if (!isLiverPillarSlug(rawSvc)) {
    const canonicalSvc = resolveCanonicalLiverPillarSlug(rawSvc);
    if (canonicalSvc) {
      const targetReg = LIVER_REGION_ALIASES[rawReg] ?? rawReg;
      return {
        kind: 'redirect' as const,
        destination: `${LIVER_SILO_BASE_PATH}/${canonicalSvc}/${targetReg}`,
      };
    }
    return { kind: 'not-found' as const };
  }

  if (rawReg in LIVER_REGION_ALIASES) {
    return {
      kind: 'redirect' as const,
      destination: `${LIVER_SILO_BASE_PATH}/${rawSvc}/${LIVER_REGION_ALIASES[rawReg]}`,
    };
  }

  const macroHub = getLiverMacroRegion(rawReg);
  if (!macroHub) {
    const loc = getLiverLocationDetails(rawReg);
    if (loc) {
      return {
        kind: 'redirect' as const,
        destination: `${LIVER_SILO_BASE_PATH}/${rawSvc}/${toMacroSlug(loc.region)}/${loc.slug}`,
      };
    }
    return { kind: 'not-found' as const };
  }

  const macroLogistics = computeLiverMacroHubLogistics(macroHub.slug)!;
  const locCtx: LiverLocationContext = {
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
    canonicalPath: `${LIVER_SILO_BASE_PATH}/${rawSvc}/${macroHub.slug}`,
  };

  const data = await getLiverPageData(rawSvc, locCtx);
  if (!data) return { kind: 'not-found' as const };

  const guard = evaluateLiverLocationGate({
    serviceSlug: rawSvc,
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

  return { kind: 'macro' as const, service: rawSvc, macroHub, macroLogistics, data, guard };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string; region: string }>;
}): Promise<Metadata> {
  const { service, region } = await params;
  const resolved = await resolveRegionNode(service, region);
  if (resolved.kind !== 'macro') return {};

  const canonicalUrl = `${BASE_URL}${LIVER_SILO_BASE_PATH}/${resolved.service}/${resolved.macroHub.slug}`;
  return buildLiverFibroscanMetadata(resolved.data, {
    canonicalUrl,
    index: resolved.guard.isIndexable,
    extraOgImages: [
      {
        url: `${canonicalUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${resolved.data.page.keyword} in ${resolved.macroHub.name} — Henotic Diagnostics`,
        type: 'image/png',
      },
    ],
  });
}

/**
 * L4 Regional Macro-Hub (`/services/liver-health/liver-fibrosis-assessment/[service]/[region]`).
 * Displays regional FibroScan® Partner Center Rate Cards at bottom.
 */
export default async function LiverRegionHubPage({
  params,
}: {
  params: Promise<{ service: string; region: string }>;
}) {
  const { service, region } = await params;
  const resolved = await resolveRegionNode(service, region);

  if (resolved.kind === 'redirect') permanentRedirect(resolved.destination);
  if (resolved.kind === 'not-found') notFound();

  const { macroHub, macroLogistics, data } = resolved;
  const displayPricing = getLiverPricingForSlug(resolved.service);
  const canonicalUrl = `${BASE_URL}${LIVER_SILO_BASE_PATH}/${resolved.service}/${macroHub.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Liver Health', url: LIVER_HEALTH_HUB_PATH },
    { name: 'Liver Fibrosis Assessment', url: LIVER_SILO_BASE_PATH },
    { name: data.page.keyword, url: `${LIVER_SILO_BASE_PATH}/${resolved.service}` },
    { name: macroHub.name, url: `${LIVER_SILO_BASE_PATH}/${resolved.service}/${macroHub.slug}` },
  ];

  return (
    <LiverFibroscanAuthorityPage
      data={data}
      canonicalUrl={canonicalUrl}
      customBreadcrumbs={breadcrumbs}
      afterHeroSlot={
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Regional FibroScan® Hub</p>
                <p className="font-extrabold text-slate-950">{macroLogistics.nearestHubName}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Coverage Network</p>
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
                    href={`${LIVER_SILO_BASE_PATH}/${resolved.service}/${toMacroSlug(l.region)}/${l.slug}`}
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
          service={resolved.service}
          serviceName={displayPricing.serviceName}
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
