import { cache } from 'react';
import type { WordPressService } from '@/types/cms';
import { getFailsafeData } from '@/lib/wordpress/failsafeStore';
import { getAliasesForPrimaryService } from '@/lib/seo/indexing-policy';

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
 * Resolves service content directly from local failsafe data
 * (WordPress CMS VM retired; 100% local / Payload CMS backed).
 */
async function _getService(slug: string): Promise<WordPressService | null> {
  return resolveServiceFailsafe(slug);
}

export const getService = cache(_getService);
