import type { CollectionSlug, Field } from 'payload';

export const textArrayField = (name: string): Field => ({
  name,
  type: 'array',
  fields: [{ name: 'text', type: 'text', required: true }],
});

export function buildPanelFields(extraFields: Field[] = []): Field[] {
  return [
    { name: 'code', type: 'text', required: true, unique: true, index: true },
    { name: 'badgeNumber', type: 'text' },
    { name: 'topPillLabel', type: 'text' },
    { name: 'title', type: 'text', required: true },
    { name: 'subtitle', type: 'textarea' },
    { name: 'shortTag', type: 'text' },
    textArrayField('tags'),
    { name: 'testsCountNumber', type: 'text' },
    { name: 'testsCountUnit', type: 'text' },
    { name: 'totalTestsLabel', type: 'text' },
    { name: 'totalTestsCount', type: 'text' },
    { name: 'tat', type: 'text' },
    ...extraFields,
    { name: 'ribbonText', type: 'text' },
    textArrayField('colHeaders'),
    {
      name: 'pricing',
      type: 'group',
      fields: [
        { name: 'mrp', type: 'number', required: true },
        { name: 'sellingPrice', type: 'number', required: true },
        { name: 'currency', type: 'text', defaultValue: 'INR' },
      ],
    },
    { name: 'discountLabel', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'imageUrl', type: 'text' },
    { name: 'imageAlt', type: 'text' },
    { name: 'imageWidth', type: 'number' },
    { name: 'imageHeight', type: 'number' },
    {
      name: 'theme',
      type: 'group',
      fields: [
        { name: 'archBg', type: 'text' },
        { name: 'accentBorder', type: 'text' },
        { name: 'badgeBg', type: 'text' },
        { name: 'gradientBottom', type: 'text' },
        { name: 'pillColor', type: 'text' },
        { name: 'glow', type: 'text' },
        { name: 'lineColor', type: 'text' },
        { name: 'gradientBelowImage', type: 'text' },
        { name: 'cardHeaderTint', type: 'text' },
        { name: 'ctaGradient', type: 'text' },
        { name: 'textAccent', type: 'text' },
      ],
    },
    { name: 'popular', type: 'checkbox', defaultValue: false },
    {
      name: 'parameters',
      type: 'array',
      fields: [
        { name: 'param', type: 'text', required: true },
        { name: 'detail', type: 'text', required: true },
      ],
    },
    { name: 'sortOrder', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ];
}

export function buildAuthorityPageFields(
  panelRelation: CollectionSlug,
  extraFields: Field[] = [],
): Field[] {
  return [
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'keyword', type: 'text' },
    { name: 'shortLabel', type: 'text' },
    textArrayField('secondaryKeywords'),
    { name: 'metaTitle', type: 'text' },
    { name: 'metaDescription', type: 'textarea' },
    { name: 'eyebrow', type: 'text' },
    ...extraFields,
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
    {
      name: 'featuredPanels',
      type: 'relationship',
      relationTo: panelRelation,
      hasMany: true,
    },
    textArrayField('featuredPanelCodes'),
    textArrayField('whoShouldBook'),
    {
      name: 'sections',
      type: 'array',
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    textArrayField('preparation'),
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    textArrayField('relatedSlugs'),
    { name: 'lastReviewed', type: 'text', admin: { position: 'sidebar' } },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ];
}

export function buildTrustGlobalFields(includeInfraSteps = false): Field[] {
  const imageFields: Field[] = [
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'imageUrl', type: 'text' },
  ];

  const infraFields: Field[] = includeInfraSteps
    ? [
        { name: 'step', type: 'text' },
        { name: 'phaseId', type: 'text' },
        { name: 'phaseLabel', type: 'text' },
      ]
    : [];

  return [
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
        ...infraFields,
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', type: 'textarea' },
        { name: 'tag', type: 'text' },
        ...imageFields,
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
        {
          name: 'highlights',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
        textArrayField('focus'),
        ...imageFields,
      ],
    },
    {
      name: 'certificates',
      type: 'array',
      fields: [
        { name: 'certId', type: 'text' },
        { name: 'name', type: 'text', required: true },
        { name: 'authority', type: 'text' },
        { name: 'desc', type: 'textarea' },
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'logoUrl', type: 'text' },
        { name: 'certImage', type: 'upload', relationTo: 'media' },
        { name: 'certImageUrl', type: 'text' },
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
        { name: 'badgeLabel', type: 'text' },
        { name: 'accentGlow', type: 'text' },
        ...imageFields,
      ],
    },
    {
      name: 'testimonials',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'service', type: 'text' },
        { name: 'quote', type: 'textarea', required: true },
        { name: 'rating', type: 'number', defaultValue: 5 },
        ...imageFields,
      ],
    },
  ];
}
