export const DiagnosticCenters = {
  slug: 'diagnostic-centers',
  admin: {
    useAsTitle: 'partnerName',
    defaultColumns: ['partnerName', 'locality', 'pincode', 'regionGroup', 'isFlagship'],
    group: 'Genetic Testing Silo',
  },
  access: { read: () => true },
  defaultSort: 'partnerName',
  fields: [
    { name: 'masterId', type: 'number', required: true, unique: true, index: true },
    { name: 'partnerName', type: 'text', required: true },
    { name: 'locality', type: 'text', required: true },
    { name: 'address', type: 'textarea', required: true },
    { name: 'pincode', type: 'text', required: true, index: true },
    { name: 'regionGroup', type: 'text', required: true, index: true },
    { name: 'tier', type: 'text' },
    { name: 'latitude', type: 'number' },
    { name: 'longitude', type: 'number' },
    { name: 'isFlagship', type: 'checkbox', defaultValue: false },
    { name: 'mapsUrl', type: 'text' },
    {
      name: 'modalities',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default DiagnosticCenters;
