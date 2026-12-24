import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  FERTILITY_MACRO_REGIONS,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  getAllCanonicalFertilityLocalities,
  getCanonicalFertilityLocality,
  getFertilityMacroRegion,
  type FertilityLocationContext,
} from '@/config/womens-fertility';
import { getFertilityPageData } from '@/lib/payload/womens-fertility';
import { getPricingForService } from '@/config/pricing';
import {
  computeFertilityHubLogistics,
  computeFertilityMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateFertilityDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalFertilityLocationSlug,
  isFertilityLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import FertilityAuthorityPage, {
  buildFertilityMetadata,
} from '@/components/womens-fertility/FertilityAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 604800;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = FERTILITY_MACRO_REGIONS.map((hub) => ({
    fertilitySlug: PRIMARY_FERTILITY_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 priority metro localities; remaining render on-demand via ISR
  const priorityLocalities = getAllCanonicalFertilityLocalities()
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
      fertilitySlug: PRIMARY_FERTILITY_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(fertilitySlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 349 cities × 5 variant clinical pillars
  if (fertilitySlug.toLowerCase() !== PRIMARY_FERTILITY_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isFertilityLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${getCanonicalFertilityLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getFertilityMacroRegion(rawLoc);
  if (macroHub) {
    const macroLogistics = computeFertilityMacroHubLogistics(macroHub.slug)!;
    const locCtx: FertilityLocationContext = {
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
      canonicalPath: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${macroHub.slug}`,
    };
    const data = await getFertilityPageData(PRIMARY_FERTILITY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateFertilityDoorwayGuard({
      fertilitySlug: PRIMARY_FERTILITY_SLUG,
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

  const loc = getCanonicalFertilityLocality(rawLoc);
  if (loc) {
    const logistics = computeFertilityHubLogistics(loc.slug)!;
    const locCtx: FertilityLocationContext = {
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
      canonicalPath: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    };
    const data = await getFertilityPageData(PRIMARY_FERTILITY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluateFertilityDoorwayGuard({
      fertilitySlug: PRIMARY_FERTILITY_SLUG,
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
  params: Promise<{ fertilitySlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { fertilitySlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(fertilitySlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${locationSlug.toLowerCase()}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

  return buildFertilityMetadata(resolved.data, {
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

export default async function FertilityLocationPage({
  params,
}: {
  params: Promise<{ fertilitySlug: string; locationSlug: string }>;
}) {
  const { fertilitySlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(fertilitySlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${locationSlug.toLowerCase()}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <FertilityAuthorityPage
        data={data}
        basePath={FERTILITY_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: "Women's Health & Fertility", url: FERTILITY_SILO_BASE_PATH },
          {
            name: 'Follicular Study',
            url: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}`,
          },
          {
            name: macroHub.name,
            url: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${macroHub.slug}`,
          },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-[#dde4da] relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-[#13221c]">
                  Follicular Study &amp; Fertility Localities in {macroHub.name} (
                  {macroLogistics.localityCount})
                </h2>
                <p className="text-[#4b5c54] mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified
                  PIN codes for nearest female-led suite distance (
                  {macroLogistics.coldChainEtaMinutes}), and PIN-matched partner rate cards.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${loc.slug}`}
                    prefetch={false}
                    className="l2-loc flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{loc.name}</span>
                    <span className="text-[10px] font-mono text-[#115e59] shrink-0">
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
            service={PRIMARY_FERTILITY_SLUG}
            serviceName="Follicular Study & Fertility Scans"
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(PRIMARY_FERTILITY_SLUG)}
            compact
            uniqueTriplet
          />
        }
      />
    );
  }

  const { loc, logistics, data } = resolved;
  return (
    <FertilityAuthorityPage
      data={data}
      basePath={FERTILITY_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: "Women's Health & Fertility", url: FERTILITY_SILO_BASE_PATH },
        {
          name: 'Follicular Study',
          url: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}`,
        },
        {
          name: logistics.macroRegionName,
          url: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${logistics.macroRegionSlug}`,
        },
        {
          name: loc.name,
          url: `${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${loc.slug}`,
        },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <div className="rounded-3xl bg-white/95 border border-[#dde4da] shadow-sm p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f0fdfa] text-[#115e59] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-[#115e59]">
                  Nearest Verified Suite · PIN {loc.pincode}
                </p>
                <p className="text-sm font-black text-[#13221c] mt-0.5">
                  {logistics.nearestHubName}
                </p>
                <p className="text-xs text-[#4b5c54]">
                  ~{logistics.distanceToNearestHubKm.toFixed(1)} km · {logistics.nearestHubLocality}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#c2410c] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-[#c2410c]">
                  In-Center Mode &amp; Report Relay
                </p>
                <p className="text-sm font-black text-[#13221c] mt-0.5">
                  {logistics.coldChainEtaMinutes}
                </p>
                <p className="text-xs text-[#4b5c54]">
                  7:30 AM cycle slots · WhatsApp PDF to IVF/gynec
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-emerald-800">
                  Privacy &amp; Safety Governance
                </p>
                <p className="text-sm font-black text-[#13221c] mt-0.5">
                  100% Female-Led · PCPNDT &amp; AERB
                </p>
                <p className="text-xs text-[#4b5c54]">
                  HSG/SSG strictly Days 7–10 · Zero sex determination
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <PartnerCenters
          service={PRIMARY_FERTILITY_SLUG}
          serviceName="Follicular Study & Fertility Scans"
          region={loc.region}
          locationSlug={loc.slug}
          locationName={loc.name}
          pincode={loc.pincode}
          pricing={getPricingForService(PRIMARY_FERTILITY_SLUG)}
          compact
          uniqueTriplet
        />
      }
    />
  );
}
