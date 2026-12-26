export const Categories = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'templateType', 'isSilo', 'isActive'],
    group: 'pSEO Silo Engine',
  },
  access: { read: () => true },
  defaultSort: 'sortOrder',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'title', type: 'text' },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'shortTitle', type: 'text' },
    {
      name: 'templateType',
      type: 'select',
      required: true,
      defaultValue: 'radiology_imaging',
      options: [
        { label: 'Genetics & Genomics', value: 'genetics' },
        { label: 'Pathology & Allergy', value: 'pathology_allergy' },
        { label: 'Radiology & Imaging', value: 'radiology_imaging' },
        { label: 'Nuclear Medicine & PET-CT', value: 'nuclear_pet_ct' },
      ],
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    { name: 'isSilo', type: 'checkbox', defaultValue: false },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default Categories;
