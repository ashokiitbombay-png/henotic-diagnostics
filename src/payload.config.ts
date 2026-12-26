/**
 * Framework-free Payload CMS v3 configuration descriptor for the unified `henotic-pseo` architecture.
 * Consumed by index provisioning, seeders, quality-gate workers, and tests without requiring
 * the `payload` runtime package in the frontend web app bundle.
 */
import { COLLECTIONS } from '@/collections';
import { PAYLOAD_INDEXES } from '@/lib/payload/indexes';

export interface CompositeIndexSpec {
  collection: string;
  name: string;
  key: Record<string, 1 | -1>;
  unique: boolean;
}

export const COMPOSITE_UNIQUE_INDEXES: CompositeIndexSpec[] = [
  {
    collection: 'partner-services',
    name: 'idx_partner_services_unique_pair',
    key: { partner: 1, service: 1 },
    unique: true,
  },
  {
    collection: 'published-pages',
    name: 'idx_published_pages_unique_canonical_path',
    key: { canonicalPath: 1 },
    unique: true,
  },
  {
    collection: 'published-pages',
    name: 'idx_published_pages_unique_service_location',
    key: { service: 1, location: 1 },
    unique: true,
  },
  {
    collection: 'slug-redirects',
    name: 'idx_slug_redirects_unique_from_path',
    key: { fromPath: 1 },
    unique: true,
  },
];

export const PAYLOAD_CONFIG = {
  db: {
    adapter: 'mongodb' as const,
    urlEnv: 'MONGODB_URI',
  },
  collections: COLLECTIONS,
  indexes: PAYLOAD_INDEXES,
  compositeUniqueIndexes: COMPOSITE_UNIQUE_INDEXES,
  uploads: {
    privatePrescriptionsDir: process.env.PRIVATE_PRESCRIPTIONS_DIR || 'data/prescriptions',
  },
} as const;

export default PAYLOAD_CONFIG;
