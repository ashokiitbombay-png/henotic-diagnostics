export const PublishedPages = {
  slug: 'published-pages',
  admin: {
    useAsTitle: 'canonicalPath',
    defaultColumns: ['canonicalPath', 'categorySlug', 'serviceSlug', 'locationSlug', 'status', 'wasEverPublished', 'minVerifiedPriceINR'],
    group: 'pSEO Silo Engine',
  },
  access: { read: () => true },
  defaultSort: 'canonicalPath',
  fields: [
    { name: 'canonicalPath', type: 'text', required: true, unique: true, index: true },
    { name: 'categorySlug', type: 'text', required: true, index: true },
    { name: 'serviceSlug', type: 'text', index: true },
    { name: 'locationSlug', type: 'text', index: true },
    { name: 'service', type: 'relationship', relationTo: 'services', index: true },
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
    { name: 'minVerifiedPriceINR', type: 'number' },
    { name: 'contentHash', type: 'text', index: true },
    { name: 'lastQualityCheckAt', type: 'date' },
    { name: 'removalReason', type: 'text' },
  ],
} as const;

export default PublishedPages;
