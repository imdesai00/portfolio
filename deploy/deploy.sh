#!/usr/bin/env bash
# Build the portfolio image and (re)start its container behind the host's Nginx.
#
#   ./deploy/deploy.sh          pull the latest main, build, restart
#   ./deploy/deploy.sh <tag>    restart on an earlier image (rollback); no pull, no build
#
# The container listens on 127.0.0.1 only; the host's Nginx is the public entry point.
set -euo pipefail
cd "$(dirname "$0")/.."

NAME=portfolio
PORT="${PORT:-8080}"

if [ $# -eq 0 ]; then
  git pull --ff-only
  TAG=$(git rev-parse --short HEAD)
  # Build before touching the running container, so a failed build changes nothing.
  docker build -t "$NAME:$TAG" -t "$NAME:latest" .
else
  TAG="$1"
  docker image inspect "$NAME:$TAG" > /dev/null
fi

docker rm -f "$NAME" > /dev/null 2>&1 || true
docker run -d --name "$NAME" --restart unless-stopped -p "127.0.0.1:$PORT:80" "$NAME:$TAG" > /dev/null

for _ in $(seq 1 10); do
  if curl -fs -o /dev/null "http://127.0.0.1:$PORT/"; then
    echo "Live: $NAME:$TAG on 127.0.0.1:$PORT"
    exit 0
  fi
  sleep 1
done

echo "Container started but is not answering on port $PORT. Check: docker logs $NAME" >&2
exit 1
