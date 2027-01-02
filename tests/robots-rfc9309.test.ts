import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import robots from '@/app/robots';
import { proxy } from '@/proxy';

interface RobotsGroup {
  agents: string[];
  allow: string[];
  disallow: string[];
}

function toArray(val: string | string[] | undefined): string[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

function patternToRegex(pattern: string): RegExp {
  const hasEndAnchor = pattern.endsWith('$');
  const body = hasEndAnchor ? pattern.slice(0, -1) : pattern;
  const escaped = body
    .split('*')
    .map((segment) => segment.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${escaped}${hasEndAnchor ? '$' : ''}`);
}

/**
 * RFC 9309 §2.2 longest-match evaluator:
 * - Matches user-agent case-insensitively (most specific product token match, else `*`).
 * - Compares Allow/Disallow pattern lengths; Allow wins ties.
 */
function isPathAllowedForAgent(groups: RobotsGroup[], userAgent: string, urlPath: string): boolean {
  const ua = userAgent.toLowerCase();
  let matchedGroups = groups.filter((g) => g.agents.some((a) => a.toLowerCase() === ua));
  if (matchedGroups.length === 0) {
    matchedGroups = groups.filter((g) => g.agents.includes('*'));
  }
  if (matchedGroups.length === 0) return true;

  let bestLength = -1;
  let bestAllowed = true;

  for (const group of matchedGroups) {
    for (const pattern of group.allow) {
      if (pattern && patternToRegex(pattern).test(urlPath)) {
        const len = pattern.length;
        if (len > bestLength || (len === bestLength && !bestAllowed)) {
          bestLength = len;
          bestAllowed = true;
        }
      }
    }
    for (const pattern of group.disallow) {
      if (pattern && patternToRegex(pattern).test(urlPath)) {
        const len = pattern.length;
        if (len > bestLength) {
          bestLength = len;
          bestAllowed = false;
        }
      }
    }
  }

  return bestAllowed;
}

const ALLOWED_PATHS = [
  '/',
  '/services',
  '/tools',
  '/pay-online',
  '/city/panvel',
  '/services/mri-services/mri-brain/navi-mumbai/kharghar',
  '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/mumbai/andheri',
  '/_next/static/chunks/app-123.js',
  '/_next/image?url=https%3A%2F%2Fcdn.henoticdiagnostics.com%2Fhero.webp&w=640&q=75',
  '/images/logo.png',
  '/reports-turnaround-guide',
  '/admin-contact',
  '/seo-image-optimizer-guide',
];

const DISALLOWED_PATHS = [
  '/api/health',
  '/reports',
  '/reports/12345',
  '/admin',
  '/admin/login',
  '/seo-image-optimizer',
  '/seo-image-optimizer/run',
  '/?utm_source=test',
  '/services/mri-services/mri-brain?utm_medium=cpc&gclid=abc123',
  '/city/panvel?fbclid=xyz',
  '/services?q=mri',
  '/tools?tab=symptom&q=chest',
  '/pay-online?amount=5000&phone=9999999999',
];

const AI_CITATION_BOTS = [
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

describe('robots.ts — RFC 9309 & pSEO crawl-budget policy', () => {
  it('omits non-standard host directive, keeps canonical sitemap, and shares identical disallow lists', () => {
    const config = robots();
    expect(config.host).toBeUndefined();
    expect(config.sitemap).toBe('https://www.henoticdiagnostics.com/sitemap.xml');

    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    expect(rules).toHaveLength(4);

    const [defaultGroup, aiSearchGroup, aiTrainingGroup, scraperGroup] = rules;
    expect(defaultGroup.userAgent).toBe('*');
    expect(defaultGroup.allow).toBe('/');
    expect(aiSearchGroup.allow).toBe('/');
    expect(aiTrainingGroup.allow).toBe('/');

    expect(aiSearchGroup.disallow).toEqual(defaultGroup.disallow);
    expect(aiTrainingGroup.disallow).toEqual(defaultGroup.disallow);
    expect(scraperGroup.allow).toBeUndefined();
    expect(scraperGroup.disallow).toEqual(['/']);
  });

  it('allows search and AI bots on public pSEO, static assets, _next/image, and prefix-neighbor slugs', () => {
    const rules = Array.isArray(robots().rules) ? robots().rules : [robots().rules];
    const groups: RobotsGroup[] = rules.map((r) => ({
      agents: toArray(r.userAgent),
      allow: toArray(r.allow),
      disallow: toArray(r.disallow),
    }));

    const agents = [
      'Googlebot',
      'Bingbot',
      'Applebot',
      'OAI-SearchBot',
      'Claude-SearchBot',
      'PerplexityBot',
      ...AI_CITATION_BOTS,
      ...AI_TRAINING_BOTS,
    ];

    for (const bot of new Set(agents)) {
      for (const p of ALLOWED_PATHS) {
        expect(isPathAllowedForAgent(groups, bot, p), `${bot} should ALLOW ${p}`).toBe(true);
      }
    }
  });

  it('disallows search and AI bots on private routes and verified query-parameter traps', () => {
    const rules = Array.isArray(robots().rules) ? robots().rules : [robots().rules];
    const groups: RobotsGroup[] = rules.map((r) => ({
      agents: toArray(r.userAgent),
      allow: toArray(r.allow),
      disallow: toArray(r.disallow),
    }));

    const agents = ['Googlebot', 'Bingbot', ...AI_CITATION_BOTS, ...AI_TRAINING_BOTS];
    for (const bot of agents) {
      for (const p of DISALLOWED_PATHS) {
        expect(isPathAllowedForAgent(groups, bot, p), `${bot} should DISALLOW ${p}`).toBe(false);
      }
    }
  });

  it('blocks Bytespider and CCBot across all paths', () => {
    const rules = Array.isArray(robots().rules) ? robots().rules : [robots().rules];
    const groups: RobotsGroup[] = rules.map((r) => ({
      agents: toArray(r.userAgent),
      allow: toArray(r.allow),
      disallow: toArray(r.disallow),
    }));

    const probePaths = [
      '/',
      '/services/mri-services/mri-brain',
      '/city/panvel',
      '/_next/static/chunks/app-123.js',
      '/reports-turnaround-guide',
    ];
    for (const bot of ['Bytespider', 'CCBot']) {
      for (const p of probePaths) {
        expect(isPathAllowedForAgent(groups, bot, p), `${bot} should DISALLOW ${p}`).toBe(false);
      }
    }
  });

  it('maintains proxy.ts allowlist parity for all Group B + Group C AI bots and avoids /api/og in hub metadata', () => {
    for (const bot of [...AI_CITATION_BOTS, ...AI_TRAINING_BOTS]) {
      const res = proxy(
        new NextRequest('https://www.henoticdiagnostics.com/', {
          headers: { 'user-agent': `${bot}/1.0` },
        }),
      );
      expect(res.status, `${bot} should not be blocked by proxy.ts`).not.toBe(403);
    }

    for (const relPath of ['src/app/city/page.tsx', 'src/app/locations/page.tsx']) {
      const src = fs.readFileSync(path.resolve(relPath), 'utf8');
      expect(src, `${relPath} should not reference disallowed /api/og`).not.toContain('/api/og');
      expect(src).toContain('https://cdn.henoticdiagnostics.com/');
    }
  });
});
