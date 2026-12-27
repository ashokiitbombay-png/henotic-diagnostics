import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  INTERVENTIONAL_CORE_PILLAR_SLUGS,
  INTERVENTIONAL_SILO_BASE_PATH,
  isInterventionalPillarSlug,
} from '@/config/interventional-cardiology';
import { getInterventionalPageData } from '@/lib/payload/interventional-cardiology';
import InterventionalCardiologyAuthorityPage, {
  buildInterventionalCardiologyMetadata,
} from '@/components/interventional-cardiology/InterventionalCardiologyAuthorityPage';

export const revalidate = 86400;
export const dynamicParams = false;

const BASE_URL = 'https://www.henoticdiagnostics.com';

export function generateStaticParams() {
  return INTERVENTIONAL_CORE_PILLAR_SLUGS.map((procedure) => ({ procedure }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ procedure: string }>;
}): Promise<Metadata> {
  const { procedure } = await params;
  const slug = procedure.toLowerCase();
  if (!isInterventionalPillarSlug(slug)) return {};
  const data = await getInterventionalPageData(slug);
  if (!data) return {};
  return buildInterventionalCardiologyMetadata(data, {
    canonicalUrl: `${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${slug}`,
    index: true,
  });
}

/**
 * L3 Interventional Cardiology Procedure Pillar (`/services/cardiology/interventional-cardiology/[procedure]`).
 * STRICTLY NO local PartnerCenter rate cards on L3 pillar pages.
 */
export default async function InterventionalProcedurePillarPage({
  params,
}: {
  params: Promise<{ procedure: string }>;
}) {
  const { procedure } = await params;
  const slug = procedure.toLowerCase();
  if (!isInterventionalPillarSlug(slug)) notFound();

  const data = await getInterventionalPageData(slug);
  if (!data) notFound();

  return (
    <InterventionalCardiologyAuthorityPage
      data={data}
      canonicalUrl={`${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${slug}`}
      showRegionDirectory
    />
  );
}
