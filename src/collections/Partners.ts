export const Partners = {
  slug: 'partners',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'localityName', 'pinCode', 'collectionCapabilities', 'isActive'],
    group: 'Fulfillment Network',
  },
  access: { read: () => true },
  defaultSort: 'name',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'streetAddress', type: 'textarea', required: true },
    { name: 'localityName', type: 'text', index: true },
    { name: 'pinCode', type: 'text', required: true, index: true },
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
        {
          name: 'petTracerCapabilities',
          type: 'array',
          fields: [{ name: 'tracer', type: 'text', required: true }],
        },
      ],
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
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default Partners;
