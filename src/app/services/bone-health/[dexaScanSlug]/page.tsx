import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DEXA_PILLAR_SLUGS,
  DEXA_SILO_BASE_PATH,
  isDexaPillarSlug,
} from '@/config/dexa-scan';
import { getDexaPageData } from '@/lib/payload/dexa-scans';
import DexaAuthorityPage, { buildDexaMetadata } from '@/components/dexa-scan/DexaAuthorityPage';

export const revalidate = 604800;
export const dynamicParams = false;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return DEXA_PILLAR_SLUGS.map((dexaScanSlug) => ({ dexaScanSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dexaScanSlug: string }>;
}): Promise<Metadata> {
  const { dexaScanSlug } = await params;
  if (!isDexaPillarSlug(dexaScanSlug)) notFound();

  const data = await getDexaPageData(dexaScanSlug);
  if (!data) notFound();

  return buildDexaMetadata(data, {
    canonicalUrl: `${BASE_URL}${DEXA_SILO_BASE_PATH}/${dexaScanSlug}`,
    index: true,
  });
}

export default async function DexaScanPillarPage({
  params,
}: {
  params: Promise<{ dexaScanSlug: string }>;
}) {
  const { dexaScanSlug } = await params;
  if (!isDexaPillarSlug(dexaScanSlug)) notFound();

  const data = await getDexaPageData(dexaScanSlug);
  if (!data) notFound();

  return (
    <DexaAuthorityPage
      data={data}
      basePath={DEXA_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${DEXA_SILO_BASE_PATH}/${dexaScanSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Bone Health & DEXA', url: DEXA_SILO_BASE_PATH },
        { name: data.page.keyword, url: `${DEXA_SILO_BASE_PATH}/${dexaScanSlug}` },
      ]}
      showRegionDirectory
    />
  );
}
