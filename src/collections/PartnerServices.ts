export const PartnerServices = {
  slug: 'partner-services',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['partner', 'service', 'priceINR', 'turnaroundTimeText', 'verifiedAt', 'isActive'],
    group: 'Fulfillment Network',
  },
  access: { read: () => true },
  fields: [
    { name: 'partner', type: 'relationship', relationTo: 'partners', required: true, index: true },
    { name: 'service', type: 'relationship', relationTo: 'services', required: true, index: true },
    { name: 'priceINR', type: 'number', required: true },
    { name: 'contrastAddonINR', type: 'number' },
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
} as const;

export default PartnerServices;
