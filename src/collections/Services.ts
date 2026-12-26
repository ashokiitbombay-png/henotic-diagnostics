export const Services = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'category', 'startingPriceINR', 'isActive'],
    group: 'pSEO Silo Engine',
  },
  access: { read: () => true },
  defaultSort: 'title',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', required: true, index: true },
    {
      name: 'consolidatedSynonyms',
      type: 'array',
      fields: [{ name: 'synonym', type: 'text', required: true }],
    },
    {
      name: 'clinicalIndications',
      type: 'array',
      fields: [{ name: 'indication', type: 'text', required: true }],
    },
    {
      name: 'reviewedPrepProtocol',
      type: 'group',
      fields: [
        { name: 'fastingHours', type: 'number' },
        { name: 'glucoseThresholdMgDl', type: 'number' },
        { name: 'waterMedicationInstructions', type: 'textarea' },
        { name: 'sampleTypeOrPulseSequences', type: 'textarea' },
      ],
    },
    { name: 'snomedCode', type: 'text' },
    { name: 'radlexCode', type: 'text' },
    { name: 'pcpndtNoticeRequired', type: 'checkbox', defaultValue: false },
    { name: 'reviewer', type: 'relationship', relationTo: 'medical-reviewers' },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    { name: 'startingPriceINR', type: 'number' },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default Services;
