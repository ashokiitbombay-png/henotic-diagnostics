import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategorySlugs, resolveServiceTemplate } from '@/lib/pseo/engine';
import { getRouteStatus } from '@/lib/queries/published-pages';
import { getSiloDef, getSiloLocationStaticParams, siloParams } from '@/components/silos/registry';
import GenericLocationPage, { buildGenericLocationMetadata } from '@/components/silos/generic/location';
import { getCanonicalMacroRegionForLocation, getLegacyRegionForMacro } from '@/lib/pseo/locations-index';
import { getLocationPriorities } from '@/lib/seo/build-priorities';
import { resolveService, toMacroSlug } from '@/lib/pseo/urls';

/**
 * L5 City / Locality / Sector / Famous Landmark / Micro-City —
 * `/services/[category]/[service]/[region]/[location]`.
 *
 * Follows the Practo/Justdial 5-segment model where BOTH regional hub name and
 * city/locality/sector name appear in the URL, title, H1, breadcrumbs, and schema.
 * Mismatched `(region, location)` pairs strictly return 404 Not Found.
 */
export const revalidate = 86400;
export const dynamicParams = true;

const PRIORITY_L5_SMOKE_SET: Array<{ category: string; service: string; region: string; location: string }> = [
  { category: 'mri-services', service: 'mri-spine', region: 'navi-mumbai', location: 'kharghar' },
  { category: 'mri-services', service: 'mri-brain', region: 'navi-mumbai', location: 'vashi' },
  { category: 'bone-health', service: 'osteoporosis-screening', region: 'pune', location: 'ravet' },
  { category: 'liquid-biopsy', service: 'comprehensive-liquid-biopsy-cgp', region: 'pune', location: 'ravet' },
  { category: 'pet-ct-scans', service: 'pet-ct', region: 'navi-mumbai', location: 'vashi' },
  { category: 'pet-ct-scans', service: 'pet-ct', region: 'navi-mumbai', location: 'vashi-sector-17' },
  { category: 'pet-ct-scans', service: 'pet-ct', region: 'navi-mumbai', location: 'apmc-market-vashi' },
  { category: 'ct-scans', service: 'ct-brain', region: 'navi-mumbai', location: 'kharghar' },
];

export async function generateStaticParams() {
  const out: Array<{ category: string; service: string; region: string; location: string }> = [];
  const seen = new Set<string>();
  const pushUnique = (category: string, service: string, region: string, location: string) => {
    const key = `${category}/${service}/${region}/${location}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ category, service, region, location });
  };

  for (const category of getCategorySlugs()) {
    if (getSiloDef(category)) {
      for (const p of await getSiloLocationStaticParams(category)) {
        const macroRegion = p.region || getCanonicalMacroRegionForLocation(p.location);
        if (macroRegion && p.location !== macroRegion && p.location !== 'mumbai') {
          pushUnique(category, p.service, macroRegion, p.location);
        }
      }
    }
  }
  for (const p of getLocationPriorities(150)) {
    const r = resolveService(p.service);
    if (!r || r.kind !== 'generic' || !r.ownsLocations) continue;
    pushUnique(r.category, r.service, toMacroSlug(p.region), p.location);
  }
  for (const item of PRIORITY_L5_SMOKE_SET) {
    pushUnique(item.category, item.service, item.region, item.location);
  }
  return out;
}

type Params = { category: string; service: string; region: string; location: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, service, region, location } = await params;
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const l = location.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) return {};

  const status = getRouteStatus(category, s, r, l);
  if (status !== 'published') return {};

  if (template === 'silo') {
    const mod = await getSiloDef(category)!.location();
    return mod.generateMetadata({ params: siloParams(category, s, l, r) });
  }
  const legacyRegion = getLegacyRegionForMacro(r);
  if (!legacyRegion) return {};
  return buildGenericLocationMetadata(s, legacyRegion, l);
}

export default async function LocalityDetailPage({ params }: { params: Promise<Params> }) {
  const { category, service, region, location } = await params;
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const l = location.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) notFound();

  const status = getRouteStatus(category, s, r, l);
  if (status !== 'published') notFound();

  if (template === 'silo') {
    const { default: SiloLocation } = await getSiloDef(category)!.location();
    return <SiloLocation params={siloParams(category, s, l, r)} />;
  }

  const legacyRegion = getLegacyRegionForMacro(r);
  if (!legacyRegion) notFound();
  return <GenericLocationPage category={category} service={s} region={legacyRegion} location={l} />;
}
