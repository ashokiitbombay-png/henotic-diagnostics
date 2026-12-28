/**
 * Payload CMS Database Index Definitions
 *
 * Provides the exact MongoDB index schema for Payload CMS collections
 * optimized for the PSEO architecture:
 * - 400+ service slugs → O(1) lookup
 * - 9 regions × 80+ locations → compound index for routing
 * - Conditions with service cross-references
 *
 * All indexes are designed to keep API response times strictly under 100ms
 * at 10k+ document scale.
 *
 * Usage:
 *   import { PAYLOAD_INDEXES } from '@/lib/payload/indexes';
 *   // Pass to scripts/payload-create-indexes.ts for execution
 */

// ── Index Definition Types ───────────────────────────────────────────────────

export interface IndexDefinition {
  /** Name of the index (for identification and idempotent creates) */
  name: string;
  /** The index key specification */
  key: Record<string, 1 | -1 | 'text'>;
  /** Whether to enforce uniqueness */
  unique?: boolean;
  /** Whether to build the index in background (non-blocking) */
  background: boolean;
  /** Sparse index — only indexes documents where the field exists */
  sparse?: boolean;
  /** Rationale for this index */
  purpose: string;
}

export interface CollectionIndexes {
  /** The MongoDB collection name (Payload adds plural + lowercase) */
  collection: string;
  /** The Payload collection slug */
  payloadSlug: string;
  indexes: IndexDefinition[];
}

// ── Index Definitions ────────────────────────────────────────────────────────

/**
 * Services Collection Indexes
 *
 * Optimized for:
 * - Single service lookup by slug (PSEO service pages)
 * - Category filtering (service category pages)
 * - Region-based service discovery (regional grids)
 * - Webhook-ordered updates (recent changes first)
 * - Full-text search (admin search)
 */
const SERVICES_INDEXES: CollectionIndexes = {
  collection: 'services',
  payloadSlug: 'services',
  indexes: [
    {
      name: 'idx_services_slug',
      key: { slug: 1 },
      unique: true,
      background: true,
      purpose: 'O(1) service lookup by slug — primary PSEO access pattern',
    },
    {
      name: 'idx_services_regions_slug',
      key: { 'regions.slug': 1 },
      background: true,
      purpose: 'Regional grid queries — find all services available in a region',
    },
    {
      name: 'idx_services_category_slug',
      key: { 'category.slug': 1, slug: 1 },
      background: true,
      purpose: 'Category listing pages — compound for category + slug lookups',
    },
    {
      name: 'idx_services_updatedAt',
      key: { updatedAt: -1 },
      background: true,
      purpose: 'Webhook processing — order by most recently updated',
    },
    {
      name: 'idx_services_isActive_slug',
      key: { isActive: 1, slug: 1 },
      background: true,
      purpose: 'Active service enumeration for sitemap and build-priorities',
    },
    {
      name: 'idx_services_text_search',
      key: { slug: 'text' as const, title: 'text' as const },
      background: true,
      purpose: 'Full-text search in admin panel and API search endpoints',
    },
  ],
};

/**
 * Regions Collection Indexes
 *
 * Optimized for:
 * - Region lookup by slug (PSEO region pages)
 * - Location-within-region queries (PSEO location pages)
 * - Compound slug+location for direct PSEO routing
 */
const REGIONS_INDEXES: CollectionIndexes = {
  collection: 'regions',
  payloadSlug: 'regions',
  indexes: [
    {
      name: 'idx_regions_slug',
      key: { slug: 1 },
      unique: true,
      background: true,
      purpose: 'O(1) region lookup by slug',
    },
    {
      name: 'idx_regions_locations_slug',
      key: { 'locations.slug': 1 },
      background: true,
      purpose: 'Find region by location slug — reverse lookup for PSEO routing',
    },
    {
      name: 'idx_regions_compound_routing',
      key: { slug: 1, 'locations.slug': 1 },
      background: true,
      purpose: 'Compound index for /services/[service]/[region]/[location] validation',
    },
    {
      name: 'idx_regions_isActive',
      key: { isActive: 1, slug: 1 },
      background: true,
      purpose: 'Active region enumeration for sitemap generation',
    },
  ],
};

