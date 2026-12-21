async function triggerRegionRevalidate(slug: string): Promise<void> {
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
    console.warn('[Regions afterChange] Revalidate webhook failed:', err);
  }
}

export const Regions = {
  slug: 'regions',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'primaryLegacyRegion', 'coldChainEta', 'isActive'],
    group: 'Genetic Testing Silo',
  },
  access: { read: () => true },
  defaultSort: 'name',
  hooks: {
    afterChange: [
      async ({ doc }: { doc: { slug?: string } }) => {
        if (doc?.slug) await triggerRegionRevalidate(doc.slug);
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'primaryLegacyRegion', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'dispatchHubName', type: 'text' },
    { name: 'dispatchHubLocality', type: 'text' },
    { name: 'dispatchHubPincode', type: 'text' },
    { name: 'coldChainEta', type: 'text' },
    { name: 'corridorSummary', type: 'textarea' },
    { name: 'isComposite', type: 'checkbox', defaultValue: false },
    { name: 'isSitemapShard', type: 'checkbox', defaultValue: true },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default Regions;
