async function triggerLocationRevalidate(slug: string): Promise<void> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '');
  const secret = process.env.REVALIDATION_SECRET;
  if (!siteUrl || !secret) return;
  try {
    await fetch(`${siteUrl}/api/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret,
        geneticTestSlug: 'whole-exome-sequencing',
        locationSlug: slug,
      }),
    });
  } catch (err) {
    console.warn('[Locations afterChange] Revalidate webhook failed:', err);
  }
}

export const Locations = {
  slug: 'locations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'pincode', 'macroRegionSlug', 'doorwayScore', 'isIndexable'],
    group: 'Genetic Testing Silo',
  },
  access: { read: () => true },
  versions: { drafts: true },
  defaultSort: 'name',
  hooks: {
    afterChange: [
      async ({ doc }: { doc: { slug?: string } }) => {
        if (doc?.slug) await triggerLocationRevalidate(doc.slug);
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'city', type: 'text', required: true, index: true },
    { name: 'region', type: 'text', required: true, index: true },
    { name: 'macroRegionSlug', type: 'text', required: true, index: true },
    { name: 'parentLocality', type: 'relationship', relationTo: 'locations' },
    { name: 'pincode', type: 'text', required: true, index: true },
    {
      name: 'pinCodes',
      type: 'array',
      required: true,
      fields: [{ name: 'pinCode', type: 'text', required: true }],
    },
    {
      name: 'coordinates',
      type: 'group',
      fields: [
        { name: 'lat', type: 'number', required: true },
        { name: 'lng', type: 'number', required: true },
      ],
    },
    { name: 'latitude', type: 'number', required: true },
    { name: 'longitude', type: 'number', required: true },
    { name: 'nearestHubName', type: 'text' },
    { name: 'distanceToNearestHubKm', type: 'number' },
    { name: 'distanceToFlagshipKm', type: 'number' },
    { name: 'coldChainEta', type: 'text' },
    { name: 'corridorSummary', type: 'textarea' },
    { name: 'serviceTier', type: 'text' },
    { name: 'doorwayScore', type: 'number', defaultValue: 0, index: true },
    { name: 'isIndexable', type: 'checkbox', defaultValue: true, index: true },
    { name: 'hasHomeCollection', type: 'checkbox', defaultValue: true },
    {
      name: 'microNeighborhoods',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default Locations;
