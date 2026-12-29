import { describe, it, expect } from 'vitest';
import {
  getConfirmedPartnersForLocation,
  isPartnerVerificationFresh,
  PARTNER_VERIFICATION_MAX_AGE_DAYS,
} from '@/lib/pseo/partner-coverage';
import { mapServiceSlugToCategory } from '@/config/certified-partners';

describe('Confirmed-Pincode Partner Coverage Matching', () => {
  it('excludes partners from different pincodes even when geographically nearby', () => {
    // Fake unserviced pincode right next to Kharghar (410210) coordinates
    const matches = getConfirmedPartnersForLocation({
      serviceSlug: 'mri-scan',
      pincode: '499999',
      latitude: 19.0445,
      longitude: 73.0787,
    });
    expect(matches).toEqual([]);
  });

  it('rejects invalid or missing pincodes strictly', () => {
    expect(getConfirmedPartnersForLocation({ serviceSlug: 'blood-test', pincode: '' })).toEqual([]);
    expect(getConfirmedPartnersForLocation({ serviceSlug: 'blood-test', pincode: '4102' })).toEqual([]);
  });

  it('includes only confirmed-pincode partners offering the requested category, sorted strictly by distanceKm', () => {
    const matches = getConfirmedPartnersForLocation({
      serviceSlug: 'mri-scan',
      pincode: '410210',
      latitude: 19.0445,
      longitude: 73.0787,
    });
    expect(matches.length).toBeGreaterThan(0);
    for (const m of matches) {
      expect(m.matchReason).toBe('confirmed-pincode');
      expect(m.partner.confirmedServiceablePincodes).toContain('410210');
      expect(m.partner.serviceCategories).toContain('mri-scan');
      expect(typeof m.distanceKm).toBe('number');
    }
    for (let i = 1; i < matches.length; i++) {
      expect((matches[i].distanceKm ?? 0) >= (matches[i - 1].distanceKm ?? 0)).toBe(true);
    }
  });

  it('rejects partners whose verifiedAt exceeds the freshness threshold (90 days)', () => {
    expect(PARTNER_VERIFICATION_MAX_AGE_DAYS).toBe(90);
    const now = new Date('2026-12-25T00:00:00.000Z');
    expect(isPartnerVerificationFresh('2026-12-01T00:00:00.000Z', 90, now)).toBe(true);
    expect(isPartnerVerificationFresh('2026-06-01T00:00:00.000Z', 90, now)).toBe(false);
    expect(isPartnerVerificationFresh('not-a-date', 90, now)).toBe(false);

    // Setting `now` 120 days past default verifiedAt excludes stale partners
    const staleNow = new Date('2027-04-15T00:00:00.000Z');
    const staleMatches = getConfirmedPartnersForLocation({
      serviceSlug: 'mri-scan',
      pincode: '410210',
      latitude: 19.0445,
      longitude: 73.0787,
      now: staleNow,
    });
    expect(staleMatches).toEqual([]);
  });

  it('matches dual-PIN location strings strictly against confirmed partner PINs and maps specialty slugs accurately', () => {
    const turbheMatches = getConfirmedPartnersForLocation({
      serviceSlug: 'blood-test',
      pincode: '400703 / 400705',
    });
    expect(turbheMatches.length).toBeGreaterThan(0);
    for (const m of turbheMatches) {
      expect(
        m.partner.confirmedServiceablePincodes.includes('400703') ||
          m.partner.confirmedServiceablePincodes.includes('400705'),
      ).toBe(true);
    }

    expect(mapServiceSlugToCategory('deep-vein-thrombosis-scan')).toBe('ultrasound');
    expect(mapServiceSlugToCategory('breast-diagnostics')).toBe('mammography');
    expect(mapServiceSlugToCategory('renal-scan')).toBe('pet-ct');
    expect(mapServiceSlugToCategory('renal-function-scan')).toBe('pet-ct');
  });
});
