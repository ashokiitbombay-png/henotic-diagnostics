import { services } from '@/config/services';

/**
 * Returns all canonical and pSEO service slugs from local config
 * (WordPress GraphQL CMS permanently retired).
 */
export async function getAllServiceSlugs(_pageSize: number = 100): Promise<string[]> {
  return [...services];
}
