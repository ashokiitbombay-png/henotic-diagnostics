import type { CollectionConfig } from 'payload';
import { createCollectionRevalidateHook } from '../hooks/revalidateWebhook';

function getRole(req: { user?: unknown }): string {
  const user = req.user as { role?: string; roles?: string[] } | null | undefined;
  if (!user) return '';
  if (typeof user.role === 'string') return user.role;
  if (Array.isArray(user.roles) && user.roles[0]) return String(user.roles[0]);
  return '';
}

const canStaffAccess = ({ req }: { req: { user?: unknown } }) =>
  ['admin', 'front_desk_coordinator', 'phlebotomy_dispatch'].includes(getRole(req));

const canEditorOrAdmin = ({ req }: { req: { user?: unknown } }) =>
  ['admin', 'editor'].includes(getRole(req));

const canAdminOnly = ({ req }: { req: { user?: unknown } }) => getRole(req) === 'admin';

export const Partners: CollectionConfig = {
  slug: 'partners',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'localityName', 'pinCode', 'collectionCapabilities', 'isActive'],
    group: 'Fulfillment Network',
  },
  access: {
    read: () => true,
    create: canEditorOrAdmin,
    update: canEditorOrAdmin,
    delete: canAdminOnly,
  },
  hooks: {
    afterChange: [createCollectionRevalidateHook('partners')],
  },
  defaultSort: 'name',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'masterId', type: 'number', index: true },
    { name: 'tier', type: 'text' },
    { name: 'region', type: 'text', index: true },
    { name: 'regionGroup', type: 'text' },
    { name: 'streetAddress', type: 'textarea', required: true },
    { name: 'localityName', type: 'text', index: true },
    { name: 'pinCode', type: 'text', required: true, index: true },
    { name: 'hours', type: 'text' },
    { name: 'modalitiesText', type: 'textarea' },
    { name: 'mapsUrl', type: 'text' },
    { name: 'profileUrl', type: 'text' },
    { name: 'embedMapUrl', type: 'text' },
    {
      name: 'coordinates',
      type: 'group',
      fields: [
        { name: 'lat', type: 'number', required: true },
        { name: 'lng', type: 'number', required: true },
      ],
    },
    {
      name: 'collectionCapabilities',
      type: 'select',
      required: true,
      defaultValue: 'both',
      options: [
        { label: 'Home Phlebotomy', value: 'home_phlebotomy' },
        { label: 'Center Visit', value: 'center_visit' },
        { label: 'Both', value: 'both' },
      ],
    },
    {
      name: 'verifiedEquipmentSpecs',
      type: 'group',
      fields: [
        { name: 'teslaStrength', type: 'text' },
        { name: 'boreSizeCm', type: 'number' },
        { name: 'ctSliceCount', type: 'number' },
      ],
    },
    {
      name: 'petTracerCapabilities',
      type: 'array',
      fields: [{ name: 'tracer', type: 'text', required: true }],
    },
    {
      name: 'serviceCategories',
      type: 'array',
      fields: [{ name: 'category', type: 'text', required: true }],
    },
    {
      name: 'confirmedServiceablePincodes',
      type: 'array',
      fields: [{ name: 'pincode', type: 'text', required: true }],
    },
    {
      name: 'accreditations',
      type: 'group',
      fields: [
        { name: 'nablCertId', type: 'text' },
        { name: 'aerbLicenseId', type: 'text' },
        { name: 'isoCert', type: 'text' },
      ],
    },
    { name: 'isFlagship', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'is24x7',
      dbName: 'is_24x7',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    { name: 'verifiedAt', type: 'date', admin: { position: 'sidebar' } },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};

