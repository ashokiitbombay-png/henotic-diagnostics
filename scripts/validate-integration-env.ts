#!/usr/bin/env node
/**
 * Phase 4 Integration Environment Bundle Validator (Read-Only, Zero Secret Output)
 *
 * Reads `.env.local` (or `--file <path>`) and validates all 4 optional external
 * integration bundles (Razorpay, Cloudflare Edge Purge, Reports SMS OTP, and
 * Error Tracking / Live Chat / Analytics / CRM webhooks) for completeness,
 * placeholder mistakes, and partial-bundle misconfigurations.
 *
 * Usage:
 *   npm run env:validate-integrations
 *   npx tsx scripts/validate-integration-env.ts --file .env.local
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  getIntegrationReadinessSnapshot,
  isConfiguredSecret,
  isPlaceholderEnvValue,
  isValidHttpWebhookUrl,
  isValidTawkPropertyId,
  parseSentryDsn,
} from '../src/lib/config/integrations';

function parseEnvFile(filePath: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return out;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;
    const eq = line.indexOf('=');
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key) out[key] = val;
  }
  return out;
}

function resolveEnvFile(argv: string[]): string {
  const idx = argv.indexOf('--file');
  if (idx !== -1 && argv[idx + 1]) {
    return path.resolve(argv[idx + 1]);
  }
  return path.resolve('.env.local');
}

function main(): void {
  const envPath = resolveEnvFile(process.argv.slice(2));
  const exists = fs.existsSync(envPath);
  const env = exists ? parseEnvFile(envPath) : {};
  const snap = getIntegrationReadinessSnapshot(env);

  console.log('🔌 Henotic Diagnostics — Phase 4 Integration Bundle Validator');
  console.log('═'.repeat(64));
  console.log(`Source file: ${path.basename(envPath)} (${exists ? 'loaded' : 'not found — evaluating empty env'})`);

  const warnings: string[] = [];

  // 1. Razorpay Cards / NetBanking
  const rzpKey = env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const rzpSecret = env.RAZORPAY_KEY_SECRET;
  const rzpWh = env.RAZORPAY_WEBHOOK_SECRET;
  console.log('\n▸ 1. Razorpay Cards / NetBanking  [NEXT_PUBLIC_RAZORPAY_KEY_ID requires rebuild]');
  console.log(`  • Checkout ready: ${snap.razorpayCheckout ? 'YES' : 'NO (Direct UPI & ICICI IMPS/NEFT active)'}`);
  console.log(`  • Webhook ready:  ${snap.razorpayWebhook ? 'YES' : 'NO'}`);
  if (Boolean(rzpKey?.trim()) && isPlaceholderEnvValue(rzpKey)) {
    warnings.push('NEXT_PUBLIC_RAZORPAY_KEY_ID contains a placeholder value (fail-closed in production).');
  }
  if (Boolean(rzpSecret?.trim()) && isPlaceholderEnvValue(rzpSecret)) {
    warnings.push('RAZORPAY_KEY_SECRET contains a placeholder value (fail-closed in production).');
  }
  if (isConfiguredSecret(rzpKey) !== isConfiguredSecret(rzpSecret)) {
    warnings.push('Partial Razorpay bundle: set BOTH NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.');
  }
  if (snap.razorpayCheckout && !snap.razorpayWebhook) {
    warnings.push('Razorpay checkout is set without RAZORPAY_WEBHOOK_SECRET (recommended for async capture recovery).');
  }

  // 2. Cloudflare Edge Cache Purge
  const cfZone = env.CLOUDFLARE_ZONE_ID;
  const cfToken = env.CLOUDFLARE_API_TOKEN;
  console.log('\n▸ 2. Cloudflare Automatic Edge Purge  [PM2 restart only]');
  console.log(`  • Edge purge ready: ${snap.cloudflarePurge ? 'YES' : 'NO (Nginx + Redis purge active)'}`);
  if (isConfiguredSecret(cfZone) !== isConfiguredSecret(cfToken)) {
    warnings.push('Partial Cloudflare bundle: set BOTH CLOUDFLARE_ZONE_ID and CLOUDFLARE_API_TOKEN.');
  }

  // 3. Reports OTP Portal
  console.log('\n▸ 3. Patient Reports OTP (/reports)  [NEXT_PUBLIC_HAS_REPORT_BACKEND requires rebuild]');
  console.log(`  • Provider:       ${snap.otpProvider}`);
  console.log(`  • OTP ready:      ${snap.otpConfigured ? 'YES' : 'NO'}`);
  console.log(`  • Portal flag:    ${snap.reportsPortalOtpEnabled ? 'ENABLED (OTP flow)' : 'WHATSAPP DESK HANDOFF'}`);
  if (env.NEXT_PUBLIC_HAS_REPORT_BACKEND === 'true' && !snap.otpConfigured) {
    warnings.push(
      'NEXT_PUBLIC_HAS_REPORT_BACKEND=true is set without valid OTP_PROVIDER (twilio/msg91/whatsapp) credentials.'
    );
  }
  if ((env.OTP_PROVIDER || '').toLowerCase() === 'twilio' && !snap.otpConfigured) {
    warnings.push('OTP_PROVIDER=twilio requires TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_VERIFY_SID.');
  }
  if ((env.OTP_PROVIDER || '').toLowerCase() === 'msg91' && !snap.otpConfigured) {
    warnings.push('OTP_PROVIDER=msg91 requires MSG91_AUTH_KEY (and optionally MSG91_TEMPLATE_ID).');
  }
  if ((env.OTP_PROVIDER || '').toLowerCase() === 'whatsapp' && !snap.otpConfigured) {
    warnings.push('OTP_PROVIDER=whatsapp requires WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID.');
  }
  if (
    (env.OTP_PROVIDER || '').toLowerCase() === 'whatsapp' &&
    snap.otpConfigured &&
    !isConfiguredSecret(env.WHATSAPP_OTP_TEMPLATE_NAME)
  ) {
    warnings.push(
      'OTP_PROVIDER=whatsapp without WHATSAPP_OTP_TEMPLATE_NAME uses free-form text (limited to Meta 24h window); configure an approved Meta Authentication template for production.'
    );
  }

  // 4. Error Tracking, Live Chat, Analytics & CRM Webhooks
  console.log('\n▸ 4. Error Tracking, Live Chat, Analytics & CRM  [NEXT_PUBLIC_* require rebuild]');
  console.log(`  • Sentry DSN:     ${snap.sentryConfigured ? 'VALID' : 'UNSET'}`);
  console.log(`  • Tawk.to Chat:   ${snap.tawktoConfigured ? 'ENABLED' : 'OFF (documented ID: 6a492d5fb271bd1d477eafc0)'}`);
  console.log(`  • GTM:            ${snap.gtmConfigured ? 'LIVE' : 'UNSET'}`);
  console.log(`  • Clarity:        ${snap.clarityConfigured ? 'LIVE' : 'UNSET'}`);
  console.log(`  • Standalone GA4: ${snap.ga4Configured ? 'SET' : 'UNSET'}`);
  console.log(`  • Meta Pixel:     ${snap.metaPixelConfigured ? 'SET' : 'UNSET'}`);
  console.log(`  • CRM Webhook:    ${snap.crmWebhookConfigured ? 'CONFIGURED' : 'UNSET'}`);
  console.log(`  • Expiry Webhook: ${snap.partnerExpiryWebhookConfigured ? 'CONFIGURED' : 'UNSET'}`);
  console.log(`  • SMTP Alerts:    ${snap.smtpConfigured ? 'CONFIGURED' : 'UNSET'}`);
  console.log(`  • WhatsApp API:   ${snap.whatsappCloudConfigured ? 'CONFIGURED' : 'UNSET'}`);
  console.log(`  • Payload CMS:    ${snap.payloadCmsConfigured ? 'CONFIGURED' : 'UNSET'}`);

  if (snap.gtmConfigured && snap.ga4Configured) {
    warnings.push(
      'Both NEXT_PUBLIC_GTM_ID and NEXT_PUBLIC_GA4_ID are set. GA4Script automatically skips standalone loading to prevent double-counting — manage GA4 inside GTM.'
    );
  }
  if (Boolean(env.NEXT_PUBLIC_SENTRY_DSN?.trim()) && !parseSentryDsn(env.NEXT_PUBLIC_SENTRY_DSN)) {
    warnings.push('NEXT_PUBLIC_SENTRY_DSN is set but not a valid non-placeholder Sentry DSN.');
  }
  if (Boolean(env.SENTRY_DSN?.trim()) && !parseSentryDsn(env.SENTRY_DSN)) {
    warnings.push('SENTRY_DSN is set but not a valid non-placeholder Sentry DSN.');
  }
  if (Boolean(env.NEXT_PUBLIC_TAWKTO_ID?.trim()) && !isValidTawkPropertyId(env.NEXT_PUBLIC_TAWKTO_ID)) {
    warnings.push('NEXT_PUBLIC_TAWKTO_ID must be a 24-character hex Tawk.to Property ID.');
  }
  if (
    Boolean(env.CRM_LEAD_WEBHOOK_URL?.trim()) &&
    !isValidHttpWebhookUrl(env.CRM_LEAD_WEBHOOK_URL)
  ) {
    warnings.push('CRM_LEAD_WEBHOOK_URL is set but is a placeholder or non-HTTPS URL (will be skipped).');
  }
  if (
    Boolean(env.PARTNER_EXPIRY_ALERT_WEBHOOK_URL?.trim()) &&
    !isValidHttpWebhookUrl(env.PARTNER_EXPIRY_ALERT_WEBHOOK_URL)
  ) {
    warnings.push('PARTNER_EXPIRY_ALERT_WEBHOOK_URL is set but is a placeholder or non-HTTPS URL (will be skipped).');
  }
  if (Boolean(rzpWh?.trim()) && isPlaceholderEnvValue(rzpWh)) {
    warnings.push('RAZORPAY_WEBHOOK_SECRET contains a placeholder value (fail-closed with HTTP 503).');
  }

  // 5. Zero-Trust Ops, Encrypted Prescriptions & SRE Alerting
  console.log('\n▸ 5. Zero-Trust Ops, Encrypted Prescriptions & SRE Alerting  [PM2 restart only]');
  console.log(`  • Prescription AES Key:   ${snap.prescriptionEncryptionDedicated ? 'DEDICATED' : 'FALLBACK/UNSET'}`);
  console.log(`  • Prescription GCS Store: ${snap.prescriptionGcsConfigured ? 'CONFIGURED' : 'LOCAL-ENCRYPTED'}`);
  console.log(`  • Admin TOTP 2FA:         ${snap.adminTotpConfigured ? 'ENFORCED' : 'OPTIONAL'}`);
  console.log(`  • SRE Alert Webhook:      ${snap.sreAlertWebhookConfigured ? 'CONFIGURED' : 'UNSET'}`);
  console.log(`  • LIMS Ingestion Webhook: ${snap.limsWebhookConfigured ? 'CONFIGURED' : 'UNSET'}`);
  if (isConfiguredSecret(env.PRESCRIPTION_GCS_BUCKET) && !snap.prescriptionGcsConfigured) {
    warnings.push(
      'PRESCRIPTION_GCS_BUCKET is set without readable GCS credentials (PRESCRIPTION_GCS_KEY_FILE, GCS_BACKUP_KEY_FILE, GOOGLE_APPLICATION_CREDENTIALS, or PRESCRIPTION_GCS_CREDENTIALS_JSON).'
    );
  }
  if (
    Boolean(env.SRE_ALERT_WEBHOOK_URL?.trim()) &&
    !isValidHttpWebhookUrl(env.SRE_ALERT_WEBHOOK_URL)
  ) {
    warnings.push('SRE_ALERT_WEBHOOK_URL is set but is a placeholder or non-HTTPS URL (will be skipped).');
  }

  console.log('\n' + '═'.repeat(64));
  if (warnings.length === 0) {
    console.log('✅ No partial bundles or invalid placeholder warnings detected.');
  } else {
    console.log(`⚠️ ${warnings.length} configuration warning(s):`);
    for (const w of warnings) {
      console.log(`  - ${w}`);
    }
  }
}

main();
