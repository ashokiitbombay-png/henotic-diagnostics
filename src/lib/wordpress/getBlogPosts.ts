import { cache } from 'react';
import type { BlogPost, GetBlogPostsResponse } from '@/types/cms';

/**
 * WordPress GraphQL CMS is permanently disabled (100% local / Payload CMS backed).
 * Returns null so blog views render immediately from local BLOG_ARTICLES config.
 */
async function _getBlogPosts(
  _first: number = 12,
  _after?: string
): Promise<GetBlogPostsResponse['posts'] | null> {
  return null;
}

export const getBlogPosts = cache(_getBlogPosts);

async function _getBlogPost(_slug: string): Promise<BlogPost | null> {
  return null;
}

export const getBlogPost = cache(_getBlogPost);
