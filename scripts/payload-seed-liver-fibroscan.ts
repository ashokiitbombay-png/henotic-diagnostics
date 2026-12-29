/**
 * Seed / sync Payload CMS with the Liver & FibroScan® 5-level nested silo content.
 *
 * Upserts:
 *   - 107 verified Liver & FibroScan® protocols -> collection `liver-fibroscan-panels` (matched by `code`)
 *   - 11 pillar pages (L2.5 sub-hub + 10 L3)    -> collection `liver-fibroscan-pages` (matched by `slug`)
 *   - Trust, leadership, gallery & reviews      -> global `liver-fibroscan-trust`
 *
 * SAFE BY DEFAULT: runs as a dry run. Pass `--apply` to write to Payload.
 *
 * Usage:
 *   npx tsx scripts/payload-seed-liver-fibroscan.ts --dry-run
 *   npx tsx --env-file=.env.local scripts/payload-seed-liver-fibroscan.ts --apply
 */
import {
  LIVER_FIBROSCAN_CATALOG,
  LIVER_FIBROSIS_SUBHUB_CONTENT,
  STATIC_LIVER_FIBROSCAN_PAGES,
  STATIC_LIVER_TRUST_CONTENT,
  toAbsoluteLiverImageUrl,
} from '../src/config/liver-fibroscan';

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

  console.log(`\n▸ liver-fibroscan-panels (${LIVER_FIBROSCAN_CATALOG.length})`);
  for (const [i, item] of LIVER_FIBROSCAN_CATALOG.entries()) {
    const code = `LF-${String(item.srNo ?? i + 1).padStart(3, '0')}`;
    await upsert('liver-fibroscan-panels', 'code', code, {
      code,
      slug: item.slug,
      shortLabel: item.shortLabel,
      badgeNumber: String(item.srNo ?? i + 1),
      topPillLabel: `${item.category} · ${item.modality}`,
      title: item.name,
      subtitle: item.description,
      shortTag: item.searchTerms || item.modality,
      category: item.category,
      modality: item.modality,
      fastingWindow: item.fastingWindow,
      scanWindow: item.scanWindow,
      reportTat: item.reportTat,
      pricing: {
        mrp: item.mrp,
        sellingPrice: item.price,
        currency: 'INR',
      },
      popular: Boolean(item.featured),
      sortOrder: (item.srNo ?? i + 1) * 10,
      isActive: true,
    });
  }

  const allPages = [LIVER_FIBROSIS_SUBHUB_CONTENT, ...STATIC_LIVER_FIBROSCAN_PAGES];
  console.log(`\n▸ liver-fibroscan-pages (${allPages.length})`);
  for (const page of allPages) {
    await upsert('liver-fibroscan-pages', 'slug', page.slug, {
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
        url: toAbsoluteLiverImageUrl(page.primaryImage.url),
        alt: page.primaryImage.alt,
        caption: page.primaryImage.caption,
        width: page.primaryImage.width,
        height: page.primaryImage.height,
      },
      whoShouldBook: rows(page.whoShouldBook),
      sections: page.sections.map((s) => ({ heading: s.heading, body: s.body })),
      faqs: page.faqs.map((f) => ({ question: f.question, answer: f.answer })),
      relatedSlugs: rows(page.relatedSlugs),
      lastReviewed: page.lastReviewed,
      isActive: true,
    });
  }

  console.log('\n▸ global liver-fibroscan-trust');
  const t = STATIC_LIVER_TRUST_CONTENT;
  const parsedRating = Number.parseFloat(t.googleRating.ratingValue);
  const parsedReviews = Number.parseInt(t.googleRating.reviewCount.replace(/\D+/g, ''), 10);
  if (!APPLY) {
    console.log('  [dry-run] POST /api/globals/liver-fibroscan-trust');
  } else {
    await api('POST', '/api/globals/liver-fibroscan-trust', {
      googleRating: {
        rating: Number.isFinite(parsedRating) ? parsedRating : 4.9,
        reviewCount: Number.isFinite(parsedReviews) ? parsedReviews : 1100,
      },
      infrastructure: t.facilityGallery.map((item) => ({
        title: item.title,
        subtitle: item.subtitle,
        imageUrl: toAbsoluteLiverImageUrl(item.image),
        tag: item.tag,
      })),
      doctors: t.leaders.map((d) => ({
        name: d.name,
        roleTitle: d.role,
        degrees: d.degrees,
        registration: d.registration,
        bio: d.bio,
        focus: rows(d.focus),
        imageUrl: toAbsoluteLiverImageUrl(d.image),
      })),
      certificates: t.certificates.map((c) => ({
        certId: c.id,
        name: c.name,
        authority: c.authority,
        logoUrl: toAbsoluteLiverImageUrl(c.logo),
        certImageUrl: toAbsoluteLiverImageUrl(c.certImage),
        desc: c.desc,
      })),
      awards: t.awards.map((a) => ({
        awardId: a.id,
        title: a.title,
        category: a.category,
        year: a.year,
        organization: a.organization,
        description: a.description,
        badgeLabel: a.badgeLabel,
        imageUrl: toAbsoluteLiverImageUrl(a.image),
      })),
      testimonials: t.testimonials.map((r) => ({
        name: r.name,
        service: r.service,
        quote: r.quote,
        rating: 5,
        imageUrl: toAbsoluteLiverImageUrl(r.image),
      })),
    });
    console.log('  ✔ updated global liver-fibroscan-trust');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
