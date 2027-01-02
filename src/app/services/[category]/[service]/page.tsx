import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategorySlugs, getServiceSlugs, resolveServiceTemplate } from '@/lib/pseo/engine';
import { getSiloDef, siloParams } from '@/components/silos/registry';
import GenericServicePage, { buildGenericServiceMetadata } from '@/components/silos/generic/service';
import { getRouteStatus } from '@/lib/queries/published-pages';

/**
 * L3 Service Pillar — `/services/[category]/[service]`.
 * Silo pillars render their original authority module; generic services render the
 * WordPress-backed ServiceTemplate. Alias slugs are consolidated by next.config 301s.
 */
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategorySlugs().flatMap((category) =>
    getServiceSlugs(category).map((service) => ({ category, service })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}): Promise<Metadata> {
  const { category, service } = await params;
  const slug = service.toLowerCase();
  const template = resolveServiceTemplate(category, slug);
  if (template === 'silo') {
    const mod = await getSiloDef(category)!.service();
    return mod.generateMetadata({ params: siloParams(category, slug) });
  }
  if (template === 'generic') return buildGenericServiceMetadata(slug);
  return {};
}

export default async function ServicePillarPage({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}) {
  const { category, service } = await params;
  const slug = service.toLowerCase();
  const template = resolveServiceTemplate(category, slug);
  if (template && getRouteStatus(category, slug) !== 'published') notFound();

  if (template === 'silo') {
    const { default: SiloService } = await getSiloDef(category)!.service();
    return <SiloService params={siloParams(category, slug)} />;
  }
  if (template === 'generic') {
    return <GenericServicePage service={slug} />;
  }
  notFound();
}
