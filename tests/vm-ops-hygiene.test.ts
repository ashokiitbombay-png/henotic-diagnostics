import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

const readRepoFile = (relPath: string) =>
  fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');

describe('GCP VM Ops Hygiene — Nginx template & deploy.sh parity', () => {
  const nginxConf = readRepoFile('deploy/gcp-vm/nginx-henotic.conf');
  const deploySh = readRepoFile('deploy/gcp-vm/deploy.sh');

  it('configures SSE streaming unbuffered BEFORE /api/ in nginx-henotic.conf', () => {
    const streamIdx = nginxConf.indexOf('location = /api/leads/stream {');
    const apiIdx = nginxConf.indexOf('location ^~ /api/ {');
    expect(streamIdx).toBeGreaterThan(-1);
    expect(apiIdx).toBeGreaterThan(streamIdx);

    const streamBlock = nginxConf.slice(streamIdx, apiIdx);
    expect(streamBlock).toContain('proxy_buffering off;');
    expect(streamBlock).toContain('proxy_cache off;');
    expect(streamBlock).toContain('chunked_transfer_encoding off;');
    expect(streamBlock).toContain('add_header X-Accel-Buffering "no" always;');
  });

  it('keeps /admin and /cms uncached with X-Robots-Tag noindex, nofollow', () => {
    const adminIdx = nginxConf.indexOf('location ^~ /admin {');
    expect(adminIdx).toBeGreaterThan(-1);
    const adminBlock = nginxConf.slice(adminIdx, adminIdx + 700);
    expect(adminBlock).toContain('proxy_cache off;');
    expect(adminBlock).toContain('add_header X-Robots-Tag "noindex, nofollow" always;');

    const cmsIdx = nginxConf.indexOf('location ^~ /cms {');
    expect(cmsIdx).toBeGreaterThan(-1);
    const cmsBlock = nginxConf.slice(cmsIdx, cmsIdx + 700);
    expect(cmsBlock).toContain('proxy_pass http://127.0.0.1:3001;');
    expect(cmsBlock).toContain('proxy_cache off;');
    expect(cmsBlock).toContain('add_header X-Robots-Tag "noindex, nofollow" always;');
  });

  it('returns 410 Gone for retired partner routes in both apex and primary server blocks', () => {
    const matches = nginxConf.match(/location ~\* \(\^\|\/\|-\|_\)av\[-_\]\?scan\(\$\|\/\|-\|_\) \{/g) || [];
    expect(matches.length).toBeGreaterThanOrEqual(2);
    expect(nginxConf).toContain('return 410 "Gone: This listing has been permanently removed.\\n";');
  });

  it('disables cache for llms.txt / llms-full.txt, sets Vary header, and defines loopback 8081', () => {
    const llmsIdx = nginxConf.indexOf('location ~ ^/(llms\\.txt|llms-full\\.txt)$ {');
    expect(llmsIdx).toBeGreaterThan(-1);
    const llmsBlock = nginxConf.slice(llmsIdx, llmsIdx + 500);
    expect(llmsBlock).toContain('proxy_cache off;');

    expect(nginxConf).toContain('listen 127.0.0.1:8081;');
    expect(nginxConf).toContain('proxy_hide_header Vary;');
    expect(nginxConf).toContain('add_header Vary "Accept-Encoding" always;');
  });

  it('prevents deploy.sh from overwriting live Nginx TLS config or duplicating prune cron', () => {
    expect(deploySh).not.toMatch(/cp\s+[^\n]*nginx-henotic\.conf\s+[^\n]*sites-available/);
    expect(deploySh).toContain('if [[ -f /etc/cron.d/henotic-prune-isr ]]; then');
    expect(deploySh).toContain('remove_cron_job "prune-isr-cache.sh"');

    for (const marker of [
      'location = /api/leads/stream',
      'location ^~ /admin',
      'av[-_]?scan',
      'llms\\.txt|llms-full\\.txt',
      '127.0.0.1:8081',
    ]) {
      expect(deploySh).toContain(marker);
    }
  });

  it('warms Hub and Primary Pillar routes for all six 4-level silos in deploy.sh', () => {
    const expectedWarmPaths = [
      '/services/health-checkups',
      '/services/health-checkups/full-body-checkup',
      '/services/genetic-testing',
      '/services/genetic-testing/whole-exome-sequencing',
      '/services/allergy-testing',
      '/services/allergy-testing/allergy-blood-test',
      '/services/prenatal-testing',
      '/services/prenatal-testing/nipt-test',
      '/services/bone-health',
      '/services/bone-health/dexa-bone-scan',
      '/services/liquid-biopsy',
      '/services/liquid-biopsy/liquid-biopsy-ngs',
      '/services/ultrasound-sonography',
      '/services/ultrasound-sonography/ultrasound-scan',
      '/services/pregnancy-fetal-medicine',
      '/services/pregnancy-fetal-medicine/pregnancy-sonography',
      '/services/doppler-studies',
      '/services/doppler-studies/color-doppler',
      '/services/diagnostic-services',
      '/services/diagnostic-services/diagnostic-center',
      '/services/pathology-lab-tests',
      '/services/pathology-lab-tests/blood-test',
      '/services/breast-imaging',
      '/services/breast-imaging/mammography',
      '/services/womens-fertility',
      '/services/womens-fertility/follicular-study',
      '/services/mri-services',
      '/services/mri-services/mri-scan',
    ];
    for (const p of expectedWarmPaths) {
      expect(deploySh, `deploy.sh should warm ${p}`).toContain(` ${p} `);
    }
  });

  it('excludes VM release symlinks (current and .live-releases) from root tsconfig.json', () => {
    const tsconfig = JSON.parse(readRepoFile('tsconfig.json')) as { exclude?: string[] };
    expect(tsconfig.exclude).toEqual(
      expect.arrayContaining(['current', '.live-releases']),
    );
  });

  it('preserves executable permissions on backup-postgres.sh and checks REVALIDATION_SECRET + Payload admin in audit-prod-env.sh', () => {
    const deployYml = readRepoFile('.github/workflows/deploy.yml');
    const auditEnvSh = readRepoFile('deploy/gcp-vm/audit-prod-env.sh');
    expect(deployYml).toMatch(/chmod\s+\+x\s+deploy\/gcp-vm\/\*\.sh|backup-postgres\.sh/);
    expect(deploySh).toContain(' /services/ct-scans ');
    expect(deploySh).toContain(' /services/ct-scans/ct-scan ');
    expect(deploySh).toContain(' /services/cardiology/interventional-cardiology ');
    expect(deploySh).toContain(' /services/cardiology/2d-echo ');
    expect(deploySh).toContain(' /services/liver-health/liver-fibrosis-assessment/liver-fibroscan ');
    expect(deploySh).toContain(' /sitemaps/services-cardiology.xml ');
    expect(deploySh).toContain(' /sitemaps/services-urology-tests.xml ');
    expect(deploySh).toContain(' /guides/coronary-angioplasty-vs-stenting-vs-ffr-ivus-tavr-guide ');
    expect(deploySh).toContain(' /guides/ecg-vs-2d-echo-vs-tmt-vs-holter-cardiac-test-guide ');
    expect(auditEnvSh).toContain('check_var REVALIDATION_SECRET required');
    expect(auditEnvSh).toContain('${payload_base}/admin');
    expect(auditEnvSh).toContain('/api/interventional-cardiology-procedures?limit=1');
  });

  it('configures henotic-worker, dual-mode Redis audit, GCS SA key backups, and staggered crons', () => {
    const ecosystem = readRepoFile('ecosystem.config.cjs');
    expect(ecosystem).toContain("name: 'henotic-worker'");
    expect(ecosystem).toContain("cwd: '/var/www/henotic-diagnostics'");
    expect(ecosystem).toContain("LEAD_DATA_DIR: '/var/www/henotic-diagnostics/data'");
    expect(ecosystem).toContain("INTERNAL_SITE_URL: 'http://127.0.0.1:3000'");
    expect(ecosystem).toContain("cron_restart: '15 3 * * *'");

    const pgBackup = readRepoFile('deploy/gcp-vm/backup-postgres.sh');
    const leadsBackup = readRepoFile('deploy/gcp-vm/backup-leads.sh');
    for (const src of [pgBackup, leadsBackup]) {
      expect(src).toContain('GCS_BACKUP_KEY_FILE');
      expect(src).toContain('CLOUDSDK_AUTH_CREDENTIAL_FILE_OVERRIDE="$GCS_BACKUP_KEY_FILE"');
    }

    const auditEnvSh = readRepoFile('deploy/gcp-vm/audit-prod-env.sh');
    expect(auditEnvSh).toContain('REDIS_URL');
    expect(auditEnvSh).toContain('GCS_BACKUP_BUCKET');
    expect(auditEnvSh).toContain('GCS_BACKUP_KEY_FILE');

    expect(deploySh).toContain('--only henotic-worker');
    expect(deploySh).toContain('backup-postgres.sh');
    expect(deploySh).toContain('src/workers/build-coverage.ts');
    expect(deploySh).toContain('src/workers/check-partner-expiry.ts');
  });

  it('hardens prune-isr-cache.sh against active route-cache ENOENT races and configures PM2 logrotate', () => {
    const pruneSh = readRepoFile('deploy/gcp-vm/prune-isr-cache.sh');
    expect(pruneSh).toContain('MAX_ISR_CACHE_MB="${MAX_ISR_CACHE_MB:-4096}"');
    expect(pruneSh).toContain('TARGET_ISR_CACHE_MB="${TARGET_ISR_CACHE_MB:-2560}"');
    expect(pruneSh).toContain('MIN_EVICT_AGE_MINUTES="${MIN_EVICT_AGE_MINUTES:-15}"');
    expect(pruneSh).toContain('-mindepth 4 -mmin "+${MIN_EVICT_AGE_MINUTES}" -type d -empty -delete');
    expect(pruneSh).toContain('if (min_cutoff > 0 && max_mtime[stem] >= min_cutoff) continue');

    expect(deploySh).toContain('/etc/logrotate.d/henotic-pm2');
    expect(deploySh).toContain('copytruncate');
    expect(deploySh).toContain('maxsize 25M');

    const auditEnvSh = readRepoFile('deploy/gcp-vm/audit-prod-env.sh');
    expect(auditEnvSh).toContain('check_var CLOUDFLARE_ZONE_ID optional');
    expect(auditEnvSh).toContain('check_var CLOUDFLARE_API_TOKEN optional');
    expect(auditEnvSh).toContain('Cloudflare Zone API');
  });

  it('clears stale PM2 MONGODB_URI, probes Payload v3 + Redis Pub/Sub, and avoids dynamic-font glyphs in OG route', () => {
    const ecosystem = readRepoFile('ecosystem.config.cjs');
    const vmEcosystem = readRepoFile('deploy/gcp-vm/ecosystem.config.cjs');
    expect(ecosystem.match(/MONGODB_URI: localEnv\.MONGODB_URI \|\| ''/g)?.length).toBe(2);
    expect(vmEcosystem.match(/MONGODB_URI: localEnv\.MONGODB_URI \|\| ''/g)?.length).toBe(2);

    const auditEnvSh = readRepoFile('deploy/gcp-vm/audit-prod-env.sh');
    expect(auditEnvSh).toContain('/api/liver-fibroscan-panels?limit=1');
    expect(auditEnvSh).toContain('/api/specialty-silo-services?limit=1');
    expect(auditEnvSh).toContain('/api/partners?limit=1');
    expect(auditEnvSh).toContain('/api/published-pages?limit=1');
    expect(auditEnvSh).toContain('publish henotic:health:ping ok');

    const ogRoute = readRepoFile('src/app/api/og/route.tsx');
    expect(ogRoute).not.toContain('✓');
    expect(ogRoute).not.toContain('★');
  });

  it('configures immutable cache parity for /_next/image, /favicon.ico, and static assets in nginx-henotic.conf', () => {
    const nextImageIdx = nginxConf.indexOf('location ^~ /_next/image {');
    expect(nextImageIdx).toBeGreaterThan(-1);
    const nextImageBlock = nginxConf.slice(nextImageIdx, nextImageIdx + 900);
    expect(nextImageBlock).toContain('proxy_hide_header Cache-Control;');
    expect(nextImageBlock).toContain('proxy_hide_header Vary;');
    expect(nextImageBlock).toContain('add_header Cache-Control "public, max-age=31536000, immutable" always;');
    expect(nextImageBlock).toContain('proxy_cache_valid 200 30d;');

    const faviconIdx = nginxConf.indexOf('location = /favicon.ico {');
    expect(faviconIdx).toBeGreaterThan(-1);
    const faviconBlock = nginxConf.slice(faviconIdx, faviconIdx + 700);
    expect(faviconBlock).toContain('proxy_hide_header Cache-Control;');
    expect(faviconBlock).toContain('proxy_hide_header X-Robots-Tag;');
    expect(faviconBlock).toContain('add_header Cache-Control "public, max-age=31536000, immutable" always;');
    expect(faviconBlock).toContain('add_header X-Robots-Tag "noindex, nofollow" always;');

    const rootEcosystem = readRepoFile('ecosystem.config.cjs');
    const vmEcosystem = readRepoFile('deploy/gcp-vm/ecosystem.config.cjs');
    expect(rootEcosystem).toContain("node_args: '--dns-result-order=ipv4first'");
    expect(vmEcosystem).toContain("node_args: '--dns-result-order=ipv4first'");
    expect(rootEcosystem).toContain("NODE_OPTIONS: localEnv.NODE_OPTIONS || '--dns-result-order=ipv4first'");
    expect(vmEcosystem).toContain("NODE_OPTIONS: localEnv.NODE_OPTIONS || '--dns-result-order=ipv4first'");

    const apiIdx = nginxConf.indexOf('location ^~ /api/ {');
    const toolsIdx = nginxConf.indexOf('location ~ ^/(booking-system|seo-image-optimizer)(/|$) {');
    const staticAssetsIdx = nginxConf.indexOf('location ~* ^(?:(?:/(?:images|icons|fonts|patterns)/.*)|(?:.*\\.(?:svg|jpg|jpeg|png|webp|avif|ico|woff2)))$ {');
    const rootIdx = nginxConf.indexOf('# Main Next.js App Router pages');
    expect(staticAssetsIdx).toBeGreaterThan(apiIdx);
    expect(staticAssetsIdx).toBeGreaterThan(toolsIdx);
    expect(staticAssetsIdx).toBeLessThan(rootIdx);

    const staticBlock = nginxConf.slice(staticAssetsIdx, rootIdx);
    expect(staticBlock).toContain('proxy_hide_header Cache-Control;');
    expect(staticBlock).toContain('add_header Cache-Control "public, max-age=31536000, immutable" always;');

    expect(deploySh).toContain("'location ^~ /_next/image'");
  });

  it('isolates persistent henotic_img_cache, normalizes HTML cache key to $uri, raises ISR revalidate to 86400s, and keeps LF endings', () => {
    expect(nginxConf).not.toContain('\r');
    expect(deploySh).not.toContain('\r');

    expect(nginxConf).toContain('keys_zone=henotic_img_cache:50m max_size=500m inactive=30d');
    for (const botToken of [
      'amzn-searchbot',
      'amzn-user',
      'meta-webindexer',
      'meta-externalfetcher',
    ]) {
      expect(nginxConf).toContain(botToken);
    }

    const nextImageIdx = nginxConf.indexOf('location ^~ /_next/image {');
    const nextImageBlock = nginxConf.slice(nextImageIdx, nextImageIdx + 950);
    expect(nextImageBlock).toContain('proxy_cache henotic_img_cache;');
    expect(nextImageBlock).toContain('proxy_cache_key "$scheme$host$request_uri$http_accept";');
    expect(nextImageBlock).toContain('proxy_cache_background_update on;');

    const uriKeyMatches =
      nginxConf.match(/proxy_cache_key "\$henotic_cache_scheme\$request_method\$host\$uri";/g) || [];
    expect(uriKeyMatches).toHaveLength(2);
    const sixHourMatches = nginxConf.match(/proxy_cache_valid 200 6h;/g) || [];
    expect(sixHourMatches).toHaveLength(2);
    expect(nginxConf).toContain(
      'proxy_cache_use_stale error timeout updating invalid_header http_500 http_502 http_503 http_504;',
    );

    expect(deploySh).toContain('if [[ "$cache_dir" == */henotic-img ]]; then');
    expect(deploySh).toContain('Warming persistent /_next/image hero assets');
    expect(deploySh).toContain('/services/health-checkups/full-body-checkup/navi-mumbai/kharghar');
    expect(deploySh).toContain(
      '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar',
    );

    for (const relRoute of [
      'src/app/services/[category]/page.tsx',
      'src/app/services/[category]/[service]/page.tsx',
      'src/app/services/[category]/[service]/[region]/page.tsx',
      'src/app/services/[category]/[service]/[region]/[location]/page.tsx',
    ]) {
      expect(readRepoFile(relRoute), relRoute).toContain('export const revalidate = 86400;');
    }

    const lpIdx = nginxConf.indexOf('location ^~ /lp/ {');
    const rootIdx = nginxConf.indexOf('# Main Next.js App Router pages');
    expect(lpIdx).toBeGreaterThan(-1);
    expect(lpIdx).toBeLessThan(rootIdx);
    const lpBlock = nginxConf.slice(lpIdx, rootIdx);
    expect(lpBlock).toContain('proxy_cache_key "$henotic_cache_scheme$request_method$host$uri|$arg_keyword";');
    expect(lpBlock).toContain('add_header X-Robots-Tag "noindex, nofollow" always;');

    // Prove zero public non-/lp page.tsx routes read searchParams server-side (safe for $uri HTML cache key)
    const appDir = path.join(process.cwd(), 'src', 'app');
    const stack = [appDir];
    while (stack.length > 0) {
      const current = stack.pop()!;
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) {
          if (entry.name !== 'api' && entry.name !== 'admin' && entry.name !== 'lp') stack.push(full);
        } else if (entry.name === 'page.tsx') {
          expect(fs.readFileSync(full, 'utf8'), full).not.toMatch(/\bsearchParams\b/);
        }
      }
    }
  });

  it('keeps Phase 3 ops scripts LF-only with safe DPDP token bootstrapping, extended env audits, and watchdog signing fallback', () => {
    const initTokensSh = readRepoFile('deploy/gcp-vm/init-ops-tokens.sh');
    const auditEnvSh = readRepoFile('deploy/gcp-vm/audit-prod-env.sh');
    const watchdogSh = readRepoFile('deploy/gcp-vm/sre-watchdog.sh');

    expect(initTokensSh).not.toContain('\r');
    expect(auditEnvSh).not.toContain('\r');
    expect(watchdogSh).not.toContain('\r');

    expect(initTokensSh).toContain('"REPORT_SESSION_SECRET:hn_rpt_"');
    expect(initTokensSh).toContain('"AUDIT_IP_SALT:hn_aud_"');
    expect(initTokensSh).toContain('"PRESCRIPTION_ENCRYPTION_KEY:hn_rxk_"');
    expect(initTokensSh).not.toMatch(/^\s*"ADMIN_TOTP_SECRET:/m);

    for (const key of [
      'PRESCRIPTION_GCS_BUCKET',
      'PRESCRIPTION_ENCRYPTION_KEY',
      'ADMIN_TOTP_SECRET',
      'SRE_ALERT_WEBHOOK_URL',
      'LIMS_WEBHOOK_SECRET',
      'PG_BACKUP_DIR',
    ]) {
      expect(auditEnvSh).toContain(`check_var ${key} optional`);
    }

    expect(watchdogSh).toContain('SRE_ALERT_WEBHOOK_URL|OUTBOUND_WEBHOOK_SECRET|WEBHOOK_SIGNING_SECRET|ADMIN_EXPORT_TOKEN');
    expect(watchdogSh).toContain('${OUTBOUND_WEBHOOK_SECRET:-${WEBHOOK_SIGNING_SECRET:-}}');
    expect(watchdogSh).toContain('# 4. Probe deep health SLO (CWV, CSP, backups, DB, Redis, DLQ)');
    expect(watchdogSh).toContain('http://127.0.0.1:3000/api/health?deep=1');
    expect(watchdogSh).toContain('send_alert "sre.slo_${SLO_STATUS}"');
  });
});
