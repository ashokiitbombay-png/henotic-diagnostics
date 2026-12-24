import type { CollectionConfig } from 'payload';
import { createCollectionRevalidateHook } from '../hooks/revalidateWebhook';
import { textArrayField } from './shared';

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'city', 'pincode', 'region', 'isIndexable', 'isActive'],
    group: 'Geographic Directory',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('locations')] },
  defaultSort: 'name',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'city', type: 'text', required: true, index: true },
    { name: 'region', type: 'text', required: true, index: true },
    { name: 'regionName', type: 'text' },
    { name: 'macroRegionSlug', type: 'text', index: true },
    { name: 'pincode', type: 'text', required: true, index: true },
    { name: 'latitude', type: 'number' },
    { name: 'longitude', type: 'number' },
    {
      name: 'coordinates',
      type: 'group',
      fields: [
        { name: 'latitude', type: 'number' },
        { name: 'longitude', type: 'number' },
      ],
    },
    { name: 'formattedAddress', type: 'text' },
    { name: 'section', type: 'text' },
    { name: 'serviceTier', type: 'text' },
    { name: 'hasHomeCollection', type: 'checkbox', defaultValue: true },
    { name: 'homeCollectionTurnaround', type: 'text' },
    { name: 'sameDayReportDelivery', type: 'checkbox', defaultValue: true },
    { name: 'nearestPartnerHub', type: 'text' },
    { name: 'nearestHubName', type: 'text' },
    { name: 'distanceToNearestHubKm', type: 'number' },
    { name: 'distanceToFlagshipKm', type: 'number' },
    { name: 'coldChainEta', type: 'text' },
    { name: 'corridorSummary', type: 'textarea' },
    { name: 'doorwayScore', type: 'number' },
    { name: 'isIndexable', type: 'checkbox', defaultValue: true },
    textArrayField('microNeighborhoods'),
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
        { name: 'keywords', type: 'text' },
      ],
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};
