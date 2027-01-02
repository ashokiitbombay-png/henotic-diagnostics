#!/usr/bin/env bash
set -euo pipefail

# Read-only audit of production environment variables & connectivity on the GCP VM.
# Never prints raw secret values.
# Usage: bash deploy/gcp-vm/audit-prod-env.sh [path-to-env-file]

ENV_FILE="${1:-/var/www/henotic-diagnostics/.env.local}"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "❌ Env file not found: $ENV_FILE" >&2
  exit 1
fi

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
done < "$ENV_FILE"

classify_val() {
  local v="${1:-}"
  if [[ -z "${v//[[:space:]]/}" ]]; then
    echo "MISSING"
    return
  fi
  if [[ "$v" =~ (\[SENSITIVE\]|^<.*>$|^[Yy][Oo][Uu][Rr][-_]|^[Pp][Aa][Ss][Tt][Ee][-_]|^[Cc][Hh][Aa][Nn][Gg][Ee][-_][Mm][Ee]|^GTM-[Xx]+$|^G-[Xx]+$|^rzp_(test|live)_[Xx]+$|placeholder|example\.com) ]]; then
    echo "PLACEHOLDER"
    return
  fi
  echo "CONFIGURED"
}

ISSUES=0

check_var() {
  local name="$1"
  local required="${2:-optional}"
  local val="${!name:-}"
  local state
  state="$(classify_val "$val")"
  if [[ "$state" == "CONFIGURED" ]]; then
    printf "  ✅ %-32s CONFIGURED\n" "$name"
  elif [[ "$state" == "PLACEHOLDER" ]]; then
    printf "  ⚠️  %-32s PLACEHOLDER\n" "$name"
    if [[ "$required" == "required" ]]; then
      ISSUES=$((ISSUES + 1))
    fi
  else
    if [[ "$required" == "required" ]]; then
      printf "  ❌ %-32s MISSING\n" "$name"
      ISSUES=$((ISSUES + 1))
    else
      printf "  ⚪ %-32s MISSING (optional)\n" "$name"
    fi
  fi
}

echo "🔎 Auditing $ENV_FILE (read-only; secrets masked)"
echo "================================================================"

echo ""
echo "▸ Payload CMS (PostgreSQL) & Legacy MongoDB"
check_var MONGODB_URI optional
check_var PAYLOAD_CMS_URL required
check_var PAYLOAD_API_KEY optional
check_var PAYLOAD_WEBHOOK_SECRET optional

echo ""
echo "▸ Redis Multi-Instance Coordination (Local REDIS_URL or Upstash)"
if [[ "$(classify_val "${REDIS_URL:-}")" == "CONFIGURED" ]]; then
  printf "  ✅ %-32s CONFIGURED (local Redis)\n" "REDIS_URL"
  check_var UPSTASH_REDIS_REST_URL optional
  check_var UPSTASH_REDIS_REST_TOKEN optional
elif [[ "$(classify_val "${UPSTASH_REDIS_REST_URL:-}")" == "CONFIGURED" && "$(classify_val "${UPSTASH_REDIS_REST_TOKEN:-}")" == "CONFIGURED" ]]; then
  check_var REDIS_URL optional
  check_var UPSTASH_REDIS_REST_URL required
  check_var UPSTASH_REDIS_REST_TOKEN required
else
  check_var REDIS_URL required
  check_var UPSTASH_REDIS_REST_URL optional
  check_var UPSTASH_REDIS_REST_TOKEN optional
fi

echo ""
echo "▸ Off-Site GCS Backups"
check_var GCS_BACKUP_BUCKET optional
if [[ "$(classify_val "${GCS_BACKUP_KEY_FILE:-}")" == "CONFIGURED" ]]; then
  if [[ -r "$GCS_BACKUP_KEY_FILE" ]]; then
    printf "  ✅ %-32s CONFIGURED (readable)\n" "GCS_BACKUP_KEY_FILE"
  else
    printf "  ⚠️  %-32s UNREADABLE (%s)\n" "GCS_BACKUP_KEY_FILE" "$GCS_BACKUP_KEY_FILE"
    ISSUES=$((ISSUES + 1))
  fi
else
  check_var GCS_BACKUP_KEY_FILE optional
fi
check_var PG_BACKUP_DIR optional
check_var BACKUP_DIR optional
check_var PRESCRIPTION_GCS_BUCKET optional
check_var PRESCRIPTION_ENCRYPTION_KEY optional

