import React from 'react';
import Link from 'next/link';
import { Compass, Landmark, MapPin } from 'lucide-react';
import { CITY_MICRO_NEIGHBORHOODS, REGION_LOCATIONS } from '@/config/locations';
import { getCoveredSectorsForLocation } from '@/lib/seo/indexing-policy';
import { formatSlug } from '@/lib/utils';

export interface MicroGeoCoverageCardProps {
  category: string;
  serviceSlug: string;
  serviceName: string;
  /** Legacy region key (`navi-mumbai`, `central-suburbs`, `pune`, …) */
  regionSlug: string;
  /** Canonical L4 macro-region URL slug (`navi-mumbai`, `central-suburbs-mumbai`, `pune`, …) */
  macroRegionSlug: string;
  regionName: string;
  locationSlug: string;
  locationName: string;
  pincode?: string;
  microNeighborhoods?: string[];
}

const KNOWN_PARENT_LOCALITIES = [
  'vashi',
  'kharghar',
  'nerul',
  'sanpada',
  'kamothe',
  'kopar-khairane',
  'airoli',
  'ghansoli',
  'belapur',
  'cbd-belapur',
  'seawoods',
  'ulwe',
  'kalamboli',
  'panvel',
  'new-panvel',
  'taloja',
  'andheri',
  'bandra',
  'borivali',
  'malad',
  'goregaon',
  'kandivali',
  'dadar',
  'ghatkopar',
  'mulund',
  'chembur',
  'thane',
  'kalyan',
  'dombivli',
  'wakad',
  'baner',
  'hinjewadi',
  'kharadi',
  'hadapsar',
  'ravet',
];

function detectParentLocality(locationSlug: string, regionLocs: string[]): string | null {
  const s = locationSlug.toLowerCase();
  const regionSet = new Set(regionLocs);

  // Explicit landmark/micro-sector suffixes (e.g. `apmc-market-vashi` -> `vashi`)
  for (const parent of KNOWN_PARENT_LOCALITIES) {
    if (s === parent || !regionSet.has(parent)) continue;
    if (s.startsWith(`${parent}-`) || s.endsWith(`-${parent}`)) {
      return parent;
    }
  }
  return null;
}

function getRelatedMicroSlugs(
  locationSlug: string,
  parentSlug: string | null,
  regionLocs: string[],
): string[] {
  const s = locationSlug.toLowerCase();
  const base = parentSlug || s;
  return regionLocs.filter((cand) => {
    if (cand === s) return false;
    if (parentSlug && cand === parentSlug) return false;
    return cand.startsWith(`${base}-`) || cand.endsWith(`-${base}`);
  });
}

/**
 * Practo/Justdial-style micro-geography internal linking card rendered on every L5 page.
 * Surfaces:
 *   1. L4 Regional Macro-Hub link + Parent City link (when viewing a sector/landmark)
 *   2. Clickable sector / micro-city links pointing straight to 5-segment canonical URLs
 *   3. Famous landmarks, roads, and residential belts serving this PIN code
 */
export default function MicroGeoCoverageCard({
  category,
  serviceSlug,
  serviceName,
  regionSlug,
  macroRegionSlug,
  regionName,
  locationSlug,
  locationName,
  pincode,
  microNeighborhoods,
}: MicroGeoCoverageCardProps) {
  const regionLocs = REGION_LOCATIONS[regionSlug] || [];
  const parentSlug = detectParentLocality(locationSlug, regionLocs);
  const relatedMicroSlugs = getRelatedMicroSlugs(locationSlug, parentSlug, regionLocs).slice(0, 12);
  const coveredSectors = getCoveredSectorsForLocation(regionSlug, parentSlug || locationSlug);

  const directLandmarks =
    microNeighborhoods && microNeighborhoods.length > 0
      ? microNeighborhoods
      : CITY_MICRO_NEIGHBORHOODS[locationSlug] || [];
  const fallbackParentLandmarks =
    directLandmarks.length === 0 && parentSlug ? CITY_MICRO_NEIGHBORHOODS[parentSlug] || [] : [];
  const landmarks = (directLandmarks.length > 0 ? directLandmarks : fallbackParentLandmarks).slice(0, 12);

  const basePath = `/services/${category}/${serviceSlug}`;
  const regionHubHref = `${basePath}/${macroRegionSlug}`;
  const parentHref = parentSlug ? `${basePath}/${macroRegionSlug}/${parentSlug}` : null;

  return (
    <section
      aria-label={`${serviceName} sectors, micro-cities and landmarks near ${locationName}, ${regionName}`}
      className="mx-auto my-6 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-indigo-700">
              Hyperlocal Micro-Area &amp; Sector Network
            </p>
            <h2 className="mt-1 text-lg font-black text-slate-950 sm:text-xl">
              {serviceName} in {locationName}, {regionName}
              {pincode ? ` · PIN ${pincode}` : ''}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {parentHref && parentSlug && (
              <Link
                href={parentHref}
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-900 transition hover:bg-indigo-100"
              >
                <MapPin className="h-3.5 w-3.5" />
                {formatSlug(parentSlug)} Hub
              </Link>
            )}
            <Link
              href={regionHubHref}
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-900"
            >
              <Compass className="h-3.5 w-3.5" />
              All {regionName} Centers
            </Link>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
          Patients searching for <strong>{serviceName}</strong> in <strong>{locationName}</strong>,{' '}
          <strong>{regionName}</strong>
          {pincode ? (
            <>
              {' '}
              (PIN <strong>{pincode}</strong>)
            </>
          ) : null}{' '}
          are served through our verified NABL/ISO partner network covering adjoining sectors, residential nodes,
          commercial complexes, and transit landmarks.
        </p>

        {relatedMicroSlugs.length > 0 && (
          <div className="mt-5">
            <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-indigo-600" />
              {parentSlug
                ? `Nearby Sectors & Micro-Areas in ${formatSlug(parentSlug)}, ${regionName}`
                : `Sectors, Markets & Micro-Cities Inside ${locationName}`}
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedMicroSlugs.map((slug) => (
                <Link
                  key={slug}
                  href={`${basePath}/${macroRegionSlug}/${slug}`}
                  prefetch={false}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-900"
                >
                  {formatSlug(slug)}
                </Link>
              ))}
            </div>
          </div>
        )}

        {coveredSectors.length > 0 && relatedMicroSlugs.length === 0 && (
          <div className="mt-5">
            <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-indigo-600" />
              Covered Sectors in {formatSlug(parentSlug || locationSlug)}
            </h3>
            <div className="flex flex-wrap gap-2">
              {coveredSectors.map((sec) => (
                <Link
                  key={sec.slug}
                  href={`${basePath}/${macroRegionSlug}/${sec.slug}`}
                  prefetch={false}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-900"
                >
                  {sec.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {landmarks.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
              <Landmark className="h-3.5 w-3.5 text-emerald-600" />
              Famous Landmarks, Roads &amp; Residential Belts Served
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {landmarks.map((lm) => (
                <span
                  key={lm}
                  className="rounded-full border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-900"
                >
                  {lm}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
