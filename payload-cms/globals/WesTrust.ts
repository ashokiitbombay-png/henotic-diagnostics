export const WesTrust = {
  slug: 'wes-trust',
  admin: {
    group: 'Genetic Testing (WES)',
  },
  access: { read: () => true },
  fields: [
    {
      name: 'googleRating',
      type: 'group',
      fields: [
        { name: 'rating', type: 'number' },
        { name: 'reviewCount', type: 'number' },
        { name: 'profileUrl', type: 'text' },
        { name: 'mapsUrl', type: 'text' },
      ],
    },
    {
      name: 'infrastructure',
      type: 'array',
      fields: [
        { name: 'step', type: 'text' },
        { name: 'phaseId', type: 'text' },
        { name: 'phaseLabel', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', type: 'textarea' },
        { name: 'tag', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageUrl', type: 'text' },
      ],
    },
    {
      name: 'doctors',
      type: 'array',
      fields: [
        { name: 'doctorId', type: 'text' },
        { name: 'name', type: 'text', required: true },
        { name: 'roleTitle', type: 'text' },
        { name: 'degrees', type: 'text' },
        { name: 'registration', type: 'text' },
        { name: 'location', type: 'text' },
        { name: 'experienceBadge', type: 'text' },
        { name: 'quote', type: 'textarea' },
        { name: 'bio', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageUrl', type: 'text' },
        {
          name: 'highlights',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
        { name: 'focus', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
    {
      name: 'certificates',
      type: 'array',
      fields: [
        { name: 'certId', type: 'text' },
        { name: 'name', type: 'text', required: true },
        { name: 'authority', type: 'text' },
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'logoUrl', type: 'text' },
        { name: 'certImage', type: 'upload', relationTo: 'media' },
        { name: 'certImageUrl', type: 'text' },
        { name: 'desc', type: 'textarea' },
      ],
    },
    {
      name: 'awards',
      type: 'array',
      fields: [
        { name: 'awardId', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'category', type: 'text' },
        { name: 'year', type: 'text' },
        { name: 'organization', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageUrl', type: 'text' },
        { name: 'badgeLabel', type: 'text' },
        { name: 'accentGlow', type: 'text' },
      ],
    },
    {
      name: 'testimonials',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'service', type: 'text' },
        { name: 'quote', type: 'textarea', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageUrl', type: 'text' },
        { name: 'rating', type: 'number', defaultValue: 5 },
      ],
    },
  ],
} as const;

export default WesTrust;
