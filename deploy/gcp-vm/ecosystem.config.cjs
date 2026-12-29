const fs = require('fs');
const path = require('path');

/**
 * Lightweight .env.local parser for PM2 so runtime secrets stay on the GCP VM
 * without requiring an external dotenv dependency.
 * Explicitly excludes Vercel/Turbo/Nx build-only variables.
 */
function loadEnvFile(filePath) {
  const env = {};
  if (!fs.existsSync(filePath)) return env;

  const excludedKeyPattern = /^(?:VERCEL(?:_|$)|TURBO_|NX_DAEMON$)/;
  const content = fs.readFileSync(filePath, 'utf8');

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const normalized = line.startsWith('export ') ? line.slice(7).trim() : line;
    const eqIndex = normalized.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = normalized.slice(0, eqIndex).trim();
    if (!key || excludedKeyPattern.test(key)) continue;

    let value = normalized.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1);
    }

    env[key] = value;
  }

  return env;
}

const APP_ROOT = process.env.HENOTIC_APP_DIR || '/var/www/henotic-diagnostics';
const envCandidates = [
  path.join(APP_ROOT, '.env.local'),
  path.join(__dirname, '../../.env.local'),
];
const resolvedEnvPath = envCandidates.find((p) => fs.existsSync(p)) || envCandidates[0];
const localEnv = loadEnvFile(resolvedEnvPath);

module.exports = {
  apps: [
    {
      name: 'henotic-web',
      script: path.join(APP_ROOT, 'current/server.js'),
      cwd: path.join(APP_ROOT, 'current'),
      node_args: '--dns-result-order=ipv4first',
      instances: 2,
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '2G',
      kill_timeout: 15000,
      listen_timeout: 15000,
      merge_logs: true,
      out_file: '/var/log/pm2/henotic-web-out.log',
      error_file: '/var/log/pm2/henotic-web-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      env: {
        ...localEnv,
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '127.0.0.1',
        LEAD_DATA_DIR: localEnv.LEAD_DATA_DIR || path.join(APP_ROOT, 'data'),
        DATABASE_URL: localEnv.DATABASE_URL || '',
        PAYLOAD_CMS_URL: localEnv.PAYLOAD_CMS_URL || '',
        MONGODB_URI: localEnv.MONGODB_URI || '',
        NODE_OPTIONS: localEnv.NODE_OPTIONS || '--dns-result-order=ipv4first',
        NEXT_TELEMETRY_DISABLED: '1',
      },
    },
    {
      name: 'henotic-payload',
      script: 'node_modules/.bin/next',
      args: 'start -H 127.0.0.1 -p 3001',
      cwd: process.env.HENOTIC_PAYLOAD_DIR || '/var/www/henotic-payload',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      kill_timeout: 15000,
      listen_timeout: 20000,
      merge_logs: true,
      out_file: '/var/log/pm2/henotic-payload-out.log',
      error_file: '/var/log/pm2/henotic-payload-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        HOSTNAME: '127.0.0.1',
        DATABASE_URL: localEnv.DATABASE_URL || '',
        PAYLOAD_SECRET: localEnv.PAYLOAD_SECRET || '',
        PAYLOAD_API_KEY: localEnv.PAYLOAD_API_KEY || '',
        PAYLOAD_WEBHOOK_SECRET: localEnv.PAYLOAD_WEBHOOK_SECRET || '',
        REVALIDATE_WEBHOOK_URL: 'http://127.0.0.1:3000/api/revalidate/webhook',
        PRESCRIPTIONS_DIR: path.join(APP_ROOT, 'data/prescriptions'),
        PAYLOAD_MEDIA_DIR: path.join(APP_ROOT, 'data/payload-media'),
        NEXT_TELEMETRY_DISABLED: '1',
      },
    },
    {
      name: 'henotic-worker',
      script: 'node_modules/.bin/tsx',
      args: 'src/workers/run-quality-gate.ts',
      cwd: path.join(APP_ROOT, 'current'),
      instances: 1,
      exec_mode: 'fork',
      autorestart: false,
      cron_restart: '0 3 * * *',
      watch: false,
      max_memory_restart: '1G',
      out_file: '/var/log/pm2/henotic-worker-out.log',
      error_file: '/var/log/pm2/henotic-worker-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      env: {
        ...localEnv,
        NODE_ENV: 'production',
        MONGODB_URI: localEnv.MONGODB_URI || '',
        NODE_OPTIONS: localEnv.NODE_OPTIONS || '--dns-result-order=ipv4first',
        NEXT_TELEMETRY_DISABLED: '1',
      },
    },
  ],
};
