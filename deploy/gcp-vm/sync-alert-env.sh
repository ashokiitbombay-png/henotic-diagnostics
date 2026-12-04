#!/usr/bin/env bash
set -euo pipefail

# Idempotent GCP VM helper to configure Gmail SMTP + WhatsApp Cloud API alert secrets
# in /var/www/henotic-diagnostics/.env.local, sync to current/.env.local, reload PM2,
# and flush stale Nginx HTML cache without storing secrets in Git.
#
# Usage:
#   SMTP_PASS="16charapppass" WHATSAPP_API_TOKEN="EAA..." \
#   WHATSAPP_PHONE_NUMBER_ID="1547994531712020" \
#   bash /var/www/henotic-diagnostics/deploy/gcp-vm/sync-alert-env.sh

APP_DIR="/var/www/henotic-diagnostics"
MASTER_ENV="$APP_DIR/.env.local"
CURRENT_ENV="$APP_DIR/current/.env.local"

mkdir -p "$APP_DIR"
touch "$MASTER_ENV"
chmod 600 "$MASTER_ENV"

ADMIN_EMAIL="${ADMIN_EMAIL:-ashokiitbombay@gmail.com}"
SMTP_HOST="${SMTP_HOST:-smtp.gmail.com}"
SMTP_PORT="${SMTP_PORT:-465}"
SMTP_USER="${SMTP_USER:-ashokiitbombay@gmail.com}"
SMTP_FROM="${SMTP_FROM:-ashokiitbombay@gmail.com}"
SMTP_PASS="${SMTP_PASS:-}"

WHATSAPP_ADMIN_PHONE="${WHATSAPP_ADMIN_PHONE:-918879327184}"
WHATSAPP_BUSINESS_ACCOUNT_ID="${WHATSAPP_BUSINESS_ACCOUNT_ID:-2259362567974667}"
WHATSAPP_PHONE_NUMBER_ID="${WHATSAPP_PHONE_NUMBER_ID:-}"
WHATSAPP_GRAPH_VERSION="${WHATSAPP_GRAPH_VERSION:-v21.0}"
WHATSAPP_ADMIN_TEMPLATE_NAME="${WHATSAPP_ADMIN_TEMPLATE_NAME:-booking_confirmation}"
WHATSAPP_PATIENT_TEMPLATE_NAME="${WHATSAPP_PATIENT_TEMPLATE_NAME:-booking_confirmation}"
WHATSAPP_TEMPLATE_LANG="${WHATSAPP_TEMPLATE_LANG:-en}"
WHATSAPP_API_TOKEN="${WHATSAPP_API_TOKEN:-}"

if [[ -z "$SMTP_PASS" ]] && [[ -t 0 ]]; then
  read -rsp "Enter Gmail 16-char App Password (SMTP_PASS, leave blank to keep existing): " SMTP_PASS
  echo ""
fi
if [[ -z "$WHATSAPP_PHONE_NUMBER_ID" ]] && [[ -t 0 ]]; then
  read -rp "Enter WhatsApp Phone Number ID (leave blank to keep existing): " WHATSAPP_PHONE_NUMBER_ID
fi
if [[ -z "$WHATSAPP_API_TOKEN" ]] && [[ -t 0 ]]; then
  read -rsp "Enter WhatsApp System User Access Token (WHATSAPP_API_TOKEN, leave blank to keep existing): " WHATSAPP_API_TOKEN
  echo ""
fi

# Strip spaces from Gmail App Password if copied with spaces (e.g. "abcd efgh ijkl mnop")
SMTP_PASS="${SMTP_PASS//[[:space:]]/}"

upsert_env_var() {
  local file="$1"
  local key="$2"
  local value="$3"
  if [[ -z "$value" ]]; then
    return 0
  fi
  local escaped
  escaped="${value//\\/\\\\}"
  escaped="${escaped//\"/\\\"}"
  local tmp_file
  tmp_file="$(mktemp)"
  awk -v k="$key" '
    $0 ~ "^[[:space:]]*(#[[:space:]]*)?(export[[:space:]]+)?" k "=" { next }
    { print }
  ' "$file" > "$tmp_file"
  printf '%s="%s"\n' "$key" "$escaped" >> "$tmp_file"
  mv "$tmp_file" "$file"
  chmod 600 "$file"
}

upsert_env_var "$MASTER_ENV" "ADMIN_EMAIL" "$ADMIN_EMAIL"
upsert_env_var "$MASTER_ENV" "SMTP_HOST" "$SMTP_HOST"
upsert_env_var "$MASTER_ENV" "SMTP_PORT" "$SMTP_PORT"
upsert_env_var "$MASTER_ENV" "SMTP_USER" "$SMTP_USER"
upsert_env_var "$MASTER_ENV" "SMTP_FROM" "$SMTP_FROM"
upsert_env_var "$MASTER_ENV" "SMTP_PASS" "$SMTP_PASS"

upsert_env_var "$MASTER_ENV" "WHATSAPP_ADMIN_PHONE" "$WHATSAPP_ADMIN_PHONE"
upsert_env_var "$MASTER_ENV" "WHATSAPP_BUSINESS_ACCOUNT_ID" "$WHATSAPP_BUSINESS_ACCOUNT_ID"
upsert_env_var "$MASTER_ENV" "WHATSAPP_PHONE_NUMBER_ID" "$WHATSAPP_PHONE_NUMBER_ID"
upsert_env_var "$MASTER_ENV" "WHATSAPP_GRAPH_VERSION" "$WHATSAPP_GRAPH_VERSION"
upsert_env_var "$MASTER_ENV" "WHATSAPP_ADMIN_TEMPLATE_NAME" "$WHATSAPP_ADMIN_TEMPLATE_NAME"
upsert_env_var "$MASTER_ENV" "WHATSAPP_PATIENT_TEMPLATE_NAME" "$WHATSAPP_PATIENT_TEMPLATE_NAME"
upsert_env_var "$MASTER_ENV" "WHATSAPP_TEMPLATE_LANG" "$WHATSAPP_TEMPLATE_LANG"
upsert_env_var "$MASTER_ENV" "WHATSAPP_API_TOKEN" "$WHATSAPP_API_TOKEN"

echo "✅ Updated $MASTER_ENV safely (secrets omitted from output)."

if [[ -d "$APP_DIR/current" ]]; then
  cp "$MASTER_ENV" "$CURRENT_ENV"
  chmod 600 "$CURRENT_ENV"
  echo "✅ Synced $MASTER_ENV -> $CURRENT_ENV"
fi

if command -v pm2 >/dev/null 2>&1 && [[ -f "$APP_DIR/ecosystem.config.cjs" ]]; then
  echo "♻️ Reloading PM2 cluster (henotic-web)..."
  pm2 reload "$APP_DIR/ecosystem.config.cjs" --only henotic-web --update-env
fi

if sudo -n test -d /var/cache/nginx/henotic 2>/dev/null; then
  sudo -n find /var/cache/nginx/henotic -mindepth 1 -delete 2>/dev/null || true
  sudo -n systemctl reload nginx 2>/dev/null || true
  echo "🧹 Flushed Nginx cache & reloaded Nginx"
fi

if curl -sf "http://127.0.0.1:3000/api/health" >/dev/null 2>&1; then
  echo "✅ Health check OK: http://127.0.0.1:3000/api/health"
else
  echo "⚠️ http://127.0.0.1:3000/api/health did not immediately respond 200; inspect pm2 logs henotic-web" >&2
fi
