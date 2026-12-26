import { notFound } from 'next/navigation';
import { resolveServiceTemplate } from '@/lib/pseo/engine';
import { getSiloDef, siloParams } from '@/components/silos/registry';
import GenericLocationOgImage from '@/components/silos/generic/og';
import { getRouteStatus } from '@/lib/queries/published-pages';

export const alt = 'Henotic Diagnostics — Regional Diagnostic Hub';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Dynamic L4 regional macro-hub Open Graph card (silo-branded or generic). */
export default async function RegionOgImage({
  params,
}: {
  params: Promise<{ category: string; service: string; region: string }>;
}) {
  const { category, service, region } = await params;
  const s = service.toLowerCase();
  const r = region.toLowerCase();
  const template = resolveServiceTemplate(category, s);
  if (template === 'silo') {
    const { default: SiloOg } = await getSiloDef(category)!.og();
    return SiloOg({ params: siloParams(category, s, r) });
  }
  if (template === 'generic' && getRouteStatus(category, s, r) === 'published') {
    return GenericLocationOgImage({ category, service: s, region: r, location: r });
  }
  notFound();
}
