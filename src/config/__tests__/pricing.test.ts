import { describe, it, expect } from 'vitest';
import { getPricingForService, getSavingsAmount } from '../pricing';
import { DEXA_MULTI_TIER_SLUGS } from '../dexa-scan';

describe('Bone Health Pricing Configuration', () => {
  const wholeBodyFatSlugs = new Set([
    'dexa-scan-body-fat',
    'dexa-body-fat',
    'dexa-scan-for-visceral-fat',
    'dexa-test-for-body-fat',
    'dexa-scan-and-body-fat',
    'dxa-body-fat',
  ]);

  it('contains all 47 bone health & DEXA slugs in SERVICE_PRICING', () => {
    for (const slug of DEXA_MULTI_TIER_SLUGS) {
      const pricing = getPricingForService(slug);
      expect(pricing, slug).toBeDefined();
      expect(pricing?.serviceSlug).toBe(slug);
      expect(pricing?.category).toBe('Bone Health');
      expect(pricing?.currency).toBe('INR');
    }
  });

  it('matches transparent ₹4,500 (Single-Site) & ₹6,000 (Whole Body Fat) pricing with exact math', () => {
    for (const slug of DEXA_MULTI_TIER_SLUGS) {
      const pricing = getPricingForService(slug)!;
      if (wholeBodyFatSlugs.has(slug)) {
        expect(pricing.henoticPrice).toBe(6000);
        expect(pricing.marketPrice).toBe(7800);
        expect(pricing.savings).toBe(23);
        expect(getSavingsAmount(pricing)).toBe(1800);
      } else {
        expect(pricing.henoticPrice).toBe(4500);
        expect(pricing.marketPrice).toBe(5800);
        expect(pricing.savings).toBe(22);
        expect(getSavingsAmount(pricing)).toBe(1300);
      }

      const calculatedSavings = Math.round(
        ((pricing.marketPrice - pricing.henoticPrice) / pricing.marketPrice) * 100
      );
      expect(pricing.savings).toBe(calculatedSavings);
    }
  });
});
