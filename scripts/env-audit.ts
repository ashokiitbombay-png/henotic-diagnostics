#!/usr/bin/env node
/**
 * Read-only Production Environment & Connectivity Audit
 *
 * Inspects environment readiness for MongoDB, Payload CMS, Upstash Redis,
 * Razorpay, Booking Alerts (SMTP & WhatsApp), OTP Gateways, Admin Tokens,
 * and Analytics without ever printing raw secret values.
 *
 * Usage:
 *   npm run env:audit
 *   npx tsx --env-file=.env.local scripts/env-audit.ts --strict
 */
/* eslint-disable no-console */

type EnvState = 'CONFIGURED' | 'PLACEHOLDER' | 'MISSING';

interface VarSpec {
  name: string;
  required?: boolean;
  isUrl?: boolean;
}

interface GroupSpec {
  title: string;
  vars: VarSpec[];
}

const GROUPS: GroupSpec[] = [
  {
    title: 'Payload CMS (PostgreSQL) & Legacy MongoDB',
    vars: [
      { name: 'MONGODB_URI', required: false },
      { name: 'PAYLOAD_CMS_URL', required: true, isUrl: true },
      { name: 'PAYLOAD_API_KEY' },
      { name: 'PAYLOAD_WEBHOOK_SECRET' },
    ],
  },
  {
    title: 'Redis Coordination (Local REDIS_URL or Upstash)',
    vars: [
      { name: 'REDIS_URL', required: false, isUrl: true },
      { name: 'UPSTASH_REDIS_REST_URL', required: false, isUrl: true },
      { name: 'UPSTASH_REDIS_REST_TOKEN', required: false },
    ],
  },
  {
    title: 'Cloudflare Edge Cache Purge (Optional)',
    vars: [
      { name: 'CLOUDFLARE_ZONE_ID', required: false },
      { name: 'CLOUDFLARE_API_TOKEN', required: false },
    ],
  },
  {
    title: 'Razorpay Card Gateway (Optional — Direct UPI & ICICI IMPS/NEFT Live)',
    vars: [
      { name: 'NEXT_PUBLIC_RAZORPAY_KEY_ID', required: false },
      { name: 'RAZORPAY_KEY_SECRET', required: false },
      { name: 'RAZORPAY_WEBHOOK_SECRET', required: false },
    ],
  },
  {
    title: 'Booking Alerts (Gmail SMTP & WhatsApp)',
    vars: [
      { name: 'SMTP_HOST' },
      { name: 'SMTP_USER' },
      { name: 'SMTP_PASS', required: true },
      { name: 'ADMIN_EMAIL' },
      { name: 'WHATSAPP_PHONE_NUMBER_ID' },
      { name: 'WHATSAPP_API_TOKEN', required: true },
      { name: 'WHATSAPP_ADMIN_PHONE' },
      { name: 'WHATSAPP_ADMIN_TEMPLATE_NAME' },
      { name: 'WHATSAPP_TEMPLATE_LANG' },
    ],
  },
  {
    title: 'OTP Gateway (Twilio / MSG91) & Reports Portal',
    vars: [
      { name: 'OTP_PROVIDER' },
      { name: 'TWILIO_ACCOUNT_SID' },
      { name: 'TWILIO_AUTH_TOKEN' },
      { name: 'TWILIO_VERIFY_SID' },
      { name: 'MSG91_AUTH_KEY' },
      { name: 'NEXT_PUBLIC_HAS_REPORT_BACKEND' },
    ],
  },
  {
    title: 'Admin, Webhook & DPDP Security',
    vars: [
      { name: 'ADMIN_EXPORT_TOKEN', required: true },
      { name: 'ADMIN_TASK_TOKEN', required: true },
      { name: 'REMINDERS_API_KEY', required: true },
      { name: 'REVALIDATION_SECRET', required: true },
      { name: 'WEBHOOK_SIGNING_SECRET', required: true },
      { name: 'REPORT_SESSION_SECRET', required: false },
      { name: 'AUDIT_IP_SALT', required: false },
    ],
  },
  {
    title: 'Analytics & Tracking',
    vars: [
      { name: 'NEXT_PUBLIC_GTM_ID', required: true },
      { name: 'NEXT_PUBLIC_CLARITY_ID' },
      { name: 'NEXT_PUBLIC_GA4_ID' },
      { name: 'NEXT_PUBLIC_FB_PIXEL_ID' },
    ],
  },
];

const PLACEHOLDER_PATTERNS = [
  /\[SENSITIVE\]/i,
  /^<.*>$/,
  /^YOUR_/i,
  /^your-/i,
  /^PASTE_/i,
  /^CHANGE_ME/i,
  /^GTM-X+$/i,
  /^G-X+$/i,
  /^rzp_(test|live)_x+$/i,
  /placeholder/i,
  /example\.com/i,
];

function classifyEnv(value: string | undefined): EnvState {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return 'MISSING';
  if (PLACEHOLDER_PATTERNS.some((re) => re.test(trimmed))) return 'PLACEHOLDER';
  return 'CONFIGURED';
}

function safeHost(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  try {
    return new URL(rawUrl).hostname;
  } catch {
    return '(invalid URL)';
  }
}

