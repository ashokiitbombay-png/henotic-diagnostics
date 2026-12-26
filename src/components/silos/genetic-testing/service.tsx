/**
 * genetic-testing silo — service module (moved from src/app/services/genetic-testing during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `geneticTestSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WES_PILLAR_SLUGS, isWesPillarSlug } from '@/config/wes-test';
import { getWesPageData } from '@/lib/payload/wes-tests';
import WesAuthorityPage, { buildWesMetadata } from '@/components/wes-test/WesAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return WES_PILLAR_SLUGS.map((geneticTestSlug) => ({ geneticTestSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ geneticTestSlug: string }>;
}): Promise<Metadata> {
  const { geneticTestSlug } = await params;
  if (!isWesPillarSlug(geneticTestSlug)) notFound();

  const data = await getWesPageData(geneticTestSlug);
  if (!data) notFound();

  return buildWesMetadata(data, {
    canonicalUrl: `${BASE_URL}/services/genetic-testing/${geneticTestSlug}`,
    index: true,
  });
}

export default async function GeneticTestPillarPage({
  params,
}: {
  params: Promise<{ geneticTestSlug: string }>;
}) {
  const { geneticTestSlug } = await params;
  if (!isWesPillarSlug(geneticTestSlug)) notFound();

  const data = await getWesPageData(geneticTestSlug);
  if (!data) notFound();

  return (
    <WesAuthorityPage
      data={data}
      basePath="/services/genetic-testing"
      canonicalUrl={`${BASE_URL}/services/genetic-testing/${geneticTestSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Genetic Testing', url: '/services/genetic-testing' },
        { name: data.page.keyword, url: `/services/genetic-testing/${geneticTestSlug}` },
      ]}
      showRegionDirectory
    />
  );
}
