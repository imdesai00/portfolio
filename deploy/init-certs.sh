#!/usr/bin/env bash
# One-time setup: get the first certificate, then start the stack.
# Nginx cannot start without a certificate, so Certbot runs on its own first
# (standalone mode, which needs port 80 free).
set -euo pipefail
cd "$(dirname "$0")"

EMAIL="${1:?Usage: ./init-certs.sh you@example.com}"

mkdir -p certbot/conf certbot/www
docker compose stop proxy 2>/dev/null || true

docker run --rm -p 80:80 \
  -v "$PWD/certbot/conf:/etc/letsencrypt" \
  certbot/certbot:v2.11.0 certonly --standalone \
  -d harshdesai.in -d www.harshdesai.in \
  --email "$EMAIL" --agree-tos --no-eff-email

docker compose up -d --build
docker compose ps
