#!/usr/bin/env bash
set -euo pipefail

# Idempotent GCP Compute Engine VM provisioning script for Ubuntu 22.04 / 24.04 LTS
# Installs Node.js 22 LTS, PostgreSQL 16 (PGDG), PM2 (+ logrotate + systemd),
# Nginx reverse proxy (SSE buffering off for /api/leads/stream), Certbot, UFW,
# fail2ban, persistent data/prescription directories, and daily backup cron jobs.

APP_DIR="${APP_DIR:-/var/www/henotic-diagnostics}"
PG_DB_NAME="${PG_DB_NAME:-henotic_leads}"
PG_DB_USER="${PG_DB_USER:-henotic_app}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo "=== Step 1/9: Configure 4 GB swapfile & sysctl ==="
if ! swapon --show | grep -q '/swapfile'; then
  if [[ ! -f /swapfile ]]; then
    sudo fallocate -l 4G /swapfile || sudo dd if=/dev/zero of=/swapfile bs=1M count=4096 status=progress
    sudo chmod 600 /swapfile
    sudo mkswap /swapfile
  fi
  sudo swapon /swapfile
fi

if ! grep -q '^/swapfile ' /etc/fstab; then
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
fi

echo 'vm.swappiness=10' | sudo tee /etc/sysctl.d/99-henotic.conf >/dev/null
sudo sysctl -p /etc/sysctl.d/99-henotic.conf

echo "=== Step 2/9: Install base system packages ==="
sudo apt-get update
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y \
  curl ca-certificates gnupg lsb-release git nginx certbot python3-certbot-nginx \
  ufw fail2ban build-essential unattended-upgrades openssl

echo "=== Step 3/9: Install Node.js 22 LTS ==="
NEED_NODE=false
if ! command -v node >/dev/null 2>&1; then
  NEED_NODE=true
else
  NODE_MAJOR="$(node -v | sed -E 's/^v([0-9]+).*/\1/')"
  if (( NODE_MAJOR < 22 )); then
    NEED_NODE=true
  fi
fi

if [[ "$NEED_NODE" == "true" ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y nodejs
fi
echo "Node.js version: $(node -v), npm version: $(npm -v)"

echo "=== Step 4/9: Install & bootstrap PostgreSQL (Debian native or Ubuntu PGDG) ==="
OS_ID="$(. /etc/os-release && printf '%s' "${ID:-ubuntu}")"
if [[ "$OS_ID" == "debian" ]]; then
  if ! command -v psql >/dev/null 2>&1; then
    sudo apt-get update
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y postgresql postgresql-client
  fi
elif ! dpkg -s postgresql-16 >/dev/null 2>&1; then
  sudo install -d /usr/share/postgresql-common/pgdg
  sudo curl -fsSL -o /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc \
    https://www.postgresql.org/media/keys/ACCC4CF8.asc
  UBUNTU_CODENAME="$(lsb_release -cs)"
  echo "deb [signed-by=/usr/share/postgresql-common/pgdg/apt.postgresql.org.asc] https://apt.postgresql.org/pub/repos/apt ${UBUNTU_CODENAME}-pgdg main" \
    | sudo tee /etc/apt/sources.list.d/pgdg.list >/dev/null
  sudo apt-get update
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y postgresql-16 postgresql-client-16
fi

sudo systemctl enable --now postgresql

PG_ROLE_EXISTS="$(sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='${PG_DB_USER}'" || true)"
PG_GENERATED_PASSWORD=""
if [[ "$PG_ROLE_EXISTS" != "1" ]]; then
  PG_GENERATED_PASSWORD="$(openssl rand -hex 24)"
  sudo -u postgres psql -v ON_ERROR_STOP=1 \
    -c "CREATE ROLE ${PG_DB_USER} WITH LOGIN PASSWORD '${PG_GENERATED_PASSWORD}';"
fi

PG_DB_EXISTS="$(sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='${PG_DB_NAME}'" || true)"
if [[ "$PG_DB_EXISTS" != "1" ]]; then
  sudo -u postgres psql -v ON_ERROR_STOP=1 \
    -c "CREATE DATABASE ${PG_DB_NAME} OWNER ${PG_DB_USER};"
fi

echo "=== Step 5/9: Install PM2, pm2-logrotate & systemd startup ==="
if ! command -v pm2 >/dev/null 2>&1; then
  sudo npm install -g pm2
fi

sudo mkdir -p /var/log/pm2
sudo chown -R "$USER:$USER" /var/log/pm2

pm2 install pm2-logrotate || true
pm2 set pm2-logrotate:max_size 20M
pm2 set pm2-logrotate:retain 7
pm2 set pm2-logrotate:compress true

