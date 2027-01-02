import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isRetiredPartnerPath } from '@/lib/compliance/retired-partner-guard';
import { resolveRouteAction } from '@/lib/pseo/route-action-cache';
import {
  buildStrictAdminNonceCsp,
  generateCspNonce,
  isStrictNonceRoute,
} from '@/lib/security/csp';

/**
 * 🛡️ Henotic Diagnostics Edge Security & Canonical Routing Middleware
 * 
 * Features:
 * 1. Honeypot trap defense (/services/_trap/ returns 403 Forbidden)
 * 2. Scraper protection (blocks python-requests, empty UA, script engines)
 * 3. Whitelists verified search bots (Googlebot, Bingbot, Yandex, Applebot)
 * 4. Canonical 301 www redirect (henoticdiagnostics.com → www.henoticdiagnostics.com)
 * 5. Strict security headers (nosniff, DENY, strict-origin)
 */

// Legitimate search engine bots, social previewers, and AI search/citation crawlers to always whitelist
const SEARCH_ENGINE_BOTS = /googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|twitterbot|facebookexternalhit|linkedinbot|applebot|gptbot|oai-searchbot|chatgpt-user|google-extended|claudebot|claude-searchbot|claude-user|perplexitybot|perplexity-user|applebot-extended|anthropic-ai|cohere-ai|meta-externalagent|meta-webindexer|meta-externalfetcher|mistralai-user|duckassistbot|youbot|amazonbot|amzn-searchbot|amzn-user/i;

// Automated scrapers, spiders, and headless HTTP libraries
const BLOCKED_USER_AGENTS = /bytespider|ccbot|python-requests|aiohttp|scrapy|httpclient|libwww-perl|pyspider|zgrab|masscan/i;

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get('host');
  const pathname = request.nextUrl.pathname;
  const userAgent = request.headers.get('user-agent') || '';

  // 1. Honeypot Trap Detection (Immediate 403 Forbidden)
  if (pathname.includes('/_trap') || pathname.includes('/trap/')) {
    return new NextResponse('Access Denied: Automated scraping prohibited.', {
      status: 403,
      headers: { 
        'Content-Type': 'text/plain',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY'
      },
    });
  }

  // 2. Anti-Scraper Bot Shield
  const isSearchBot = SEARCH_ENGINE_BOTS.test(userAgent);
  if (!isSearchBot) {
    // Block requests with missing or empty User-Agent
    if (!userAgent.trim()) {
      return new NextResponse('Access Denied: Missing User-Agent header.', {
        status: 403,
        headers: { 
          'Content-Type': 'text/plain',
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY'
        },
      });
    }

    // Block known automated scraping frameworks
    if (BLOCKED_USER_AGENTS.test(userAgent)) {
      return new NextResponse('Access Denied: Automated bot requests prohibited.', {
        status: 403,
        headers: { 
          'Content-Type': 'text/plain',
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY'
        },
      });
    }
  }

  // 2b. Permanently removed former partner routes -> 410 Gone (never redirect, even on apex)
  if (isRetiredPartnerPath(pathname)) {
    return new NextResponse('Gone: This listing has been permanently removed.', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
      },
    });
  }

  // 3. Canonical WWW Redirect (301)
  if (host === 'henoticdiagnostics.com') {
    url.host = 'www.henoticdiagnostics.com';
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }

  // 3b. Permanently retired ambulance service routes -> 410 Gone
  if (/^\/services\/[^/]*ambulance[^/]*(?:\/|$)/i.test(pathname)) {
    return new NextResponse('Gone: This service page has been permanently retired.', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
      },
    });
  }

  // 3c. Pre-stream dynamic SlugRedirects (301) & removed PublishedPages (410) via short-TTL LRU
  const routeAction = resolveRouteAction(pathname);
  if (routeAction.action === '410') {
    return new NextResponse('Gone: This page has been permanently removed.', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=300',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
      },
    });
  }
  if (routeAction.action === '301' || routeAction.action === '308') {
    return NextResponse.redirect(
      new URL(routeAction.destination, request.url),
      routeAction.action === '308' ? 308 : 301,
    );
  }

  // 4. Pass request with Security Headers
  // Apply strict per-request cryptographic nonce CSP ONLY on dynamic `/admin` routes
  // so public SSG/ISR pages keep full static generation and CDN/Nginx caching.
  const isPrefetch =
    Boolean(request.headers.get('next-router-prefetch')) ||
    request.headers.get('purpose') === 'prefetch';

  if (isStrictNonceRoute(pathname) && !isPrefetch) {
    const nonce = generateCspNonce();
    const csp = buildStrictAdminNonceCsp(nonce, {
      isDev: process.env.NODE_ENV === 'development',
    });
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-nonce', nonce);
    requestHeaders.set('Content-Security-Policy', csp);

    const response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
    response.headers.set('Content-Security-Policy', csp);
    response.headers.set('x-nonce', nonce);
    response.headers.set('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    return response;
  }

  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - booking-system (static portal)
     * - seo-image-optimizer (static tool)
     * - favicon.ico, icon.svg, manifest.json, sw.js, workbox-*.js
     * - robots.txt, sitemap*.xml
     * - static files with extensions (.png, .jpg, .webp, .avif, .svg, .woff2, .css, .js, etc.)
     */
    '/((?!api|_next/static|_next/image|booking-system|seo-image-optimizer|favicon\\.ico|icon\\.svg|manifest\\.json|sw\\.js|workbox-.*\\.js|robots\\.txt|sitemap.*|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|js|css|woff2|xml|json|txt)$).*)',
  ],
};
