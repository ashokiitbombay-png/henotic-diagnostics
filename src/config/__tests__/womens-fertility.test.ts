import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_FERTILITY_SERVICES,
  CYCLE_TIMING_PLANNER,
  FERTILITY_CARE_PACKAGES,
  FERTILITY_CORE_PILLAR_SLUGS,
  FERTILITY_IMAGES,
  FERTILITY_LEGACY_REDIRECT_MAP,
  FERTILITY_MACRO_REGIONS,
  FERTILITY_REGIONAL_SITEMAP_SHARDS,
  FERTILITY_REGION_ALIAS_MAP,
  FERTILITY_SILO_BASE_PATH,
  FERTILITY_VARIANT_ALIAS_REDIRECT_MAP,
  FOLLICLE_MILESTONE_VISITS,
  HSG_VS_SSG_ROWS,
  PRIMARY_FERTILITY_SLUG,
  STATIC_FERTILITY_GUIDES,
  STATIC_FERTILITY_PAGES,
  STATIC_FERTILITY_TRUST_CONTENT,
  getAllCanonicalFertilityLocalities,
  localizeFertilityPageData,
  toAbsoluteFertilityImageUrl,
} from '@/config/womens-fertility';
import { evaluateFertilityDoorwayGuard } from '@/lib/pseo/quality-gate';
import { computeFertilityHubLogistics } from '@/lib/pseo/haversine-hub';
import {
  buildFertilityCatalogSchemaJsonLd,
  buildFertilityCategoryHubSchema,
  buildFertilityGuideSchema,
  buildFertilityPillarSchema,
} from '@/lib/pseo/schema-graph';

const ROOT = process.cwd();

