import { notFound } from 'next/navigation';
import { resolveServiceTemplate } from '@/lib/pseo/engine';
import { getSiloDef, siloParams } from '@/components/silos/registry';
import GenericLocationOgImage from '@/components/silos/generic/og';
import { getRouteStatus } from '@/lib/queries/published-pages';

export const alt = 'Henotic Diagnostics — Verified diagnostic centre near you';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Dynamic L5 city / locality / sector Open Graph card (silo-branded or generic). */
export default async function LocalityOgImage({
  params,
}: {
  params: Promise<{ category: string; service: string; region: string; location: string }>;
}) {
  const { category, service, region, location } = await params;
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const l = location.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (getRouteStatus(category, s, r, l) !== 'published') notFound();

  if (template === 'silo') {
    const { default: SiloOg } = await getSiloDef(category)!.og();
    return SiloOg({ params: siloParams(category, s, l, r) });
  }
  if (template === 'generic') {
    return GenericLocationOgImage({ category, service: s, region: r, location: l });
  }
  notFound();
}
