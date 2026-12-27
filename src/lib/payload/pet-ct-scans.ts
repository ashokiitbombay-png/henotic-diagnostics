import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import {
  PET_CT_SCAN_CATALOG,
  STATIC_PET_CT_TRUST_CONTENT,
  getPetCtGuideBySlug as getStaticPetCtGuideBySlug,
  getPetCtPageBySlug,
  localizePetCtPageData,
  resolveCanonicalPetCtPillarSlug,
  type PetCtGuideContent,
  type PetCtLocationContext,
  type PetCtPageData,
  type PetCtScanCatalogItem,
  type PetCtTrustContent,
} from '@/config/pet-ct-scans';
import { CACHE_TAGS } from '@/lib/cache/tags';

const REVALIDATE_SECONDS = 86400;

const getCachedCatalog = unstable_cache(
  async (): Promise<{ catalog: PetCtScanCatalogItem[]; source: 'payload' | 'static' }> => ({
    catalog: PET_CT_SCAN_CATALOG,
    source: 'static',
  }),
  ['pet-ct-scan-catalog-v1'],
  { revalidate: REVALIDATE_SECONDS, tags: [CACHE_TAGS.petCtScans, CACHE_TAGS.petCtSilo] },
);

const getCachedTrust = unstable_cache(
  async (): Promise<{ trust: PetCtTrustContent; source: 'payload' | 'static' }> => ({
    trust: STATIC_PET_CT_TRUST_CONTENT,
    source: 'static',
  }),
  ['pet-ct-scan-trust-v1'],
  { revalidate: REVALIDATE_SECONDS, tags: [CACHE_TAGS.petCtScans, CACHE_TAGS.petCtSilo] },
);

/**
 * Loads full PET CT & Nuclear Medicine page data (static 63-scan catalog & 28 unique pillars).
 * Mirrors `src/lib/payload/ct-scans.ts`.
 */
export const getPetCtPageData = cache(
  async (
    slug: string,
    locationContext?: PetCtLocationContext,
  ): Promise<PetCtPageData | null> => {
    const canonical = resolveCanonicalPetCtPillarSlug(slug);
    if (!canonical) return null;
    const basePage = getPetCtPageBySlug(canonical);
    if (!basePage) return null;

    const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
      await Promise.all([getCachedCatalog(), getCachedTrust()]);

    const data: PetCtPageData = {
      routeSlug: canonical,
      page: basePage,
      catalog,
      trust,
      source: {
        page: 'static',
        catalog: catalogSource,
        trust: trustSource,
      },
    };

    return locationContext ? localizePetCtPageData(data, locationContext) : data;
  },
);

export const getPetCtCategoryHubData = cache(async () => {
  const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
    await Promise.all([getCachedCatalog(), getCachedTrust()]);
  return {
    catalog,
    trust,
    source: { catalog: catalogSource, trust: trustSource },
  };
});

export const getPetCtGuideBySlug = cache(async (slug: string): Promise<PetCtGuideContent | null> => {
  return getStaticPetCtGuideBySlug(slug) ?? null;
});
