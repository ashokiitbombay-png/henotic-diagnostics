import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  INTERVENTIONAL_MACRO_HUBS,
  INTERVENTIONAL_REGION_ALIASES,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  getInterventionalLocationDetails,
  getInterventionalMacroRegion,
  getInterventionalPricingForSlug,
  isInterventionalPillarSlug,
  resolveCanonicalInterventionalPillarSlug,
  type InterventionalLocationContext,
} from '@/config/interventional-cardiology';
import { getInterventionalPageData } from '@/lib/payload/interventional-cardiology';
import { computeInterventionalMacroHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateInterventionalLocationGate } from '@/lib/pseo/quality-gate';
import InterventionalCardiologyAuthorityPage, {
  buildInterventionalCardiologyMetadata,
} from '@/components/interventional-cardiology/InterventionalCardiologyAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';
import { toMacroSlug } from '@/lib/pseo/urls';

export const revalidate = 86400;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export function generateStaticParams() {
  return INTERVENTIONAL_MACRO_HUBS.map((hub) => ({
    procedure: PRIMARY_INTERVENTIONAL_SLUG,
    region: hub.slug,
  }));
}

async function resolveRegionNode(procedure: string, region: string) {
  const rawProc = procedure.toLowerCase();
  const rawReg = region.toLowerCase();

  if (!isInterventionalPillarSlug(rawProc)) {
    const canonicalProc = resolveCanonicalInterventionalPillarSlug(rawProc);
    if (canonicalProc) {
      const targetReg = INTERVENTIONAL_REGION_ALIASES[rawReg] ?? rawReg;
      return {
        kind: 'redirect' as const,
        destination: `${INTERVENTIONAL_SILO_BASE_PATH}/${canonicalProc}/${targetReg}`,
      };
    }
    return { kind: 'not-found' as const };
  }

  if (rawReg in INTERVENTIONAL_REGION_ALIASES) {
    return {
      kind: 'redirect' as const,
      destination: `${INTERVENTIONAL_SILO_BASE_PATH}/${rawProc}/${INTERVENTIONAL_REGION_ALIASES[rawReg]}`,
    };
  }

  const macroHub = getInterventionalMacroRegion(rawReg);
  if (!macroHub) {
    // Handle direct locality slug passed at L4 -> redirect cleanly to canonical L5 URL
    const loc = getInterventionalLocationDetails(rawReg);
    if (loc) {
      return {
        kind: 'redirect' as const,
        destination: `${INTERVENTIONAL_SILO_BASE_PATH}/${rawProc}/${toMacroSlug(loc.region)}/${loc.slug}`,
      };
    }
    return { kind: 'not-found' as const };
  }

  const macroLogistics = computeInterventionalMacroHubLogistics(macroHub.slug)!;
  const locCtx: InterventionalLocationContext = {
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
    canonicalPath: `${INTERVENTIONAL_SILO_BASE_PATH}/${rawProc}/${macroHub.slug}`,
  };

  const data = await getInterventionalPageData(rawProc, locCtx);
  if (!data) return { kind: 'not-found' as const };

  const guard = evaluateInterventionalLocationGate({
    procedureSlug: rawProc,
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

  return { kind: 'macro' as const, procedure: rawProc, macroHub, macroLogistics, data, guard };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ procedure: string; region: string }>;
}): Promise<Metadata> {
  const { procedure, region } = await params;
  const resolved = await resolveRegionNode(procedure, region);
  if (resolved.kind !== 'macro') return {};

  const canonicalUrl = `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${resolved.macroHub.slug}`;
  return buildInterventionalCardiologyMetadata(resolved.data, {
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
 * L4 Regional Macro-Hub (`/services/cardiology/interventional-cardiology/[procedure]/[region]`).
 * Displays regional Cardiology / Hospital Partner Center Rate Cards at bottom.
 */
export default async function InterventionalRegionHubPage({
  params,
}: {
  params: Promise<{ procedure: string; region: string }>;
}) {
  const { procedure, region } = await params;
  const resolved = await resolveRegionNode(procedure, region);

  if (resolved.kind === 'redirect') permanentRedirect(resolved.destination);
  if (resolved.kind === 'not-found') notFound();

  const { macroHub, macroLogistics, data } = resolved;
  const displayPricing = getInterventionalPricingForSlug(resolved.procedure);
  const canonicalUrl = `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${macroHub.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Cardiology', url: '/services/cardiology' },
    { name: 'Interventional Cardiology', url: INTERVENTIONAL_SILO_BASE_PATH },
    {
      name: data.page.keyword.replace(` in ${macroHub.name}`, ''),
      url: `${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}`,
    },
    { name: macroHub.name, url: `${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${macroHub.slug}` },
  ];

  return (
    <InterventionalCardiologyAuthorityPage
      data={data}
      canonicalUrl={canonicalUrl}
      customBreadcrumbs={breadcrumbs}
      afterHeroSlot={
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" />
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-slate-500">Regional Cardiac Hub</p>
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
                    href={`${INTERVENTIONAL_SILO_BASE_PATH}/${resolved.procedure}/${toMacroSlug(l.region)}/${l.slug}`}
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
          service={resolved.procedure}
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
