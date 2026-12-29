import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  LIVER_CORE_PILLAR_SLUGS,
  LIVER_SILO_BASE_PATH,
  LIVER_VARIANT_ALIAS_REDIRECT_MAP,
  isLiverPillarSlug,
} from '@/config/liver-fibroscan';
import { getLiverPageData } from '@/lib/payload/liver-fibroscan';
import LiverFibroscanAuthorityPage, {
  buildLiverFibroscanMetadata,
} from '@/components/liver-fibroscan/LiverFibroscanAuthorityPage';

export const revalidate = 86400;
export const dynamicParams = true;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export function generateStaticParams() {
  return LIVER_CORE_PILLAR_SLUGS.map((service) => ({ service }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const slug = service.toLowerCase();
  if (!isLiverPillarSlug(slug)) return {};
  const data = await getLiverPageData(slug);
  if (!data) return {};
  return buildLiverFibroscanMetadata(data, {
    canonicalUrl: `${BASE_URL}${LIVER_SILO_BASE_PATH}/${slug}`,
    index: true,
  });
}

/**
 * L3 Liver & FibroScan® Service Pillar (`/services/liver-health/liver-fibrosis-assessment/[service]`).
 * STRICTLY NO local PartnerCenter rate cards on L3 pillar pages.
 */
export default async function LiverFibroscanServicePillarPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const slug = service.toLowerCase();

  if (!isLiverPillarSlug(slug)) {
    const aliasDest = LIVER_VARIANT_ALIAS_REDIRECT_MAP[slug];
    if (aliasDest) permanentRedirect(aliasDest);
    notFound();
  }

  const data = await getLiverPageData(slug);
  if (!data) notFound();

  return (
    <LiverFibroscanAuthorityPage
      data={data}
      canonicalUrl={`${BASE_URL}${LIVER_SILO_BASE_PATH}/${slug}`}
      showRegionDirectory
    />
  );
}