echo ""
echo "▸ Cloudflare Edge Cache Purge (Optional)"
check_var CLOUDFLARE_ZONE_ID optional
check_var CLOUDFLARE_API_TOKEN optional

echo ""
echo "▸ Razorpay Card Gateway (Optional — Direct UPI & ICICI IMPS/NEFT Live)"
check_var NEXT_PUBLIC_RAZORPAY_KEY_ID optional
check_var RAZORPAY_KEY_SECRET optional
check_var RAZORPAY_WEBHOOK_SECRET optional

echo ""
echo "▸ Booking Alerts (Gmail SMTP & WhatsApp)"
check_var SMTP_HOST optional
check_var SMTP_USER optional
check_var SMTP_PASS required
check_var ADMIN_EMAIL optional
check_var WHATSAPP_PHONE_NUMBER_ID optional
check_var WHATSAPP_API_TOKEN required
check_var WHATSAPP_ADMIN_PHONE optional
check_var WHATSAPP_ADMIN_TEMPLATE_NAME optional
check_var WHATSAPP_TEMPLATE_LANG optional

echo ""
echo "▸ OTP Gateway (Twilio / MSG91 / WhatsApp) & Reports Portal"
check_var OTP_PROVIDER optional
check_var TWILIO_ACCOUNT_SID optional
check_var TWILIO_AUTH_TOKEN optional
check_var TWILIO_VERIFY_SID optional
check_var MSG91_AUTH_KEY optional
check_var WHATSAPP_OTP_TEMPLATE_NAME optional
check_var NEXT_PUBLIC_HAS_REPORT_BACKEND optional

echo ""
echo "▸ Admin, Webhook & DPDP Security"
check_var ADMIN_EXPORT_TOKEN required
check_var ADMIN_TASK_TOKEN required
check_var REMINDERS_API_KEY required
check_var REVALIDATION_SECRET required
check_var WEBHOOK_SIGNING_SECRET required
check_var REPORT_SESSION_SECRET optional
check_var AUDIT_IP_SALT optional
check_var ADMIN_TOTP_SECRET optional
check_var SRE_ALERT_WEBHOOK_URL optional
check_var LIMS_WEBHOOK_SECRET optional
check_var CRM_LEAD_WEBHOOK_URL optional
check_var PARTNER_EXPIRY_ALERT_WEBHOOK_URL optional

echo ""
echo "▸ Analytics & Tracking"
check_var NEXT_PUBLIC_GTM_ID required
check_var NEXT_PUBLIC_CLARITY_ID optional
check_var NEXT_PUBLIC_GA4_ID optional
check_var NEXT_PUBLIC_FB_PIXEL_ID optional

echo ""
echo "▸ Live HTTP Health Checks (5s timeout)"
if [[ "$(classify_val "${PAYLOAD_CMS_URL:-}")" == "CONFIGURED" ]]; then
  payload_base="${PAYLOAD_CMS_URL%/}"
  payload_admin_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/admin" || echo "000")"
  payload_ct_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/api/ct-scans?limit=1" || echo "000")"
  payload_ic_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/api/interventional-cardiology-procedures?limit=1" || echo "000")"
  payload_liver_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/api/liver-fibroscan-panels?limit=1" || echo "000")"
  payload_specialty_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/api/specialty-silo-services?limit=1" || echo "000")"
  payload_partners_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/api/partners?limit=1" || echo "000")"
  payload_published_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${payload_base}/api/published-pages?limit=1" || echo "000")"
  echo "  • Payload Admin (${payload_base}/admin): HTTP $payload_admin_code"
  echo "  • Payload CT API (${payload_base}/api/ct-scans?limit=1): HTTP $payload_ct_code"
  echo "  • Payload IC API (${payload_base}/api/interventional-cardiology-procedures?limit=1): HTTP $payload_ic_code"
  echo "  • Payload Liver API (${payload_base}/api/liver-fibroscan-panels?limit=1): HTTP $payload_liver_code"
  echo "  • Payload Specialty API (${payload_base}/api/specialty-silo-services?limit=1): HTTP $payload_specialty_code"
  echo "  • Payload Partners API (${payload_base}/api/partners?limit=1): HTTP $payload_partners_code"
  echo "  • Payload PublishedPages API (${payload_base}/api/published-pages?limit=1): HTTP $payload_published_code"
  [[ "$payload_admin_code" != "200" ]] && ISSUES=$((ISSUES + 1))
  [[ "$payload_ct_code" != "200" ]] && ISSUES=$((ISSUES + 1))
  [[ "$payload_ic_code" != "200" ]] && ISSUES=$((ISSUES + 1))
  [[ "$payload_liver_code" != "200" ]] && ISSUES=$((ISSUES + 1))
  [[ "$payload_specialty_code" != "200" ]] && ISSUES=$((ISSUES + 1))
  [[ "$payload_partners_code" != "200" ]] && ISSUES=$((ISSUES + 1))
  [[ "$payload_published_code" != "200" ]] && ISSUES=$((ISSUES + 1))
