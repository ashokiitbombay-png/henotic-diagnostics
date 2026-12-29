#!/usr/bin/env bash
set -euo pipefail

# Safely upsert KEY=VALUE entries in /var/www/henotic-diagnostics/.env.local
# without ever printing secret values. Creates a chmod 600 backup first.
#
# Usage:
#   bash deploy/gcp-vm/update-prod-secrets.sh [--env-file PATH] [--reload] KEY=VALUE [KEY2=VALUE2 ...]
#   printf 'KEY=VALUE\n' | bash deploy/gcp-vm/update-prod-secrets.sh [--reload]

ENV_FILE="/var/www/henotic-diagnostics/.env.local"
DO_RELOAD=0
UPDATES=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    --env-file)
      ENV_FILE="$2"
      shift 2
      ;;
    --reload)
      DO_RELOAD=1
      shift
      ;;
    *=*)
      UPDATES+=("$1")
      shift
      ;;
    *)
      echo "❌ Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

if [[ ${#UPDATES[@]} -eq 0 && ! -t 0 ]]; then
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue
    if [[ "$line" == *=* ]]; then
      UPDATES+=("$line")
    fi
  done
fi

if [[ ${#UPDATES[@]} -eq 0 ]]; then
  echo "Usage: bash deploy/gcp-vm/update-prod-secrets.sh [--env-file PATH] [--reload] KEY=VALUE ..." >&2
  exit 1
fi

if [[ ! -f "$ENV_FILE" ]]; then
  echo "❌ Env file not found: $ENV_FILE" >&2
  exit 1
fi

BACKUP_DIR="$(dirname "$ENV_FILE")/backups"
mkdir -p "$BACKUP_DIR"
STAMP="$(date -u +%Y%m%d-%H%M%S)"
BACKUP_PATH="${BACKUP_DIR}/.env.local.bak.${STAMP}"
cp "$ENV_FILE" "$BACKUP_PATH"
chmod 600 "$BACKUP_PATH"
echo "📦 Backup created (chmod 600): $BACKUP_PATH"

python3 - "$ENV_FILE" "${UPDATES[@]}" <<'PY'
import re
import sys

env_path = sys.argv[1]
raw_updates = sys.argv[2:]

pairs = []
for item in raw_updates:
    if "=" not in item:
        continue
    k, v = item.split("=", 1)
    k = k.strip()
    if not re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", k):
        print(f"⚠️  Skipped invalid key name: {k}", file=sys.stderr)
        continue
    pairs.append((k, v))

with open(env_path, "r", encoding="utf-8") as fh:
    lines = fh.read().splitlines()

seen = set()
new_lines = []
update_map = dict(pairs)

for line in lines:
    m = re.match(r"^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=", line)
    if m and m.group(1) in update_map:
        key = m.group(1)
        if key not in seen:
            new_lines.append(f"{key}={update_map[key]}")
            seen.add(key)
            print(f"  🔄 UPDATED {key}")
    else:
        new_lines.append(line)

for key, val in pairs:
    if key not in seen:
        new_lines.append(f"{key}={val}")
        seen.add(key)
        print(f"  ➕ ADDED   {key}")

with open(env_path, "w", encoding="utf-8") as fh:
    fh.write("\n".join(new_lines) + "\n")
PY

chmod 600 "$ENV_FILE"
echo "🔒 Enforced chmod 600 on $ENV_FILE"

if [[ "$DO_RELOAD" -eq 1 ]]; then
  echo "♻️  Reloading PM2 process henotic-web with --update-env..."
  pm2 reload henotic-web --update-env
fi
