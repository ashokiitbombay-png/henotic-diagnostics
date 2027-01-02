#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/henotic-diagnostics"
RELEASES_DIR="$APP_DIR/.live-releases"
CURRENT_LINK="$APP_DIR/current"
DATA_DIR="$APP_DIR/data"
KEEP_RELEASES=2
PREBUILT_TARBALL=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --prebuilt)
      if [[ $# -lt 2 || -z "${2:-}" ]]; then
        echo "❌ --prebuilt requires a tarball path." >&2
        exit 1
      fi
      PREBUILT_TARBALL="$2"
      shift 2
      ;;
    --prebuilt=*)
      PREBUILT_TARBALL="${1#--prebuilt=}"
      if [[ -z "$PREBUILT_TARBALL" ]]; then
        echo "❌ --prebuilt requires a tarball path." >&2
        exit 1
      fi
      shift
      ;;
    *)
      echo "❌ Unknown argument: $1" >&2
      echo "Usage: $0 [--prebuilt <tarball_path>]" >&2
      exit 1
      ;;
  esac
done

cd "$APP_DIR"
mkdir -p "$RELEASES_DIR" "$DATA_DIR"
exec 9>"$APP_DIR/.deploy.lock"
if ! flock -w 900 9; then
  echo "❌ Another deploy holds $APP_DIR/.deploy.lock — aborting." >&2
  exit 1
fi

if [[ ! -s "$APP_DIR/.env.local" ]]; then
  echo "❌ Refusing to deploy: $APP_DIR/.env.local is missing or empty (runtime secrets would be wiped)." >&2
  exit 1
fi

