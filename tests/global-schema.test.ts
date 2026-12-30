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

describe('Global Schema.org @graph (MedicalClinic, DiagnosticLab, WebSite)', () => {
  it('serializeJsonLd escapes < characters safely to prevent script breakout', () => {
    const encoded = serializeJsonLd({ label: '</script><script>alert(1)</script>' });
    expect(encoded).not.toContain('<');
    expect(encoded).toContain('\\u003c/script>');
    expect(JSON.parse(encoded)).toEqual({ label: '</script><script>alert(1)</script>' });
  });

  it('emits 3 linked @graph entities with canonical @id references and valid HTTPS sameAs', () => {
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
    expect('potentialAction' in (site ?? {})).toBe(false);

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
    expect(layoutCode).not.toContain("type=\"application/ld+json\"");
  });
});
