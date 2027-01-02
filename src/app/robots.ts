import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.henoticdiagnostics.com';

const PRIVATE_DISALLOW_PATHS = [
  '/api/',
  '/admin$',
  '/admin/',
  '/reports$',
  '/reports/',
  '/seo-image-optimizer$',
  '/seo-image-optimizer/',
];

// Verified non-canonical query parameter traps across src/app & src/components
// (keeps /_next/static/, /_next/image?...&q=75, /services, /tools, and /pay-online 100% crawlable)
const PSEO_QUERY_TRAP_DISALLOW_PATHS = [
  '/*?*utm_',
  '/*?*gclid=',
  '/*?*fbclid=',
  '/services?*q=',
  '/tools?*',
  '/pay-online?*',
];

const SHARED_DISALLOW_PATHS = [
  ...PRIVATE_DISALLOW_PATHS,
  ...PSEO_QUERY_TRAP_DISALLOW_PATHS,
];

const AI_SEARCH_CITATION_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'DuckAssistBot',
  'Amzn-SearchBot',
  'Amzn-User',
  'Meta-WebIndexer',
  'Meta-ExternalFetcher',
  'YouBot',
  'MistralAI-User',
];

const AI_TRAINING_BOTS = [
  'GPTBot',
  'Google-Extended',
  'ClaudeBot',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'Amazonbot',
];

const BLOCKED_SCRAPER_BOTS = ['Bytespider', 'CCBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Group A: Standard search crawlers (Googlebot, Bingbot, Applebot, DuckDuckBot inherit cleanly)
      {
        userAgent: '*',
        allow: '/',
        disallow: [...SHARED_DISALLOW_PATHS],
      },
      // Group B: AI Search & live user-action citation fetchers
      {
        userAgent: [...AI_SEARCH_CITATION_BOTS],
        allow: '/',
        disallow: [...SHARED_DISALLOW_PATHS],
      },
      // Group C: AI foundation model training crawlers (independently toggleable)
      {
        userAgent: [...AI_TRAINING_BOTS],
        allow: '/',
        disallow: [...SHARED_DISALLOW_PATHS],
      },
      // Group D: Blocked aggressive scrapers
      {
        userAgent: [...BLOCKED_SCRAPER_BOTS],
        disallow: ['/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
