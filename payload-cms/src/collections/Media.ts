import type { CollectionConfig } from 'payload';

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'System & Access',
  },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: process.env.PAYLOAD_MEDIA_DIR || 'media',
  },
  fields: [{ name: 'alt', type: 'text' }],
};
