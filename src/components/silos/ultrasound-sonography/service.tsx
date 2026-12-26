/**
 * ultrasound-sonography silo — service module (moved from src/app/services/ultrasound-sonography during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `ultrasoundSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  PRIMARY_ULTRASOUND_SLUG,
  ULTRASOUND_CORE_PILLAR_SLUGS,
  ULTRASOUND_SILO_BASE_PATH,
  isUltrasoundPillarSlug,
} from '@/config/ultrasound-scan';
import { getUltrasoundPageData } from '@/lib/payload/ultrasound-scans';
import UltrasoundAuthorityPage, {
  buildUltrasoundMetadata,
} from '@/components/ultrasound-scan/UltrasoundAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return ULTRASOUND_CORE_PILLAR_SLUGS.map((ultrasoundSlug) => ({ ultrasoundSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ultrasoundSlug: string }>;
}): Promise<Metadata> {
  const { ultrasoundSlug } = await params;
  if (!isUltrasoundPillarSlug(ultrasoundSlug)) notFound();

  const data = await getUltrasoundPageData(ultrasoundSlug);
  if (!data) notFound();

  return buildUltrasoundMetadata(data, {
    canonicalUrl: `${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}/${ultrasoundSlug}`,
    index: true,
  });
}

export default async function UltrasoundPillarPage({
  params,
}: {
  params: Promise<{ ultrasoundSlug: string }>;
}) {
  const { ultrasoundSlug } = await params;
  if (!isUltrasoundPillarSlug(ultrasoundSlug)) notFound();

  const data = await getUltrasoundPageData(ultrasoundSlug);
  if (!data) notFound();

  return (
    <UltrasoundAuthorityPage
      data={data}
      basePath={ULTRASOUND_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}/${ultrasoundSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Ultrasound & Sonography', url: ULTRASOUND_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${ULTRASOUND_SILO_BASE_PATH}/${ultrasoundSlug}`,
        },
      ]}
      showRegionDirectory={ultrasoundSlug === PRIMARY_ULTRASOUND_SLUG}
    />
  );
}
