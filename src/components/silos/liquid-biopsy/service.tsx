/**
 * liquid-biopsy silo — service module (moved from src/app/services/liquid-biopsy during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `liquidBiopsySlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  LIQUID_BIOPSY_CORE_PILLAR_SLUGS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  isLiquidBiopsyPillarSlug,
} from '@/config/liquid-biopsy';
import { getLiquidBiopsyPageData } from '@/lib/payload/liquid-biopsy';
import LiquidBiopsyAuthorityPage, {
  buildLiquidBiopsyMetadata,
} from '@/components/liquid-biopsy/LiquidBiopsyAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return LIQUID_BIOPSY_CORE_PILLAR_SLUGS.map((liquidBiopsySlug) => ({ liquidBiopsySlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ liquidBiopsySlug: string }>;
}): Promise<Metadata> {
  const { liquidBiopsySlug } = await params;
  if (!isLiquidBiopsyPillarSlug(liquidBiopsySlug)) notFound();

  const data = await getLiquidBiopsyPageData(liquidBiopsySlug);
  if (!data) notFound();

  return buildLiquidBiopsyMetadata(data, {
    canonicalUrl: `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${liquidBiopsySlug}`,
    isIndexable: true,
  });
}

export default async function LiquidBiopsyPillarPage({
  params,
}: {
  params: Promise<{ liquidBiopsySlug: string }>;
}) {
  const { liquidBiopsySlug } = await params;
  if (!isLiquidBiopsyPillarSlug(liquidBiopsySlug)) notFound();

  const data = await getLiquidBiopsyPageData(liquidBiopsySlug);
  if (!data) notFound();

  return (
    <LiquidBiopsyAuthorityPage
      data={data}
      basePath={LIQUID_BIOPSY_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${liquidBiopsySlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Liquid Biopsy', url: LIQUID_BIOPSY_SILO_BASE_PATH },
        { name: data.page.keyword, url: `${LIQUID_BIOPSY_SILO_BASE_PATH}/${liquidBiopsySlug}` },
      ]}
      showRegionDirectory={liquidBiopsySlug === PRIMARY_LIQUID_BIOPSY_SLUG}
    />
  );
}
