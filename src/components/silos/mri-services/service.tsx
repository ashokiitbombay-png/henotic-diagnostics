/**
 * mri-services silo — service module (moved from src/app/services/mri-services during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `mriSlug` / `locationSlug`.
 */
import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  MRI_CORE_PILLAR_SLUGS,
  MRI_SILO_BASE_PATH,
  MRI_VARIANT_ALIAS_REDIRECT_MAP,
  isMriPillarSlug,
} from '@/config/mri-services';
import { getMriPageData } from '@/lib/payload/mri-services';
import MriAuthorityPage, { buildMriMetadata } from '@/components/mri-services/MriAuthorityPage';

export async function generateStaticParams() {
  return MRI_CORE_PILLAR_SLUGS.map((mriSlug) => ({ mriSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mriSlug: string }>;
}): Promise<Metadata> {
  const { mriSlug } = await params;
  const slug = mriSlug.toLowerCase();
  if (!isMriPillarSlug(slug)) return {};
  const data = await getMriPageData(slug);
  if (!data) return {};
  return buildMriMetadata(data, {
    canonicalUrl: `https://www.henoticdiagnostics.com${MRI_SILO_BASE_PATH}/${slug}`,
    index: true,
  });
}

/**
 * L3 MRI Clinical Pillar Page (`/services/mri-services/[mriSlug]`).
 * STRICTLY NO PartnerCenters rate cards on L3 clinical authority pillars.
 */
export default async function MriPillarPage({
  params,
}: {
  params: Promise<{ mriSlug: string }>;
}) {
  const { mriSlug } = await params;
  const slug = mriSlug.toLowerCase();

  if (slug in MRI_VARIANT_ALIAS_REDIRECT_MAP) {
    permanentRedirect(MRI_VARIANT_ALIAS_REDIRECT_MAP[slug]);
  }
  if (!isMriPillarSlug(slug)) {
    notFound();
  }

  const data = await getMriPageData(slug);
  if (!data) notFound();

  return (
    <MriAuthorityPage
      data={data}
      canonicalUrl={`https://www.henoticdiagnostics.com${MRI_SILO_BASE_PATH}/${slug}`}
      showRegionDirectory
    />
  );
}
