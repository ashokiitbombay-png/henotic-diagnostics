#!/usr/bin/env bash
set -euo pipefail

# Verifies the latest PostgreSQL pg_dump archive integrity without touching the live DB:
#   1. File exists and is non-empty
#   2. Age <= PG_BACKUP_MAX_AGE_HOURS (default 36h)
#   3. SHA-256 sidecar matches (or is generated on first verification)
#   4. Archive table-of-contents passes `pg_restore --list`

APP_DIR="${APP_DIR:-/var/www/henotic-diagnostics}"

if [[ -f "$APP_DIR/.env.local" ]]; then
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue
    [[ "$line" == export\ * ]] && line="${line#export }"
    if [[ "$line" =~ ^(PG_BACKUP_DIR|BACKUP_DIR|PG_BACKUP_MAX_AGE_HOURS)=(.*)$ ]]; then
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

BACKUP_DIR="${PG_BACKUP_DIR:-${BACKUP_DIR:-$APP_DIR/backups}}"
MAX_AGE_HOURS="${PG_BACKUP_MAX_AGE_HOURS:-36}"

if [[ ! -d "$BACKUP_DIR" ]]; then
  echo "[verify-pg-backup] ERROR: Backup directory not found: $BACKUP_DIR" >&2
  exit 1
fi

LATEST_DUMP="$(ls -1t "$BACKUP_DIR"/postgres-*.dump 2>/dev/null | head -n 1 || true)"
if [[ -z "$LATEST_DUMP" || ! -f "$LATEST_DUMP" ]]; then
  echo "[verify-pg-backup] ERROR: No postgres-*.dump archive found in $BACKUP_DIR" >&2
  exit 1
fi

if [[ ! -s "$LATEST_DUMP" ]]; then
  echo "[verify-pg-backup] ERROR: Archive is empty: $LATEST_DUMP" >&2
  exit 1
fi

NOW_EPOCH="$(date +%s)"
FILE_EPOCH="$(stat -c %Y "$LATEST_DUMP" 2>/dev/null || date -r "$LATEST_DUMP" +%s)"
AGE_HOURS=$(( (NOW_EPOCH - FILE_EPOCH) / 3600 ))

if (( AGE_HOURS > MAX_AGE_HOURS )); then
  echo "[verify-pg-backup] ERROR: Archive $LATEST_DUMP is stale (${AGE_HOURS}h > ${MAX_AGE_HOURS}h)" >&2
  exit 1
fi

SHA_FILE="${LATEST_DUMP}.sha256"
if command -v sha256sum >/dev/null 2>&1; then
  if [[ -f "$SHA_FILE" ]]; then
    sha256sum -c "$SHA_FILE" >/dev/null
    echo "[verify-pg-backup] SHA-256 checksum verified: $SHA_FILE"
  else
    sha256sum "$LATEST_DUMP" > "$SHA_FILE"
    chmod 600 "$SHA_FILE"
    echo "[verify-pg-backup] Generated SHA-256 checksum: $SHA_FILE"
  fi
fi

if command -v pg_restore >/dev/null 2>&1; then
  pg_restore --list "$LATEST_DUMP" >/dev/null
  echo "[verify-pg-backup] OK: pg_restore --list verified $LATEST_DUMP (${AGE_HOURS}h old)."
else
  echo "[verify-pg-backup] OK (pg_restore unavailable): size & age verified for $LATEST_DUMP (${AGE_HOURS}h old)."
fi
