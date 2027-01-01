import { afterEach, describe, expect, it } from 'vitest';
import {
  applyPartnerCoverageOverlay,
  getConfirmedPartnersForLocation,
  getPartnerCoverageStats,
  listPartners,
  resetPartnerCoverageOverlay,
} from '@/lib/pseo/partner-coverage';
import { evaluatePublishedPageQuality } from '@/lib/pseo/quality-gate';
import { runQualityGate } from '@/workers/run-quality-gate';
import {
  EXISTING_AUDIT_HEADERS,
  buildExistingPartnersAuditCsv,
  buildOverlayFromValidatedRows,
  parseCsvRecords,
  validateVerifiedAuditCsvRows,
} from '@/workers/partner-coverage-cli';
import type { PublishedPageRecord } from '@/lib/queries/published-pages';

function makeRecord(overrides: Partial<PublishedPageRecord>): PublishedPageRecord {
  return {
    path: '/services/pathology-lab-tests/blood-test/navi-mumbai/ghansoli',
    level: 'location',
    category: 'pathology-lab-tests',
    service: 'blood-test',
    location: 'ghansoli',
    locationKind: 'locality',
    region: 'navi-mumbai',
    pincode: '400701',
    templateType: 'generic',
    title: 'Blood Test in Ghansoli',
    status: 'published',
    inSitemap: true,
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-12-31',
    ...overrides,
  };
}

