#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/henotic-diagnostics"
PAYLOAD_SRC="$APP_DIR/payload-cms"
PAYLOAD_DIR="/var/www/henotic-payload"
SYNC_GOVERNANCE=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --sync-governance)
      SYNC_GOVERNANCE=true
      shift
      ;;
    *)
      echo "❌ Unknown argument: $1" >&2
      echo "Usage: $0 [--sync-governance]" >&2
      exit 1
      ;;
  esac
done

if [[ ! -d "$PAYLOAD_SRC/src" ]]; then
  echo "❌ Payload CMS source directory missing: $PAYLOAD_SRC/src" >&2
  exit 1
fi

mkdir -p "$PAYLOAD_DIR"
exec 8>"$PAYLOAD_DIR/.deploy-payload.lock"
if ! flock -w 600 8; then
  echo "❌ Another Payload deploy holds $PAYLOAD_DIR/.deploy-payload.lock — aborting." >&2
  exit 1
fi

if [[ ! -s "$PAYLOAD_DIR/.env" ]]; then
  echo "❌ Refusing to deploy Payload CMS: $PAYLOAD_DIR/.env is missing or empty (secrets would be wiped)." >&2
  exit 1
fi

echo "📦 Syncing Payload CMS source from $PAYLOAD_SRC -> $PAYLOAD_DIR (preserving .env, node_modules, .next)..."
if command -v rsync >/dev/null 2>&1; then
  mkdir -p "$PAYLOAD_DIR/src" "$PAYLOAD_DIR/scripts"
  rsync -a --delete "$PAYLOAD_SRC/src/" "$PAYLOAD_DIR/src/"
  if [[ -d "$PAYLOAD_SRC/scripts" ]]; then
    rsync -a --delete "$PAYLOAD_SRC/scripts/" "$PAYLOAD_DIR/scripts/"
  fi
else
  rm -rf "$PAYLOAD_DIR/src" "$PAYLOAD_DIR/scripts"
  cp -r "$PAYLOAD_SRC/src" "$PAYLOAD_DIR/src"
  if [[ -d "$PAYLOAD_SRC/scripts" ]]; then
    cp -r "$PAYLOAD_SRC/scripts" "$PAYLOAD_DIR/scripts"
  fi
fi

for cfg_file in package.json next.config.mjs tsconfig.json; do
  if [[ -f "$PAYLOAD_SRC/$cfg_file" ]]; then
    cp "$PAYLOAD_SRC/$cfg_file" "$PAYLOAD_DIR/$cfg_file"
  fi
done

cd "$PAYLOAD_DIR"
NEW_PKG_HASH="$(sha256sum package.json | awk '{print $1}')"
OLD_PKG_HASH="$(cat "$PAYLOAD_DIR/.pkg-hash" 2>/dev/null || true)"
if [[ ! -d "$PAYLOAD_DIR/node_modules" || "$NEW_PKG_HASH" != "$OLD_PKG_HASH" ]]; then
  echo "📥 Installing Payload CMS dependencies (package.json changed or node_modules missing)..."
  npm install --legacy-peer-deps --no-audit --no-fund
  printf '%s\n' "$NEW_PKG_HASH" > "$PAYLOAD_DIR/.pkg-hash"
else
  echo "⚡ Payload CMS package.json unchanged — reusing existing node_modules"
fi

echo "🏗️ Building Payload CMS production bundle..."
NODE_OPTIONS="--max-old-space-size=2048" NEXT_TELEMETRY_DISABLED=1 npm run build

if pm2 describe henotic-payload >/dev/null 2>&1; then
  echo "♻️ Reloading PM2 process (henotic-payload)..."
  pm2 reload "$APP_DIR/ecosystem.config.cjs" --only henotic-payload --update-env
else
  echo "🚀 Starting PM2 process (henotic-payload)..."
  pm2 start "$APP_DIR/ecosystem.config.cjs" --only henotic-payload
  pm2 save
fi

echo "🩺 Waiting for Payload CMS health check on http://127.0.0.1:3001/cms/api/health..."
PAYLOAD_HEALTHY=false
for attempt in $(seq 1 20); do
  if curl -sf "http://127.0.0.1:3001/cms/api/health" >/dev/null 2>&1 || \
     curl -sf "http://127.0.0.1:3001/cms/api/partners?limit=1" >/dev/null 2>&1; then
    PAYLOAD_HEALTHY=true
    echo "✅ Payload CMS health check passed (attempt $attempt/20)"
    break
  fi
  sleep 1.5
done

if [[ "$PAYLOAD_HEALTHY" != "true" ]]; then
  echo "❌ Payload CMS health check failed after 20 attempts!" >&2
  pm2 logs henotic-payload --lines 40 --nostream || true
  exit 1
fi

if [[ "$SYNC_GOVERNANCE" == "true" ]]; then
  echo "🔄 Running governance sync against live Payload CMS..."
  cd "$APP_DIR"
  ./node_modules/.bin/tsx --env-file=.env.local scripts/payload-seed-governance.ts --apply
fi

echo "🎉 Payload CMS deployment complete."
