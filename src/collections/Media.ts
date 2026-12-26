export const Media = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'aspectRatio', 'consented', 'anonymized'],
    group: 'Editorial & Assets',
    description: 'Public consented and fully anonymized clinical/facility images (1:1, 4:3, 16:9 WebP/AVIF).',
  },
  access: { read: () => true },
  upload: {
    mimeTypes: ['image/webp', 'image/avif'],
    imageSizes: [
      { name: 'square', width: 1200, height: 1200, position: 'centre' },
      { name: 'fourByThree', width: 1200, height: 900, position: 'centre' },
      { name: 'sixteenByNine', width: 1200, height: 675, position: 'centre' },
    ],
  },
  fields: [
    { name: 'alt', type: 'text', required: true },
    { name: 'caption', type: 'text' },
    {
      name: 'aspectRatio',
      type: 'select',
      required: true,
      defaultValue: '16:9',
      options: [
        { label: '1:1 (Square)', value: '1:1' },
        { label: '4:3 (Standard)', value: '4:3' },
        { label: '16:9 (Wide)', value: '16:9' },
      ],
    },
    { name: 'consented', type: 'checkbox', required: true, defaultValue: true },
    { name: 'anonymized', type: 'checkbox', required: true, defaultValue: true },
    { name: 'cdnUrl', type: 'text' },
  ],
} as const;

export default Media;
