export const SlugRedirects = {
  slug: 'slug-redirects',
  admin: {
    useAsTitle: 'source',
    defaultColumns: ['source', 'destination', 'statusCode', 'segments', 'kind', 'isActive'],
    group: 'pSEO Silo Engine',
  },
  access: { read: () => true },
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
} as const;

export default SlugRedirects;
