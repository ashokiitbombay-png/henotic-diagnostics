export const WesPages = {
  slug: 'wes-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'metaTitle', 'lastReviewed', 'isActive'],
    group: 'Genetic Testing (WES)',
  },
  access: { read: () => true },
  versions: { drafts: true },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Must match one of the 5 /services/genetic-testing/<slug> WES clinical pillars.' },
    },
    { name: 'keyword', type: 'text' },
    { name: 'shortLabel', type: 'text' },
    { name: 'secondaryKeywords', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    {
      type: 'collapsible',
      label: 'SEO',
      fields: [
        { name: 'metaTitle', type: 'text', maxLength: 70 },
        { name: 'metaDescription', type: 'textarea', maxLength: 180 },
      ],
    },
    {
      type: 'collapsible',
      label: 'Hero',
      fields: [
        { name: 'eyebrow', type: 'text' },
        { name: 'h1', type: 'text' },
        { name: 'heroSubtitle', type: 'textarea' },
        { name: 'intro', type: 'textarea' },
        { name: 'quickAnswer', type: 'textarea' },
        { name: 'cutoutImage', type: 'text' },
        {
          name: 'primaryImage',
          type: 'group',
          fields: [
            { name: 'media', type: 'upload', relationTo: 'media' },
            { name: 'url', type: 'text' },
            { name: 'alt', type: 'text' },
            { name: 'caption', type: 'text' },
            { name: 'width', type: 'number' },
            { name: 'height', type: 'number' },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Panels',
      fields: [
        { name: 'featuredPanels', type: 'relationship', relationTo: 'wes-panels', hasMany: true },
        { name: 'featuredPanelCodes', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
    {
      type: 'collapsible',
      label: 'Authority content',
      fields: [
        { name: 'whoShouldBook', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
        {
          name: 'sections',
          type: 'array',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'body', type: 'textarea', required: true },
          ],
        },
        {
          name: 'faqs',
          type: 'array',
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'textarea', required: true },
          ],
        },
        { name: 'relatedSlugs', type: 'array', maxRows: 8, fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
    { name: 'lastReviewed', type: 'date', admin: { position: 'sidebar' } },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default WesPages;
