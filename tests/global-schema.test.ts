import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  GLOBAL_SAME_AS,
  SITE_URL,
  globalGraphSchema,
  serializeJsonLd,
  type DiagnosticLabNode,
  type MedicalClinicNode,
  type WebSiteNode,
} from '@/lib/schema/globalSchema';
import { categoryExists, resolveServiceTemplate } from '@/lib/pseo/engine';

function walkSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkSourceFiles(full, out);
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('Global Schema.org @graph (MedicalClinic, DiagnosticLab, WebSite)', () => {
  it('serializeJsonLd escapes < characters safely to prevent script breakout', () => {
    const encoded = serializeJsonLd({ label: '</script><script>alert(1)</script>' });
    expect(encoded).not.toContain('<');
    expect(encoded).toContain('\\u003c/script>');
    expect(JSON.parse(encoded)).toEqual({ label: '</script><script>alert(1)</script>' });
  });

  it('emits 3 linked @graph entities with canonical @id references, active SearchAction, and valid HTTPS sameAs', () => {
    expect(globalGraphSchema['@context']).toBe('https://schema.org');
    expect(globalGraphSchema['@graph']).toHaveLength(3);

    const clinic = globalGraphSchema['@graph'].find((n): n is MedicalClinicNode => n['@type'] === 'MedicalClinic');
    const lab = globalGraphSchema['@graph'].find((n): n is DiagnosticLabNode => n['@type'] === 'DiagnosticLab');
    const site = globalGraphSchema['@graph'].find((n): n is WebSiteNode => n['@type'] === 'WebSite');

    expect(clinic).toBeDefined();
    expect(lab).toBeDefined();
    expect(site).toBeDefined();

    expect(clinic?.['@id']).toBe(`${SITE_URL}/#medicalclinic`);
    expect(lab?.['@id']).toBe(`${SITE_URL}/#diagnosticlab`);
    expect(lab?.logo['@id']).toBe(`${SITE_URL}/#logo`);
    expect(clinic?.logo).toEqual({ '@id': `${SITE_URL}/#logo` });
    expect(clinic?.parentOrganization).toEqual({ '@id': `${SITE_URL}/#diagnosticlab` });
    expect(site?.['@id']).toBe(`${SITE_URL}/#website`);
    expect(site?.publisher).toEqual({ '@id': `${SITE_URL}/#diagnosticlab` });

    // Valid SearchAction backed by /services?q= query filtering
    expect(site?.potentialAction).toEqual({
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    });

    // Deduplicated valid HTTPS sameAs links
    expect(new Set(GLOBAL_SAME_AS).size).toBe(GLOBAL_SAME_AS.length);
    for (const url of GLOBAL_SAME_AS) {
      expect(url.startsWith('https://')).toBe(true);
    }
    expect(clinic?.sameAs).toEqual(GLOBAL_SAME_AS);
    expect(lab?.sameAs).toEqual(GLOBAL_SAME_AS);

    // Every availableService URL maps to a verified canonical App Router route
    for (const svc of clinic?.availableService ?? []) {
      const segs = svc.url.replace(`${SITE_URL}/`, '').split('/').filter(Boolean);
      expect(segs[0]).toBe('services');
      if (segs.length === 2) {
        expect(categoryExists(segs[1])).toBe(true);
      } else if (segs.length === 3) {
        expect(resolveServiceTemplate(segs[1], segs[2])).not.toBeNull();
      } else {
        throw new Error(`Unexpected service URL depth: ${svc.url}`);
      }
    }
  });

  it('GlobalJsonLd.tsx is a pure Server Component mounted once in layout.tsx without duplicates', () => {
    const compPath = path.join(process.cwd(), 'src', 'components', 'seo', 'GlobalJsonLd.tsx');
    const compCode = fs.readFileSync(compPath, 'utf8');
    expect(compCode).not.toMatch(/['"]use client['"]/);
    expect(compCode).toContain('serializeJsonLd(globalGraphSchema)');

    const layoutPath = path.join(process.cwd(), 'src', 'app', 'layout.tsx');
    const layoutCode = fs.readFileSync(layoutPath, 'utf8');
    expect(layoutCode).toContain('<GlobalJsonLd />');
    expect(layoutCode).not.toContain('<MedicalClinicSchema');
    expect(layoutCode).not.toContain('<OrganizationSchema');
    expect(layoutCode).not.toContain('SearchAction');
    expect(layoutCode).not.toContain('type="application/ld+json"');
  });

  it('wires /services?q= in ServicesSearchFilter inside Suspense, removes orphan @id refs, and retires 404 /Hero/ CDN URLs', () => {
    const filterCode = fs.readFileSync(
      path.join(process.cwd(), 'src', 'components', 'features', 'ServicesSearchFilter.tsx'),
      'utf8',
    );
    expect(filterCode).toContain('useSearchParams');
    expect(filterCode).toContain('searchParams.get("q")');
    expect(filterCode).toContain('<Suspense');

    const retiredUrls = [
      'CT%20SCAN/Hero/',
      'PET-CT/Hero/',
      'PATHOLOGY/Hero/',
      'CARDIOLOGY/Hero/',
    ];
    const legacyExcluded = new Set([
      'src/components/seo/MedicalClinicSchema.tsx',
      'src/components/seo/OrganizationSchema.tsx',
    ]);

    for (const fullPath of walkSourceFiles(path.join(process.cwd(), 'src'))) {
      const rel = path.relative(process.cwd(), fullPath).replace(/\\/g, '/');
      const content = fs.readFileSync(fullPath, 'utf8');

      for (const bad of retiredUrls) {
        expect(content, `Retired 404 CDN URL ${bad} found in ${rel}`).not.toContain(bad);
      }

      if (!legacyExcluded.has(rel)) {
        expect(content, `Legacy /#organization @id found in ${rel}`).not.toMatch(/\/#organization\b/);
        expect(content, `Legacy root /#clinic @id found in ${rel}`).not.toMatch(/\/#clinic(?=["'`])/);
      }
    }
  });
});
