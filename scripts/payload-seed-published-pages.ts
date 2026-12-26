/**
 * Idempotent MongoDB seeder for the unified `published-pages` collection.
 * Supports `--dry-run` (default-safe count printout with zero DB writes).
 * Live mode requires `MONGODB_URI`.
 */
import { MongoClient } from 'mongodb';
import { listAllPages } from '@/lib/queries/published-pages';
import { getCategorySlugs } from '@/lib/pseo/engine';

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const pages = listAllPages();
  const byCategory: Record<string, number> = {};
  const byLevel: Record<string, number> = {};
  const byStatus: Record<string, number> = {};

  for (const p of pages) {
    byCategory[p.category] = (byCategory[p.category] ?? 0) + 1;
    byLevel[p.level] = (byLevel[p.level] ?? 0) + 1;
    byStatus[p.status] = (byStatus[p.status] ?? 0) + 1;
  }

  console.log(
    JSON.stringify(
      {
        mode: dryRun ? 'dry-run' : 'live',
        categories: getCategorySlugs().length,
        totalPages: pages.length,
        byLevel,
        byStatus,
        byCategory,
      },
      null,
      2,
    ),
  );

  if (dryRun) {
    console.log('[payload-seed-published-pages] Dry run complete — no database writes performed.');
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('[payload-seed-published-pages] MONGODB_URI is not set. Aborting live seed (use --dry-run to preview).');
    process.exitCode = 1;
    return;
  }

  const client = new MongoClient(uri);
  await client.connect();
  try {
    const db = client.db();
    const col = db.collection('published-pages');
    const now = new Date();
    const BATCH = 1000;
    let upserted = 0;

    for (let i = 0; i < pages.length; i += BATCH) {
      const slice = pages.slice(i, i + BATCH);
      const ops = slice.map((p) => ({
        updateOne: {
          filter: { path: p.path },
          update: {
            $set: {
              path: p.path,
              level: p.level,
              category: p.category,
              service: p.service ?? null,
              location: p.location ?? null,
              status: p.status,
              includeInSitemap: p.inSitemap,
              updatedAt: now,
            },
            $setOnInsert: { createdAt: now },
          },
          upsert: true,
        },
      }));
      const res = await col.bulkWrite(ops, { ordered: false });
      upserted += res.upsertedCount + res.modifiedCount;
    }

    console.log(`[payload-seed-published-pages] Seed complete. Affected ${upserted} documents.`);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('[payload-seed-published-pages] Fatal error:', err);
  process.exit(1);
});
