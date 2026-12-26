/**
 * womens-fertility silo — service module (moved from src/app/services/womens-fertility during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `fertilitySlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  FERTILITY_CORE_PILLAR_SLUGS,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  isFertilityPillarSlug,
} from '@/config/womens-fertility';
import { getFertilityPageData } from '@/lib/payload/womens-fertility';
import FertilityAuthorityPage, {
  buildFertilityMetadata,
} from '@/components/womens-fertility/FertilityAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return FERTILITY_CORE_PILLAR_SLUGS.map((fertilitySlug) => ({ fertilitySlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ fertilitySlug: string }>;
}): Promise<Metadata> {
  const { fertilitySlug } = await params;
  if (!isFertilityPillarSlug(fertilitySlug)) notFound();

  const data = await getFertilityPageData(fertilitySlug);
  if (!data) notFound();

  return buildFertilityMetadata(data, {
    canonicalUrl: `${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${fertilitySlug}`,
    index: true,
  });
}

export default async function FertilityPillarPage({
  params,
}: {
  params: Promise<{ fertilitySlug: string }>;
}) {
  const { fertilitySlug } = await params;
  if (!isFertilityPillarSlug(fertilitySlug)) notFound();

  const data = await getFertilityPageData(fertilitySlug);
  if (!data) notFound();

  return (
    <FertilityAuthorityPage
      data={data}
      basePath={FERTILITY_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${fertilitySlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: "Women's Health & Fertility", url: FERTILITY_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${FERTILITY_SILO_BASE_PATH}/${fertilitySlug}`,
        },
      ]}
      showRegionDirectory={fertilitySlug === PRIMARY_FERTILITY_SLUG}
    />
  );
}
