import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  DOPPLER_MACRO_REGIONS,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  getAllCanonicalDopplerLocalities,
  getCanonicalDopplerLocality,
  getDopplerMacroRegion,
  type DopplerLocationContext,
} from '@/config/doppler-scan';
import { getDopplerPageData } from '@/lib/payload/doppler-scans';
import { getPricingForService } from '@/config/pricing';
import {
  computeDopplerHubLogistics,
  computeDopplerMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateDopplerDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalDopplerLocationSlug,
  isDopplerLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import DopplerAuthorityPage, {
  buildDopplerMetadata,
} from '@/components/doppler-scan/DopplerAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 604800;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = DOPPLER_MACRO_REGIONS.map((hub) => ({
    dopplerSlug: PRIMARY_DOPPLER_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 priority metro localities; remaining render on-demand via ISR
  const priorityLocalities = getAllCanonicalDopplerLocalities()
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
      dopplerSlug: PRIMARY_DOPPLER_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(dopplerSlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 349 cities × 8 clinical variant pillars
  if (dopplerSlug.toLowerCase() !== PRIMARY_DOPPLER_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isDopplerLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${getCanonicalDopplerLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getDopplerMacroRegion(rawLoc);
  if (macroHub) {
    const macroLogistics = computeDopplerMacroHubLogistics(macroHub.slug)!;
    const locCtx: DopplerLocationContext = {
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
      canonicalPath: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${macroHub.slug}`,
    };
    const data = await getDopplerPageData(PRIMARY_DOPPLER_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateDopplerDoorwayGuard({
      dopplerSlug: PRIMARY_DOPPLER_SLUG,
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

  const loc = getCanonicalDopplerLocality(rawLoc);
  if (loc) {
    const logistics = computeDopplerHubLogistics(loc.slug)!;
    const locCtx: DopplerLocationContext = {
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
      canonicalPath: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    };
    const data = await getDopplerPageData(PRIMARY_DOPPLER_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateDopplerDoorwayGuard({
      dopplerSlug: PRIMARY_DOPPLER_SLUG,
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
  params: Promise<{ dopplerSlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { dopplerSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(dopplerSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${locationSlug.toLowerCase()}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

  return buildDopplerMetadata(resolved.data, {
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

export default async function DopplerLocationPage({
  params,
}: {
  params: Promise<{ dopplerSlug: string; locationSlug: string }>;
}) {
  const { dopplerSlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(dopplerSlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${locationSlug.toLowerCase()}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <DopplerAuthorityPage
        data={data}
        basePath={DOPPLER_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Doppler Studies', url: DOPPLER_SILO_BASE_PATH },
          {
            name: 'Color Doppler',
            url: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}`,
          },
          {
            name: macroHub.name,
            url: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${macroHub.slug}`,
          },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-sky-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Color Doppler Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified
                  PIN codes for nearest contrast-free duplex suite distance, report TAT (
                  {macroLogistics.coldChainEtaMinutes}), and PIN-matched partner rate cards.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${loc.slug}`}
                    prefetch={false}
                    className="l2-loc flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{loc.name}</span>
                    <span className="text-[10px] font-mono text-blue-700 shrink-0">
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
            service={PRIMARY_DOPPLER_SLUG}
            serviceName="Color Doppler & Vascular Studies"
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(PRIMARY_DOPPLER_SLUG)}
            compact
            uniqueTriplet
          />
        }
      />
    );
  }

  const { loc, logistics, data } = resolved;
  return (
    <DopplerAuthorityPage
      data={data}
      basePath={DOPPLER_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Doppler Studies', url: DOPPLER_SILO_BASE_PATH },
        {
          name: 'Color Doppler',
          url: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}`,
        },
        {
          name: logistics.macroRegionName,
          url: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${logistics.macroRegionSlug}`,
        },
        {
          name: loc.name,
          url: `${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${loc.slug}`,
        },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <div className="rounded-3xl bg-white/95 border border-sky-100 shadow-sm p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-blue-800 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-blue-700">
                  Nearest Duplex Suite · PIN {loc.pincode}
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
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-emerald-700">
                  Slot &amp; Report Turnaround
                </p>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  {logistics.coldChainEtaMinutes}
                </p>
                <p className="text-xs text-slate-600">
                  Urgent DVT 15–30 min · WhatsApp MD waveform PDF
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-rose-700">
                  Zero Contrast · Safety Protocol
                </p>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  Renal 6–8h Fast · OB Form F
                </p>
                <p className="text-xs text-slate-600">
                  CKD-safe, radiation-free · No sex determination
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <PartnerCenters
          service={PRIMARY_DOPPLER_SLUG}
          serviceName="Color Doppler & Vascular Studies"
          region={loc.region}
          locationSlug={loc.slug}
          locationName={loc.name}
          pincode={loc.pincode}
          pricing={getPricingForService(PRIMARY_DOPPLER_SLUG)}
          compact
          uniqueTriplet
        />
      }
    />
  );
}
