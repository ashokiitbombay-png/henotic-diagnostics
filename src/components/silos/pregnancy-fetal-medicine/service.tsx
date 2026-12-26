/**
 * pregnancy-fetal-medicine silo — service module (moved from src/app/services/pregnancy-fetal-medicine during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pregnancySlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  PREGNANCY_CORE_PILLAR_SLUGS,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  isPregnancyPillarSlug,
} from '@/config/pregnancy-scan';
import { getPregnancyPageData } from '@/lib/payload/pregnancy-scans';
import PregnancyAuthorityPage, {
  buildPregnancyMetadata,
} from '@/components/pregnancy-scan/PregnancyAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return PREGNANCY_CORE_PILLAR_SLUGS.map((pregnancySlug) => ({ pregnancySlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pregnancySlug: string }>;
}): Promise<Metadata> {
  const { pregnancySlug } = await params;
  if (!isPregnancyPillarSlug(pregnancySlug)) notFound();

  const data = await getPregnancyPageData(pregnancySlug);
  if (!data) notFound();

  return buildPregnancyMetadata(data, {
    canonicalUrl: `${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${pregnancySlug}`,
    index: true,
  });
}

export default async function PregnancyPillarPage({
  params,
}: {
  params: Promise<{ pregnancySlug: string }>;
}) {
  const { pregnancySlug } = await params;
  if (!isPregnancyPillarSlug(pregnancySlug)) notFound();

  const data = await getPregnancyPageData(pregnancySlug);
  if (!data) notFound();

  return (
    <PregnancyAuthorityPage
      data={data}
      basePath={PREGNANCY_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${PREGNANCY_SILO_BASE_PATH}/${pregnancySlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Pregnancy & Fetal Medicine', url: PREGNANCY_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${PREGNANCY_SILO_BASE_PATH}/${pregnancySlug}`,
        },
      ]}
      showRegionDirectory={pregnancySlug === PRIMARY_PREGNANCY_SLUG}
    />
  );
}
