import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  CT_CORE_PILLAR_SLUGS,
  CT_SILO_BASE_PATH,
  CT_VARIANT_ALIAS_REDIRECT_MAP,
  isCtPillarSlug,
} from '@/config/ct-scans';
import { getCtPageData } from '@/lib/payload/ct-scans';
import CtAuthorityPage, { buildCtMetadata } from '@/components/ct-scans/CtAuthorityPage';

export async function generateStaticParams() {
  return CT_CORE_PILLAR_SLUGS.map((ctSlug) => ({ ctSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ctSlug: string }>;
}): Promise<Metadata> {
  const { ctSlug } = await params;
  const slug = ctSlug.toLowerCase();
  if (!isCtPillarSlug(slug)) return {};
  const data = await getCtPageData(slug);
  if (!data) return {};
  return buildCtMetadata(data, {
    canonicalUrl: `https://www.henoticdiagnostics.com${CT_SILO_BASE_PATH}/${slug}`,
    index: true,
  });
}

/**
 * L3 CT Scan Clinical Pillar Page (`/services/ct-scans/[ctSlug]`).
 * STRICTLY NO PartnerCenters rate cards on L3 clinical authority pillars.
 */
export default async function CtPillarPage({
  params,
}: {
  params: Promise<{ ctSlug: string }>;
}) {
  const { ctSlug } = await params;
  const slug = ctSlug.toLowerCase();

  if (slug in CT_VARIANT_ALIAS_REDIRECT_MAP) {
    permanentRedirect(CT_VARIANT_ALIAS_REDIRECT_MAP[slug]);
  }
  if (!isCtPillarSlug(slug)) {
    notFound();
  }

  const data = await getCtPageData(slug);
  if (!data) notFound();

  return (
    <CtAuthorityPage
      data={data}
      canonicalUrl={`https://www.henoticdiagnostics.com${CT_SILO_BASE_PATH}/${slug}`}
      showRegionDirectory
    />
  );
}
