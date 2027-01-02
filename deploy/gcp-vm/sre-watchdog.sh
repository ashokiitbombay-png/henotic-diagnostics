#!/usr/bin/env bash
set -euo pipefail

# Lightweight SRE self-healing watchdog (run every 5 minutes via cron).
# Probes Next.js (:3000), optional Payload CMS (:3001), and root disk utilization.
# Emits optional HMAC-SHA256 signed webhook alerts when SRE_ALERT_WEBHOOK_URL is configured.

APP_DIR="${APP_DIR:-/var/www/henotic-diagnostics}"
LOCK_FILE="/tmp/henotic-sre-watchdog.lock"
ALERT_STATE_FILE="/tmp/henotic-sre-last-alert"
ALERT_COOLDOWN_SECONDS=900

if command -v flock >/dev/null 2>&1; then
  exec 9>"$LOCK_FILE"
  if ! flock -n 9; then
    exit 0
  fi
fi

if [[ -f "$APP_DIR/.env.local" ]]; then
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue
    [[ "$line" == export\ * ]] && line="${line#export }"
    if [[ "$line" =~ ^(SRE_ALERT_WEBHOOK_URL|OUTBOUND_WEBHOOK_SECRET|WEBHOOK_SIGNING_SECRET|ADMIN_EXPORT_TOKEN)=(.*)$ ]]; then
      key="${BASH_REMATCH[1]}"
      val="${BASH_REMATCH[2]}"
      if [[ "$val" =~ ^\"(.*)\"$ ]]; then
        val="${BASH_REMATCH[1]}"
      elif [[ "$val" =~ ^\'(.*)\'$ ]]; then
        val="${BASH_REMATCH[1]}"
      fi
      if [[ -z "${!key:-}" ]]; then
        export "$key=$val"
      fi
    fi
  done < "$APP_DIR/.env.local"
fi

send_alert() {
  local event_type="$1"
  local message="$2"
  local url="${SRE_ALERT_WEBHOOK_URL:-}"
  [[ -z "$url" ]] && return 0

  local now
  now="$(date +%s)"
  if [[ -f "$ALERT_STATE_FILE" ]]; then
    local last
    last="$(cat "$ALERT_STATE_FILE" 2>/dev/null || echo 0)"
    if [[ "$last" =~ ^[0-9]+$ ]] && (( now - last < ALERT_COOLDOWN_SECONDS )); then
      return 0
    fi
  fi

  local payload
  payload="$(printf '{"event":"%s","message":"%s","host":"%s","timestamp":"%s"}' "$event_type" "$message" "$(hostname)" "$(date -u '+%Y-%m-%dT%H:%M:%SZ')")"
  local sig_header=()
  local signing_secret="${OUTBOUND_WEBHOOK_SECRET:-${WEBHOOK_SIGNING_SECRET:-}}"
  if [[ -n "$signing_secret" ]] && command -v openssl >/dev/null 2>&1; then
    local sig
    sig="$(printf '%s' "$payload" | openssl dgst -sha256 -hmac "$signing_secret" | awk '{print $2}')"
    sig_header=(-H "X-Henotic-Signature: sha256=${sig}")
  fi

  if curl -sf --max-time 8 -X POST -H "Content-Type: application/json" "${sig_header[@]}" --data "$payload" "$url" >/dev/null 2>&1; then
    echo "$now" > "$ALERT_STATE_FILE"
  fi
}

# 1. Probe Next.js web runtime (:3000)
WEB_OK=false
for _ in 1 2 3; do
  if curl -sf --max-time 5 "http://127.0.0.1:3000/api/health" >/dev/null 2>&1; then
    WEB_OK=true
    break
  fi
  sleep 2
done

if [[ "$WEB_OK" != "true" ]]; then
  echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [sre-watchdog] henotic-web failed /api/health; reloading via PM2."
  if command -v pm2 >/dev/null 2>&1; then
    pm2 reload "$APP_DIR/ecosystem.config.cjs" --only henotic-web --update-env || true
  fi
  send_alert "sre.web_reloaded" "henotic-web failed 3 consecutive /api/health checks and was reloaded."
fi

# 2. Probe Payload CMS (:3001) if managed by PM2
if command -v pm2 >/dev/null 2>&1 && pm2 describe henotic-cms >/dev/null 2>&1; then
  if ! curl -sf --max-time 6 -o /dev/null "http://127.0.0.1:3001/cms"; then
    echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [sre-watchdog] henotic-cms probe failed; reloading via PM2."
    pm2 reload henotic-cms --update-env || true
    send_alert "sre.cms_reloaded" "henotic-cms failed /cms probe and was reloaded."
  fi
fi

# 3. Monitor root disk utilization & auto-prune ISR cache if >= 85%
DISK_PCT="$(df -P / | awk 'NR==2 {gsub("%","",$5); print $5}')"
if [[ "$DISK_PCT" =~ ^[0-9]+$ ]] && (( DISK_PCT >= 85 )); then
  echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [sre-watchdog] Disk at ${DISK_PCT}%; invoking prune-isr-cache.sh."
  if [[ -x /usr/local/bin/prune-isr-cache.sh ]]; then
    /usr/local/bin/prune-isr-cache.sh || true
  elif [[ -x "$APP_DIR/deploy/gcp-vm/prune-isr-cache.sh" ]]; then
    bash "$APP_DIR/deploy/gcp-vm/prune-isr-cache.sh" || true
  fi
  send_alert "sre.disk_high" "Root disk reached ${DISK_PCT}% and triggered automatic ISR cache pruning."
fi

# 4. Probe deep health SLO (CWV, CSP, backups, DB, Redis, DLQ)
if [[ "$WEB_OK" == "true" && -n "${ADMIN_EXPORT_TOKEN:-}" ]] && command -v node >/dev/null 2>&1; then
  DEEP_JSON="$(curl -sf --max-time 8 -H "X-Admin-Token: ${ADMIN_EXPORT_TOKEN}" "http://127.0.0.1:3000/api/health?deep=1" || true)"
  if [[ -n "$DEEP_JSON" ]]; then
    SLO_SUMMARY="$(printf '%s' "$DEEP_JSON" | node -e "
      try {
        const d = JSON.parse(require('fs').readFileSync(0, 'utf8'));
        const status = d?.sre?.slo?.status || 'healthy';
        const codes = Array.isArray(d?.sre?.slo?.alerts) ? d.sre.slo.alerts.map((a) => a.code).filter(Boolean).join(',') : '';
        console.log(status + '|' + codes);
      } catch {
        console.log('unknown|');
      }
    " 2>/dev/null || true)"
    SLO_STATUS="${SLO_SUMMARY%%|*}"
    SLO_CODES="${SLO_SUMMARY#*|}"
    if [[ "$SLO_STATUS" == "degraded" || "$SLO_STATUS" == "critical" ]]; then
      echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [sre-watchdog] Deep health SLO ${SLO_STATUS}: ${SLO_CODES}"
      send_alert "sre.slo_${SLO_STATUS}" "Deep health SLO ${SLO_STATUS}: ${SLO_CODES}"
    fi
  fi
fi
