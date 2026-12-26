/**
 * allergy-testing silo — service module (moved from src/app/services/allergy-testing during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `allergyTestSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALLERGY_PILLAR_SLUGS,
  ALLERGY_SILO_BASE_PATH,
  isAllergyPillarSlug,
} from '@/config/allergy-test';
import { getAllergyPageData } from '@/lib/payload/allergy-tests';
import AllergyAuthorityPage, { buildAllergyMetadata } from '@/components/allergy-test/AllergyAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return ALLERGY_PILLAR_SLUGS.map((allergyTestSlug) => ({ allergyTestSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ allergyTestSlug: string }>;
}): Promise<Metadata> {
  const { allergyTestSlug } = await params;
  if (!isAllergyPillarSlug(allergyTestSlug)) notFound();

  const data = await getAllergyPageData(allergyTestSlug);
  if (!data) notFound();

  return buildAllergyMetadata(data, {
    canonicalUrl: `${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${allergyTestSlug}`,
    index: true,
  });
}

export default async function AllergyTestPillarPage({
  params,
}: {
  params: Promise<{ allergyTestSlug: string }>;
}) {
  const { allergyTestSlug } = await params;
  if (!isAllergyPillarSlug(allergyTestSlug)) notFound();

  const data = await getAllergyPageData(allergyTestSlug);
  if (!data) notFound();

  return (
    <AllergyAuthorityPage
      data={data}
      basePath={ALLERGY_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${allergyTestSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Allergy Testing', url: ALLERGY_SILO_BASE_PATH },
        { name: data.page.keyword, url: `${ALLERGY_SILO_BASE_PATH}/${allergyTestSlug}` },
      ]}
      showRegionDirectory
    />
  );
}
