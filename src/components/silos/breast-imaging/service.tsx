/**
 * breast-imaging silo — service module (moved from src/app/services/breast-imaging during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `breastSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  BREAST_CORE_PILLAR_SLUGS,
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  isBreastPillarSlug,
} from '@/config/breast-imaging';
import { getBreastPageData } from '@/lib/payload/breast-imaging';
import BreastAuthorityPage, {
  buildBreastMetadata,
} from '@/components/breast-imaging/BreastAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return BREAST_CORE_PILLAR_SLUGS.map((breastSlug) => ({ breastSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ breastSlug: string }>;
}): Promise<Metadata> {
  const { breastSlug } = await params;
  if (!isBreastPillarSlug(breastSlug)) notFound();

  const data = await getBreastPageData(breastSlug);
  if (!data) notFound();

  return buildBreastMetadata(data, {
    canonicalUrl: `${BASE_URL}${BREAST_SILO_BASE_PATH}/${breastSlug}`,
    index: true,
  });
}

export default async function BreastPillarPage({
  params,
}: {
  params: Promise<{ breastSlug: string }>;
}) {
  const { breastSlug } = await params;
  if (!isBreastPillarSlug(breastSlug)) notFound();

  const data = await getBreastPageData(breastSlug);
  if (!data) notFound();

  return (
    <BreastAuthorityPage
      data={data}
      basePath={BREAST_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${BREAST_SILO_BASE_PATH}/${breastSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Breast Imaging', url: BREAST_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${BREAST_SILO_BASE_PATH}/${breastSlug}`,
        },
      ]}
      showRegionDirectory={breastSlug === PRIMARY_BREAST_SLUG}
    />
  );
}
