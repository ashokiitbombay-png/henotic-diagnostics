/**
 * Seed / sync Payload CMS with the 5 Phase-4 upgraded generic authority silos:
 *   - 5 category hubs        -> collection `specialty-silo-categories` (matched by `slug`)
 *   - 79 clinical services   -> collection `specialty-silo-services` (matched by `slug`)
 *   - 5 comparison guides    -> collection `specialty-silo-guides` (matched by `slug`)
 *
 * SAFE BY DEFAULT: runs as a dry run. Pass `--apply` to write to Payload.
 *
 * Usage:
 *   npx tsx scripts/payload-seed-generic-silos.ts --dry-run
 *   npx tsx --env-file=.env.local scripts/payload-seed-generic-silos.ts --apply
 */
import {
  GENERIC_SILO_CATEGORIES,
  GENERIC_SILO_SERVICES,
  STATIC_GENERIC_SILO_GUIDES,
} from '../src/config/generic-silos';

const APPLY = process.argv.includes('--apply');
const BASE = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '') || '';
const API_KEY = process.env.PAYLOAD_API_KEY;

const headers: Record<string, string> = {
  'Content-Type': 'application/json',
  'X-Skip-Revalidate': '1',
};
if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

const rows = (items: string[]) => items.map((text) => ({ text }));

async function api<T>(method: string, reqPath: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE}${reqPath}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${reqPath} -> ${res.status} ${await res.text()}`);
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
  const categories = Object.values(GENERIC_SILO_CATEGORIES);
  console.log(`Payload: ${BASE || '(dry-run offline)'}  mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);

  console.log(`\n▸ specialty-silo-categories (${categories.length})`);
  for (const cat of categories) {
    await upsert('specialty-silo-categories', 'slug', cat.slug, {
      slug: cat.slug,
      eyebrow: cat.eyebrow,
      h1: cat.h1,
      metaTitle: cat.metaTitle,
      metaDescription: cat.metaDescription,
      quickAnswer: cat.quickAnswer,
      heroGradientClass: cat.heroGradientClass,
      accentBadgeClass: cat.accentBadgeClass,
      clinicalReviewer: cat.clinicalReviewer,
      accreditationBadges: rows(cat.accreditationBadges),
      modalityComparisonTitle: cat.modalityComparisonTitle,
      modalityComparisonHeaders: rows([...cat.modalityComparisonHeaders]),
      modalityComparisonRows: cat.modalityComparisonRows,
      prepProtocolCards: cat.prepProtocolCards,
      reportTatSummary: cat.reportTatSummary,
      collectionMode: cat.collectionMode,
      guideSlug: cat.guideSlug,
      guideTitle: cat.guideTitle,
      guideCtaSummary: cat.guideCtaSummary,
      featuredSlugs: rows(cat.featuredSlugs),
      faqs: cat.faqs,
      isActive: true,
    });
  }

  console.log(`\n▸ specialty-silo-services (${GENERIC_SILO_SERVICES.length})`);
  for (const [idx, svc] of GENERIC_SILO_SERVICES.entries()) {
    await upsert('specialty-silo-services', 'slug', svc.slug, {
      slug: svc.slug,
      category: svc.category,
      displayName: svc.displayName,
      metaTitle: svc.metaTitle,
      metaDescription: svc.metaDescription,
      h1: svc.h1,
      tagline: svc.tagline,
      quickAnswer: svc.quickAnswer,
      clinicalIndications: rows(svc.clinicalIndications),
      preparationSteps: rows(svc.preparationSteps),
      sampleOrModality: svc.sampleOrModality,
      reportTat: svc.reportTat,
      clinicalNote: svc.clinicalNote,
      snomedOrLoincCode: svc.snomedOrLoincCode,
      faqs: svc.faqs,
      sortOrder: (idx + 1) * 10,
      isActive: true,
    });
  }

  console.log(`\n▸ specialty-silo-guides (${STATIC_GENERIC_SILO_GUIDES.length})`);
  for (const guide of STATIC_GENERIC_SILO_GUIDES) {
    await upsert('specialty-silo-guides', 'slug', guide.slug, {
      slug: guide.slug,
      categorySlug: guide.categorySlug,
      categoryTitle: guide.categoryTitle,
      keyword: guide.keyword,
      eyebrow: guide.eyebrow,
      metaTitle: guide.metaTitle,
      metaDescription: guide.metaDescription,
      h1: guide.h1,
      heroSubtitle: guide.heroSubtitle,
      heroImage: guide.heroImage,
      heroImageAlt: guide.heroImageAlt,
      quickAnswer: guide.quickAnswer,
      comparisonHeaders: rows([...guide.comparisonHeaders]),
      comparisonRows: guide.comparisonRows,
      decisionCards: guide.decisionCards.map((d) => ({
        cardId: d.id,
        badge: d.badge,
        title: d.title,
        recommended: d.recommended,
        reason: d.reason,
        href: d.href,
        ctaLabel: d.ctaLabel,
      })),
      sections: guide.sections,
      faqs: guide.faqs,
      relatedServiceLinks: guide.relatedServiceLinks,
      isActive: true,
    });
  }

  const total =
    categories.length + GENERIC_SILO_SERVICES.length + STATIC_GENERIC_SILO_GUIDES.length;
  console.log(
    `\n✅ Generic silos seed ${APPLY ? 'complete' : 'dry-run clean'}: ${categories.length} categories + ${GENERIC_SILO_SERVICES.length} services + ${STATIC_GENERIC_SILO_GUIDES.length} guides = ${total} records.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
