import { describe, it, expect } from 'vitest';
import {
  evaluatePageQuality,
  evaluatePublishedPageQuality,
  QUALITY_GATE_VERSION,
  QUALITY_RULES,
} from '@/lib/pseo/quality-gate';
import { hasVerifiedPartnerInRegion } from '@/lib/pseo/partner-coverage';
import { listAllPages, type PublishedPageRecord } from '@/lib/queries/published-pages';

const BASE_RECORD: PublishedPageRecord = {
  path: '/services/ct-scans/ct-scan/kharghar',
  level: 'location',
  category: 'ct-scans',
  service: 'ct-scan',
  location: 'kharghar',
  locationKind: 'locality',
  region: 'navi-mumbai',
  pincode: '410210',
  templateType: 'generic',
  title: 'CT Scan in Kharghar',
  status: 'published',
  inSitemap: true,
  priority: 0.7,
  changefreq: 'monthly',
  lastmod: '2026-12-25',
};

describe('Single-source quality gate (src/lib/pseo/quality-gate.ts)', () => {
  it('exports version, alias evaluatePublishedPageQuality, and all 7 canonical rules', () => {
    expect(QUALITY_GATE_VERSION).toBeTruthy();
    expect(evaluatePublishedPageQuality).toBe(evaluatePageQuality);
    expect(QUALITY_RULES).toEqual([
      'active-partner',
      'verified-price',
      'named-reviewer',
      'partner-address-pin',
      'unique-content',
      'no-retired-tokens',
      'canonical-depth',
    ]);
  });

  it('passes valid pages with score 100 and status published', () => {
    const verdict = evaluatePublishedPageQuality(BASE_RECORD, {
      hasActivePartner: true,
      hasValidPartnerAddressAndPin: true,
      priceINR: 4500,
      hasNamedReviewer: true,
      contentHash: 'hash-unique-1',
      siblingContentHashes: new Set(['hash-other-2']),
    });
    expect(verdict.pass).toBe(true);
    expect(verdict.status).toBe('published');
    expect(verdict.score).toBe(100);
    expect(verdict.failedRules).toEqual([]);
  });

  it('flags active-partner, partner-address-pin, verified-price, named-reviewer, unique-content, no-retired-tokens, and canonical-depth failures', () => {
    expect(
      evaluatePageQuality(BASE_RECORD, { hasActivePartner: false, priceINR: 4500, hasNamedReviewer: true }).failedRules,
    ).toContain('active-partner');

    expect(
      evaluatePageQuality(BASE_RECORD, {
        hasActivePartner: true,
        hasValidPartnerAddressAndPin: false,
        priceINR: 4500,
        hasNamedReviewer: true,
      }).failedRules,
    ).toContain('partner-address-pin');

    expect(
      evaluatePageQuality(BASE_RECORD, { hasActivePartner: true, priceINR: 0, hasNamedReviewer: true }).failedRules,
    ).toContain('verified-price');

    expect(
      evaluatePageQuality(BASE_RECORD, { hasActivePartner: true, priceINR: 4500, hasNamedReviewer: false }).failedRules,
    ).toContain('named-reviewer');

    expect(
      evaluatePageQuality(BASE_RECORD, {
        hasActivePartner: true,
        priceINR: 4500,
        hasNamedReviewer: true,
        contentHash: 'dup-hash',
        siblingContentHashes: new Set(['dup-hash']),
      }).failedRules,
    ).toContain('unique-content');

    const retiredSlug = ['a', 'v', '-scan'].join('');
    expect(
      evaluatePageQuality(
        { ...BASE_RECORD, path: `/services/ct-scans/ct-scan/${retiredSlug}` },
        { hasActivePartner: true, priceINR: 4500, hasNamedReviewer: true },
      ).failedRules,
    ).toContain('no-retired-tokens');

    expect(
      evaluatePageQuality(
        { ...BASE_RECORD, path: '/services/ct-scans/ct-scan/navi-mumbai/kharghar' },
        { hasActivePartner: true, priceINR: 4500, hasNamedReviewer: true },
      ).failedRules,
    ).not.toContain('canonical-depth');

    expect(
      evaluatePageQuality(
        { ...BASE_RECORD, path: '/services/ct-scans/ct-scan/navi-mumbai/kharghar/extra-segment' },
        { hasActivePartner: true, priceINR: 4500, hasNamedReviewer: true },
      ).failedRules,
    ).toContain('canonical-depth');
  });

  it('passes verified-price across every service in all 20 categories and attaches PIN to generic-silo localities', () => {
    const hubsAndServices = listAllPages({ includeLocations: false });
    const priceFailures = hubsAndServices.filter((rec) =>
      evaluatePublishedPageQuality(rec).failedRules.includes('verified-price'),
    );
    expect(priceFailures).toEqual([]);

    const echoKharghar = listAllPages().find(
      (rec) => rec.path === '/services/cardiology/2d-echo/navi-mumbai/kharghar',
    );
    expect(echoKharghar).toBeDefined();
    expect(echoKharghar?.pincode).toBe('410210');

    const verdict = evaluatePublishedPageQuality(echoKharghar!);
    expect(verdict.pass).toBe(true);
    expect(verdict.score).toBe(100);
    expect(verdict.failedRules).toEqual([]);
  });

  it('normalizes Mumbai suburb macro-hub aliases in hasVerifiedPartnerInRegion and quality gate', () => {
    expect(hasVerifiedPartnerInRegion('central-suburbs-mumbai')).toBe(true);
    expect(hasVerifiedPartnerInRegion('western-suburbs-mumbai')).toBe(true);
    expect(hasVerifiedPartnerInRegion('eastern-suburbs-mumbai')).toBe(true);
    expect(hasVerifiedPartnerInRegion('unknown-region')).toBe(false);

    const allPages = listAllPages();
    for (const suffix of [
      '/central-suburbs-mumbai',
      '/western-suburbs-mumbai',
      '/eastern-suburbs-mumbai',
    ]) {
      const sample = allPages.find((rec) => rec.path.endsWith(suffix));
      expect(sample).toBeDefined();
      const verdict = evaluatePublishedPageQuality(sample!);
      expect(verdict.pass).toBe(true);
      expect(verdict.failedRules).toEqual([]);
    }
  });
});
