#!/usr/bin/env bash
set -euo pipefail

# Idempotent GCP VM operations token bootstrapper.
# Appends cryptographically random tokens ONLY for missing or placeholder keys
# in ${APP_DIR}/.env.local and enforces chmod 600. Existing secrets are never overwritten.

APP_DIR="${APP_DIR:-/var/www/henotic-diagnostics}"
ENV_FILE="${ENV_FILE:-$APP_DIR/.env.local}"

mkdir -p "$(dirname "$ENV_FILE")"
touch "$ENV_FILE"
chmod 600 "$ENV_FILE"

if ! command -v openssl >/dev/null 2>&1; then
  echo "ERROR: openssl is required to generate secure tokens." >&2
  exit 1
fi

is_placeholder_or_empty() {
  local val="${1:-}"
  val="${val%$'\r'}"
  val="${val#\"}"
  val="${val%\"}"
  val="${val#\'}"
  val="${val%\'}"
  [[ -z "$val" || "$val" =~ ^(your-|change-me|paste_|xxxxx|\<.*\>) ]]
}

read_env_value() {
  local key="$1"
  local line
  line="$(grep -E "^[[:space:]]*(export[[:space:]]+)?${key}=" "$ENV_FILE" | tail -n 1 || true)"
  if [[ -z "$line" ]]; then
    echo ""
  else
    echo "${line#*=}"
  fi
}

# NOTE: ADMIN_TOTP_SECRET is intentionally NOT auto-generated here to avoid locking
# operators out of /admin before enrolling an authenticator app via /admin -> Security tab.
declare -a TOKEN_SPECS=(
  "ADMIN_EXPORT_TOKEN:hn_adm_"
  "COORDINATOR_TOKEN:hn_crd_"
  "PHLEBOTOMY_DISPATCH_TOKEN:hn_phl_"
  "ADMIN_TASK_TOKEN:hn_tsk_"
  "REMINDERS_API_KEY:hn_rem_"
  "WEBHOOK_SIGNING_SECRET:hn_whk_"
  "REPORT_SESSION_SECRET:hn_rpt_"
  "AUDIT_IP_SALT:hn_aud_"
  "PRESCRIPTION_ENCRYPTION_KEY:hn_rxk_"
)

CREATED=0
CREATED_SUMMARY=""

for spec in "${TOKEN_SPECS[@]}"; do
  KEY="${spec%%:*}"
  PREFIX="${spec#*:}"
  CURRENT="$(read_env_value "$KEY")"

  if is_placeholder_or_empty "$CURRENT"; then
    NEW_VAL="${PREFIX}$(openssl rand -hex 24)"
    if grep -qE "^[[:space:]]*(export[[:space:]]+)?${KEY}=" "$ENV_FILE"; then
      TMP_FILE="$(mktemp)"
      awk -v k="$KEY" -v v="$NEW_VAL" '
        $0 ~ "^[[:space:]]*(export[[:space:]]+)?" k "=" { print k "=" v; next }
        { print }
      ' "$ENV_FILE" > "$TMP_FILE"
      mv "$TMP_FILE" "$ENV_FILE"
      chmod 600 "$ENV_FILE"
    else
      if (( CREATED == 0 )); then
        printf '\n# ===== Operations & Lead Dashboard Tokens =====\n' >> "$ENV_FILE"
      fi
      printf '%s=%s\n' "$KEY" "$NEW_VAL" >> "$ENV_FILE"
    fi
    CREATED=$((CREATED + 1))
    CREATED_SUMMARY="${CREATED_SUMMARY}  ${KEY}=${NEW_VAL}\n"
  fi
done

chmod 600 "$ENV_FILE"

if (( CREATED > 0 )); then
  echo "Generated ${CREATED} missing operations token(s) in ${ENV_FILE}:"
  printf "%b" "$CREATED_SUMMARY"
  echo "Save these tokens in your password manager now (they will not be printed again)."
  echo "Reload PM2 to activate: pm2 reload ecosystem.config.cjs --only henotic-web --update-env"
else
  echo "All operations & lead dashboard tokens are already set in ${ENV_FILE}."
fi
