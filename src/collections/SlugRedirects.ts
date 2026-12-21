export const SlugRedirects = {
  slug: 'slug-redirects',
  admin: {
    useAsTitle: 'source',
    defaultColumns: ['source', 'destination', 'statusCode', 'isActive'],
    group: 'Genetic Testing Silo',
  },
  access: { read: () => true },
  fields: [
    { name: 'source', type: 'text', required: true, unique: true, index: true },
    { name: 'destination', type: 'text', required: true },
    { name: 'statusCode', type: 'number', defaultValue: 301, required: true },
    { name: 'reason', type: 'text' },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default SlugRedirects;