STARTUP_CMD="$(pm2 startup systemd -u "$USER" --hp "$HOME" 2>&1 | grep -E '^[[:space:]]*sudo ' | tail -n 1 || true)"
if [[ -n "$STARTUP_CMD" ]]; then
  eval "$STARTUP_CMD"
fi

echo "=== Step 6/9: Configure UFW firewall & fail2ban ==="
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable
sudo systemctl enable --now fail2ban

echo "=== Step 7/9: Prepare application, data, prescriptions, backup & Nginx cache directories ==="
sudo mkdir -p \
  "$APP_DIR" \
  "$APP_DIR/data" \
  "$APP_DIR/data/prescriptions" \
  "$APP_DIR/backups" \
  "$APP_DIR/.live-releases" \
  /var/cache/nginx/henotic \
  /var/www/html
sudo chown -R "$USER:$USER" "$APP_DIR"
chmod 700 "$APP_DIR/data/prescriptions" "$APP_DIR/backups"
sudo usermod -aG www-data "$USER" || true
sudo chown -R www-data:www-data /var/cache/nginx/henotic
sudo chmod 775 /var/cache/nginx/henotic

echo "=== Step 8/9: Install & reload Nginx reverse proxy ==="
NGINX_SITE_FILE="/etc/nginx/sites-available/henotic-diagnostics"
if [[ -f "$NGINX_SITE_FILE" ]] && grep -qE 'ssl_certificate|managed by Certbot|listen[[:space:]]+(\[::\]:)?443' "$NGINX_SITE_FILE"; then
  echo "WARNING: Existing Nginx config contains active TLS / Certbot 443 directives — skipping copy to preserve HTTPS."
  echo "         Manually ensure 'location = /api/leads/stream' (proxy_buffering off) and 'location ^~ /admin' are present."
else
  sudo cp "$REPO_ROOT/deploy/gcp-vm/nginx-henotic.conf" "$NGINX_SITE_FILE"
fi
sudo ln -sfn "$NGINX_SITE_FILE" /etc/nginx/sites-enabled/henotic-diagnostics
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl enable --now nginx
sudo systemctl reload nginx

echo "=== Step 9/9: Register idempotent maintenance & backup cron jobs ==="
chmod +x \
  "$REPO_ROOT/deploy/gcp-vm/backup-postgres.sh" \
  "$REPO_ROOT/deploy/gcp-vm/backup-leads.sh" \
  "$REPO_ROOT/deploy/gcp-vm/init-ops-tokens.sh" \
  "$REPO_ROOT/deploy/gcp-vm/prune-isr-cache.sh" || true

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

if command -v crontab >/dev/null 2>&1; then
  if [[ ! -f /etc/cron.d/henotic-prune-isr ]]; then
    ensure_cron_job "prune-isr-cache.sh" "15 * * * * ${APP_DIR}/deploy/gcp-vm/prune-isr-cache.sh >> /var/log/pm2/isr-prune.log 2>&1"
  fi
  ensure_cron_job "backup-leads.sh" "30 2 * * * ${APP_DIR}/deploy/gcp-vm/backup-leads.sh >> /var/log/pm2/backup-leads.log 2>&1"
  ensure_cron_job "backup-postgres.sh" "0 3 * * * ${APP_DIR}/deploy/gcp-vm/backup-postgres.sh >> /var/log/pm2/backup-postgres.log 2>&1"
fi

echo ""
echo "================================================================="
echo "GCP Ubuntu VM provisioning complete!"
echo "================================================================="
if [[ -n "$PG_GENERATED_PASSWORD" ]]; then
  echo "PostgreSQL database bootstrapped:"
  echo "  DATABASE_URL=postgresql://${PG_DB_USER}:${PG_GENERATED_PASSWORD}@127.0.0.1:5432/${PG_DB_NAME}"
  echo "  (Store this securely in ${APP_DIR}/.env.local immediately.)"
else
  echo "PostgreSQL role '${PG_DB_USER}' already existed; existing credentials were preserved."
fi
echo ""
echo "Next steps:"
echo "  1. Generate missing dashboard & operations tokens: ${APP_DIR}/deploy/gcp-vm/init-ops-tokens.sh"
echo "  2. Populate remaining keys in ${APP_DIR}/.env.local (DATABASE_URL, SMTP/WhatsApp)."
echo "  3. Start PM2 with: pm2 start ${APP_DIR}/deploy/gcp-vm/ecosystem.config.cjs && pm2 save"
echo "  4. Enable TLS with Certbot:"
echo "       sudo certbot --nginx -d www.henoticdiagnostics.com -d henoticdiagnostics.com"
echo "  5. Verify live health & SSE headers:"
echo "       curl -sf http://127.0.0.1:3000/api/health"
echo "================================================================="