/**
 * Conditions Collection Indexes
 *
 * Optimized for:
 * - Condition lookup by slug (condition landing pages)
 * - Cross-reference to related services
 * - Full-text search for admin
 */
const CONDITIONS_INDEXES: CollectionIndexes = {
  collection: 'conditions',
  payloadSlug: 'conditions',
  indexes: [
    {
      name: 'idx_conditions_slug',
      key: { slug: 1 },
      unique: true,
      background: true,
      purpose: 'O(1) condition page lookup by slug',
    },
    {
      name: 'idx_conditions_related_services',
      key: { relatedServices: 1 },
      background: true,
      purpose: 'Find conditions related to a specific service — cross-reference queries',
    },
    {
      name: 'idx_conditions_isActive',
      key: { isActive: 1, slug: 1 },
      background: true,
      purpose: 'Active condition enumeration for sitemap',
    },
    {
      name: 'idx_conditions_text_search',
      key: { slug: 'text' as const, title: 'text' as const },
      background: true,
      purpose: 'Full-text search for conditions in admin and API',
    },
  ],
};

/**
 * Categories Collection Indexes
 *
 * Optimized for:
 * - Category lookup by slug (category pages)
 * - Parent-child category hierarchy
 */
const CATEGORIES_INDEXES: CollectionIndexes = {
  collection: 'categories',
  payloadSlug: 'categories',
  indexes: [
    {
      name: 'idx_categories_slug',
      key: { slug: 1 },
      unique: true,
      background: true,
      purpose: 'O(1) category lookup by slug',
    },
    {
      name: 'idx_categories_parent',
      key: { parentCategory: 1 },
      background: true,
      sparse: true,
      purpose: 'Category hierarchy traversal — find children of a parent',
    },
  ],
};

/**
 * Locations Collection Indexes (if stored as a separate collection)
 */
const LOCATIONS_INDEXES: CollectionIndexes = {
  collection: 'locations',
  payloadSlug: 'locations',
  indexes: [
    {
      name: 'idx_locations_slug',
      key: { slug: 1 },
      unique: true,
      background: true,
      purpose: 'O(1) location lookup by slug',
    },
    {
      name: 'idx_locations_isActive',
      key: { isActive: 1, slug: 1 },
      background: true,
      purpose: 'Active location enumeration',
    },
  ],
};

function panelClusterIndexes(collection: string, label: string): CollectionIndexes {
  const prefix = collection.replace(/-/g, '_');
  return {
    collection,
    payloadSlug: collection,
    indexes: [
      {
        name: `idx_${prefix}_code`,
        key: { code: 1 },
        unique: true,
        background: true,
        purpose: `O(1) ${label} panel lookup by code`,
      },
      {
        name: `idx_${prefix}_active_sort`,
        key: { isActive: 1, sortOrder: 1 },
        background: true,
        purpose: `Active ${label} panels ordered by sortOrder`,
      },
    ],
  };
}

function pageClusterIndexes(collection: string, label: string): CollectionIndexes {
  const prefix = collection.replace(/-/g, '_');
  return {
    collection,
    payloadSlug: collection,
    indexes: [
      {
        name: `idx_${prefix}_slug`,
        key: { slug: 1 },
        unique: true,
        background: true,
        purpose: `O(1) ${label} authority page lookup by slug`,
      },
      {
        name: `idx_${prefix}_active_slug`,
        key: { isActive: 1, slug: 1 },
        background: true,
        purpose: `Active ${label} authority page enumeration`,
      },
    ],
  };
}

// ── Exported Index Registry ──────────────────────────────────────────────────

