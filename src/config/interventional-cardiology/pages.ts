import { INTERVENTIONAL_IMAGES } from './data';
import { INTERVENTIONAL_PAGES_PART_1 } from './pages-part1';
import { INTERVENTIONAL_PAGES_PART_2 } from './pages-part2';
import type { InterventionalPageContent } from './types';

export const INTERVENTIONAL_HERO_SERP_IMAGE = INTERVENTIONAL_IMAGES.facilityAdvancedLab;

/**
 * All 26 unique, non-cannibalizing Interventional Cardiology clinical procedure pillars.
 */
export const STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES: InterventionalPageContent[] = [
  ...INTERVENTIONAL_PAGES_PART_1,
  ...INTERVENTIONAL_PAGES_PART_2,
];

export const INTERVENTIONAL_CORE_PILLAR_LINKS = STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES.map((p) => ({
  slug: p.slug,
  suiteId: p.suiteId,
  keyword: p.keyword,
  shortDesc: p.shortDesc,
  startingPriceLabel: p.startingPriceLabel,
  defaultCategoryFilter: p.defaultCategoryFilter,
  snomedCode: p.snomedCode,
  href: `/services/cardiology/interventional-cardiology/${p.slug}`,
}));
