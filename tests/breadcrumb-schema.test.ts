import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { globalGraphSchema } from '@/lib/schema/globalSchema';
import {
  buildBreadcrumbFromPathname,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from '@/lib/schema/breadcrumbSchema';
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd';

function assertSequentialBreadcrumb(schema: Record<string, unknown>) {
  expect(schema['@context']).toBe('https://schema.org');
  expect(schema['@type']).toBe('BreadcrumbList');
  const list = schema.itemListElement as Array<{
    '@type': string;
    position: number;
    name: string;
    item: string;
  }>;
  expect(Array.isArray(list)).toBe(true);
  expect(list.length).toBeGreaterThanOrEqual(2);
  expect(list[0]).toEqual({
    '@type': 'ListItem',
    position: 1,
    name: 'Home',
    item: 'https://www.henoticdiagnostics.com/',
  });

  const seenPositions = new Set<number>();
  list.forEach((entry, idx) => {
    expect(entry['@type']).toBe('ListItem');
    expect(entry.position).toBe(idx + 1);
    expect(seenPositions.has(entry.position)).toBe(false);
    seenPositions.add(entry.position);
    expect(entry.name.length).toBeGreaterThan(0);
    expect(entry.item.startsWith('https://')).toBe(true);
  });
}

describe('BreadcrumbList JSON-LD system & global schema verification', () => {
  it('globalGraphSchema round-trips through serializeJsonLd with valid @context, @graph, and HTTPS URLs', () => {
    const raw = serializeJsonLd(globalGraphSchema);
    expect(raw).not.toContain('<');
    const parsed = JSON.parse(raw) as { '@context': string; '@graph': Array<Record<string, unknown>> };
    expect(parsed['@context']).toBe('https://schema.org');
    expect(Array.isArray(parsed['@graph'])).toBe(true);
    expect(parsed['@graph']).toHaveLength(3);

    const urls: string[] = [];
    const collect = (node: unknown) => {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        node.forEach(collect);
        return;
      }
      for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
        if ((k === 'url' || k === 'hasMap' || k === 'image' || k === '@id') && typeof v === 'string') {
          urls.push(v);
        } else if (k === 'sameAs' && Array.isArray(v)) {
          v.forEach((s) => typeof s === 'string' && urls.push(s));
        } else {
          collect(v);
        }
      }
    };
    collect(parsed['@graph']);
    expect(urls.length).toBeGreaterThan(10);
    for (const u of urls) {
      expect(u.startsWith('https://'), `Non-HTTPS URL in globalGraphSchema: ${u}`).toBe(true);
    }
  });

  it('builds sequential, title-cased BreadcrumbList JSON-LD from pathnames and deduplicates consecutive URLs', () => {
    const samples = [
      {
        pathname: '/services/diagnostic-services/medical-imaging-center',
        expectedNames: ['Home', 'Services', 'Diagnostic Services', 'Medical Imaging Center'],
      },
      {
        pathname: '/services/diagnostic-services/diagnostic-lab',
        expectedNames: ['Home', 'Services', 'Diagnostic Services', 'Diagnostic Lab'],
      },
      {
        pathname: '/services/diagnostic-services/pathology-lab',
        expectedNames: ['Home', 'Services', 'Diagnostic Services', 'Pathology Lab'],
      },
      {
        pathname: '/services/diagnostic-services/radiology-center',
        expectedNames: ['Home', 'Services', 'Diagnostic Services', 'Radiology Center'],
      },
      {
        pathname:
          '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/nerul',
        expectedNames: [
          'Home',
          'Services',
          'Liver Health',
          'Liver Fibrosis Assessment',
          'Liver FibroScan',
          'Navi Mumbai',
          'Nerul',
        ],
      },
      {
        pathname: '/conditions',
        expectedNames: ['Home', 'Medical Conditions'],
      },
      {
        pathname: '/privacy',
        expectedNames: ['Home', 'Privacy Policy'],
      },
    ];

    for (const s of samples) {
      const parsed = JSON.parse(serializeJsonLd(buildBreadcrumbFromPathname(s.pathname)));
      assertSequentialBreadcrumb(parsed);
      expect(parsed.itemListElement.map((e: { name: string }) => e.name)).toEqual(s.expectedNames);
    }

    const deduped = JSON.parse(
      serializeJsonLd(
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Services Duplicate', path: '/services/' },
          { name: 'MRIs', path: '/services/mri-services' },
        ]),
      ),
    );
    assertSequentialBreadcrumb(deduped);
    expect(deduped.itemListElement).toHaveLength(3);
  });

  it('BreadcrumbJsonLd is a pure Server Component that returns null on homepage', () => {
    const compPath = path.join(process.cwd(), 'src', 'components', 'seo', 'BreadcrumbJsonLd.tsx');
    const code = fs.readFileSync(compPath, 'utf8');
    expect(code).not.toMatch(/['"]use client['"]/);
    expect(BreadcrumbJsonLd({ pathname: '/' })).toBeNull();
    expect(BreadcrumbJsonLd({ pathname: '' })).toBeNull();
  });

  it('prevents duplicate BreadcrumbList across /services and the 13 newly wired routes', () => {
    const servicesPage = fs.readFileSync(
      path.join(process.cwd(), 'src', 'app', 'services', 'page.tsx'),
      'utf8',
    );
    expect(servicesPage).toMatch(/<ServiceHero[^>]*hideBreadcrumbSchema/);

    const wiredFiles = [
      'src/app/conditions/page.tsx',
      'src/app/gallery/page.tsx',
      'src/app/gmc/[product]/page.tsx',
      'src/app/reports/layout.tsx',
      'src/app/video/corporate-overview/page.tsx',
      'src/app/(sitemap-html)/sitemap/page.tsx',
      'src/app/(legal)/privacy/page.tsx',
      'src/app/(legal)/terms/page.tsx',
      'src/app/(legal)/refund-policy/page.tsx',
      'src/app/(legal)/cancellation-policy/page.tsx',
      'src/app/(legal)/delivery-policy/page.tsx',
      'src/app/(legal)/grievance-policy/page.tsx',
      'src/app/(legal)/medical-disclaimer/page.tsx',
    ];

    for (const rel of wiredFiles) {
      const code = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
      expect(code, `${rel} must mount <BreadcrumbJsonLd`).toContain('<BreadcrumbJsonLd');
      expect(code, `${rel} must not duplicate <BreadcrumbSchema`).not.toContain('<BreadcrumbSchema');
      expect(code, `${rel} must not duplicate inline BreadcrumbList`).not.toMatch(
        /['"]@type['"]\s*:\s*['"]BreadcrumbList['"]/,
      );
    }
  });
});
