#!/usr/bin/env bash
set -euo pipefail

# Daily PostgreSQL backup script for Henotic Diagnostics booking leads (Payload CMS v3).
# Produces compressed custom-format pg_dump archives with 14-day local rotation and
# optional upload to Google Cloud Storage when GCS_BACKUP_BUCKET is configured.

APP_DIR="${APP_DIR:-/var/www/henotic-diagnostics}"
LOCK_FILE="/tmp/henotic-backup-postgres.lock"

if command -v flock >/dev/null 2>&1; then
  exec 9>"$LOCK_FILE"
  if ! flock -n 9; then
    echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] Another backup instance is running; skipping."
    exit 0
  fi
fi

# Safely load only PostgreSQL / backup keys from .env.local without printing secrets
if [[ -f "$APP_DIR/.env.local" ]]; then
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue
    [[ "$line" == export\ * ]] && line="${line#export }"
    if [[ "$line" =~ ^(DATABASE_URL|PGDATABASE|PGUSER|PGHOST|PGPORT|PGPASSWORD|GCS_BACKUP_BUCKET|GCS_BACKUP_KEY_FILE|PG_BACKUP_RETENTION_DAYS|PG_BACKUP_DIR|BACKUP_DIR)=(.*)$ ]]; then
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
PG_BACKUP_RETENTION_DAYS="${PG_BACKUP_RETENTION_DAYS:-14}"
GCS_BACKUP_BUCKET="${GCS_BACKUP_BUCKET:-}"
GCS_BACKUP_KEY_FILE="${GCS_BACKUP_KEY_FILE:-}"
DATABASE_URL="${DATABASE_URL:-}"
PGDATABASE="${PGDATABASE:-henotic_leads}"

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

if ! command -v pg_dump >/dev/null 2>&1; then
  echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] ERROR: pg_dump is not installed." >&2
  exit 1
fi

TIMESTAMP="$(date -u +%Y%m%d-%H%M%S)"
DUMP_PATH="$BACKUP_DIR/postgres-${TIMESTAMP}.dump"

if [[ -n "$DATABASE_URL" ]]; then
  pg_dump --dbname="$DATABASE_URL" --format=custom --compress=9 --no-owner --no-acl --file="$DUMP_PATH"
else
  pg_dump --dbname="$PGDATABASE" --format=custom --compress=9 --no-owner --no-acl --file="$DUMP_PATH"
fi

chmod 600 "$DUMP_PATH"
DUMP_SIZE="$(du -h "$DUMP_PATH" | awk '{print $1}')"
echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] Created dump $DUMP_PATH (${DUMP_SIZE})."

if [[ -n "$GCS_BACKUP_BUCKET" ]]; then
  BUCKET_PATH="${GCS_BACKUP_BUCKET#gs://}"
  BUCKET_PATH="${BUCKET_PATH%/}"
  GCS_DEST="gs://${BUCKET_PATH}/postgres/$(basename "$DUMP_PATH")"

  if command -v gcloud >/dev/null 2>&1; then
    if [[ -n "$GCS_BACKUP_KEY_FILE" && -r "$GCS_BACKUP_KEY_FILE" ]]; then
      if CLOUDSDK_AUTH_CREDENTIAL_FILE_OVERRIDE="$GCS_BACKUP_KEY_FILE" gcloud storage cp "$DUMP_PATH" "$GCS_DEST" --quiet; then
        echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] Uploaded to $GCS_DEST via gcloud storage (scoped SA key)."
      else
        echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] WARNING: GCS upload failed via gcloud storage (scoped SA key); local dump retained at $DUMP_PATH." >&2
      fi
    elif gcloud storage cp "$DUMP_PATH" "$GCS_DEST" --quiet; then
      echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] Uploaded to $GCS_DEST via gcloud storage."
    else
      echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] WARNING: GCS upload failed via gcloud storage; local dump retained at $DUMP_PATH." >&2
    fi
  elif command -v gsutil >/dev/null 2>&1; then
    if gsutil -q cp "$DUMP_PATH" "$GCS_DEST"; then
      echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] Uploaded to $GCS_DEST via gsutil."
    else
      echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] WARNING: GCS upload failed via gsutil; local dump retained at $DUMP_PATH." >&2
    fi
  else
    echo "[$(date -u '+%Y-%m-%d %H:%M:%S UTC')] [backup-postgres] WARNING: GCS_BACKUP_BUCKET configured but neither gcloud nor gsutil is installed; local dump retained." >&2
  fi
fi

if [[ "$PG_BACKUP_RETENTION_DAYS" =~ ^[0-9]+$ ]] && (( PG_BACKUP_RETENTION_DAYS > 0 )); then
  find "$BACKUP_DIR" -maxdepth 1 -type f -name 'postgres-*.dump' -mtime +"$PG_BACKUP_RETENTION_DAYS" -delete 2>/dev/null || true
fi
