export const MedicalReviewers = {
  slug: 'medical-reviewers',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'roleTitle', 'registration', 'location'],
    group: 'Genetic Testing Silo',
  },
  access: { read: () => true },
  fields: [
    { name: 'doctorId', type: 'text', required: true, unique: true, index: true },
    { name: 'fullName', type: 'text', required: true },
    { name: 'name', type: 'text', required: true },
    { name: 'credentials', type: 'text', required: true },
    { name: 'specialty', type: 'text', required: true },
    { name: 'councilRegistrationNumber', type: 'text', required: true },
    { name: 'profileSlug', type: 'text', unique: true, index: true },
    { name: 'roleTitle', type: 'text', required: true },
    { name: 'degrees', type: 'text', required: true },
    { name: 'registration', type: 'text', required: true },
    { name: 'location', type: 'text' },
    { name: 'experienceBadge', type: 'text' },
    { name: 'quote', type: 'textarea' },
    { name: 'bio', type: 'textarea' },
    { name: 'imageUrl', type: 'text' },
    {
      name: 'focus',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default MedicalReviewers;