describe('Phase 3 — Partner PIN & Modality Coverage Overlay + Onboarding CLI', () => {
  afterEach(() => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
  });

  it('merges confirmed multi-PINs and extra categories onto existing partners and resets cleanly', () => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const baseStats = getPartnerCoverageStats();
    expect(baseStats.totalPartners).toBe(136);
    expect(baseStats.uniquePartnerWidePins).toBe(74);
    expect(baseStats.partnersWithMultiPin).toBe(0);

    const sampleSlug = listPartners()[0]!.slug;
    const nowIso = new Date().toISOString();

    applyPartnerCoverageOverlay({
      source: 'test',
      partners: [
        {
          slug: sampleSlug,
          confirmedServiceablePincodes: ['400701'],
          serviceCategories: ['breast-imaging' as unknown as string, 'mammography'],
          verifiedAt: nowIso,
          isActive: true,
        },
      ],
    });

    const updated = getPartnerCoverageStats();
    expect(updated.partnersWithMultiPin).toBe(1);
    expect(updated.uniquePartnerWidePins).toBe(75);

    const mammoMatches = getConfirmedPartnersForLocation({
      serviceSlug: 'mammography',
      pincode: '400701',
      now: new Date(nowIso),
    });
    expect(mammoMatches.some((m) => m.partner.slug === sampleSlug)).toBe(true);

    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const restored = getPartnerCoverageStats();
    expect(restored.uniquePartnerWidePins).toBe(74);
    expect(restored.partnersWithMultiPin).toBe(0);
  });

  it('strictly scopes service-only home-phlebotomy PINs to blood-test without claiming MRI/CT/PET-CT', () => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const sampleSlug = listPartners()[0]!.slug;
    const nowIso = new Date().toISOString();

    applyPartnerCoverageOverlay({
      source: 'payload-test',
      partnerServices: [
        {
          partnerSlug: sampleSlug,
          categorySlug: 'blood-test',
          serviceSlug: 'blood-test',
          confirmedServiceablePincodes: ['400701'],
          verifiedAt: nowIso,
          isActive: true,
        },
      ],
    });

    for (const svc of ['blood-test', 'nipt-test', 'allergy-blood-test', 'full-body-checkup']) {
      const verdict = evaluatePublishedPageQuality(
        makeRecord({
          path: `/services/pathology-lab-tests/${svc}/navi-mumbai/ghansoli`,
          service: svc,
          pincode: '400701',
        }),
      );
      expect(verdict.failedRules, `${svc} should pass with scoped blood-test PIN`).not.toContain('active-partner');
    }

    for (const heavyImaging of ['mri-scan', 'ct-scan', 'pet-ct']) {
      const matches = getConfirmedPartnersForLocation({
        serviceSlug: heavyImaging,
        pincode: '400701',
        now: new Date(nowIso),
      });
      expect(matches, `${heavyImaging} must NOT match a blood-test-only PIN`).toHaveLength(0);
    }
  });

  it('excludes expired (>90 day) verifiedAt timestamps on partner and service-scoped overrides', () => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const sampleSlug = listPartners()[0]!.slug;
    const staleIso = '2026-01-01T00:00:00.000Z';
    const now = new Date('2026-12-31T00:00:00.000Z');

    applyPartnerCoverageOverlay({
      source: 'stale-test',
      partners: [
        {
          slug: sampleSlug,
          confirmedServiceablePincodes: ['400701'],
          serviceCategories: ['blood-test'],
          verifiedAt: staleIso,
          isActive: true,
        },
      ],
      partnerServices: [
        {
          partnerSlug: sampleSlug,
          categorySlug: 'blood-test',
          confirmedServiceablePincodes: ['400708'],
          verifiedAt: staleIso,
          isActive: true,
        },
      ],
    });

    expect(
      getConfirmedPartnersForLocation({ serviceSlug: 'blood-test', pincode: '400701', now }),
    ).toHaveLength(0);
    expect(
      getConfirmedPartnersForLocation({ serviceSlug: 'blood-test', pincode: '400708', now }),
    ).toHaveLength(0);
  });

  it('rejects retired partner tokens in both overlay application and CSV validation', () => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const retiredSlug = ['a', 'v', '-scan-diagnostics-400602'].join('');

    applyPartnerCoverageOverlay({
      source: 'retired-test',
      partners: [
        {
          slug: retiredSlug,
          name: ['A', 'V', ' Scan'].join(''),
          streetAddress: 'Test Address',
          pincode: '400701',
          confirmedServiceablePincodes: ['400701'],
          serviceCategories: ['mri-scan'],
          latitude: 19.0,
          longitude: 73.0,
          verifiedAt: new Date().toISOString(),
          isActive: true,
        },
      ],
    });

    expect(listPartners().some((p) => p.slug === retiredSlug)).toBe(false);

    const csv = [
      EXISTING_AUDIT_HEADERS.join(','),
      `${retiredSlug},Retired,Mumbai,Thane,400602,MRI,mri-scan,400701,,,Ops Lead,test`,
    ].join('\n');
    const res = validateVerifiedAuditCsvRows(csv, listPartners());
    expect(res.validChanges).toHaveLength(0);
    expect(res.errors[0]?.message).toMatch(/retired/i);
  });

  it('exports 136 real partners with blank verification columns and validates CSV round-trips', () => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const partners = listPartners();
    const csv = buildExistingPartnersAuditCsv(partners);
    const parsed = parseCsvRecords(csv);
    expect(parsed.length).toBe(137); // header + 136 real partners
    expect(parsed[0]).toEqual([...EXISTING_AUDIT_HEADERS]);

    // Unfilled CSV should skip all 136 rows with zero errors
    const clean = validateVerifiedAuditCsvRows(csv, partners);
    expect(clean.errors).toHaveLength(0);
    expect(clean.skippedUnfilledRows).toBe(136);
    expect(clean.validChanges).toHaveLength(0);

    const first = partners[0]!;
    // Reject bad PIN, unknown category, and missing verifiedBy
    const badCsv = [
      EXISTING_AUDIT_HEADERS.join(','),
      `${first.slug},N,R,L,${first.pincode},M,blood-test,40070,,,Ops,bad-pin`,
      `${first.slug},N,R,L,${first.pincode},M,blood-test,,invalid-cat,,Ops,bad-cat`,
      `${first.slug},N,R,L,${first.pincode},M,blood-test,400701,,,,no-verifier`,
    ].join('\n');
    const badRes = validateVerifiedAuditCsvRows(badCsv, partners);
    expect(badRes.errors).toHaveLength(3);
    expect(badRes.validChanges).toHaveLength(0);

    // Valid row converts cleanly into an overlay
    const goodCsv = [
      EXISTING_AUDIT_HEADERS.join(','),
      `${first.slug},N,R,L,${first.pincode},M,blood-test,,mammography,400701; 400708,Dr. QA,verified`,
    ].join('\n');
    const goodRes = validateVerifiedAuditCsvRows(goodCsv, partners);
    expect(goodRes.errors).toHaveLength(0);
    expect(goodRes.validChanges).toHaveLength(1);

    const overlay = buildOverlayFromValidatedRows(goodRes.validChanges);
    expect(overlay.partners?.[0]?.serviceCategories).toContain('mammography');
    expect(overlay.partnerServices?.[0]?.confirmedServiceablePincodes).toEqual(['400701', '400708']);
  });

  it('blocks accidental --enforce when failing routes remain and allowDraftDemotions is false', async () => {
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    await expect(
      runQualityGate({ dryRun: true, enforce: true, source: 'static' }),
    ).rejects.toThrow(/Refusing to enable --enforce/i);
  }, 30_000);
});
