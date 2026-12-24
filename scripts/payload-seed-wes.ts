/**
 * Seed / sync Payload CMS & PostgreSQL with Whole Exome Sequencing (WES) authority content
 * and all 9 macro-regions + 350 Maharashtra localities.
 *
 * SAFE BY DEFAULT: runs as a dry run.
 * Usage:
 *   npx tsx --env-file=.env.local scripts/payload-seed-wes.ts           # dry run summary
 *   npx tsx --env-file=.env.local scripts/payload-seed-wes.ts --sql     # print idempotent PostgreSQL DDL/DML
 *   npx tsx --env-file=.env.local scripts/payload-seed-wes.ts --apply   # upsert into Payload CMS API
 */
import { STATIC_WES_TRUST_CONTENT } from '../src/config/wes-test';
import { buildWesSeedBundle, generateWesPostgresSql } from '../src/lib/seeds/seed-wes-350-locations';

const APPLY = process.argv.includes('--apply');
const EMIT_SQL = process.argv.includes('--sql');
const BASE = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '');
const API_KEY = process.env.PAYLOAD_API_KEY;

async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  if (!BASE) throw new Error('PAYLOAD_CMS_URL is not set.');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Skip-Revalidate': '1',
  };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${await res.text()}`);
  return (await res.json()) as T;
}

async function upsert(collection: string, field: string, value: string, data: Record<string, unknown>) {
  if (!APPLY) return;
  const found = await api<{ docs: Array<{ id: string }> }>(
    'GET',
    `/api/${collection}?where[${encodeURIComponent(field)}][equals]=${encodeURIComponent(value)}&limit=1&depth=0`,
  );
  if (found.docs[0]?.id) {
    await api('PATCH', `/api/${collection}/${found.docs[0].id}`, data);
  } else {
    await api('POST', `/api/${collection}`, data);
  }
}

async function main() {
  if (EMIT_SQL) {
    console.log(generateWesPostgresSql());
    return;
  }

  const bundle = buildWesSeedBundle();
  console.log(
    `WES Seed Bundle: panels=${bundle.panels.length}, pillars=${bundle.pillars.length}, regions=${bundle.regions.length}, locations=${bundle.locations.length}, centers=${bundle.diagnosticCenters.length}, reviewers=${bundle.medicalReviewers.length}, redirects=${bundle.slugRedirects.length}`,
  );
  console.log(`Indexable locations: ${bundle.locations.filter((l) => l.isIndexable).length}/${bundle.locations.length}`);

  if (!APPLY) {
    console.log('Dry run complete. Re-run with --apply (requires PAYLOAD_CMS_URL) or --sql for PostgreSQL output.');
    return;
  }

  if (!BASE) {
    console.error('✖ PAYLOAD_CMS_URL is not set. Aborting --apply.');
    process.exit(1);
  }

  for (const p of bundle.panels) {
    await upsert('wes-panels', 'code', String(p.code), p);
  }
  for (const page of bundle.pillars) {
    await upsert('wes-pages', 'slug', String(page.slug), page);
  }
  for (const r of bundle.regions) {
    await upsert('regions', 'slug', String(r.slug), r);
  }
  for (const loc of bundle.locations) {
    await upsert('locations', 'slug', String(loc.slug), loc);
  }

  const t = STATIC_WES_TRUST_CONTENT;
  await api('POST', '/api/globals/wes-trust', {
    googleRating: t.googleRating,
    infrastructure: t.infrastructure.map(({ step, phaseId, phaseLabel, title, subtitle, tag, image }) => ({
      step,
      phaseId,
      phaseLabel,
      title,
      subtitle,
      tag,
      imageUrl: image,
    })),
    doctors: t.doctors.map(
      ({ id, name, roleTitle, degrees, registration, location, experienceBadge, quote, bio, highlights, focus, image }) => ({
        doctorId: id,
        name,
        roleTitle,
        degrees,
        registration,
        location,
        experienceBadge,
        quote,
        bio,
        highlights,
        focus: focus.map((text) => ({ text })),
        imageUrl: image,
      }),
    ),
    certificates: t.certificates.map(({ id, logo, certImage, ...rest }) => ({
      ...rest,
      certId: id,
      logoUrl: logo,
      certImageUrl: certImage,
    })),
    awards: t.awards.map(({ id, image, ...rest }) => ({ ...rest, awardId: id, imageUrl: image })),
    testimonials: t.testimonials.map(({ id: _id, image, ...rest }) => ({ ...rest, imageUrl: image })),
  });

  console.log('✔ WES Payload CMS seed complete.');
}

main().catch((err) => {
  console.error('✖ WES Seed failed:', err);
  process.exit(1);
});
