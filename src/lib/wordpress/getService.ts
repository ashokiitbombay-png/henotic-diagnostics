import { getClient } from "@/lib/apollo-client";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { GET_SERVICE_BY_SLUG } from "@/lib/wordpress/queries";
import type { WordPressService, GetServiceResponse } from "@/types/cms";
import { getFailsafeData, saveFailsafeData } from "@/lib/wordpress/failsafeStore";
import { wpCacheThrough } from "@/lib/cache/wp-cache";
import { CACHE_TAGS } from "@/lib/cache/tags";
import { getAliasesForPrimaryService } from "@/lib/seo/indexing-policy";

function resolveServiceFailsafe(slug: string): WordPressService | null {
  const direct = getFailsafeData(slug);
  if (direct) return direct;

  for (const alias of getAliasesForPrimaryService(slug)) {
    const aliasData = getFailsafeData(alias);
    if (aliasData) return aliasData;
  }

  return null;
}

/**
 * Fetches dynamic service custom post type content from WordPress by its slug.
 *
 * Cache Architecture (3-layer):
 * 1. Next.js Data Cache (via `unstable_cache` with tags) — enables O(1)
 *    invalidation via `revalidateTag(CACHE_TAGS.service('mri-scan'), 'max')`
 * 2. Redis Cache-Through (via `wpCacheThrough`) — cross-invocation L1 cache
 *    that survives serverless cold starts
 * 3. Failsafe Store — JSON-based last-known-good fallback (with canonical alias fallback)
 *
 * @param slug The service slug (e.g. "mri-scan", "ct-scan")
 */
async function _getService(slug: string): Promise<WordPressService | null> {
  try {
    const fetchWithTags = unstable_cache(
      async () => {
        return wpCacheThrough<WordPressService | null>(
          'service',
          slug,
          async () => {
            const client = getClient();
            const { data } = await client.query<GetServiceResponse>({
              query: GET_SERVICE_BY_SLUG,
              variables: { slug },
              fetchPolicy: "no-cache"
            });
            return data?.service ?? null;
          }
        );
      },
      ['wp-service', slug],
      {
        tags: [CACHE_TAGS.service(slug)],
        revalidate: 604800,
      }
    );

    const service = await fetchWithTags();

    if (service) {
      saveFailsafeData(slug, { title: service.title, content: service.content });
      return service;
    }

    return resolveServiceFailsafe(slug);
  } catch (error) {
    console.error(`Failed to fetch service data for slug ${slug}:`, error);
    return resolveServiceFailsafe(slug);
  }
}

export const getService = cache(_getService);