async function checkMongoConnectivity(uri: string): Promise<string> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mongodb = (await import('mongodb')) as any;
    const client = new mongodb.MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    const db = client.db();
    await db.command({ ping: 1 });
    await client.close();
    return `OK (db=${db.databaseName})`;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return `FAILED (${msg})`;
  }
}

async function checkHttpHealth(url: string, headers?: Record<string, string>): Promise<string> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers,
      signal: AbortSignal.timeout(5000),
    });
    return `HTTP ${res.status}`;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return `UNREACHABLE (${msg})`;
  }
}

async function main(): Promise<void> {
  const strict = process.argv.includes('--strict');
  let issues = 0;

  console.log('🔎 Henotic Diagnostics — Read-Only Environment Audit');
  console.log('═'.repeat(64));

  for (const group of GROUPS) {
    console.log(`\n▸ ${group.title}`);
    for (const v of group.vars) {
      const state = classifyEnv(process.env[v.name]);
      const icon = state === 'CONFIGURED' ? '✅' : state === 'PLACEHOLDER' ? '⚠️' : v.required ? '❌' : '⚪';
      const hostHint = state === 'CONFIGURED' && v.isUrl ? ` (${safeHost(process.env[v.name])})` : '';
      console.log(`  ${icon} ${v.name.padEnd(32)} ${state}${hostHint}`);
      if (state !== 'CONFIGURED' && v.required) issues++;
    }
  }

  console.log('\n▸ Live Connectivity Checks (5s timeout)');

  if (classifyEnv(process.env.MONGODB_URI) === 'CONFIGURED') {
    const mongoStatus = await checkMongoConnectivity(process.env.MONGODB_URI as string);
    console.log(`  • MongoDB ping (legacy): ${mongoStatus}`);
  } else {
    console.log('  • MongoDB ping (legacy): SKIPPED (MONGODB_URI not configured — PostgreSQL Payload active)');
  }

  if (classifyEnv(process.env.PAYLOAD_CMS_URL) === 'CONFIGURED') {
    const base = (process.env.PAYLOAD_CMS_URL as string).replace(/\/+$/, '');
    const apiBase = base.endsWith('/api') ? base : `${base}/api`;
    const ctUrl = `${apiBase}/ct-scans?limit=1`;
    const icUrl = `${apiBase}/interventional-cardiology-procedures?limit=1`;
    const ctStatus = await checkHttpHealth(ctUrl);
    const icStatus = await checkHttpHealth(icUrl);
    console.log(`  • Payload CT API:        ${ctStatus} (${safeHost(ctUrl)})`);
    console.log(`  • Payload IC API:        ${icStatus} (${safeHost(icUrl)})`);
    if (ctStatus !== 'HTTP 200') issues++;
    if (icStatus !== 'HTTP 200') issues++;
  } else {
    console.log('  • Payload CMS API:       SKIPPED (PAYLOAD_CMS_URL not configured)');
  }

  const hasLocalRedis = classifyEnv(process.env.REDIS_URL) === 'CONFIGURED';
  const hasUpstash =
    classifyEnv(process.env.UPSTASH_REDIS_REST_URL) === 'CONFIGURED' &&
    classifyEnv(process.env.UPSTASH_REDIS_REST_TOKEN) === 'CONFIGURED';

  if (hasLocalRedis) {
    console.log(`  • Redis (local URL):     CONFIGURED (${safeHost(process.env.REDIS_URL)})`);
  } else if (hasUpstash) {
    const redisUrl = `${(process.env.UPSTASH_REDIS_REST_URL as string).replace(/\/+$/, '')}/ping`;
    const redisStatus = await checkHttpHealth(redisUrl, {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
    });
    console.log(`  • Upstash Redis /ping:   ${redisStatus} (${safeHost(redisUrl)})`);
    if (redisStatus !== 'HTTP 200') issues++;
  } else {
    console.log('  • Redis Coordination:    MISSING (set REDIS_URL or UPSTASH_REDIS_REST_*)');
    issues++;
  }

  if (
    classifyEnv(process.env.CLOUDFLARE_ZONE_ID) === 'CONFIGURED' &&
    classifyEnv(process.env.CLOUDFLARE_API_TOKEN) === 'CONFIGURED'
  ) {
    const cfZoneUrl = `https://api.cloudflare.com/client/v4/zones/${encodeURIComponent(process.env.CLOUDFLARE_ZONE_ID as string)}`;
    const cfStatus = await checkHttpHealth(cfZoneUrl, {
      Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
    });
    console.log(`  • Cloudflare Zone API:   ${cfStatus} (api.cloudflare.com)`);
    if (cfStatus !== 'HTTP 200') issues++;
  } else {
    console.log('  • Cloudflare Zone API:   SKIPPED (optional — Nginx & Redis purge active)');
  }

  console.log('\n' + '═'.repeat(64));
  console.log(
    issues === 0
      ? '✅ All required runtime secrets & endpoints verified.'
      : `⚠️ Found ${issues} required configuration or connectivity gap(s).`,
  );

  if (strict && issues > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('✖ Env audit failed:', err);
  process.exit(1);
});
