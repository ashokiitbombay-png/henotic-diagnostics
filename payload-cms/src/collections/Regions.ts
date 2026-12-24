import type { CollectionConfig } from 'payload';
import { createCollectionRevalidateHook } from '../hooks/revalidateWebhook';

export const Regions: CollectionConfig = {
  slug: 'regions',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'dispatchHubPincode', 'isActive'],
    group: 'Geographic Directory',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('regions')] },
  defaultSort: 'name',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'primaryLegacyRegion', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'hubCenterAddress', type: 'text' },
    { name: 'dispatchHubName', type: 'text' },
    { name: 'dispatchHubLocality', type: 'text' },
    { name: 'dispatchHubPincode', type: 'text' },
    { name: 'coldChainEta', type: 'text' },
    { name: 'corridorSummary', type: 'textarea' },
    { name: 'isComposite', type: 'checkbox', defaultValue: false },
    { name: 'isSitemapShard', type: 'checkbox', defaultValue: true },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};