# Load .env.local for build-time Next.js configuration and NEXT_PUBLIC_* vars
if [[ -f "$APP_DIR/.env.local" ]]; then
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue
    [[ "$line" == export\ * ]] && line="${line#export }"
    if [[ "$line" =~ ^([A-Za-z_][A-Za-z0-9_]*)=(.*)$ ]]; then
      key="${BASH_REMATCH[1]}"
      val="${BASH_REMATCH[2]}"
      if [[ "$val" =~ ^\"(.*)\"$ ]]; then
        val="${BASH_REMATCH[1]}"
      elif [[ "$val" =~ ^\'(.*)\'$ ]]; then
        val="${BASH_REMATCH[1]}"
      fi
      export "$key=$val"
    fi
  done < "$APP_DIR/.env.local"
fi

# Non-blocking preflight alert audit so missing/placeholder SMTP or WhatsApp secrets surface clearly in deploy logs
is_placeholder_secret() {
  local v="${1:-}"
  [[ -z "$v" || "$v" =~ ^(\<.*\>|[Yy][Oo][Uu][Rr]_|[Pp][Aa][Ss][Tt][Ee]_|[Cc][Hh][Aa][Nn][Gg][Ee]_[Mm][Ee]) ]]
}
if is_placeholder_secret "${SMTP_PASS:-}"; then
  echo "⚠️ SMTP_PASS in $APP_DIR/.env.local is missing or a placeholder — Gmail booking alerts will be simulated until updated." >&2
fi
if is_placeholder_secret "${WHATSAPP_PHONE_NUMBER_ID:-}" && is_placeholder_secret "${WHATSAPP_API_URL:-}"; then
  echo "⚠️ WHATSAPP_PHONE_NUMBER_ID / WHATSAPP_API_URL missing in $APP_DIR/.env.local — WhatsApp alerts will rely on WABA discovery or remain simulated." >&2
fi
if is_placeholder_secret "${WHATSAPP_API_TOKEN:-}"; then
  echo "⚠️ WHATSAPP_API_TOKEN missing or placeholder in $APP_DIR/.env.local — WhatsApp Cloud API alerts will be simulated." >&2
fi
if is_placeholder_secret "${ADMIN_EXPORT_TOKEN:-}"; then
  echo "⚠️ ADMIN_EXPORT_TOKEN missing or placeholder in $APP_DIR/.env.local — run ./deploy/gcp-vm/init-ops-tokens.sh to generate secure dashboard tokens." >&2
fi

# Strip Vercel/Turbo/Nx environment flags so static build output behaves strictly as self-hosted GCP VM
for v in $(env | awk -F= '/^(VERCEL($|_)|TURBO_|NX_DAEMON$)/ {print $1}'); do
  unset "$v" || true
done

# Clean any leftover build artifacts from prior interrupted builds before installing & rebuilding
rm -rf "$APP_DIR/.next" || true

LOCKFILE_HASH_FILE="$APP_DIR/.vm-lockfile.sha256"
CURRENT_LOCKFILE_HASH=""
if [[ -f "$APP_DIR/package-lock.json" ]]; then
  CURRENT_LOCKFILE_HASH="$(sha256sum "$APP_DIR/package-lock.json" | awk '{print $1}')"
fi

if [[ -n "$PREBUILT_TARBALL" ]]; then
  if [[ ! -s "$PREBUILT_TARBALL" ]]; then
    echo "❌ Prebuilt tarball missing or empty: $PREBUILT_TARBALL" >&2
    exit 1
  fi
  STORED_LOCKFILE_HASH="$(cat "$LOCKFILE_HASH_FILE" 2>/dev/null || true)"
  if [[ ! -x "$APP_DIR/node_modules/.bin/tsx" || "$CURRENT_LOCKFILE_HASH" != "$STORED_LOCKFILE_HASH" ]]; then
    echo "📦 Syncing VM worker dependencies (tsx missing or package-lock.json changed)..."
    NODE_ENV=development npm ci
    if [[ -n "$CURRENT_LOCKFILE_HASH" ]]; then
      printf '%s\n' "$CURRENT_LOCKFILE_HASH" > "$LOCKFILE_HASH_FILE"
    fi
  else
    echo "⚡ VM worker dependencies up to date — skipping npm ci for prebuilt deploy"
  fi
else
  echo "📦 Installing production & build dependencies..."
  NODE_ENV=development npm ci
  if [[ -n "$CURRENT_LOCKFILE_HASH" ]]; then
    printf '%s\n' "$CURRENT_LOCKFILE_HASH" > "$LOCKFILE_HASH_FILE"
  fi
fi

# Purge stale Payload CMS JSON cached in Redis (wp:payload:*) before Next.js build so SSG/warm fetches read fresh CMS data
if [[ -n "${REDIS_URL:-}" ]] && command -v redis-cli >/dev/null 2>&1; then
  REDIS_HOSTPORT="$(node -e 'try{const u=new URL(process.argv[1]);console.log(`${u.hostname}|${u.port||6379}|${decodeURIComponent(u.password||"")}`);}catch{}' "$REDIS_URL" || true)"
  if [[ -n "$REDIS_HOSTPORT" ]]; then
    IFS='|' read -r REDIS_HOST REDIS_PORT REDIS_PASS <<< "$REDIS_HOSTPORT"
    DELETED_PAYLOAD_KEYS=0
    if [[ -n "$REDIS_PASS" ]]; then
      export REDISCLI_AUTH="$REDIS_PASS"
    fi
    while IFS= read -r rkey; do
      if [[ -n "$rkey" ]]; then
        redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" --no-auth-warning UNLINK "$rkey" >/dev/null 2>&1 || true
        DELETED_PAYLOAD_KEYS=$((DELETED_PAYLOAD_KEYS + 1))
      fi
    done < <(redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" --no-auth-warning --scan --pattern 'wp:payload:*' 2>/dev/null || true)
    unset REDISCLI_AUTH REDIS_PASS
    echo "🧹 Flushed ${DELETED_PAYLOAD_KEYS} stale Redis wp:payload:* cache key(s) prior to build"
  fi
fi

if [[ -n "$PREBUILT_TARBALL" ]]; then
  echo "📦 Extracting prebuilt standalone release from $PREBUILT_TARBALL..."
  mkdir -p .next/standalone
  tar -xzf "$PREBUILT_TARBALL" -C .next/standalone
  if [[ ! -f ".next/standalone/server.js" ]]; then
    echo "❌ Extracted prebuilt tarball is missing .next/standalone/server.js!" >&2
    exit 1
  fi
  if [[ ! -d ".next/standalone/public" ]]; then
    cp -r public .next/standalone/public
  fi
  if [[ ! -d ".next/standalone/.next/static" ]]; then
    echo "❌ Extracted prebuilt tarball is missing .next/standalone/.next/static!" >&2
    exit 1
  fi
else
  echo "🏗️ Building Next.js standalone production bundle..."
  NODE_OPTIONS="--max-old-space-size=4096" NEXT_TELEMETRY_DISABLED=1 npm run build

  echo "📂 Copying public assets and static chunks into standalone bundle..."
  rm -rf .next/standalone/public
  cp -r public .next/standalone/public

  mkdir -p .next/standalone/.next
  rm -rf .next/standalone/.next/static
  cp -r .next/static .next/standalone/.next/static
fi

PREV_RELEASE="$(readlink -f "$CURRENT_LINK" 2>/dev/null || true)"

OWN_MANIFEST="$APP_DIR/.next/standalone/.next/static/.own-static-manifest"
: > "$OWN_MANIFEST"
for sub in chunks media; do
  if [[ -d "$APP_DIR/.next/standalone/.next/static/$sub" ]]; then
    while IFS= read -r -d '' own_file; do
      rel="${own_file#"$APP_DIR/.next/standalone/.next/static/"}"
      if [[ -n "$rel" ]]; then
        printf '%s\n' "$rel" >> "$OWN_MANIFEST"
      fi
    done < <(find "$APP_DIR/.next/standalone/.next/static/$sub" -type f -print0)
  fi
done
LC_ALL=C sort -u "$OWN_MANIFEST" -o "$OWN_MANIFEST" || true

if [[ -n "$PREV_RELEASE" && -d "$PREV_RELEASE/.next/static" ]]; then
  echo "🛡️ Preserving previous release static chunks/media for zero-404 cache transitions..."
  PRESERVED_COUNT=0

  copy_prev_static_file() {
    local rel="$1"
    rel="${rel#./}"
    if [[ -z "$rel" ]]; then
      return 0
    fi
    if [[ "$rel" != chunks/* && "$rel" != media/* ]]; then
      return 0
    fi
    if [[ "$rel" == *..* ]]; then
      return 0
    fi
    local src_file="$PREV_RELEASE/.next/static/$rel"
    local dest_file="$APP_DIR/.next/standalone/.next/static/$rel"
    if [[ -f "$src_file" && ! -e "$dest_file" ]]; then
      mkdir -p "$(dirname "$dest_file")"
      if cp -p "$src_file" "$dest_file" 2>/dev/null; then
        PRESERVED_COUNT=$((PRESERVED_COUNT + 1))
      fi
    fi
  }

  PREV_MANIFEST="$PREV_RELEASE/.next/static/.own-static-manifest"
  if [[ -f "$PREV_MANIFEST" ]]; then
    while IFS= read -r relfile || [[ -n "$relfile" ]]; do
      if [[ -n "$relfile" ]]; then
        copy_prev_static_file "$relfile"
      fi
    done < "$PREV_MANIFEST"
  else
    for sub in chunks media; do
      if [[ -d "$PREV_RELEASE/.next/static/$sub" ]]; then
        while IFS= read -r -d '' src_abs; do
          relfile="${src_abs#"$PREV_RELEASE/.next/static/"}"
          if [[ -n "$relfile" ]]; then
            copy_prev_static_file "$relfile"
          fi
        done < <(find "$PREV_RELEASE/.next/static/$sub" -type f -print0)
      fi
    done
  fi

  for sub in chunks media; do
    if [[ -d "$PREV_RELEASE/.next/static/$sub" ]]; then
      while IFS= read -r -d '' recent_abs; do
        relfile="${recent_abs#"$PREV_RELEASE/.next/static/"}"
        if [[ -n "$relfile" ]]; then
          copy_prev_static_file "$relfile"
        fi
      done < <(find "$PREV_RELEASE/.next/static/$sub" -type f -mtime -1 -print0)
    fi
  done

  echo "🛡️ Preserved ${PRESERVED_COUNT} static chunk/media files from previous release ($PREV_RELEASE)"
fi

if [[ -f "src/lib/wordpress/failsafe-cache.json" && ! -f ".next/standalone/src/lib/wordpress/failsafe-cache.json" ]]; then
  mkdir -p .next/standalone/src/lib/wordpress
  cp "src/lib/wordpress/failsafe-cache.json" ".next/standalone/src/lib/wordpress/failsafe-cache.json"
fi

if [[ -d "src/config/llms" ]]; then
  mkdir -p .next/standalone/src/config/llms
  cp -r src/config/llms/* .next/standalone/src/config/llms/
fi

RELEASE_ID="$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
RELEASE_DIR="$RELEASES_DIR/$RELEASE_ID"

echo "🔄 Activating release $RELEASE_ID..."
mv .next/standalone "$RELEASE_DIR"
if [[ ! -s "$APP_DIR/.env.local" ]]; then
  echo "❌ Refusing to activate release $RELEASE_ID: $APP_DIR/.env.local is missing or empty." >&2
  rm -rf "$RELEASE_DIR" || true
  exit 1
fi
cp "$APP_DIR/.env.local" "$RELEASE_DIR/.env.local"
chmod 600 "$RELEASE_DIR/.env.local"
ln -sfn "$RELEASE_DIR" "$CURRENT_LINK"

# Purge leftover .next build cache, prebuilt tarball & npm download cache immediately (live PM2 runs from $CURRENT_LINK)
rm -rf "$APP_DIR/.next" "$HOME/.npm/_cacache" "$HOME/.npm/_logs" 2>/dev/null || true
if [[ -n "$PREBUILT_TARBALL" ]]; then
  rm -f "$PREBUILT_TARBALL" 2>/dev/null || true
fi

if pm2 describe henotic-web >/dev/null 2>&1; then
  echo "♻️ Reloading PM2 cluster (henotic-web)..."
  pm2 reload "$APP_DIR/ecosystem.config.cjs" --only henotic-web --update-env
else
  echo "🚀 Starting PM2 cluster (henotic-web)..."
  pm2 start "$APP_DIR/ecosystem.config.cjs" --only henotic-web
  pm2 save
fi

echo "🩺 Waiting for http://127.0.0.1:3000/api/health..."
HEALTHY=false
for attempt in $(seq 1 20); do
  if curl -sf "http://127.0.0.1:3000/api/health" >/dev/null 2>&1; then
    HEALTHY=true
    echo "✅ Health check passed (attempt $attempt/20)"
    break
  fi
  sleep 1.5
done

if [[ "$HEALTHY" != "true" ]]; then
  echo "❌ Health check failed after 20 attempts!" >&2
  pm2 logs henotic-web --lines 40 --nostream || true
  if [[ -n "$PREV_RELEASE" && -d "$PREV_RELEASE" && -f "$PREV_RELEASE/server.js" && "$PREV_RELEASE" != "$RELEASE_DIR" ]]; then
    echo "⏪ Automatically rolling back to previous healthy release: $PREV_RELEASE" >&2
    ln -sfn "$PREV_RELEASE" "$CURRENT_LINK"
    pm2 reload "$APP_DIR/ecosystem.config.cjs" --only henotic-web --update-env || true
    rm -rf "$RELEASE_DIR" || true
    for rb_attempt in $(seq 1 15); do
      if curl -sf "http://127.0.0.1:3000/api/health" >/dev/null 2>&1; then
        echo "✅ Automatic rollback succeeded ($PREV_RELEASE)" >&2
        break
      fi
      sleep 1
    done
  else
    echo "⚠️ No valid previous release available for automatic rollback; keeping current state." >&2
  fi
  exit 1
fi

if [[ -n "${REVALIDATION_SECRET:-}" ]]; then
  echo "🧹 Triggering full ISR/Redis/Nginx/Cloudflare revalidation purge..."
  curl -sf --max-time 15 -X POST "http://127.0.0.1:3000/api/revalidate" \
    -H "Content-Type: application/json" \
    -d "{\"secret\":\"${REVALIDATION_SECRET}\",\"purge\":true}" >/dev/null || true
fi

if [[ -x "$APP_DIR/node_modules/.bin/tsx" ]]; then
  echo "⚙️ Registering scheduled PM2 maintenance worker (henotic-worker)..."
  if pm2 describe henotic-worker >/dev/null 2>&1; then
    pm2 reload "$APP_DIR/ecosystem.config.cjs" --only henotic-worker --update-env || true
  else
    pm2 start "$APP_DIR/ecosystem.config.cjs" --only henotic-worker || true
  fi
  pm2 save || true
fi

ACTIVE_RELEASE="$(readlink -f "$CURRENT_LINK" || true)"
mapfile -t RELEASES < <(ls -1dt "$RELEASES_DIR"/*/ 2>/dev/null || true)
if (( ${#RELEASES[@]} > KEEP_RELEASES )); then
  for old_rel in "${RELEASES[@]:KEEP_RELEASES}"; do
    old_rel="${old_rel%/}"
    if [[ -n "$ACTIVE_RELEASE" && "$(readlink -f "$old_rel")" == "$ACTIVE_RELEASE" ]]; then
      continue
    fi
    echo "🧹 Pruning old release: $old_rel"
    rm -rf "$old_rel"
  done
fi

echo "🧹 Enforcing ISR disk-cache cap, 10-minute prune cron & daily lead backup cron..."
chmod +x "$APP_DIR/deploy/gcp-vm/prune-isr-cache.sh" "$APP_DIR/deploy/gcp-vm/backup-leads.sh" "$APP_DIR/deploy/gcp-vm/verify-pg-backup.sh" "$APP_DIR/deploy/gcp-vm/sre-watchdog.sh" || true

ensure_cron_job() {
  local marker="$1"
  local cron_line="$2"
  local existing filtered
  existing="$(crontab -l 2>/dev/null || true)"
  if ! printf '%s\n' "$existing" | grep -qxF "$cron_line"; then
    filtered="$(printf '%s\n' "$existing" | grep -vF "$marker" || true)"
    {
      [[ -n "$filtered" ]] && printf '%s\n' "$filtered"
      printf '%s\n' "$cron_line"
    } | crontab - || true
  fi
}

remove_cron_job() {
  local marker="$1"
  local existing filtered
  existing="$(crontab -l 2>/dev/null || true)"
  if printf '%s\n' "$existing" | grep -qF "$marker"; then
    filtered="$(printf '%s\n' "$existing" | grep -vF "$marker" || true)"
    if [[ -n "$filtered" ]]; then
      printf '%s\n' "$filtered" | crontab - || true
    else
      crontab -r 2>/dev/null || true
    fi
  fi
}

if sudo -n true 2>/dev/null; then
  sudo -n install -m 0755 "$APP_DIR/deploy/gcp-vm/prune-isr-cache.sh" /usr/local/bin/prune-isr-cache.sh
  printf '%s\n' \
    '/var/log/pm2/*.log {' \
    '    daily' \
    '    rotate 7' \
    '    maxsize 25M' \
    '    compress' \
    '    delaycompress' \
    '    missingok' \
    '    notifempty' \
    '    copytruncate' \
    '}' \
    | sudo -n tee /etc/logrotate.d/henotic-pm2 >/dev/null
  sudo -n chown root:root /etc/logrotate.d/henotic-pm2
  sudo -n chmod 0644 /etc/logrotate.d/henotic-pm2
  printf '%s\n' \
    'SHELL=/bin/bash' \
    'PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin' \
    '*/10 * * * * root /usr/local/bin/prune-isr-cache.sh >> /var/log/pm2/isr-prune.log 2>&1' \
    | sudo -n tee /etc/cron.d/henotic-prune-isr >/dev/null
  sudo -n chown root:root /etc/cron.d/henotic-prune-isr
  sudo -n chmod 0644 /etc/cron.d/henotic-prune-isr
  sudo -n /usr/local/bin/prune-isr-cache.sh || true
  if command -v crontab >/dev/null 2>&1; then
    remove_cron_job "prune-isr-cache.sh"
  fi
else
  bash "$APP_DIR/deploy/gcp-vm/prune-isr-cache.sh" || true
  if command -v crontab >/dev/null 2>&1; then
    if [[ -f /etc/cron.d/henotic-prune-isr ]]; then
      remove_cron_job "prune-isr-cache.sh"
    else
      ensure_cron_job "prune-isr-cache.sh" "*/10 * * * * /var/www/henotic-diagnostics/deploy/gcp-vm/prune-isr-cache.sh >> /var/log/pm2/isr-prune.log 2>&1"
    fi
  fi
fi

if command -v crontab >/dev/null 2>&1; then
  ensure_cron_job "backup-leads.sh" "30 2 * * * /var/www/henotic-diagnostics/deploy/gcp-vm/backup-leads.sh >> /var/log/pm2/backup-leads.log 2>&1"
  ensure_cron_job "backup-postgres.sh" "0 3 * * * /var/www/henotic-diagnostics/deploy/gcp-vm/backup-postgres.sh >> /var/log/pm2/backup-postgres.log 2>&1"
  ensure_cron_job "src/workers/build-coverage.ts" "5 3 * * * cd /var/www/henotic-diagnostics && LEAD_DATA_DIR=/var/www/henotic-diagnostics/data ./node_modules/.bin/tsx --env-file=.env.local src/workers/build-coverage.ts >> /var/log/pm2/worker-coverage.log 2>&1"
  ensure_cron_job "src/workers/run-quality-gate.ts" "15 3 * * * cd /var/www/henotic-diagnostics && LEAD_DATA_DIR=/var/www/henotic-diagnostics/data ./node_modules/.bin/tsx --env-file=.env.local src/workers/run-quality-gate.ts --source=auto --write-snapshot >> /var/log/pm2/worker-quality-gate.log 2>&1"
  ensure_cron_job "src/workers/check-partner-expiry.ts" "30 3 * * * cd /var/www/henotic-diagnostics && LEAD_DATA_DIR=/var/www/henotic-diagnostics/data ./node_modules/.bin/tsx --env-file=.env.local src/workers/check-partner-expiry.ts >> /var/log/pm2/worker-partner-expiry.log 2>&1"
  ensure_cron_job "verify-pg-backup.sh" "35 3 * * * /var/www/henotic-diagnostics/deploy/gcp-vm/verify-pg-backup.sh >> /var/log/pm2/verify-pg-backup.log 2>&1"
  ensure_cron_job "src/workers/purge-expired-prescriptions.ts" "45 3 * * * cd /var/www/henotic-diagnostics && LEAD_DATA_DIR=/var/www/henotic-diagnostics/data ./node_modules/.bin/tsx --env-file=.env.local src/workers/purge-expired-prescriptions.ts --apply >> /var/log/pm2/worker-rx-purge.log 2>&1"
  ensure_cron_job "src/workers/retry-webhooks.ts" "*/5 * * * * cd /var/www/henotic-diagnostics && LEAD_DATA_DIR=/var/www/henotic-diagnostics/data ./node_modules/.bin/tsx --env-file=.env.local src/workers/retry-webhooks.ts >> /var/log/pm2/worker-webhooks.log 2>&1"
  ensure_cron_job "sre-watchdog.sh" "*/5 * * * * /var/www/henotic-diagnostics/deploy/gcp-vm/sre-watchdog.sh >> /var/log/pm2/sre-watchdog.log 2>&1"
fi

# Sync live Nginx cache directives safely without disturbing Certbot 443 TLS config, flush stale proxy cache, and purge Cloudflare if configured
NGINX_SITE_FILE="/etc/nginx/sites-available/henotic-diagnostics"
if [[ -f "$NGINX_SITE_FILE" ]] && sudo -n true 2>/dev/null; then
  sudo -n cp "$NGINX_SITE_FILE" "${NGINX_SITE_FILE}.bak"
  sudo -n sed -i -E \
    -e 's/max_size=(10g|2g)/max_size=1g/g' \
    -e 's/proxy_cache_valid[[:space:]]+200[[:space:]]+(10m|1h);/proxy_cache_valid 200 6h;/g' \
    -e 's/proxy_cache_valid[[:space:]]+301[[:space:]]+302[[:space:]]+1h;/proxy_cache_valid 301 302 308 1h;/g' \
    -e '/location = \/favicon\.ico \{/,/\}/ s|add_header Cache-Control "public, max-age=86400" always;|add_header Cache-Control "public, max-age=31536000, immutable" always;|' \
    "$NGINX_SITE_FILE"
  if ! sudo -n grep -q 'add_header X-Robots-Tag "noindex, nofollow" always;' "$NGINX_SITE_FILE"; then
    sudo -n sed -i -E \
      '/location \/_next\/static\/ \{/,/\}/ s|add_header Cache-Control "public, max-age=31536000, immutable";|add_header Cache-Control "public, max-age=31536000, immutable" always;\n        add_header X-Robots-Tag "noindex, nofollow" always;|' \
      "$NGINX_SITE_FILE"
  fi
  if sudo -n nginx -t 2>/dev/null; then
    sudo -n systemctl reload nginx || true
    sudo -n rm -f "${NGINX_SITE_FILE}.bak"
    echo "🔧 Verified & reloaded Nginx config (max_size=1g, 200 TTL=6h)"
  else
    echo "⚠️ Nginx config test failed after patch; restoring backup!" >&2
    sudo -n mv "${NGINX_SITE_FILE}.bak" "$NGINX_SITE_FILE" || true
  fi
  for nginx_marker in \
    'location ^~ /_next/image' \
    'location = /api/leads/stream' \
    'location ^~ /admin' \
    'av[-_]?scan' \
    'llms\.txt|llms-full\.txt' \
    'proxy_cache_key "$henotic_cache_scheme$request_method$host$uri";' \
    '127.0.0.1:8081'; do
    if sudo -n grep -qF "$nginx_marker" "$NGINX_SITE_FILE"; then
      echo "✅ Nginx directive verified: $nginx_marker"
    else
      echo "⚠️ Nginx directive drift detected (missing): $nginx_marker — reconcile with deploy/gcp-vm/nginx-henotic.conf" >&2
    fi
  done
fi

HAS_SUDO=false
if sudo -n true 2>/dev/null; then
  HAS_SUDO=true
else
  echo "⚠️ Deploy user ($USER) does not have NOPASSWD sudo; Nginx config sync/restart and root-owned cache purge may be skipped." >&2
fi

NGINX_CACHE_DIRS_RAW="/var/cache/nginx/henotic"
for cfg in /etc/nginx/nginx.conf /etc/nginx/conf.d/*.conf /etc/nginx/sites-enabled/* /etc/nginx/sites-available/*; do
  if [[ "$HAS_SUDO" == "true" ]]; then
    if sudo -n test -f "$cfg" 2>/dev/null; then
      FOUND_DIRS="$(sudo -n awk '$1 == "proxy_cache_path" {print $2}' "$cfg" 2>/dev/null || true)"
      if [[ -n "$FOUND_DIRS" ]]; then
        NGINX_CACHE_DIRS_RAW="${NGINX_CACHE_DIRS_RAW}"$'\n'"${FOUND_DIRS}"
      fi
    fi
  elif [[ -f "$cfg" ]]; then
    FOUND_DIRS="$(awk '$1 == "proxy_cache_path" {print $2}' "$cfg" 2>/dev/null || true)"
    if [[ -n "$FOUND_DIRS" ]]; then
      NGINX_CACHE_DIRS_RAW="${NGINX_CACHE_DIRS_RAW}"$'\n'"${FOUND_DIRS}"
    fi
  fi
done

NGINX_CACHE_DIRS=()
while IFS= read -r cache_dir; do
  if [[ -n "$cache_dir" && "$cache_dir" == /var/cache/* ]]; then
    NGINX_CACHE_DIRS+=("$cache_dir")
  fi
done < <(printf '%s\n' "$NGINX_CACHE_DIRS_RAW" | LC_ALL=C sort -u)

for cache_dir in "${NGINX_CACHE_DIRS[@]}"; do
  if [[ "$cache_dir" == */henotic-img ]]; then
    echo "🖼️ Preserving persistent image cache ($cache_dir) across HTML deploy"
    continue
  fi
  if [[ "$HAS_SUDO" == "true" ]]; then
    if sudo -n test -d "$cache_dir" 2>/dev/null; then
      BEFORE_CACHE_COUNT="$(sudo -n find "$cache_dir" -type f 2>/dev/null | wc -l || echo 0)"
      sudo -n find "$cache_dir" -mindepth 1 -delete 2>/dev/null || true
      AFTER_CACHE_COUNT="$(sudo -n find "$cache_dir" -type f 2>/dev/null | wc -l || echo 0)"
      echo "🧹 Flushed Nginx proxy cache ($cache_dir via sudo): ${BEFORE_CACHE_COUNT} -> ${AFTER_CACHE_COUNT} cached files"
    else
      echo "ℹ️ Nginx cache directory $cache_dir does not exist"
    fi
  elif [[ -d "$cache_dir" ]]; then
    BEFORE_CACHE_COUNT="$(find "$cache_dir" -type f 2>/dev/null | wc -l || echo 0)"
    find "$cache_dir" -mindepth 1 -delete 2>/dev/null || true
    AFTER_CACHE_COUNT="$(find "$cache_dir" -type f 2>/dev/null | wc -l || echo 0)"
    echo "⚠️ Attempted non-sudo flush of $cache_dir: ${BEFORE_CACHE_COUNT} -> ${AFTER_CACHE_COUNT} cached files"
  else
    echo "⚠️ Nginx cache directory $cache_dir not found or inaccessible" >&2
  fi
done

if [[ "$HAS_SUDO" == "true" ]]; then
  if sudo -n nginx -t 2>/dev/null; then
    sudo -n systemctl restart nginx || sudo -n systemctl reload nginx || true
    echo "🔄 Restarted Nginx to clear in-memory proxy cache keys_zone"
  else
    echo "⚠️ Skipping Nginx restart because nginx -t failed" >&2
  fi
fi

# Verify active stylesheet exists on disk & warm core routes cleanly via loopback 8081 and 443
SAMPLE_CSS_PATH="$(curl -sf -H 'Host: www.henoticdiagnostics.com' 'http://127.0.0.1:3000/' | grep -oE '/_next/static/[^"]+\.css' | head -n 1 || true)"
if [[ -n "$SAMPLE_CSS_PATH" ]]; then
  DISK_CSS_PATH="$CURRENT_LINK/.next/static/${SAMPLE_CSS_PATH#/_next/static/}"
  if [[ -f "$DISK_CSS_PATH" ]]; then
    echo "✅ Verified active homepage stylesheet exists on disk: $SAMPLE_CSS_PATH"
  else
    echo "❌ Missing active homepage stylesheet on disk: $DISK_CSS_PATH" >&2
    exit 1
  fi
fi

echo "🔥 Warming loopback Nginx cache on key core & DEXA routes (8081 + 443)..."
for warm_path in / /sitemap /services /about-us /contact /pricing /tools /pay-online /locations /doctors /llms.txt /llms-full.txt /city/mumbai /sitemaps/core.xml /sitemaps/services-ct-scans.xml /sitemaps/services-pet-ct-scans.xml /sitemaps/services-mri-services.xml /sitemaps/services-cardiology.xml /sitemaps/services-liver-fibroscan.xml /sitemaps/services-genomic-sequencing.xml /sitemaps/services-microbiome-testing.xml /sitemaps/services-urology-tests.xml /services/ct-scans /services/ct-scans/ct-scan /services/ct-scans/hrct-chest/navi-mumbai/kharghar /services/ct-scans/ct-brain/pune/ravet /services/pet-ct-scans /services/pet-ct-scans/pet-ct /services/pet-ct-scans/psma-pet-scan/navi-mumbai/kharghar /services/pet-ct-scans/dtpa-scan/pune/ravet /api/schema/pet-ct-scans /guides/digital-tof-pet-ct-vs-spect-gamma-vs-ct-mri /services/cardiology /services/cardiology/2d-echo /services/cardiology/interventional-cardiology /services/cardiology/interventional-cardiology/coronary-angioplasty /api/schema/interventional-cardiology /sitemaps/services-interventional-cardiology.xml /guides/coronary-angioplasty-vs-stenting-vs-ffr-ivus-tavr-guide /guides/ecg-vs-2d-echo-vs-tmt-vs-holter-cardiac-test-guide /services/liver-health /services/liver-health/liver-fibrosis-assessment /services/liver-health/liver-fibrosis-assessment/liver-fibroscan /api/schema/liver-fibroscan /guides/fibroscan-vs-liver-ultrasound-vs-lft-fatty-liver-guide /services/genomic-sequencing /services/genomic-sequencing/whole-genome-sequencing /services/microbiome-testing /services/microbiome-testing/16s-rrna-sequencing /services/urology-tests /services/urology-tests/uroflowmetry /services/bone-health /services/bone-health/dexa-bone-scan /services/bone-health/osteoporosis-screening /services/bone-health/dexa-scan-body-fat /services/bone-health/dexa-bone-scan/mumbai /services/bone-health/dexa-bone-scan/navi-mumbai /services/bone-health/dexa-bone-scan/prabhadevi /services/mri-services /services/mri-services/mri-scan /sitemap-mri-scans.xml /services/health-checkups /services/health-checkups/full-body-checkup /services/health-checkups/master-health-checkup /services/health-checkups/full-body-checkup/mumbai /services/health-checkups/full-body-checkup/navi-mumbai /services/ultrasound-sonography /services/ultrasound-sonography/ultrasound-scan /services/ultrasound-sonography/ultrasound-scan/mumbai /services/ultrasound-sonography/ultrasound-scan/navi-mumbai /services/ultrasound-sonography/ultrasound-scan/kharghar /services/pregnancy-fetal-medicine /services/pregnancy-fetal-medicine/pregnancy-sonography /services/pregnancy-fetal-medicine/pregnancy-sonography/mumbai /services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai /services/pregnancy-fetal-medicine/pregnancy-sonography/kharghar /services/doppler-studies /services/doppler-studies/color-doppler /services/doppler-studies/color-doppler/mumbai /services/doppler-studies/color-doppler/navi-mumbai /services/doppler-studies/color-doppler/kharghar /services/diagnostic-services /services/diagnostic-services/diagnostic-center /services/diagnostic-services/diagnostic-center/mumbai /services/diagnostic-services/diagnostic-center/navi-mumbai /services/diagnostic-services/diagnostic-center/kharghar /services/pathology-lab-tests /services/pathology-lab-tests/blood-test /services/pathology-lab-tests/blood-test/mumbai /services/pathology-lab-tests/blood-test/navi-mumbai /services/pathology-lab-tests/blood-test/kharghar /services/breast-imaging /services/breast-imaging/mammography /services/breast-imaging/3d-mammography /services/breast-imaging/sonomammography /services/breast-imaging/mammography/mumbai /services/breast-imaging/mammography/navi-mumbai /services/breast-imaging/mammography/kharghar /services/womens-fertility /services/womens-fertility/follicular-study /services/womens-fertility/hsg-test /services/womens-fertility/ssg-test /services/womens-fertility/follicular-study/mumbai /services/womens-fertility/follicular-study/navi-mumbai /services/womens-fertility/follicular-study/kharghar /services/prenatal-testing /services/prenatal-testing/nipt-test /services/prenatal-testing/nipt-test/mumbai /services/prenatal-testing/nipt-test/navi-mumbai /services/allergy-testing /services/allergy-testing/allergy-blood-test /services/allergy-testing/comprehensive-allergy-panel /services/allergy-testing/allergy-blood-test/mumbai /services/allergy-testing/allergy-blood-test/navi-mumbai /services/liquid-biopsy /services/liquid-biopsy/liquid-biopsy-ngs /services/liquid-biopsy/comprehensive-liquid-biopsy-cgp /services/liquid-biopsy/ctdna-mrd-liquid-biopsy /services/liquid-biopsy/liquid-biopsy-ngs/mumbai /services/liquid-biopsy/liquid-biopsy-ngs/navi-mumbai /services/genetic-testing /services/genetic-testing/whole-exome-sequencing /services/genetic-testing/whole-exome-sequencing/mumbai /services/genetic-testing/whole-exome-sequencing/south-mumbai /services/mri-scan/south-mumbai/prabhadevi /services/mri-scan/south-mumbai/dadar /services/mri-scan/south-mumbai/colaba /services/ct-scan/south-mumbai/prabhadevi /services/ct-scan/south-mumbai/dadar /services/2d-echo/south-mumbai/dadar /services/health-checkups/full-body-checkup/navi-mumbai/kharghar /services/health-checkups/full-body-checkup/pune/baner /services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar /services/liver-health/liver-fibrosis-assessment/liver-fibroscan/mumbai/andheri /services/mri-services/mri-scan/navi-mumbai/kharghar /services/ultrasound-sonography/ultrasound-scan/navi-mumbai/kharghar /services/pregnancy-fetal-medicine/nt-scan/navi-mumbai/kharghar /services/pathology-lab-tests/blood-test/navi-mumbai/kharghar; do
  curl -sf -o /dev/null --max-time 10 \
    -H "Host: www.henoticdiagnostics.com" \
    -H "X-Cache-Refresh: 1" \
    -H "X-Cache-Refresh-Scheme: https" \
    "http://127.0.0.1:8081${warm_path}" || true
  curl -sfk -o /dev/null --max-time 10 \
    --resolve www.henoticdiagnostics.com:443:127.0.0.1 \
    -H "X-Cache-Refresh: 1" \
    "https://www.henoticdiagnostics.com${warm_path}" || true
done
echo "✅ Loopback Nginx cache warm complete"

echo "🖼️ Warming persistent /_next/image hero assets (AVIF/WebP)..."
for img_query in \
  'url=https%3A%2F%2Fcdn.henoticdiagnostics.com%2FReception%2520Area%2Fhenotic-diagnostics-mri-scan-panvel.webp&w=640&q=75' \
  'url=https%3A%2F%2Fcdn.henoticdiagnostics.com%2FReception%2520Area%2Fhenotic-diagnostics-mri-scan-panvel.webp&w=1080&q=75' \
  'url=https%3A%2F%2Fcdn.henoticdiagnostics.com%2FHero%2520Image%2Fmedical-imaging-diagnostics-henotic-diagnostics-hero-image.webp&w=640&q=60' \
  'url=https%3A%2F%2Fcdn.henoticdiagnostics.com%2FHero%2520Image%2Fmedical-imaging-diagnostics-henotic-diagnostics-hero-image.webp&w=1200&q=60'; do
  curl -sfk -o /dev/null --max-time 12 \
    --resolve www.henoticdiagnostics.com:443:127.0.0.1 \
    -H "Accept: image/avif,image/webp,*/*" \
    "https://www.henoticdiagnostics.com/_next/image?${img_query}" || true
done
echo "✅ Hero /_next/image warm complete"

echo "🔎 Verifying live local HTTPS CSS assets for / and /sitemap..."
for verify_path in / /sitemap; do
  LIVE_HTML="$(curl -sfk --max-time 10 --resolve www.henoticdiagnostics.com:443:127.0.0.1 "https://www.henoticdiagnostics.com${verify_path}" || true)"
  if [[ -z "$LIVE_HTML" ]]; then
    echo "⚠️ Could not fetch https://www.henoticdiagnostics.com${verify_path} via loopback 443" >&2
    continue
  fi
  CSS_LIST="$(printf '%s' "$LIVE_HTML" | grep -oE '/_next/static/[^"]+\.css' | LC_ALL=C sort -u || true)"
  if [[ -z "$CSS_LIST" ]]; then
    echo "⚠️ No stylesheet links extracted from ${verify_path}" >&2
    continue
  fi
  while IFS= read -r css_url; do
    if [[ -n "$css_url" ]]; then
      css_code="$(curl -sk -o /dev/null -w '%{http_code}' --max-time 10 --resolve www.henoticdiagnostics.com:443:127.0.0.1 "https://www.henoticdiagnostics.com${css_url}" || echo "000")"
      if [[ "$css_code" == "200" ]]; then
        echo "✅ Live HTTPS ${verify_path} CSS OK (200): ${css_url}"
      else
        echo "⚠️ Live HTTPS ${verify_path} CSS returned ${css_code}: ${css_url}" >&2
      fi
    fi
  done <<< "$CSS_LIST"
done

if [[ -n "${CLOUDFLARE_ZONE_ID:-}" && -n "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  CF_STATUS="$(curl -s -o /dev/null -w "%{http_code}" -X POST \
    "https://api.cloudflare.com/client/v4/zones/${CLOUDFLARE_ZONE_ID}/purge_cache" \
    -H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" \
    -H "Content-Type: application/json" \
    --data '{"purge_everything":true}' || echo "000")"
  echo "☁️ Cloudflare cache purge HTTP status: $CF_STATUS"
else
  echo "ℹ️ CLOUDFLARE_ZONE_ID/CLOUDFLARE_API_TOKEN not set; skipping Cloudflare API purge."
fi

git gc --auto 2>/dev/null || true

echo "=== Post-deploy disk space (df -h /) ==="
df -h / || true

echo "🎉 Deployment complete: $RELEASE_ID"
