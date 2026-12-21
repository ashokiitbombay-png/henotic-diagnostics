/**
 * Shared Payload CMS `afterChange` webhook helper to trigger On-Demand ISR
 * inside the Next.js App Router (`/api/revalidate`).
 */
async function triggerNextRevalidate(payload: Record<string, unknown>): Promise<void> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '');
  const secret = process.env.REVALIDATION_SECRET;
  if (!siteUrl || !secret) return;
  try {
    await fetch(`${siteUrl}/api/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, ...payload }),
    });
  } catch (err) {
    console.warn('[Payload afterChange] Revalidate webhook failed:', err);
  }
}

export const GeneticServices = {
  slug: 'genetic-services',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'startingPriceInr', 'lastReviewed', 'isActive'],
    group: 'Genetic Testing Silo',
  },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: {
    afterChange: [
      async ({ doc }: { doc: { slug?: string } }) => {
        if (doc?.slug) {
          await triggerNextRevalidate({ geneticTestSlug: doc.slug });
        }
      },
    ],
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'keyword', type: 'text', required: true },
    { name: 'shortLabel', type: 'text' },
    { name: 'metaTitle', type: 'text', maxLength: 70 },
    { name: 'metaDescription', type: 'textarea', maxLength: 180 },
    { name: 'eyebrow', type: 'text' },
    { name: 'h1', type: 'text' },
    { name: 'heroSubtitle', type: 'textarea' },
    { name: 'intro', type: 'textarea' },
    { name: 'quickAnswer', type: 'textarea' },
    { name: 'startingPriceInr', type: 'number' },
    { name: 'heroImageUrl', type: 'text' },
    { name: 'cutoutImageUrl', type: 'text' },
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
    {
      name: 'relatedReviewers',
      type: 'relationship',
      relationTo: 'medical-reviewers',
      hasMany: true,
    },
    { name: 'lastReviewed', type: 'date', admin: { position: 'sidebar' } },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
} as const;

export default GeneticServices;
