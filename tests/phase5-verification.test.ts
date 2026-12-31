import { describe, expect, it } from 'vitest';
import {
  auditPageRichResultsHtml,
  BING_META_CONTENT,
  CANONICAL_ORIGIN,
  extractJsonLdBlocks,
} from '../scripts/verify-phase5-seo';

function buildHtml(scripts: string[], extraHead = ''): string {
  return `<!doctype html><html><head>
    <link rel="canonical" href="${CANONICAL_ORIGIN}/services/mri-services/mri-scan" />
    <meta name="msvalidate.01" content="${BING_META_CONTENT}" />
    ${extraHead}
    ${scripts.map((s) => `<script type="application/ld+json">${s}</script>`).join('\n')}
  </head><body>ok</body></html>`;
}

const VALID_GLOBAL_GRAPH = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'MedicalClinic', '@id': `${CANONICAL_ORIGIN}/#medicalclinic`, name: 'Henotic Diagnostics' },
    { '@type': 'DiagnosticLab', '@id': `${CANONICAL_ORIGIN}/#diagnosticlab`, name: 'Henotic Diagnostics' },
    { '@type': 'ImageObject', '@id': `${CANONICAL_ORIGIN}/#logo`, url: `${CANONICAL_ORIGIN}/logo.png` },
    {
      '@type': 'WebSite',
      '@id': `${CANONICAL_ORIGIN}/#website`,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${CANONICAL_ORIGIN}/services?q={search_term_string}`,
      },
    },
  ],
});

const VALID_BREADCRUMB = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${CANONICAL_ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${CANONICAL_ORIGIN}/services` },
  ],
});

describe('Phase 5 — SEO & Rich Results Verifier', () => {
  it('passes clean global @graph, SearchAction, single BreadcrumbList, canonical, and Bing meta', () => {
    const html = buildHtml([
      VALID_GLOBAL_GRAPH,
      VALID_BREADCRUMB,
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        image: [
          { '@type': 'ImageObject', contentUrl: 'https://cdn.henoticdiagnostics.com/a.webp' },
          { '@type': 'ImageObject', contentUrl: 'https://cdn.henoticdiagnostics.com/b.webp' },
        ],
      }),
    ]);

    const audit = auditPageRichResultsHtml(html, '/services/mri-services/mri-scan');
    expect(audit.parseErrors).toBe(0);
    expect(audit.hasMedicalClinic).toBe(true);
    expect(audit.hasDiagnosticLab).toBe(true);
    expect(audit.hasWebsite).toBe(true);
    expect(audit.hasLogo).toBe(true);
    expect(audit.hasSearchAction).toBe(true);
    expect(audit.inlineWebsiteDuplicates).toBe(0);
    expect(audit.breadcrumbCount).toBe(1);
    expect(audit.breadcrumbValid).toBe(true);
    expect(audit.orphanIdRefs).toEqual([]);
    expect(audit.canonicalValid).toBe(true);
    expect(audit.hasBingVerification).toBe(true);
    expect(audit.galleryImageUrls).toEqual([
      'https://cdn.henoticdiagnostics.com/a.webp',
      'https://cdn.henoticdiagnostics.com/b.webp',
    ]);
  });

  it('flags duplicate BreadcrumbLists, non-sequential positions, and non-canonical item URLs', () => {
    const brokenBc = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'http://localhost:3000/' },
        { '@type': 'ListItem', position: 3, name: 'Services', item: `${CANONICAL_ORIGIN}/services` },
      ],
    });

    const html = buildHtml([VALID_GLOBAL_GRAPH, VALID_BREADCRUMB, brokenBc]);
    const audit = auditPageRichResultsHtml(html, '/services');
    expect(audit.breadcrumbCount).toBe(2);
    expect(audit.breadcrumbValid).toBe(false);
    expect(audit.breadcrumbIssues.some((i) => i.includes('Duplicate'))).toBe(true);
    expect(audit.breadcrumbIssues.some((i) => i.includes('Expected position 2'))).toBe(true);
    expect(audit.breadcrumbIssues.some((i) => i.includes('invalid'))).toBe(true);
  });

  it('detects legacy orphan @id refs, inline WebSite duplicates, malformed JSON-LD, and missing Bing meta', () => {
    const orphanScript = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      url: `${CANONICAL_ORIGIN}/`,
      publisher: { '@id': `${CANONICAL_ORIGIN}/#organization` },
      provider: { '@id': `${CANONICAL_ORIGIN}/#clinic` },
    });

    const html = `<html><head>
      <script type="application/ld+json">${VALID_GLOBAL_GRAPH}</script>
      <script type="application/ld+json">${orphanScript}</script>
      <script type="application/ld+json">{bad json</script>
    </head></html>`;

    const extracted = extractJsonLdBlocks(html);
    expect(extracted.parseErrors).toBe(1);

    const audit = auditPageRichResultsHtml(html, '/services');
    expect(audit.parseErrors).toBe(1);
    expect(audit.orphanIdRefs.sort()).toEqual([
      `${CANONICAL_ORIGIN}/#clinic`,
      `${CANONICAL_ORIGIN}/#organization`,
    ]);
    expect(audit.inlineWebsiteDuplicates).toBe(1);
    expect(audit.hasBingVerification).toBe(false);
    expect(audit.canonicalValid).toBe(false);
  });
});
