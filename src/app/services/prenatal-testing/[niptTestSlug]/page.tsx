import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  NIPT_PILLAR_SLUGS,
  NIPT_SILO_BASE_PATH,
  isNiptPillarSlug,
} from '@/config/nipt-test';
import { getNiptPageData } from '@/lib/payload/nipt-tests';
import NiptAuthorityPage, { buildNiptMetadata } from '@/components/nipt-test/NiptAuthorityPage';

export const revalidate = 604800;
export const dynamicParams = false;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return NIPT_PILLAR_SLUGS.map((niptTestSlug) => ({ niptTestSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ niptTestSlug: string }>;
}): Promise<Metadata> {
  const { niptTestSlug } = await params;
  if (!isNiptPillarSlug(niptTestSlug)) notFound();

  const data = await getNiptPageData(niptTestSlug);
  if (!data) notFound();

  return buildNiptMetadata(data, {
    canonicalUrl: `${BASE_URL}${NIPT_SILO_BASE_PATH}/${niptTestSlug}`,
    index: true,
  });
}

export default async function NiptTestPillarPage({
  params,
}: {
  params: Promise<{ niptTestSlug: string }>;
}) {
  const { niptTestSlug } = await params;
  if (!isNiptPillarSlug(niptTestSlug)) notFound();

  const data = await getNiptPageData(niptTestSlug);
  if (!data) notFound();

  return (
    <NiptAuthorityPage
      data={data}
      basePath={NIPT_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${NIPT_SILO_BASE_PATH}/${niptTestSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Prenatal Testing (NIPT)', url: NIPT_SILO_BASE_PATH },
        { name: data.page.keyword, url: `${NIPT_SILO_BASE_PATH}/${niptTestSlug}` },
      ]}
      showRegionDirectory
    />
  );
}
