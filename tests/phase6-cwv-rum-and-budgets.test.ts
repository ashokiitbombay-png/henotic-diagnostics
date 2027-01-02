import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import nextConfig from '../next.config';
import {
  normalizeRouteGroup,
  rateWebVital,
  resetWebVitalsStoreForTests,
} from '@/lib/performance/web-vitals-store';
import { evaluateBundleBudgets } from '@/lib/performance/bundle-budget';
import { POST as postRumVitals } from '@/app/api/rum/vitals/route';
import { GET as getAdminVitals } from '@/app/api/admin/vitals/route';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';

describe('Phase 6 — Core Web Vitals RUM, Image/Edge Optimization & Bundle Profiling', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'phase6_admin_token_xyz';
  const COORD_TOKEN = 'phase6_coord_token_abc';
  let tempDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    resetWebVitalsStoreForTests();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase6-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.COORDINATOR_TOKEN = COORD_TOKEN;
    delete process.env.DATABASE_URL;
    delete process.env.REDIS_URL;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('classifies CWV metrics against Google thresholds and collapses dynamic routes into templates', () => {
    expect(rateWebVital('LCP', 2400)).toBe('good');
    expect(rateWebVital('LCP', 3200)).toBe('needs-improvement');
    expect(rateWebVital('LCP', 4500)).toBe('poor');
    expect(rateWebVital('INP', 180)).toBe('good');
    expect(rateWebVital('INP', 350)).toBe('needs-improvement');
    expect(rateWebVital('INP', 650)).toBe('poor');
    expect(rateWebVital('CLS', 0.05)).toBe('good');
    expect(rateWebVital('CLS', 0.18)).toBe('needs-improvement');
    expect(rateWebVital('CLS', 0.31)).toBe('poor');
    expect(rateWebVital('FCP', 1500)).toBe('good');
    expect(rateWebVital('TTFB', 900)).toBe('needs-improvement');

    expect(normalizeRouteGroup('/services/mri-services/mri-brain/navi-mumbai/kharghar?utm=1')).toBe(
      '/services/[category]/[service]/[region]/[location]',
    );
    expect(normalizeRouteGroup('/services/cardiology/interventional-cardiology/coronary-angioplasty/mumbai/andheri')).toBe(
      '/services/cardiology/interventional-cardiology/[procedure]/[region]/[location]',
    );
    expect(normalizeRouteGroup('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar')).toBe(
      '/services/liver-health/liver-fibrosis-assessment/[service]/[region]/[location]',
    );
    expect(normalizeRouteGroup('/city/panvel')).toBe('/city/[city]');
    expect(normalizeRouteGroup('/partners/we-care-diagnostics-410210')).toBe('/partners/[partner]');
    expect(normalizeRouteGroup('/tools')).toBe('/tools');
  });

  it('ingests single & batched RUM beacons on /api/rum/vitals and guards /api/admin/vitals by admin role', async () => {
    // Reject malformed payloads
    const badRes = await postRumVitals(
      new NextRequest('http://localhost:3000/api/rum/vitals', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: 'BOGUS', value: -10 }),
      }),
    );
    expect(badRes.status).toBe(400);

    // Single beacon
    const single = await postRumVitals(
      new NextRequest('http://localhost:3000/api/rum/vitals', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.1' },
        body: JSON.stringify({
          name: 'LCP',
          value: 1950,
          pathname: '/city/panvel',
          deviceType: 'mobile',
        }),
      }),
    );
    expect(single.status).toBe(204);

    // Batch beacon
    const batch = await postRumVitals(
      new NextRequest('http://localhost:3000/api/rum/vitals', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.2' },
        body: JSON.stringify({
          metrics: [
            { name: 'LCP', value: 4400, pathname: '/services/mri-services/mri-brain/navi-mumbai/kharghar', deviceType: 'mobile' },
            { name: 'LCP', value: 2100, pathname: '/services/mri-services/mri-brain/pune/baner', deviceType: 'desktop' },
            { name: 'CLS', value: 0.04, pathname: '/city/panvel', deviceType: 'mobile' },
            { name: 'INP', value: 140, pathname: '/tools', deviceType: 'desktop' },
          ],
        }),
      }),
    );
    expect(batch.status).toBe(204);

    // RBAC on GET /api/admin/vitals
    const unauth = await getAdminVitals(new NextRequest('http://localhost:3000/api/admin/vitals'));
    expect(unauth.status).toBe(401);

    const coord = await getAdminVitals(
      new NextRequest('http://localhost:3000/api/admin/vitals', {
        headers: { 'x-admin-token': COORD_TOKEN },
      }),
    );
    expect(coord.status).toBe(403);

    const admin = await getAdminVitals(
      new NextRequest('http://localhost:3000/api/admin/vitals?hours=24', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(admin.status).toBe(200);
    const data = await admin.json();
    expect(data.totalSamples).toBe(5);
    expect(data.deviceBreakdown.mobile).toBe(3);
    expect(data.deviceBreakdown.desktop).toBe(2);
    expect(data.metrics.LCP.count).toBe(3);
    expect(data.metrics.LCP.p75).toBe(4400);
    expect(data.metrics.LCP.p75Rating).toBe('poor');
    expect(data.slowestRoutes[0].routeGroup).toBe('/services/[category]/[service]/[region]/[location]');
    expect(data.recentPoorSamples.length).toBe(1);
  });

  it('enables AVIF+WebP image optimization and keeps Nginx edge config LF-only with /api/rum/vitals and gzip_static', () => {
    expect(nextConfig.images?.formats).toEqual(['image/avif', 'image/webp']);
    expect(nextConfig.images?.minimumCacheTTL).toBe(31536000);
    expect(nextConfig.images?.dangerouslyAllowSVG).toBe(false);

    const nginxPath = path.resolve('deploy/gcp-vm/nginx-henotic.conf');
    const nginxContent = fs.readFileSync(nginxPath, 'utf8');
    expect(nginxContent).not.toContain('\r');
    expect(nginxContent).toContain('location = /api/rum/vitals');
    expect(nginxContent).toContain('gzip_static on;');
    expect(nginxContent).toContain('$http_accept');

    const sqlPath = path.resolve('deploy/gcp-vm/sql/009-cwv-rum.sql');
    expect(fs.readFileSync(sqlPath, 'utf8')).not.toContain('\r');
  });

  it('evaluates client bundle budgets and catches oversized chunks and server-only package leaks', () => {
    const cleanDir = path.join(tempDir, 'clean-static');
    fs.mkdirSync(path.join(cleanDir, 'chunks'), { recursive: true });
    fs.writeFileSync(path.join(cleanDir, 'chunks', 'app.js'), 'console.log("hello world");');
    fs.writeFileSync(path.join(cleanDir, 'chunks', 'style.css'), 'body{color:#111}');

    const passReport = evaluateBundleBudgets(cleanDir, {
      maxJsChunkGzipKb: 50,
      maxCssFileGzipKb: 50,
    });
    expect(passReport.ok).toBe(true);
    expect(passReport.violations).toEqual([]);

    const leakyDir = path.join(tempDir, 'leaky-static');
    fs.mkdirSync(path.join(leakyDir, 'chunks'), { recursive: true });
    fs.writeFileSync(
      path.join(leakyDir, 'chunks', 'bad.js'),
      'const pg = require("pg"); const fsMod = require("node:fs");',
    );
    const failReport = evaluateBundleBudgets(leakyDir, {
      maxJsChunkGzipKb: 0.01,
      maxCssFileGzipKb: 50,
    });
    expect(failReport.ok).toBe(false);
    expect(failReport.leakedPackages.some((l) => l.pattern === 'pg')).toBe(true);
    expect(failReport.leakedPackages.some((l) => l.pattern === 'node:fs')).toBe(true);
    expect(failReport.violations.length).toBeGreaterThanOrEqual(2);
  });
});
