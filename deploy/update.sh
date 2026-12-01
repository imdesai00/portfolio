#!/usr/bin/env bash
# Pull the latest code and rebuild the portfolio container. The proxy keeps running.
set -euo pipefail
cd "$(dirname "$0")"
git pull --ff-only
docker compose up -d --build portfolio
echo "Deployed $(git log -1 --format='%h %s')"
