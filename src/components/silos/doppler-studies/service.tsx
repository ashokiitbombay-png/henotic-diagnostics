/**
 * doppler-studies silo — service module (moved from src/app/services/doppler-studies during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `dopplerSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DOPPLER_CORE_PILLAR_SLUGS,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  isDopplerPillarSlug,
} from '@/config/doppler-scan';
import { getDopplerPageData } from '@/lib/payload/doppler-scans';
import DopplerAuthorityPage, {
  buildDopplerMetadata,
} from '@/components/doppler-scan/DopplerAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return DOPPLER_CORE_PILLAR_SLUGS.map((dopplerSlug) => ({ dopplerSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dopplerSlug: string }>;
}): Promise<Metadata> {
  const { dopplerSlug } = await params;
  if (!isDopplerPillarSlug(dopplerSlug)) notFound();

  const data = await getDopplerPageData(dopplerSlug);
  if (!data) notFound();

  return buildDopplerMetadata(data, {
    canonicalUrl: `${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${dopplerSlug}`,
    index: true,
  });
}

export default async function DopplerPillarPage({
  params,
}: {
  params: Promise<{ dopplerSlug: string }>;
}) {
  const { dopplerSlug } = await params;
  if (!isDopplerPillarSlug(dopplerSlug)) notFound();

  const data = await getDopplerPageData(dopplerSlug);
  if (!data) notFound();

  return (
    <DopplerAuthorityPage
      data={data}
      basePath={DOPPLER_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${dopplerSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Doppler Studies', url: DOPPLER_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${DOPPLER_SILO_BASE_PATH}/${dopplerSlug}`,
        },
      ]}
      showRegionDirectory={dopplerSlug === PRIMARY_DOPPLER_SLUG}
    />
  );
}
