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
      { name: 'PAYLOAD_INTERNAL_URL', required: false, isUrl: true },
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
    title: 'OTP Gateway (Twilio / MSG91 / WhatsApp) & Reports Portal',
    vars: [
      { name: 'OTP_PROVIDER' },
      { name: 'TWILIO_ACCOUNT_SID' },
      { name: 'TWILIO_AUTH_TOKEN' },
      { name: 'TWILIO_FROM_NUMBER' },
      { name: 'TWILIO_VERIFY_SID' },
      { name: 'MSG91_AUTH_KEY' },
      { name: 'MSG91_TEMPLATE_ID' },
      { name: 'WHATSAPP_OTP_TEMPLATE_NAME' },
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
      { name: 'LIMS_WEBHOOK_SECRET', required: false },
      { name: 'AUDIT_IP_SALT', required: false },
      { name: 'ADMIN_TOTP_SECRET', required: false },
      { name: 'PRESCRIPTION_ENCRYPTION_KEY', required: false },
      { name: 'PRESCRIPTION_GCS_BUCKET', required: false },
      { name: 'PG_BACKUP_DIR', required: false },
      { name: 'BACKUP_DIR', required: false },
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
  {
    title: 'Error Tracking, Live Chat & CRM Webhooks (Optional)',
    vars: [
      { name: 'NEXT_PUBLIC_SENTRY_DSN', required: false },
      { name: 'SENTRY_DSN', required: false },
      { name: 'NEXT_PUBLIC_TAWKTO_ID', required: false },
      { name: 'NEXT_PUBLIC_TAWKTO_WIDGET_ID', required: false },
      { name: 'CRM_LEAD_WEBHOOK_URL', required: false, isUrl: true },
      { name: 'WHATSAPP_WEBHOOK_URL', required: false, isUrl: true },
      { name: 'PARTNER_EXPIRY_ALERT_WEBHOOK_URL', required: false, isUrl: true },
      { name: 'SRE_ALERT_WEBHOOK_URL', required: false, isUrl: true },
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

import { isPlaceholderEnvValue, parseSentryDsn } from '../src/lib/config/integrations';

function classifyEnv(value: string | undefined): EnvState {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return 'MISSING';
  if (isPlaceholderEnvValue(trimmed) || PLACEHOLDER_PATTERNS.some((re) => re.test(trimmed))) {
    return 'PLACEHOLDER';
  }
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
  const verbose = process.argv.includes('--verbose');
  const jsonOutput = process.argv.includes('--json');
  let issues = 0;

  const jsonGroups: Array<{
    title: string;
    vars: Array<{ name: string; state: EnvState; required: boolean; applyMode: 'rebuild' | 'restart'; host?: string }>;
  }> = [];

  if (!jsonOutput) {
    console.log('🔎 Henotic Diagnostics — Read-Only Environment Audit');
    console.log('═'.repeat(64));
  }

  for (const group of GROUPS) {
    if (!jsonOutput) console.log(`\n▸ ${group.title}`);
    const outVars: Array<{ name: string; state: EnvState; required: boolean; applyMode: 'rebuild' | 'restart'; host?: string }> = [];
    for (const v of group.vars) {
      const state = classifyEnv(process.env[v.name]);
      const applyMode: 'rebuild' | 'restart' = v.name.startsWith('NEXT_PUBLIC_') ? 'rebuild' : 'restart';
      const icon = state === 'CONFIGURED' ? '✅' : state === 'PLACEHOLDER' ? '⚠️' : v.required ? '❌' : '⚪';
      const hostHint = state === 'CONFIGURED' && v.isUrl ? safeHost(process.env[v.name]) : '';
      const modeTag = verbose ? (applyMode === 'rebuild' ? ' [rebuild required]' : ' [pm2 restart]') : '';
      if (!jsonOutput) {
        console.log(`  ${icon} ${v.name.padEnd(34)} ${state}${hostHint ? ` (${hostHint})` : ''}${modeTag}`);
      }
      outVars.push({ name: v.name, state, required: Boolean(v.required), applyMode, ...(hostHint ? { host: hostHint } : {}) });
      if (state !== 'CONFIGURED' && v.required) issues++;
    }
    jsonGroups.push({ title: group.title, vars: outVars });
  }

  if (!jsonOutput) console.log('\n▸ Live Connectivity Checks (5s timeout)');

  const checks: Record<string, string> = {};

  if (classifyEnv(process.env.MONGODB_URI) === 'CONFIGURED') {
    const mongoStatus = await checkMongoConnectivity(process.env.MONGODB_URI as string);
    checks.mongodb = mongoStatus;
    if (!jsonOutput) console.log(`  • MongoDB ping (legacy): ${mongoStatus}`);
  } else {
    checks.mongodb = 'SKIPPED';
    if (!jsonOutput) console.log('  • MongoDB ping (legacy): SKIPPED (MONGODB_URI not configured — PostgreSQL Payload active)');
  }

  if (classifyEnv(process.env.PAYLOAD_CMS_URL) === 'CONFIGURED') {
    const base = (process.env.PAYLOAD_CMS_URL as string).replace(/\/+$/, '');
    const apiBase = base.endsWith('/api') ? base : `${base}/api`;
    const ctUrl = `${apiBase}/ct-scans?limit=1`;
    const icUrl = `${apiBase}/interventional-cardiology-procedures?limit=1`;
    const ctStatus = await checkHttpHealth(ctUrl);
    const icStatus = await checkHttpHealth(icUrl);
    checks.payloadCt = ctStatus;
    checks.payloadIc = icStatus;
    if (!jsonOutput) {
      console.log(`  • Payload CT API:        ${ctStatus} (${safeHost(ctUrl)})`);
      console.log(`  • Payload IC API:        ${icStatus} (${safeHost(icUrl)})`);
    }
    if (ctStatus !== 'HTTP 200') issues++;
    if (icStatus !== 'HTTP 200') issues++;
  } else {
    checks.payload = 'SKIPPED';
    if (!jsonOutput) console.log('  • Payload CMS API:       SKIPPED (PAYLOAD_CMS_URL not configured)');
  }

  const hasLocalRedis = classifyEnv(process.env.REDIS_URL) === 'CONFIGURED';
  const hasUpstash =
    classifyEnv(process.env.UPSTASH_REDIS_REST_URL) === 'CONFIGURED' &&
    classifyEnv(process.env.UPSTASH_REDIS_REST_TOKEN) === 'CONFIGURED';

  if (hasLocalRedis) {
    checks.redis = `CONFIGURED (${safeHost(process.env.REDIS_URL)})`;
    if (!jsonOutput) console.log(`  • Redis (local URL):     CONFIGURED (${safeHost(process.env.REDIS_URL)})`);
  } else if (hasUpstash) {
    const redisUrl = `${(process.env.UPSTASH_REDIS_REST_URL as string).replace(/\/+$/, '')}/ping`;
    const redisStatus = await checkHttpHealth(redisUrl, {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
    });
    checks.redis = redisStatus;
    if (!jsonOutput) console.log(`  • Upstash Redis /ping:   ${redisStatus} (${safeHost(redisUrl)})`);
    if (redisStatus !== 'HTTP 200') issues++;
  } else {
    checks.redis = 'MISSING';
    if (!jsonOutput) console.log('  • Redis Coordination:    MISSING (set REDIS_URL or UPSTASH_REDIS_REST_*)');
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
    checks.cloudflare = cfStatus;
    if (!jsonOutput) console.log(`  • Cloudflare Zone API:   ${cfStatus} (api.cloudflare.com)`);
    if (cfStatus !== 'HTTP 200') issues++;
  } else {
    checks.cloudflare = 'SKIPPED';
    if (!jsonOutput) console.log('  • Cloudflare Zone API:   SKIPPED (optional — Nginx & Redis purge active)');
  }

  if (
    classifyEnv(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) === 'CONFIGURED' &&
    classifyEnv(process.env.RAZORPAY_KEY_SECRET) === 'CONFIGURED'
  ) {
    const auth = Buffer.from(
      `${(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string).trim()}:${(process.env.RAZORPAY_KEY_SECRET as string).trim()}`
    ).toString('base64');
    const rzpStatus = await checkHttpHealth('https://api.razorpay.com/v1/orders?count=1', {
      Authorization: `Basic ${auth}`,
    });
    checks.razorpay = rzpStatus;
    if (!jsonOutput) console.log(`  • Razorpay Orders API:   ${rzpStatus} (api.razorpay.com)`);
    if (rzpStatus !== 'HTTP 200') issues++;
  } else {
    checks.razorpay = 'SKIPPED';
    if (!jsonOutput) console.log('  • Razorpay Orders API:   SKIPPED (optional — Direct UPI & ICICI Bank Transfer active)');
  }

  const sentryCandidate = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (classifyEnv(sentryCandidate) === 'CONFIGURED') {
    const parsedDsn = parseSentryDsn(sentryCandidate);
    checks.sentryDsn = parsedDsn ? `VALID (${parsedDsn.host})` : 'INVALID_FORMAT';
    if (!jsonOutput) {
      console.log(
        parsedDsn
          ? `  • Sentry DSN syntax:     VALID (${parsedDsn.host}, project ${parsedDsn.projectId})`
          : '  • Sentry DSN syntax:     INVALID_FORMAT'
      );
    }
    if (!parsedDsn) issues++;
  } else {
    checks.sentryDsn = 'SKIPPED';
    if (!jsonOutput) console.log('  • Sentry DSN syntax:     SKIPPED (optional)');
  }

  if (jsonOutput) {
    console.log(JSON.stringify({ issues, groups: jsonGroups, checks }, null, 2));
  } else {
    console.log('\n' + '═'.repeat(64));
    console.log(
      issues === 0
        ? '✅ All required runtime secrets & endpoints verified.'
        : `⚠️ Found ${issues} required configuration or connectivity gap(s).`
    );
  }

  if (strict && issues > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('✖ Env audit failed:', err);
  process.exit(1);
});