else
  echo "  • Payload API: SKIPPED (PAYLOAD_CMS_URL not configured)"
fi

if [[ "$(classify_val "${REDIS_URL:-}")" == "CONFIGURED" ]]; then
  if command -v redis-cli >/dev/null 2>&1 && command -v node >/dev/null 2>&1; then
    redis_host="$(node -e "const u=new URL(process.env.REDIS_URL);console.log(u.hostname||'127.0.0.1')")"
    redis_port="$(node -e "const u=new URL(process.env.REDIS_URL);console.log(u.port||'6379')")"
    redis_pass="$(node -e "const u=new URL(process.env.REDIS_URL);console.log(decodeURIComponent(u.password||''))")"
    if [[ -n "$redis_pass" ]]; then
      redis_pong="$(REDISCLI_AUTH="$redis_pass" redis-cli -h "$redis_host" -p "$redis_port" --no-auth-warning ping 2>/dev/null || echo "FAIL")"
      redis_pub="$(REDISCLI_AUTH="$redis_pass" redis-cli -h "$redis_host" -p "$redis_port" --no-auth-warning publish henotic:health:ping ok 2>/dev/null || echo "FAIL")"
    else
      redis_pong="$(redis-cli -h "$redis_host" -p "$redis_port" ping 2>/dev/null || echo "FAIL")"
      redis_pub="$(redis-cli -h "$redis_host" -p "$redis_port" publish henotic:health:ping ok 2>/dev/null || echo "FAIL")"
    fi
    echo "  • Redis (local PING): $redis_pong"
    echo "  • Redis (Pub/Sub PUBLISH henotic:health:ping): $redis_pub"
    [[ "$redis_pong" != "PONG" ]] && ISSUES=$((ISSUES + 1))
    [[ ! "$redis_pub" =~ ^[0-9]+$ ]] && ISSUES=$((ISSUES + 1))
  else
    echo "  • Redis (local PING): SKIPPED (redis-cli or node missing)"
  fi
elif [[ "$(classify_val "${UPSTASH_REDIS_REST_URL:-}")" == "CONFIGURED" && "$(classify_val "${UPSTASH_REDIS_REST_TOKEN:-}")" == "CONFIGURED" ]]; then
  upstash_base="${UPSTASH_REDIS_REST_URL%/}"
  upstash_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 -H "Authorization: Bearer ${UPSTASH_REDIS_REST_TOKEN}" "${upstash_base}/ping" || echo "000")"
  echo "  • Upstash Redis (/ping): HTTP $upstash_code"
  [[ "$upstash_code" != "200" ]] && ISSUES=$((ISSUES + 1))
else
  echo "  • Redis (PING): SKIPPED (neither REDIS_URL nor UPSTASH_REDIS_REST_* configured)"
fi

if [[ "$(classify_val "${CLOUDFLARE_ZONE_ID:-}")" == "CONFIGURED" && "$(classify_val "${CLOUDFLARE_API_TOKEN:-}")" == "CONFIGURED" ]]; then
  cf_zone_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 -H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" "https://api.cloudflare.com/client/v4/zones/${CLOUDFLARE_ZONE_ID}" || echo "000")"
  echo "  • Cloudflare Zone API: HTTP $cf_zone_code"
  [[ "$cf_zone_code" != "200" ]] && ISSUES=$((ISSUES + 1))
else
  echo "  • Cloudflare Zone API: SKIPPED (optional — Nginx & Redis purge active)"
fi

echo ""
echo "================================================================"
if [[ "$ISSUES" -eq 0 ]]; then
  echo "✅ Audit clean: all required environment checks passed."
else
  echo "⚠️ Audit found $ISSUES required configuration/health gap(s)."
fi