describe("Women's Health & Fertility 4-Level Silo Config & Invariants", () => {
  it('defines 6 unique canonical pillars, 11 legacy redirects, and keeps bare hub non-redirected', () => {
    expect(FERTILITY_SILO_BASE_PATH).toBe('/services/womens-fertility');
    expect(PRIMARY_FERTILITY_SLUG).toBe('follicular-study');
    expect(FERTILITY_CORE_PILLAR_SLUGS).toEqual([
      'follicular-study',
      'fertility-scan',
      'gynecology-ultrasound',
      'reproductive-health-screening',
      'hsg-test',
      'ssg-test',
    ]);
    expect(Object.keys(FERTILITY_LEGACY_REDIRECT_MAP)).toHaveLength(11);
    expect('womens-fertility' in FERTILITY_LEGACY_REDIRECT_MAP).toBe(false);
    expect(Object.keys(FERTILITY_VARIANT_ALIAS_REDIRECT_MAP)).toHaveLength(5);

    const titles = new Set(STATIC_FERTILITY_PAGES.map((p) => p.metaTitle));
    expect(titles.size).toBe(6);

    for (const page of STATIC_FERTILITY_PAGES) {
      expect(page.metaTitle.length, page.slug).toBeLessThanOrEqual(65);
      expect(page.collectionMode, page.slug).toBe('center');
      expect(page.sections.length, page.slug).toBeGreaterThanOrEqual(3);
      expect(page.faqs.length, page.slug).toBeGreaterThanOrEqual(6);
      expect(toAbsoluteFertilityImageUrl(page.primaryImage.url)).toMatch(/^https:\/\//);
    }
  });

  it('preserves full interactive data, 6 images on disk, 9 macro-hubs, 5 aliases, 8 shards & 349 localities', () => {
    expect(ALL_FERTILITY_SERVICES).toHaveLength(11);
    expect(FERTILITY_CARE_PACKAGES).toHaveLength(4);
    expect(CYCLE_TIMING_PLANNER).toHaveLength(4);
    expect(FOLLICLE_MILESTONE_VISITS).toHaveLength(4);
    expect(HSG_VS_SSG_ROWS).toHaveLength(7);
    expect(STATIC_FERTILITY_GUIDES).toHaveLength(1);
    expect(STATIC_FERTILITY_GUIDES[0].slug).toBe('follicular-study-vs-hsg-test-vs-ssg-test');
    expect(STATIC_FERTILITY_GUIDES[0].comparisonRows).toHaveLength(14);
    expect(STATIC_FERTILITY_GUIDES[0].decisionCards).toHaveLength(4);
    expect(STATIC_FERTILITY_GUIDES[0].faqs).toHaveLength(6);

    expect(FERTILITY_MACRO_REGIONS).toHaveLength(9);
    expect(Object.keys(FERTILITY_REGION_ALIAS_MAP)).toHaveLength(5);
    expect(FERTILITY_REGIONAL_SITEMAP_SHARDS).toHaveLength(8);
    expect(getAllCanonicalFertilityLocalities()).toHaveLength(349);

    for (const imgPath of Object.values(FERTILITY_IMAGES)) {
      const diskPath = path.join(ROOT, 'public', imgPath.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), imgPath).toBe(true);
    }
  });

  it('excludes legacy GCS URLs, av scan references, and <main tags across fertility components', () => {
    const configDir = path.join(ROOT, 'src/config/womens-fertility');
    const compDir = path.join(ROOT, 'src/components/womens-fertility');
    const retired = ['a', 'v', ' ', 's', 'c', 'a', 'n'].join('');

    for (const dir of [configDir, compDir]) {
      for (const file of fs.readdirSync(dir)) {
        const txt = fs.readFileSync(path.join(dir, file), 'utf8');
        expect(txt, `${dir}/${file}`).not.toContain('storage.googleapis.com');
        expect(txt.toLowerCase(), `${dir}/${file}`).not.toContain(retired);
        if (dir === compDir) {
          expect(txt, `${dir}/${file}`).not.toMatch(/<main\b/i);
        }
      }
    }
  });

  it('guards Pune from Sion-Panvel leakage and blocks variant x locality multiplication', () => {
    const bavdhan = computeFertilityHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestHubName).not.toContain('Sion–Panvel');

    const basePage = STATIC_FERTILITY_PAGES[0];
    const localized = localizeFertilityPageData(
      {
        routeSlug: PRIMARY_FERTILITY_SLUG,
        page: basePage,
        packages: FERTILITY_CARE_PACKAGES,
        services: ALL_FERTILITY_SERVICES,
        trust: STATIC_FERTILITY_TRUST_CONTENT,
        source: { page: 'static', packages: 'static', trust: 'static' },
      },
      {
        regionSlug: 'pune',
        regionName: 'Pune',
        macroRegionSlug: 'pune',
        macroRegionName: 'Pune',
        locationSlug: 'bavdhan',
        locationName: 'Bavdhan',
        pincode: '411021',
        coldChainEta: bavdhan!.coldChainEtaMinutes,
        nearestPartnerHub: bavdhan!.nearestHubName,
        distanceToNearestHubKm: bavdhan!.distanceToNearestHubKm,
        corridorSummary: bavdhan!.corridorSummary,
      },
    );
    expect(JSON.stringify(localized.page)).not.toContain('Sion–Panvel');

    const blocked = evaluateFertilityDoorwayGuard({
      fertilitySlug: 'invalid-variant-alias',
      locationSlug: 'kharghar',
      latitude: 19.047,
      longitude: 73.069,
      pincode: '410210',
      distanceToNearestHubKm: 0.5,
      coldChainEta: 'In-center',
      corridorSummary: 'Kharghar',
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: 5,
    });
    expect(blocked.isIndexable).toBe(false);
  });

  it('builds valid absolute-URL Schema.org JSON-LD graphs for hub, pillars, guide & catalog', () => {
    const hubSchema = JSON.stringify(
      buildFertilityCategoryHubSchema([
        { question: 'Is a female MD guaranteed?', answer: 'Yes.' },
      ]),
    );
    expect(hubSchema).toContain('https://www.henoticdiagnostics.com/services/womens-fertility');
    expect(hubSchema).not.toContain('storage.googleapis.com');

    const guideSchema = JSON.stringify(buildFertilityGuideSchema(STATIC_FERTILITY_GUIDES[0]));
    expect(guideSchema).toContain('follicular-study-vs-hsg-test-vs-ssg-test');

    const pillarSchema = JSON.stringify(
      buildFertilityPillarSchema({
        data: {
          routeSlug: PRIMARY_FERTILITY_SLUG,
          page: STATIC_FERTILITY_PAGES[0],
          packages: FERTILITY_CARE_PACKAGES,
          services: ALL_FERTILITY_SERVICES,
          trust: STATIC_FERTILITY_TRUST_CONTENT,
          source: { page: 'static', packages: 'static', trust: 'static' },
        },
        canonicalUrl: 'https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study',
        breadcrumbs: [
          { name: 'Home', item: 'https://www.henoticdiagnostics.com/' },
          { name: 'Follicular Study', item: 'https://www.henoticdiagnostics.com/services/womens-fertility/follicular-study' },
        ],
      }),
    );
    expect(pillarSchema).toContain('MedicalWebPage');
    expect(pillarSchema).toContain('Dr. Prathibha Patil');

    const catalogSchema = JSON.stringify(buildFertilityCatalogSchemaJsonLd());
    expect(catalogSchema).toContain('/api/schema/womens-fertility-catalog');
    expect(catalogSchema).toContain('/services/womens-fertility/ssg-test');
  });
});
