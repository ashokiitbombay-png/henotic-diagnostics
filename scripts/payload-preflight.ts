#!/usr/bin/env node
/**
 * Payload CMS Pre-Flight Check
 *
 * Validates all prerequisites before running the index creation script.
 * Run: npx tsx scripts/payload-preflight.ts
 */

/* eslint-disable no-console */

const CHECKS = {
  env: ['PAYLOAD_CMS_URL'],
  optionalEnv: ['PAYLOAD_API_KEY', 'PAYLOAD_WEBHOOK_SECRET', 'MONGODB_URI'],
};

const PAYLOAD_PROBES = [
  '/admin',
  '/api/ct-scans?limit=1',
  '/api/interventional-cardiology-procedures?limit=1',
  '/api/liver-fibroscan-panels?limit=1',
  '/api/specialty-silo-services?limit=1',
  '/api/partners?limit=1',
  '/api/published-pages?limit=1',
];

async function main() {
  console.log('🔍 Payload CMS Pre-Flight Check\n');
  console.log('═'.repeat(60));

  let allPassed = true;

  // ── Check Required Env Vars ────────────────────────────────────────
  console.log('\n📋 Required Environment Variables:');
  for (const envVar of CHECKS.env) {
    const value = process.env[envVar];
    if (value) {
      const masked = value.substring(0, 12) + '...' + value.substring(value.length - 4);
      console.log(`  ✅ ${envVar} = ${masked}`);
    } else {
      console.log(`  ❌ ${envVar} — NOT SET`);
      allPassed = false;
    }
  }

  // ── Check Optional Env Vars ────────────────────────────────────────
  console.log('\n📋 Optional / Legacy Environment Variables:');
  for (const envVar of CHECKS.optionalEnv) {
    const value = process.env[envVar];
    if (value) {
      console.log(`  ✅ ${envVar} — configured`);
    } else {
      const label = envVar === 'MONGODB_URI' ? 'not set (optional legacy mirror)' : 'not set (optional)';
      console.log(`  ⚠️  ${envVar} — ${label}`);
    }
  }

  // ── Check Optional MongoDB Connectivity ────────────────────────────
  if (process.env.MONGODB_URI?.trim()) {
    console.log('\n🔗 MongoDB Connectivity (optional legacy mirror):');
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mongodb = await import('mongodb') as any;
      const client = new mongodb.MongoClient(process.env.MONGODB_URI);
      await client.connect();
      const db = client.db();
      const collections = await db.listCollections().toArray();
      console.log(`  ✅ Connected to database: ${db.databaseName}`);
      console.log(`  📦 Collections found: ${collections.map((c: { name: string }) => c.name).join(', ') || '(none — fresh database)'}`);
      await client.close();
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      console.log(`  ⚠️  Optional MongoDB unreachable: ${msg}`);
    }
  }

  // ── Check Payload CMS Endpoints ────────────────────────────────────
  if (process.env.PAYLOAD_CMS_URL) {
    console.log('\n🌐 Payload CMS Endpoints:');
    const baseUrl = process.env.PAYLOAD_CMS_URL.replace(/\/+$/, '').replace(/\/api$/, '');
    const reqHeaders: Record<string, string> = {};
    if (process.env.PAYLOAD_API_KEY) {
      reqHeaders.Authorization = `Bearer ${process.env.PAYLOAD_API_KEY}`;
    }
    for (const probe of PAYLOAD_PROBES) {
      const url = `${baseUrl}${probe}`;
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers: reqHeaders,
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          console.log(`  ✅ ${probe} — HTTP ${res.status}`);
        } else {
          console.log(`  ❌ ${probe} — HTTP ${res.status}`);
          allPassed = false;
        }
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : String(error);
        console.log(`  ❌ ${probe} unreachable: ${msg}`);
        allPassed = false;
      }
    }
  }

  // ── Summary ────────────────────────────────────────────────────────
  console.log('\n' + '═'.repeat(60));
  if (allPassed) {
    console.log('✅ All Payload CMS pre-flight checks passed.\n');
  } else {
    console.log('❌ Some checks failed. Fix the issues above, then run:');
    console.log('   npx tsx --env-file=.env.local scripts/payload-preflight.ts\n');
    console.log('📖 Setup Guide:');
    console.log('   1. Set PAYLOAD_CMS_URL in .env.local:');
    console.log('      PAYLOAD_CMS_URL="http://127.0.0.1:3001/cms"');
    console.log('   2. Optionally set PAYLOAD_API_KEY and PAYLOAD_WEBHOOK_SECRET');
    console.log('   3. MONGODB_URI is optional legacy mirror (PostgreSQL + Payload v3 is primary)\n');
    process.exitCode = 1;
  }
}

main();
