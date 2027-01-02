import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getCategorySlugs, resolveServiceTemplate } from '@/lib/pseo/engine';
import { getRouteStatus } from '@/lib/queries/published-pages';
import { getSiloDef, getSiloLocationStaticParams, siloParams } from '@/components/silos/registry';
import GenericRegionPage, { buildGenericRegionMetadata } from '@/components/silos/generic/region';
import {
  classifyRegionSlug,
  getCanonicalMacroRegionForLocation,
  getLegacyRegionForMacro,
} from '@/lib/pseo/locations-index';
import { getRegionPriorities } from '@/lib/seo/build-priorities';
import { resolveService, toMacroSlug } from '@/lib/pseo/urls';

/**
 * L4 Regional Macro-Hub — `/services/[category]/[service]/[region]`.
 * Hybrid SSG (9 macro-hubs per primary pillar + high-intent sub-service hubs) + on-demand ISR.
 * Legacy 4-segment locality slugs redirect 301 pre-stream via `src/proxy.ts` (with fallback here).
 */
export const revalidate = 86400;
export const dynamicParams = true;

const PRIORITY_SUB_SERVICE_REGIONS: Array<{ category: string; service: string }> = [
  { category: 'mri-services', service: 'mri-spine' },
  { category: 'mri-services', service: 'mri-brain' },
  { category: 'bone-health', service: 'osteoporosis-screening' },
  { category: 'liquid-biopsy', service: 'comprehensive-liquid-biopsy-cgp' },
  { category: 'genetic-testing', service: 'trio-whole-exome-sequencing' },
  { category: 'pregnancy-fetal-medicine', service: 'nt-scan' },
];

const CORE_MACRO_REGIONS = [
  'mumbai',
  'south-mumbai',
  'central-suburbs-mumbai',
  'western-suburbs-mumbai',
  'eastern-suburbs-mumbai',
  'navi-mumbai',
  'thane',
  'pune',
  'raigad',
];

export async function generateStaticParams() {
  const out: Array<{ category: string; service: string; region: string }> = [];
  const seen = new Set<string>();
  const pushUnique = (category: string, service: string, region: string) => {
    const key = `${category}/${service}/${region}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ category, service, region });
  };

  for (const category of getCategorySlugs()) {
    if (getSiloDef(category)) {
      for (const p of await getSiloLocationStaticParams(category)) {
        if (!p.region && classifyRegionSlug(p.location)) {
          pushUnique(category, p.service, p.location);
        }
      }
    }
  }
  for (const sub of PRIORITY_SUB_SERVICE_REGIONS) {
    for (const region of CORE_MACRO_REGIONS) {
      pushUnique(sub.category, sub.service, region);
    }
  }
  for (const p of getRegionPriorities(80)) {
    const r = resolveService(p.service);
    if (!r || r.kind !== 'generic' || !r.ownsLocations) continue;
    pushUnique(r.category, r.service, toMacroSlug(p.region));
  }
  return out;
}

type Params = { category: string; service: string; region: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, service, region } = await params;
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) return {};

  const canonicalMacro = !classifyRegionSlug(r) ? getCanonicalMacroRegionForLocation(r) : undefined;
  if (canonicalMacro) {
    permanentRedirect(`/services/${category}/${s}/${canonicalMacro}/${r}`);
  }

  if (template === 'silo') {
    const mod = await getSiloDef(category)!.location();
    return mod.generateMetadata({ params: siloParams(category, s, r) });
  }
  if (template === 'generic' && getRouteStatus(category, s, r) === 'published') {
    const legacyRegion = r === 'mumbai' ? 'mumbai' : getLegacyRegionForMacro(r);
    if (legacyRegion) return buildGenericRegionMetadata(s, legacyRegion);
  }
  return {};
}

export default async function RegionMacroHubPage({ params }: { params: Promise<Params> }) {
  const { category, service, region } = await params;
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (!template) notFound();

  const canonicalMacro = !classifyRegionSlug(r) ? getCanonicalMacroRegionForLocation(r) : undefined;
  if (canonicalMacro) {
    permanentRedirect(`/services/${category}/${s}/${canonicalMacro}/${r}`);
  }

  const status = getRouteStatus(category, s, r);
  if (status === 'draft' || status === 'removed') notFound();

  if (template === 'silo') {
    const { default: SiloLocation } = await getSiloDef(category)!.location();
    return <SiloLocation params={siloParams(category, s, r)} />;
  }

  if (status !== 'published') notFound();
  const legacyRegion = r === 'mumbai' ? 'mumbai' : getLegacyRegionForMacro(r);
  if (!legacyRegion) notFound();
  return <GenericRegionPage category={category} service={s} region={legacyRegion} />;
}
