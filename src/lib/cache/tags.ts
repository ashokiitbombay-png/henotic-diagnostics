/**
 * Master registry of Next.js cache tags for content invalidation.
 * 
 * Architecture: When a CMS webhook fires for a service slug update,
 * calling `revalidateTag(CACHE_TAGS.service('mri-scan'))` invalidates
 * ALL pages that fetched data using that tag — the service detail page,
 * all 9 region pages, and all 80+ location pages — in a single O(1) call.
 * This eliminates the need to enumerate paths manually.
 */
export const CACHE_TAGS = {
  // ── Service Tags ────────────────────────────────────────────────────
  /** Tag for a specific service's content (cascades to all region/location pages) */
  service: (slug: string) => `wp:service:${slug}`,
  /** Tag for the services directory listing */
  servicesList: 'wp:services-list',

  // ── Health Packages & Silo Tags ─────────────────────────────────────
  /** Isolated tag for health checkup packages (does not invalidate all general services) */
  healthPackages: 'payload:health-packages',
  /** Isolated tag for the 4-level /services/health-checkups physical silo */
  healthCheckupSilo: 'payload:health-checkup-silo',

  // ── NIPT Tests Tag ──────────────────────────────────────────────────
  /** Isolated tag for NIPT prenatal panels, trust signals, and 5 canonical silo pillars */
  niptTests: 'payload:nipt-tests',
  /** Isolated tag for the 4-level /services/prenatal-testing physical silo */
  niptSilo: 'payload:nipt-silo',

  // ── DEXA Bone Scans Tag ─────────────────────────────────────────────
  /** Isolated tag for DEXA bone density panels, trust signals, and 5 canonical silo pillars */
  dexaScans: 'payload:dexa-scans',
  /** Isolated tag for the 4-level /services/bone-health physical silo */
  dexaSilo: 'payload:dexa-silo',

  // ── Allergy Testing Tag ─────────────────────────────────────────────
  /** Isolated tag for Specific IgE allergy panels, trust signals, and 5 canonical silo pillars */
  allergyTests: 'payload:allergy-tests',
  /** Isolated tag for the 4-level /services/allergy-testing physical silo */
  allergySilo: 'payload:allergy-silo',

  // ── Liquid Biopsy NGS Tag ───────────────────────────────────────────
  /** Isolated tag for Liquid Biopsy NGS ctDNA panels, trust signals, and 5 canonical silo pillars */
  liquidBiopsy: 'payload:liquid-biopsy',
  /** Isolated tag for the 4-level /services/liquid-biopsy physical silo */
  liquidBiopsySilo: 'payload:liquid-biopsy-silo',

  // ── Whole Exome Sequencing (WES) & Genetic Silo Tags ────────────────
  /** Isolated tag for WES panels, trust signals, and 5 clinical pillar pages */
  wesTests: 'payload:wes-tests',
  /** Isolated tag for the 4-level /services/genetic-testing physical silo */
  geneticSilo: 'payload:genetic-silo',

  // ── Blog Tags ───────────────────────────────────────────────────────
  /** Tag for a specific blog post */
  post: (slug: string) => `wp:post:${slug}`,
  /** Tag for the blog listing pages */
  postsList: 'wp:posts-list',

  // ── Page Tags ───────────────────────────────────────────────────────
  /** Tag for a specific CMS page (about, privacy, etc.) */
  page: (uri: string) => `wp:page:${uri}`,

  // ── Condition Tags ──────────────────────────────────────────────────
  /** Tag for a specific medical condition page */
  condition: (slug: string) => `wp:condition:${slug}`,
  /** Tag for the conditions directory listing */
  conditionsList: 'wp:conditions-list',

  // ── City Tags ───────────────────────────────────────────────────────
  /** Tag for a specific city landing page */
  city: (slug: string) => `wp:city:${slug}`,

  // ── Location Tags ───────────────────────────────────────────────────
  /** Tag for a specific location */
  location: (slug: string) => `loc:${slug}`,
  /** Tag for the locations directory listing */
  locationsList: 'loc:locations-list',

  // ── Global Tags ─────────────────────────────────────────────────────
  /** Tag for site-wide configuration (header, footer, menus) */
  siteConfig: 'wp:site-config',
} as const;