export const PartnerServices: CollectionConfig = {
  slug: 'partner-services',
  admin: {
    useAsTitle: 'serviceTitle',
    defaultColumns: [
      'serviceTitle',
      'serviceSlug',
      'partner',
      'priceINR',
      'turnaroundTimeText',
      'verifiedAt',
      'isActive',
    ],
    group: 'Fulfillment Network',
  },
  access: {
    read: () => true,
    create: canEditorOrAdmin,
    update: canEditorOrAdmin,
    delete: canAdminOnly,
  },
  hooks: {
    afterChange: [createCollectionRevalidateHook('partner-services')],
  },
  defaultSort: 'serviceTitle',
  fields: [
    { name: 'partner', type: 'relationship', relationTo: 'partners', required: true, index: true },
    { name: 'categorySlug', type: 'text', required: true, index: true },
    { name: 'serviceSlug', type: 'text', required: true, index: true },
    { name: 'serviceTitle', type: 'text', required: true },
    { name: 'priceINR', dbName: 'price_inr', type: 'number', required: true },
    { name: 'contrastAddonINR', dbName: 'contrast_addon_inr', type: 'number' },
    { name: 'turnaroundTimeText', type: 'text', required: true },
    { name: 'centerSpecificPrepNotes', type: 'textarea' },
    {
      name: 'confirmedServiceablePincodes',
      type: 'array',
      required: true,
      fields: [{ name: 'pincode', type: 'text', required: true }],
    },
    { name: 'verifiedAt', type: 'date', required: true },
    { name: 'verifiedBy', type: 'relationship', relationTo: 'users' },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};

export const MedicalReviewers: CollectionConfig = {
  slug: 'medical-reviewers',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'roleTitle', 'specialty', 'registration', 'isActive'],
    group: 'Clinical Governance',
  },
  access: {
    read: () => true,
    create: canEditorOrAdmin,
    update: canEditorOrAdmin,
    delete: canAdminOnly,
  },
  hooks: {
    afterChange: [createCollectionRevalidateHook('medical-reviewers')],
  },
  defaultSort: 'name',
  fields: [
    { name: 'doctorId', type: 'text', required: true, unique: true, index: true },
    { name: 'fullName', type: 'text', required: true },
    { name: 'name', type: 'text', required: true },
    { name: 'credentials', type: 'text', required: true },
    { name: 'specialty', type: 'text', required: true },
    { name: 'councilRegistrationNumber', type: 'text', required: true },
    { name: 'profileSlug', type: 'text', unique: true, index: true },
    { name: 'roleTitle', type: 'text', required: true },
    { name: 'degrees', type: 'text', required: true },
    { name: 'registration', type: 'text', required: true },
    { name: 'location', type: 'text' },
    { name: 'experienceBadge', type: 'text' },
    { name: 'quote', type: 'textarea' },
    { name: 'bio', type: 'textarea' },
    { name: 'imageUrl', type: 'text' },
    {
      name: 'focus',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'linkedServices',
      type: 'array',
      fields: [{ name: 'slug', type: 'text', required: true }],
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};

export const SlugRedirects: CollectionConfig = {
  slug: 'slug-redirects',
  admin: {
    useAsTitle: 'fromPath',
    defaultColumns: ['fromPath', 'toPath', 'statusCode', 'segments', 'kind', 'isActive'],
    group: 'pSEO Governance',
  },
  access: {
    read: () => true,
    create: canEditorOrAdmin,
    update: canEditorOrAdmin,
    delete: canAdminOnly,
  },
  hooks: {
    afterChange: [createCollectionRevalidateHook('slug-redirects')],
  },
  defaultSort: 'fromPath',
  fields: [
    { name: 'fromPath', type: 'text', required: true, unique: true, index: true },
    { name: 'toPath', type: 'text', required: true },
    { name: 'source', type: 'text', required: true, unique: true, index: true },
    { name: 'destination', type: 'text', required: true },
    {
      name: 'statusCode',
      type: 'select',
      defaultValue: '301',
      required: true,
      options: [
        { label: '301 Moved Permanently', value: '301' },
        { label: '308 Permanent Redirect', value: '308' },
      ],
    },
    {
      name: 'segments',
      type: 'select',
      required: true,
      defaultValue: '1',
      options: [
        { label: '1 segment', value: '1' },
        { label: '2 segments', value: '2' },
        { label: '3 segments', value: '3' },
        { label: '4 segments', value: '4' },
        { label: '5 segments', value: '5' },
      ],
    },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'legacy',
      options: [
        { label: 'Legacy URL', value: 'legacy' },
        { label: 'Synonym', value: 'synonym' },
        { label: 'Location Alias', value: 'alias' },
      ],
    },
    { name: 'reason', type: 'text' },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};

export const PublishedPages: CollectionConfig = {
  slug: 'published-pages',
  admin: {
    useAsTitle: 'canonicalPath',
    defaultColumns: [
      'canonicalPath',
      'categorySlug',
      'serviceSlug',
      'locationSlug',
      'status',
      'wasEverPublished',
      'minVerifiedPriceINR',
    ],
    group: 'pSEO Governance',
  },
  access: {
    read: () => true,
    create: canEditorOrAdmin,
    update: canEditorOrAdmin,
    delete: canAdminOnly,
  },
  hooks: {
    afterChange: [createCollectionRevalidateHook('published-pages')],
  },
  defaultSort: 'canonicalPath',
  fields: [
    { name: 'canonicalPath', type: 'text', required: true, unique: true, index: true },
    { name: 'categorySlug', type: 'text', required: true, index: true },
    { name: 'serviceSlug', type: 'text', index: true },
    { name: 'locationSlug', type: 'text', index: true },
    { name: 'location', type: 'relationship', relationTo: 'locations', index: true },
    {
      name: 'matchedPartnerServices',
      type: 'relationship',
      relationTo: 'partner-services',
      hasMany: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [
        { label: 'Draft (404)', value: 'draft' },
        { label: 'Published (200)', value: 'published' },
        { label: 'Removed (410 Gone)', value: 'removed' },
      ],
    },
    { name: 'wasEverPublished', type: 'checkbox', defaultValue: false, index: true },
    { name: 'minVerifiedPriceINR', dbName: 'min_verified_price_inr', type: 'number' },
    { name: 'contentHash', type: 'text', index: true },
    { name: 'lastQualityCheckAt', type: 'date' },
    { name: 'removalReason', type: 'text' },
  ],
};

export const StaffAuditLogs: CollectionConfig = {
  slug: 'staff-audit-logs',
  admin: {
    useAsTitle: 'action',
    defaultColumns: ['action', 'actorRole', 'targetCollection', 'targetId', 'createdAt'],
    group: 'Compliance & Security',
  },
  access: {
    create: canStaffAccess,
    read: canAdminOnly,
    update: () => false,
    delete: () => false,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;
        if (typeof data.id === 'string' && !data.eventId) {
          data.eventId = data.id;
          delete data.id;
        }
        return data;
      },
    ],
  },
  defaultSort: '-createdAt',
  fields: [
    { name: 'eventId', type: 'text', unique: true, index: true },
    { name: 'actorId', type: 'text', required: true, index: true },
    {
      name: 'actorRole',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Front-Desk Coordinator', value: 'front_desk_coordinator' },
        { label: 'Phlebotomy Dispatch', value: 'phlebotomy_dispatch' },
      ],
    },
    {
      name: 'action',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'View Prescription', value: 'view_prescription' },
        { label: 'Export Leads CSV', value: 'export_leads_csv' },
        { label: 'View Patient Lead', value: 'view_patient_lead' },
        { label: 'Verify Payment UTR', value: 'verify_payment_utr' },
      ],
    },
    { name: 'targetCollection', type: 'text', required: true, index: true },
    { name: 'targetId', type: 'text', required: true, index: true },
    { name: 'ipHash', type: 'text', required: true },
  ],
};
