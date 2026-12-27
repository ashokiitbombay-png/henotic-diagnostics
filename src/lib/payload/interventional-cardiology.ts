import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import {
  INTERVENTIONAL_CARDIOLOGY_CATALOG,
  STATIC_INTERVENTIONAL_TRUST_CONTENT,
  getInterventionalGuideBySlug as getStaticInterventionalGuideBySlug,
  getInterventionalPageBySlug,
  localizeInterventionalPageData,
  resolveCanonicalInterventionalPillarSlug,
  type InterventionalCatalogItem,
  type InterventionalGuideContent,
  type InterventionalLocationContext,
  type InterventionalPageData,
  type InterventionalTrustContent,
} from '@/config/interventional-cardiology';
import { CACHE_TAGS } from '@/lib/cache/tags';

const REVALIDATE_SECONDS = 86400;

const getCachedCatalog = unstable_cache(
  async (): Promise<{ catalog: InterventionalCatalogItem[]; source: 'payload' | 'static' }> => ({
    catalog: INTERVENTIONAL_CARDIOLOGY_CATALOG,
    source: 'static',
  }),
  ['interventional-cardiology-catalog-v1'],
  {
    revalidate: REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.interventionalCardiology, CACHE_TAGS.interventionalCardiologySilo],
  },
);

const getCachedTrust = unstable_cache(
  async (): Promise<{ trust: InterventionalTrustContent; source: 'payload' | 'static' }> => ({
    trust: STATIC_INTERVENTIONAL_TRUST_CONTENT,
    source: 'static',
  }),
  ['interventional-cardiology-trust-v1'],
  {
    revalidate: REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.interventionalCardiology, CACHE_TAGS.interventionalCardiologySilo],
  },
);

/**
 * Loads full Interventional Cardiology page data (28-protocol catalog & 26 unique pillars).
 * Mirrors `src/lib/payload/pet-ct-scans.ts`.
 */
export const getInterventionalPageData = cache(
  async (
    slug: string,
    locationContext?: InterventionalLocationContext,
  ): Promise<InterventionalPageData | null> => {
    const canonical = resolveCanonicalInterventionalPillarSlug(slug);
    if (!canonical) return null;
    const basePage = getInterventionalPageBySlug(canonical);
    if (!basePage) return null;

    const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
      await Promise.all([getCachedCatalog(), getCachedTrust()]);

    const data: InterventionalPageData = {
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

    return locationContext ? localizeInterventionalPageData(data, locationContext) : data;
  },
);

export const getInterventionalCategoryHubData = cache(async () => {
  const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
    await Promise.all([getCachedCatalog(), getCachedTrust()]);
  return {
    catalog,
    trust,
    source: { catalog: catalogSource, trust: trustSource },
  };
});

export const getInterventionalGuideBySlug = cache(
  async (slug: string): Promise<InterventionalGuideContent | null> => {
    return getStaticInterventionalGuideBySlug(slug) ?? null;
  },
);
