/**
 * pathology-lab-tests silo — service module (moved from src/app/services/pathology-lab-tests during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pathologySlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  PATHOLOGY_CORE_PILLAR_SLUGS,
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  isPathologyPillarSlug,
} from '@/config/pathology-test';
import { getPathologyPageData } from '@/lib/payload/pathology-tests';
import PathologyAuthorityPage, {
  buildPathologyMetadata,
} from '@/components/pathology-test/PathologyAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return PATHOLOGY_CORE_PILLAR_SLUGS.map((pathologySlug) => ({ pathologySlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pathologySlug: string }>;
}): Promise<Metadata> {
  const { pathologySlug } = await params;
  if (!isPathologyPillarSlug(pathologySlug)) notFound();

  const data = await getPathologyPageData(pathologySlug);
  if (!data) notFound();

  return buildPathologyMetadata(data, {
    canonicalUrl: `${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}/${pathologySlug}`,
    index: true,
  });
}

export default async function PathologyPillarPage({
  params,
}: {
  params: Promise<{ pathologySlug: string }>;
}) {
  const { pathologySlug } = await params;
  if (!isPathologyPillarSlug(pathologySlug)) notFound();

  const data = await getPathologyPageData(pathologySlug);
  if (!data) notFound();

  return (
    <PathologyAuthorityPage
      data={data}
      basePath={PATHOLOGY_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${PATHOLOGY_SILO_BASE_PATH}/${pathologySlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Pathology & Lab Tests', url: PATHOLOGY_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${PATHOLOGY_SILO_BASE_PATH}/${pathologySlug}`,
        },
      ]}
      showRegionDirectory={pathologySlug === PRIMARY_PATHOLOGY_SLUG}
    />
  );
}
