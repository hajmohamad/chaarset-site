#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   sudo bash deploy/deploy.sh [staging|production] [--no-ssl]
# Default environment: staging (test.chaarset.ir)

ENV_NAME="${1:-staging}"
NO_SSL="${2:-}"

if [[ "$ENV_NAME" == "--no-ssl" ]]; then
  ENV_NAME="staging"
  NO_SSL="--no-ssl"
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_CONF="$SCRIPT_DIR/env.${ENV_NAME}.conf"

if [[ ! -f "$ENV_CONF" ]]; then
  echo "Error: Unknown environment '$ENV_NAME'. Expected 'staging' or 'production'."
  exit 1
fi

# shellcheck source=/dev/null
source "$ENV_CONF"

if [[ "$EUID" -ne 0 ]]; then
  echo "Please run as root or with sudo: sudo bash deploy/deploy.sh $ENV_NAME"
  exit 1
fi

echo "==> Deploying chaarset frontend [$ENV_NAME] with Docker for domain: $DOMAIN"

# 1. Install Docker & Docker Compose plugin if missing
if ! command -v docker >/dev/null 2>&1; then
  echo "==> Installing Docker..."
  curl -fsSL https://get.docker.com | sh
  systemctl enable docker || true
  systemctl start docker || true
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "==> Installing Docker Compose plugin..."
  if command -v apt-get >/dev/null 2>&1; then
    apt-get update -y
    apt-get install -y docker-compose-plugin
  else
    echo "Error: 'docker compose' plugin is required. Please install it manually."
    exit 1
  fi
fi

# 2. Build and start container
cd "$PROJECT_DIR"
echo "==> Building and starting Docker container (chaarset-frontend-${ENV_NAME} on 127.0.0.1:${HOST_PORT})..."
docker compose -p "chaarset-frontend-${ENV_NAME}" --env-file "$ENV_CONF" up -d --build

# 3. Install & configure host Nginx reverse proxy
if ! command -v nginx >/dev/null 2>&1; then
  echo "==> Installing Nginx reverse proxy..."
  if command -v apt-get >/dev/null 2>&1; then
    apt-get update -y
    apt-get install -y nginx
  elif command -v dnf >/dev/null 2>&1; then
    dnf install -y nginx
  elif command -v yum >/dev/null 2>&1; then
    yum install -y nginx
  else
    echo "Error: Unsupported package manager. Please install nginx manually."
    exit 1
  fi
fi

echo "==> Configuring Nginx reverse proxy for $DOMAIN -> 127.0.0.1:$HOST_PORT..."
RENDERED_CONF="$(sed -e "s|__DOMAIN__|${DOMAIN}|g" -e "s|__HOST_PORT__|${HOST_PORT}|g" "$SCRIPT_DIR/nginx-proxy.conf.template")"

if [[ -d /etc/nginx/sites-available && -d /etc/nginx/sites-enabled ]]; then
  NGINX_TARGET="/etc/nginx/sites-available/${NGINX_CONF_NAME}"
  printf '%s\n' "$RENDERED_CONF" > "$NGINX_TARGET"
  ln -sf "$NGINX_TARGET" "/etc/nginx/sites-enabled/${NGINX_CONF_NAME}"
else
  NGINX_TARGET="/etc/nginx/conf.d/${NGINX_CONF_NAME}.conf"
  printf '%s\n' "$RENDERED_CONF" > "$NGINX_TARGET"
fi

nginx -t
if command -v systemctl >/dev/null 2>&1; then
  systemctl enable nginx
  systemctl reload nginx || systemctl start nginx
else
  service nginx reload || service nginx start
fi

# 4. Optional SSL via Certbot
if [[ "$NO_SSL" != "--no-ssl" ]]; then
  if ! command -v certbot >/dev/null 2>&1 && command -v apt-get >/dev/null 2>&1; then
    echo "==> Installing Certbot for HTTPS..."
    apt-get install -y certbot python3-certbot-nginx || true
  fi

  if command -v certbot >/dev/null 2>&1; then
    echo "==> Requesting/renewing SSL certificate for $DOMAIN..."
    if ! certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email --redirect; then
      echo "Warning: Certbot failed (DNS may not point to this server yet, or port 80 is blocked)."
      echo "Site is still live on HTTP: http://${DOMAIN}"
      echo "Run later: sudo certbot --nginx -d ${DOMAIN}"
    fi
  fi
fi

echo "==> Done! [$ENV_NAME] Docker container is running and served at: http://${DOMAIN} (and https://${DOMAIN} if SSL succeeded)"
