import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import {
  CT_SCAN_CATALOG,
  STATIC_CT_TRUST_CONTENT,
  getCtGuideBySlug as getStaticCtGuideBySlug,
  getCtPageBySlug,
  localizeCtPageData,
  resolveCanonicalCtPillarSlug,
  type CtGuideContent,
  type CtLocationContext,
  type CtPageData,
  type CtScanCatalogItem,
  type CtTrustContent,
} from '@/config/ct-scans';
import { CACHE_TAGS } from '@/lib/cache/tags';

const REVALIDATE_SECONDS = 86400;

const getCachedCatalog = unstable_cache(
  async (): Promise<{ catalog: CtScanCatalogItem[]; source: 'payload' | 'static' }> => ({
    catalog: CT_SCAN_CATALOG,
    source: 'static',
  }),
  ['ct-scan-catalog-v1'],
  { revalidate: REVALIDATE_SECONDS, tags: [CACHE_TAGS.ctScans, CACHE_TAGS.ctSilo] },
);

const getCachedTrust = unstable_cache(
  async (): Promise<{ trust: CtTrustContent; source: 'payload' | 'static' }> => ({
    trust: STATIC_CT_TRUST_CONTENT,
    source: 'static',
  }),
  ['ct-scan-trust-v1'],
  { revalidate: REVALIDATE_SECONDS, tags: [CACHE_TAGS.ctScans, CACHE_TAGS.ctSilo] },
);

/**
 * Loads full CT Scan Services page data (static 89-scan catalog & 27 unique pillars).
 * Mirrors `src/lib/payload/mri-services.ts`.
 */
export const getCtPageData = cache(
  async (
    slug: string,
    locationContext?: CtLocationContext,
  ): Promise<CtPageData | null> => {
    const canonical = resolveCanonicalCtPillarSlug(slug);
    if (!canonical) return null;
    const basePage = getCtPageBySlug(canonical);
    if (!basePage) return null;

    const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
      await Promise.all([getCachedCatalog(), getCachedTrust()]);

    const data: CtPageData = {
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

    return locationContext ? localizeCtPageData(data, locationContext) : data;
  },
);

export const getCtCategoryHubData = cache(async () => {
  const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
    await Promise.all([getCachedCatalog(), getCachedTrust()]);
  return {
    catalog,
    trust,
    source: { catalog: catalogSource, trust: trustSource },
  };
});

export const getCtGuideBySlug = cache(async (slug: string): Promise<CtGuideContent | null> => {
  return getStaticCtGuideBySlug(slug) ?? null;
});
