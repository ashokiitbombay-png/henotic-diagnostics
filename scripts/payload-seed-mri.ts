/**
 * Seed / sync Payload CMS with the MRI Services 4-level silo content.
 *
 * Upserts:
 *   - 92 official MRI examinations -> collection `mri-scans` (matched by `code`)
 *   - 14 canonical pillar pages    -> collection `mri-pages` (matched by `slug`)
 *   - Trust & leadership data      -> global `mri-trust`
 *
 * SAFE BY DEFAULT: runs as a dry run. Pass `--apply` to write to Payload.
 *
 * Usage:
 *   npx tsx scripts/payload-seed-mri.ts --dry-run
 *   npx tsx --env-file=.env.local scripts/payload-seed-mri.ts --apply
 */
import {
  MRI_SCAN_CATALOG,
  STATIC_MRI_PAGES,
  STATIC_MRI_TRUST_CONTENT,
  toAbsoluteMriImageUrl,
} from '../src/config/mri-services';

const APPLY = process.argv.includes('--apply');
const BASE = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '') || '';
const API_KEY = process.env.PAYLOAD_API_KEY;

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
  if (!APPLY) {
    console.log(`  [dry-run] UPSERT ${collection} ${field}=${value}`);
    return null;
  }
  const existing = await findOne(collection, field, value);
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
  if (APPLY && !BASE) {
    console.error('✖ PAYLOAD_CMS_URL is not set. Aborting --apply.');
    process.exit(1);
  }
  console.log(`Payload: ${BASE || '(dry-run offline)'}  mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);

  console.log(`\n▸ mri-scans (${MRI_SCAN_CATALOG.length})`);
  for (const [i, item] of MRI_SCAN_CATALOG.entries()) {
    const code = `MRI-${String(i + 1).padStart(3, '0')}`;
    await upsert('mri-scans', 'code', code, {
      code,
      badgeNumber: String(i + 1),
      topPillLabel: `${item.category} · ${item.protocol}`,
      title: item.name,
      subtitle: item.detail,
      shortTag: item.searchTerms || item.protocol,
      category: item.category,
      protocol: item.protocol,
      pricing: {
        mrp: item.price === 7700 ? 10000 : Math.round(item.price * 1.3),
        sellingPrice: item.price,
        currency: 'INR',
      },
      popular: Boolean(item.featured),
      sortOrder: (i + 1) * 10,
      isActive: true,
    });
  }

  console.log(`\n▸ mri-pages (${STATIC_MRI_PAGES.length})`);
  for (const page of STATIC_MRI_PAGES) {
    await upsert('mri-pages', 'slug', page.slug, {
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
        url: toAbsoluteMriImageUrl(page.primaryImage.url),
        alt: page.primaryImage.alt,
        caption: page.primaryImage.caption,
        width: page.primaryImage.width,
        height: page.primaryImage.height,
      },
      whoShouldBook: rows(page.whoShouldBook),
      sections: page.sections,
      faqs: page.faqs,
      relatedSlugs: rows(page.relatedSlugs),
      lastReviewed: page.lastReviewed,
      isActive: true,
    });
  }

  console.log('\n▸ global mri-trust');
  const t = STATIC_MRI_TRUST_CONTENT;
  if (!APPLY) {
    console.log('  [dry-run] POST /api/globals/mri-trust');
  } else {
    await api('POST', '/api/globals/mri-trust', {
      googleRating: t.googleRating,
      infrastructure: t.facilityGallery.map((i) => ({
        title: i.title,
        subtitle: i.subtitle,
        imageUrl: toAbsoluteMriImageUrl(i.image),
        tag: i.tag,
      })),
      doctors: t.leaders.map((d) => ({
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
      })),
    });
    console.log('  ✔ updated global mri-trust');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
