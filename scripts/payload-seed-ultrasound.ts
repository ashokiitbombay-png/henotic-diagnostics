/**
 * Seed / sync Payload CMS with the Ultrasound & Sonography 4-level silo content.
 *
 * Upserts:
 *   - 4 featured packages       -> collection `ultrasound-panels` (matched by `code`)
 *   - 9 canonical pillar pages  -> collection `ultrasound-pages`  (matched by `slug`)
 *   - Trust data                -> global `ultrasound-trust`
 *
 * SAFE BY DEFAULT: runs as a dry run. Pass `--apply` to write to Payload.
 *
 * Usage:
 *   npx tsx --env-file=.env.local scripts/payload-seed-ultrasound.ts          # dry run
 *   npx tsx --env-file=.env.local scripts/payload-seed-ultrasound.ts --apply  # write
 */
import {
  FEATURED_SONOGRAPHY_PACKAGES,
  STATIC_ULTRASOUND_PAGES,
  STATIC_ULTRASOUND_TRUST_CONTENT,
} from '../src/config/ultrasound-scan';

const APPLY = process.argv.includes('--apply');
const BASE = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '');
const API_KEY = process.env.PAYLOAD_API_KEY;

if (!BASE) {
  console.error('✖ PAYLOAD_CMS_URL is not set. Aborting.');
  process.exit(1);
}

const headers: Record<string, string> = {
  'Content-Type': 'application/json',
  'X-Skip-Revalidate': '1',
};
if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

const rows = (items: string[]) => items.map((text) => ({ text }));

async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${await res.text()}`);
  return (await res.json()) as T;
}

async function findOne(
  collection: string,
  field: string,
  value: string,
): Promise<{ id: string } | null> {
  const out = await api<{ docs: Array<{ id: string }> }>(
    'GET',
    `/api/${collection}?where[${encodeURIComponent(field)}][equals]=${encodeURIComponent(value)}&limit=1&depth=0`,
  );
  return out.docs[0] ?? null;
}

async function upsert(
  collection: string,
  field: string,
  value: string,
  data: Record<string, unknown>,
): Promise<string | null> {
  const existing = await findOne(collection, field, value);
  if (!APPLY) {
    console.log(`  [dry-run] ${existing ? 'PATCH' : 'POST '} ${collection} ${field}=${value}`);
    return existing?.id ?? null;
  }
  if (existing) {
    await api('PATCH', `/api/${collection}/${existing.id}`, data);
    console.log(`  ✔ updated ${collection} ${field}=${value}`);
    return existing.id;
  }
  const created = await api<{ doc: { id: string } }>('POST', `/api/${collection}`, data);
  console.log(`  ✔ created ${collection} ${field}=${value}`);
  return created.doc.id;
}

async function main() {
  console.log(`Payload: ${BASE}  mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);

  console.log('\n▸ ultrasound-panels');
  for (const [i, p] of FEATURED_SONOGRAPHY_PACKAGES.entries()) {
    await upsert('ultrasound-panels', 'code', p.code, {
      code: p.code,
      badgeNumber: String(p.badgeNumber),
      topPillLabel: p.topPillLabel,
      title: p.title,
      subtitle: p.subtitle,
      tags: rows(p.tags),
      tat: p.tat,
      scanType: 'Diagnostic Ultrasound',
      recommendedFor: p.prep,
      pricing: { mrp: p.mrpNumeric, sellingPrice: p.offerPrice, currency: 'INR' },
      discountLabel: p.discountBadge,
      imageUrl: p.imageUrl,
      imageAlt: p.imageAlt,
      popular: Boolean(p.popular),
      parameters: p.highlights.map((detail, idx) => ({ param: `Check ${idx + 1}`, detail })),
      sortOrder: (i + 1) * 10,
      isActive: true,
    });
  }

  console.log('\n▸ ultrasound-pages');
  for (const page of STATIC_ULTRASOUND_PAGES) {
    await upsert('ultrasound-pages', 'slug', page.slug, {
      slug: page.slug,
      keyword: page.keyword,
      secondaryKeywords: rows(page.secondaryKeywords),
      metaTitle: page.metaTitle,
      metaDescription: page.metaDescription,
      h1: page.h1,
      heroSubtitle: page.heroSubtitle,
      eyebrow: page.eyebrow,
      intro: page.intro,
      quickAnswer: page.quickAnswer,
      primaryImage: {
        url: page.primaryImage.url,
        alt: page.primaryImage.alt,
        caption: page.primaryImage.caption,
        width: page.primaryImage.width,
        height: page.primaryImage.height,
      },
      featuredPanelCodes: rows(page.featuredPackageCodes),
      whoShouldBook: rows(page.whoShouldBook),
      sections: page.sections,
      faqs: page.faqs,
      relatedSlugs: rows(page.relatedSlugs),
      lastReviewed: page.lastReviewed,
      isActive: true,
    });
  }

  console.log('\n▸ global ultrasound-trust');
  const t = STATIC_ULTRASOUND_TRUST_CONTENT;
  if (!APPLY) {
    console.log('  [dry-run] POST /api/globals/ultrasound-trust');
  } else {
    await api('POST', '/api/globals/ultrasound-trust', {
      googleRating: t.googleRating,
      infrastructure: t.infrastructure.map((i) => ({
        title: i.title,
        subtitle: i.subtitle,
        imageUrl: i.image,
        tag: i.tag,
      })),
      doctors: t.doctors.map((d) => ({
        name: d.name,
        degrees: d.degrees,
        registration: d.registration,
        bio: d.bio,
        focus: rows(d.focus),
        imageUrl: d.image,
      })),
      certificates: t.certificates.map((c) => ({
        certId: c.id,
        name: c.name,
        authority: c.authority,
        logoUrl: c.logo,
        certImageUrl: c.certImage,
        desc: c.desc,
      })),
      awards: t.awards.map((a) => ({
        awardId: a.id,
        title: a.title,
        category: a.category,
        year: a.year,
        organization: a.organization,
        description: a.description,
        imageUrl: a.image,
        badgeLabel: a.badgeLabel,
        accentGlow: a.accentGlow,
      })),
      testimonials: t.testimonials.map((item) => ({
        name: item.name,
        service: item.service,
        quote: item.quote,
        imageUrl: item.image,
        rating: item.rating,
      })),
    });
    console.log('  ✔ updated global ultrasound-trust');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
