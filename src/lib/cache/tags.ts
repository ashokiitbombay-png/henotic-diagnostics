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

  // ── Ultrasound & Sonography Silo Tags ───────────────────────────────
  /** Isolated tag for Ultrasound packages, trust signals, and 9 clinical pillar pages */
  ultrasoundScans: 'payload:ultrasound-scans',
  /** Isolated tag for the 4-level /services/ultrasound-sonography physical silo */
  ultrasoundSilo: 'payload:ultrasound-silo',

  // ── Pregnancy & Fetal Medicine Silo Tags ────────────────────────────
  /** Isolated tag for Pregnancy packages, trust signals, and 10 clinical pillar pages */
  pregnancyScans: 'payload:pregnancy-scans',
  /** Isolated tag for the 4-level /services/pregnancy-fetal-medicine physical silo */
  pregnancySilo: 'payload:pregnancy-silo',

  // ── Doppler Studies & Vascular Hemodynamics Silo Tags ───────────────
  /** Isolated tag for Doppler packages, trust signals, and 9 clinical pillar pages */
  dopplerScans: 'payload:doppler-scans',
  /** Isolated tag for the 4-level /services/doppler-studies physical silo */
  dopplerSilo: 'payload:doppler-silo',

  // ── Diagnostic Services & Center Silo Tags ──────────────────────────
  /** Isolated tag for Diagnostic Services packages, trust signals, and 5 clinical pillar pages */
  diagnosticServices: 'payload:diagnostic-services',
  /** Isolated tag for the 4-level /services/diagnostic-services physical silo */
  diagnosticSilo: 'payload:diagnostic-silo',

  // ── Pathology & Lab Tests Silo Tags ─────────────────────────────────
  /** Isolated tag for Pathology packages, trust signals, and 11 clinical pillar pages */
  pathologyTests: 'payload:pathology-tests',
  /** Isolated tag for the 4-level /services/pathology-lab-tests physical silo */
  pathologySilo: 'payload:pathology-silo',

  // ── Breast Imaging & 3D Mammography Silo Tags ───────────────────────
  /** Isolated tag for Breast Imaging packages, trust signals, and 5 clinical pillar pages */
  breastImaging: 'payload:breast-imaging',
  /** Isolated tag for the 4-level /services/breast-imaging physical silo */
  breastSilo: 'payload:breast-silo',

  // ── Women's Health & Fertility Services Silo Tags ───────────────────
  /** Isolated tag for Women's Health & Fertility packages, trust signals, and 6 clinical pillar pages */
  fertilityServices: 'payload:fertility-services',
  /** Isolated tag for the 4-level /services/womens-fertility physical silo */
  fertilitySilo: 'payload:fertility-silo',

  // ── MRI Services & 3.0T Wide-Bore Silo Tags ─────────────────────────
  mriPages: 'payload:mri-pages',
  mriPage: (slug: string) => `payload:mri-page:${slug}`,
  mriTrust: 'payload:mri-trust',
  mriSilo: 'payload:mri-silo',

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

  // ── CT Scan Silo Tags ───────────────────────────────────────────────
  /** Isolated tag for CT scan catalog, trust signals, and 27 canonical silo pillars */
  ctScans: 'payload:ct-scans',
  /** Isolated tag for the 5-level /services/ct-scans physical silo */
  ctSilo: 'payload:ct-silo',

  // ── PET CT & Nuclear Medicine Silo Tags ─────────────────────────────
  /** Isolated tag for PET-CT & Nuclear Medicine catalog, trust signals, and 28 canonical silo pillars */
  petCtScans: 'payload:pet-ct-scans',
  /** Isolated tag for the 5-level /services/pet-ct-scans physical silo */
  petCtSilo: 'payload:pet-ct-silo',

  // ── Interventional Cardiology Nested Silo Tags ──────────────────────
  /** Isolated tag for Interventional Cardiology catalog, trust signals & 26 canonical pillars */
  interventionalCardiology: 'payload:interventional-cardiology',
  interventionalCardiologyPage: (slug: string) => `payload:interventional-cardiology-page:${slug}`,
  interventionalCardiologyTrust: 'payload:interventional-cardiology-trust',
  /** Isolated tag for the nested /services/cardiology/interventional-cardiology silo */
  interventionalCardiologySilo: 'payload:interventional-cardiology-silo',

  // ── Liver & FibroScan® Nested Silo Tags ─────────────────────────────
  liverFibroscan: 'payload:liver-fibroscan',
  liverFibroscanPage: (slug: string) => `payload:liver-fibroscan-page:${slug}`,
  liverFibroscanTrust: 'payload:liver-fibroscan-trust',
  liverFibroscanSilo: 'payload:liver-fibroscan-silo',

  // ── Specialty Generic Authority Silo Tags ───────────────────────────
  specialtySiloCategories: 'payload:specialty-silo-categories',
  specialtySiloServices: 'payload:specialty-silo-services',
  specialtySiloService: (slug: string) => `payload:specialty-silo-service:${slug}`,
  specialtySiloGuides: 'payload:specialty-silo-guides',
  specialtySiloSilo: 'payload:specialty-silo-silo',
} as const;
