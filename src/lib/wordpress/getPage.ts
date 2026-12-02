import { cache } from 'react';
import type { WordPressPage } from '@/types/cms';
import { getFailsafeData } from '@/lib/wordpress/failsafeStore';

/**
 * Resolves generic page content from local failsafe data
 * (WordPress CMS VM retired; zero external GraphQL calls).
 */
async function _getPage(uri: string): Promise<WordPressPage | null> {
  return getFailsafeData(uri);
}

export const getPage = cache(_getPage);