/**
 * Complete index registry for all Payload CMS collections.
 * Used by `scripts/payload-create-indexes.ts` for automated index management.
 *
 * Performance targets:
 * | Collection            | Document Count | Target Latency |
 * |-----------------------|----------------|----------------|
 * | services              | 400+           | < 10ms         |
 * | regions               | 9              | < 5ms          |
 * | conditions            | 200+           | < 10ms         |
 * | categories            | 20+            | < 5ms          |
 * | locations             | 80+            | < 5ms          |
 * | authority panels      | 10+            | < 5ms          |
 * | authority pages       | 80+            | < 5ms          |
 */
export const PAYLOAD_INDEXES: CollectionIndexes[] = [
  SERVICES_INDEXES,
  REGIONS_INDEXES,
  CONDITIONS_INDEXES,
  CATEGORIES_INDEXES,
  LOCATIONS_INDEXES,
  panelClusterIndexes('health-packages', 'Health Checkup'),
  pageClusterIndexes('health-checkup-pages', 'Health Checkup'),
  panelClusterIndexes('nipt-panels', 'NIPT'),
  pageClusterIndexes('nipt-pages', 'NIPT'),
  panelClusterIndexes('dexa-panels', 'DEXA'),
  pageClusterIndexes('dexa-pages', 'DEXA'),
  panelClusterIndexes('allergy-panels', 'Allergy'),
  pageClusterIndexes('allergy-pages', 'Allergy'),
  panelClusterIndexes('liquid-biopsy-panels', 'Liquid Biopsy'),
  pageClusterIndexes('liquid-biopsy-pages', 'Liquid Biopsy'),
  panelClusterIndexes('wes-panels', 'WES'),
  pageClusterIndexes('wes-pages', 'WES'),
  panelClusterIndexes('ultrasound-panels', 'Ultrasound'),
  pageClusterIndexes('ultrasound-pages', 'Ultrasound'),
  panelClusterIndexes('pregnancy-panels', 'Pregnancy'),
  pageClusterIndexes('pregnancy-pages', 'Pregnancy'),
  panelClusterIndexes('doppler-panels', 'Doppler'),
  pageClusterIndexes('doppler-pages', 'Doppler'),
  panelClusterIndexes('diagnostic-panels', 'Diagnostic'),
  pageClusterIndexes('diagnostic-pages', 'Diagnostic'),
  panelClusterIndexes('pathology-panels', 'Pathology'),
  pageClusterIndexes('pathology-pages', 'Pathology'),
  panelClusterIndexes('breast-packages', 'Breast'),
  pageClusterIndexes('breast-pages', 'Breast'),
  panelClusterIndexes('fertility-packages', 'Fertility'),
  pageClusterIndexes('fertility-pages', 'Fertility'),
  panelClusterIndexes('mri-scans', 'MRI'),
  pageClusterIndexes('mri-pages', 'MRI'),
  panelClusterIndexes('ct-scans', 'CT'),
  pageClusterIndexes('ct-pages', 'CT'),
  panelClusterIndexes('pet-ct-scans', 'PET-CT'),
  pageClusterIndexes('pet-ct-pages', 'PET-CT'),
  panelClusterIndexes('interventional-cardiology-procedures', 'Interventional Cardiology'),
  pageClusterIndexes('interventional-cardiology-pages', 'Interventional Cardiology'),
  {
    collection: 'booking_leads',
    payloadSlug: 'booking-leads',
    indexes: [
      {
        name: 'idx_booking_leads_appointment_id',
        key: { appointmentId: 1 },
        unique: true,
        background: true,
        purpose: 'O(1) lookup and idempotency check by Appointment ID',
      },
      {
        name: 'idx_booking_leads_status_created',
        key: { workflowStatus: 1, createdAt: -1 },
        background: true,
        purpose: 'Fast status funnel counts and unread queue sorting',
      },
      {
        name: 'idx_booking_leads_city_service',
        key: { city: 1, service: 1 },
        background: true,
        purpose: 'Top-converting tests and cities dashboard analytics',
      },
      {
        name: 'idx_booking_leads_phone',
        key: { phone: 1 },
        background: true,
        purpose: 'Rapid patient phone deduplication and lookup',
      },
    ],
  },
  {
    collection: 'partners',
    payloadSlug: 'partners',
    indexes: [
      {
        name: 'idx_partners_slug',
        key: { slug: 1 },
        unique: true,
        background: true,
        purpose: 'O(1) partner profile page lookup by slug',
      },
      {
        name: 'idx_partners_pincode_region',
        key: { pincode: 1, region: 1 },
        background: true,
        purpose: 'Strict confirmed-pincode fulfillment matching',
      },
    ],
  },
  {
    collection: 'partner-services',
    payloadSlug: 'partner-services',
    indexes: [
      {
        name: 'idx_partner_services_unique_pair',
        key: { partner: 1, service: 1 },
        unique: true,
        background: true,
        purpose: 'Enforce UNIQUE(partner, service) tariff and verification record',
      },
      {
        name: 'idx_partner_services_pincodes',
        key: { 'confirmedServiceablePincodes.pincode': 1 },
        background: true,
        purpose: 'Fast confirmed-pincode lookup for partner coverage cards',
      },
    ],
  },
  {
    collection: 'published-pages',
    payloadSlug: 'published-pages',
    indexes: [
      {
        name: 'idx_published_pages_unique_canonical_path',
        key: { canonicalPath: 1 },
        unique: true,
        background: true,
        purpose: 'O(1) route status lookup for published/draft/removed lifecycle',
      },
      {
        name: 'idx_published_pages_unique_service_location',
        key: { service: 1, location: 1 },
        unique: true,
        sparse: true,
        background: true,
        purpose: 'Enforce UNIQUE(service, location) L4 page ownership',
      },
      {
        name: 'idx_published_pages_status_category',
        key: { status: 1, category: 1 },
        background: true,
        purpose: 'Fast XML sitemap and HTML sitemap filtering by status=published',
      },
    ],
  },
  {
    collection: 'medical-reviewers',
    payloadSlug: 'medical-reviewers',
    indexes: [
      {
        name: 'idx_medical_reviewers_doctor_id',
        key: { doctorId: 1 },
        unique: true,
        background: true,
        purpose: 'O(1) named clinician lookup for E-E-A-T review attribution',
      },
    ],
  },
  {
    collection: 'slug-redirects',
    payloadSlug: 'slug-redirects',
    indexes: [
      {
        name: 'idx_slug_redirects_unique_from_path',
        key: { fromPath: 1 },
        unique: true,
        background: true,
        purpose: 'O(1) DB redirect lookup for 1-, 2-, and 3-segment legacy URLs',
      },
      {
        name: 'idx_slug_redirects_active_segments',
        key: { isActive: 1, segments: 1 },
        background: true,
        purpose: 'Bulk warm-up of active redirect rules for proxy LRU cache',
      },
    ],
  },
  {
    collection: 'staff-audit-logs',
    payloadSlug: 'staff-audit-logs',
    indexes: [
      {
        name: 'idx_staff_audit_logs_actor_created',
        key: { actorRole: 1, createdAt: -1 },
        background: true,
        purpose: 'Filter DPDP compliance logs by staff role and time window',
      },
      {
        name: 'idx_staff_audit_logs_action_created',
        key: { action: 1, createdAt: -1 },
        background: true,
        purpose: 'Fast audit lookup by clinical PII access action',
      },
      {
        name: 'idx_staff_audit_logs_target',
        key: { targetCollection: 1, targetId: 1 },
        background: true,
        purpose: 'Trace all staff accesses for a specific prescription or lead',
      },
    ],
  },
];

/**
 * Returns the index definitions for a specific collection.
 */
export function getIndexesForCollection(slug: string): IndexDefinition[] {
  const collection = PAYLOAD_INDEXES.find(c => c.payloadSlug === slug);
  return collection?.indexes ?? [];
}
