import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  PREGNANCY_MACRO_REGIONS,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  getAllCanonicalPregnancyLocalities,
  getCanonicalPregnancyLocality,
  getPregnancyMacroRegion,
  type PregnancyLocationContext,
} from '@/config/pregnancy-scan';
import { getPregnancyPageData } from '@/lib/payload/pregnancy-scans';
import { getPricingForService } from '@/config/pricing';
import {
  computePregnancyHubLogistics,
  computePregnancyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluatePregnancyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  getCanonicalPregnancyLocationSlug,
  isPregnancyLocationAlias,
} from '@/lib/pseo/canonical-redirects';
import PregnancyAuthorityPage, {
  buildPregnancyMetadata,
} from '@/components/pregnancy-scan/PregnancyAuthorityPage';
import PartnerCenters from '@/components/blocks/PartnerCenters';

export const revalidate = 604800;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  const macroParams = PREGNANCY_MACRO_REGIONS.map((hub) => ({
    pregnancySlug: PRIMARY_PREGNANCY_SLUG,
    locationSlug: hub.slug,
  }));

  // Pre-render top 50 priority metro localities; remaining render on-demand via ISR
  const priorityLocalities = getAllCanonicalPregnancyLocalities()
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
      pregnancySlug: PRIMARY_PREGNANCY_SLUG,
      locationSlug: loc.slug,
    }));

  return [...macroParams, ...priorityLocalities];
}

async function resolveLocalNode(pregnancySlug: string, locationSlug: string) {
  // CRITICAL: Do NOT multiply 349 cities × 9 clinical variant pillars
  if (pregnancySlug.toLowerCase() !== PRIMARY_PREGNANCY_SLUG) {
    return { kind: 'not-found' as const };
  }

  const rawLoc = locationSlug.toLowerCase();
  if (isPregnancyLocationAlias(rawLoc)) {
    return {
      kind: 'redirect' as const,
      destination: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${getCanonicalPregnancyLocationSlug(rawLoc)}`,
    };
  }

  const macroHub = getPregnancyMacroRegion(rawLoc);
  if (macroHub) {
    const macroLogistics = computePregnancyMacroHubLogistics(macroHub.slug)!;
    const locCtx: PregnancyLocationContext = {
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
      canonicalPath: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${macroHub.slug}`,
    };
    const data = await getPregnancyPageData(PRIMARY_PREGNANCY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluatePregnancyDoorwayGuard({
      pregnancySlug: PRIMARY_PREGNANCY_SLUG,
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

  const loc = getCanonicalPregnancyLocality(rawLoc);
  if (loc) {
    const logistics = computePregnancyHubLogistics(loc.slug)!;
    const locCtx: PregnancyLocationContext = {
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
      canonicalPath: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    };
    const data = await getPregnancyPageData(PRIMARY_PREGNANCY_SLUG, locCtx);
    if (!data) return { kind: 'not-found' as const };
    const guard = evaluatePregnancyDoorwayGuard({
      pregnancySlug: PRIMARY_PREGNANCY_SLUG,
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
  params: Promise<{ pregnancySlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const { pregnancySlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(pregnancySlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${locationSlug.toLowerCase()}`;
  const ogDynamicUrl = `${canonicalUrl}/opengraph-image`;

  return buildPregnancyMetadata(resolved.data, {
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

export default async function PregnancyLocationPage({
  params,
}: {
  params: Promise<{ pregnancySlug: string; locationSlug: string }>;
}) {
  const { pregnancySlug, locationSlug } = await params;
  const resolved = await resolveLocalNode(pregnancySlug, locationSlug);

  if (resolved.kind === 'redirect') {
    permanentRedirect(resolved.destination);
  }
  if (resolved.kind === 'not-found') notFound();

  const canonicalUrl = `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${locationSlug.toLowerCase()}`;

  if (resolved.kind === 'macro') {
    const { macroHub, macroLogistics, data } = resolved;
    return (
      <PregnancyAuthorityPage
        data={data}
        basePath={PREGNANCY_SILO_BASE_PATH}
        canonicalUrl={canonicalUrl}
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Pregnancy & Fetal Medicine', url: PREGNANCY_SILO_BASE_PATH },
          {
            name: 'Pregnancy Sonography',
            url: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}`,
          },
          {
            name: macroHub.name,
            url: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${macroHub.slug}`,
          },
        ]}
        showRegionDirectory
        afterHeroSlot={
          <section className="py-10 sm:py-14 bg-white/95 backdrop-blur-md border-b border-rose-100 relative -mt-8 rounded-t-[2.5rem] z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-slate-950">
                  Pregnancy Sonography Localities in {macroHub.name} ({macroLogistics.localityCount})
                </h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Select your neighbourhood across {macroLogistics.uniquePincodes.length} verified
                  PIN codes for nearest PCPNDT-compliant fetal imaging suite distance, report TAT (
                  {macroLogistics.coldChainEtaMinutes}), and PIN-matched partner rate cards.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {macroLogistics.localities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${loc.slug}`}
                    prefetch={false}
                    className="l2-loc flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{loc.name}</span>
                    <span className="text-[10px] font-mono text-rose-700 shrink-0">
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
            service={PRIMARY_PREGNANCY_SLUG}
            serviceName="Pregnancy Sonography & Fetal Medicine"
            region={macroHub.primaryLegacyRegion}
            locationSlug={macroHub.slug}
            locationName={macroHub.name}
            pincode={macroHub.dispatchHubPincode}
            pricing={getPricingForService(PRIMARY_PREGNANCY_SLUG)}
            compact
            uniqueTriplet
          />
        }
      />
    );
  }

  const { loc, logistics, data } = resolved;
  return (
    <PregnancyAuthorityPage
      data={data}
      basePath={PREGNANCY_SILO_BASE_PATH}
      canonicalUrl={canonicalUrl}
      logistics={logistics}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Pregnancy & Fetal Medicine', url: PREGNANCY_SILO_BASE_PATH },
        {
          name: 'Pregnancy Sonography',
          url: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}`,
        },
        {
          name: logistics.macroRegionName,
          url: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${logistics.macroRegionSlug}`,
        },
        {
          name: loc.name,
          url: `${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${loc.slug}`,
        },
      ]}
      afterHeroSlot={
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <div className="rounded-3xl bg-white/95 border border-rose-100 shadow-sm p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-rose-700">
                  Nearest Fetal Medicine Suite · PIN {loc.pincode}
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
                  Printed plates + instant WhatsApp MD PDF
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-purple-700">
                  PCPNDT Form F &amp; Comfort
                </p>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  Photo ID + OB/GYN Prescription
                </p>
                <p className="text-xs text-slate-600">
                  Zero sex determination · Female radiologist on request
                </p>
              </div>
            </div>
          </div>
        </section>
      }
      afterSuiteSlot={
        <PartnerCenters
          service={PRIMARY_PREGNANCY_SLUG}
          serviceName="Pregnancy Sonography & Fetal Medicine"
          region={loc.region}
          locationSlug={loc.slug}
          locationName={loc.name}
          pincode={loc.pincode}
          pricing={getPricingForService(PRIMARY_PREGNANCY_SLUG)}
          compact
          uniqueTriplet
        />
      }
    />
  );
}
