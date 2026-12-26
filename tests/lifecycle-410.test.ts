import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { flushPageStatusCache } from '@/lib/pseo/route-action-cache';
import { flushRouteStatusCaches } from '@/lib/pseo/route-action-cache';
import { getRouteStatus } from '@/lib/queries/published-pages';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';
import { proxy } from '@/proxy';

describe('PublishedPages Lifecycle (draft -> 404, published -> 200, removed -> 410)', () => {
  const originalEnv = { ...process.env };
  let tempDir = '';
  let statusFile = '';

  const DRAFT_PATH = '/services/ct-scans/ct-scan/navi-mumbai/kharghar';
  const PUBLISHED_PATH = '/services/ct-scans/ct-scan/navi-mumbai/vashi';
  const REMOVED_PATH = '/services/ct-scans/ct-scan/navi-mumbai/nerul';

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-lifecycle-'));
    statusFile = path.join(tempDir, 'page-status.json');
    process.env.PAGE_STATUS_FILE = statusFile;
    flushRouteStatusCaches();
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    flushPageStatusCache();
    flushRouteStatusCaches();
    if (tempDir && fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('keeps draft pages published in report-only mode while still honoring removed -> 410', () => {
    fs.writeFileSync(
      statusFile,
      JSON.stringify({
        mode: 'report-only',
        pages: { [DRAFT_PATH]: { status: 'draft', failedRules: ['verified-price'] } },
        removed: [REMOVED_PATH],
      }),
    );
    flushRouteStatusCaches();

    expect(getRouteStatus('ct-scans', 'ct-scan', 'navi-mumbai', 'kharghar')).toBe('published');
    expect(getRouteStatus('ct-scans', 'ct-scan', 'navi-mumbai', 'nerul')).toBe('removed');

    const proxyRes = proxy(
      new NextRequest(`https://www.henoticdiagnostics.com${REMOVED_PATH}`, {
        headers: { 'user-agent': 'Googlebot/2.1' },
      }),
    );
    expect(proxyRes.status).toBe(410);
    expect(proxyRes.headers.get('x-robots-tag')).toBe('noindex, nofollow');

    const xml = buildSitemapShardXml('services-ct-scans.xml') || '';
    expect(xml).toContain(`<loc>https://www.henoticdiagnostics.com${PUBLISHED_PATH}</loc>`);
    expect(xml).not.toContain(`<loc>https://www.henoticdiagnostics.com${REMOVED_PATH}</loc>`);
  });

  it('enforces draft -> excluded (404), published -> 200, removed -> 410 in enforce mode', () => {
    fs.writeFileSync(
      statusFile,
      JSON.stringify({
        mode: 'enforce',
        pages: {
          [DRAFT_PATH]: { status: 'draft', failedRules: ['active-partner'] },
          [PUBLISHED_PATH]: { status: 'published' },
        },
        removed: [REMOVED_PATH],
      }),
    );
    flushRouteStatusCaches();

    expect(getRouteStatus('ct-scans', 'ct-scan', 'navi-mumbai', 'kharghar')).toBe('draft');
    expect(getRouteStatus('ct-scans', 'ct-scan', 'navi-mumbai', 'vashi')).toBe('published');
    expect(getRouteStatus('ct-scans', 'ct-scan', 'navi-mumbai', 'nerul')).toBe('removed');

    const xml = buildSitemapShardXml('services-ct-scans.xml') || '';
    expect(xml).toContain(`<loc>https://www.henoticdiagnostics.com${PUBLISHED_PATH}</loc>`);
    expect(xml).not.toContain(`<loc>https://www.henoticdiagnostics.com${DRAFT_PATH}</loc>`);
    expect(xml).not.toContain(`<loc>https://www.henoticdiagnostics.com${REMOVED_PATH}</loc>`);

    const removedRes = proxy(
      new NextRequest(`https://www.henoticdiagnostics.com${REMOVED_PATH}`, {
        headers: { 'user-agent': 'Googlebot/2.1' },
      }),
    );
    expect(removedRes.status).toBe(410);
    expect(removedRes.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });
});
