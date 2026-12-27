import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  PET_CT_CORE_PILLAR_SLUGS,
  PET_CT_SILO_BASE_PATH,
  PET_CT_VARIANT_ALIAS_REDIRECT_MAP,
  isPetCtPillarSlug,
} from '@/config/pet-ct-scans';
import { getPetCtPageData } from '@/lib/payload/pet-ct-scans';
import PetCtAuthorityPage, { buildPetCtMetadata } from '@/components/pet-ct-scans/PetCtAuthorityPage';

export async function generateStaticParams() {
  return PET_CT_CORE_PILLAR_SLUGS.map((petSlug) => ({ petSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ petSlug: string }>;
}): Promise<Metadata> {
  const { petSlug } = await params;
  const slug = petSlug.toLowerCase();
  if (!isPetCtPillarSlug(slug)) return {};
  const data = await getPetCtPageData(slug);
  if (!data) return {};
  return buildPetCtMetadata(data, {
    canonicalUrl: `https://www.henoticdiagnostics.com${PET_CT_SILO_BASE_PATH}/${slug}`,
    index: true,
  });
}

/**
 * L3 PET CT & Nuclear Medicine Clinical Pillar Page (`/services/pet-ct-scans/[petSlug]`).
 * STRICTLY NO local partner rate cards on L3 clinical authority pillars.
 */
export default async function PetCtPillarPage({
  params,
}: {
  params: Promise<{ petSlug: string }>;
}) {
  const { petSlug } = await params;
  const slug = petSlug.toLowerCase();

  if (slug in PET_CT_VARIANT_ALIAS_REDIRECT_MAP) {
    permanentRedirect(PET_CT_VARIANT_ALIAS_REDIRECT_MAP[slug]);
  }
  if (!isPetCtPillarSlug(slug)) {
    notFound();
  }

  const data = await getPetCtPageData(slug);
  if (!data) notFound();

  return (
    <PetCtAuthorityPage
      data={data}
      canonicalUrl={`https://www.henoticdiagnostics.com${PET_CT_SILO_BASE_PATH}/${slug}`}
      showRegionDirectory
    />
  );
}
