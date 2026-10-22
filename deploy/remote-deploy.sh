#!/usr/bin/env bash
# Runs on the server. Loads the image the workflow uploaded and restarts the container.
# Env: APP_DIR, IMAGE_TAG, HTTP_PORT, HTTPS_PORT
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/wheez/frontend}"
IMAGE_TAG="${IMAGE_TAG:?IMAGE_TAG is required}"
IMAGE_NAME="wheez-frontend"
KEEP_IMAGES=3

cd "$APP_DIR"
mkdir -p certs

SUDO=""
if [ "$(id -u)" -ne 0 ]; then SUDO="sudo"; fi

# First deploy on a fresh droplet: install Docker Engine + Compose plugin.
if ! command -v docker >/dev/null 2>&1; then
  echo "Docker not found, installing..."
  curl -fsSL https://get.docker.com | $SUDO sh
  $SUDO systemctl enable --now docker
fi

DOCKER="docker"
if ! docker info >/dev/null 2>&1; then DOCKER="$SUDO docker"; fi

if $DOCKER compose version >/dev/null 2>&1; then
  COMPOSE="$DOCKER compose"
elif command -v docker-compose >/dev/null 2>&1; then
  COMPOSE="$SUDO docker-compose"
else
  echo "Docker Compose is not installed." >&2
  exit 1
fi

echo "Loading image ${IMAGE_NAME}:${IMAGE_TAG}..."
gunzip -c image.tar.gz | $DOCKER load
rm -f image.tar.gz

cat > .env <<EOF
WEB_IMAGE=${IMAGE_NAME}:${IMAGE_TAG}
HTTP_PORT=${HTTP_PORT:-80}
HTTPS_PORT=${HTTPS_PORT:-443}
EOF

$COMPOSE up -d --remove-orphans

echo "Waiting for the container to report healthy..."
for _ in $(seq 1 30); do
  if $DOCKER exec wheez-frontend wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1; then
    echo "Deployed ${IMAGE_NAME}:${IMAGE_TAG}"
    # Keep the newest few images for quick rollback, remove older ones.
    $DOCKER images "$IMAGE_NAME" --format '{{.CreatedAt}}\t{{.Repository}}:{{.Tag}}' \
      | sort -r | tail -n +$((KEEP_IMAGES + 1)) | cut -f2 \
      | xargs -r $DOCKER rmi >/dev/null 2>&1 || true
    exit 0
  fi
  sleep 2
done

echo "Container did not become healthy. Recent logs:" >&2
$DOCKER logs --tail 50 wheez-frontend >&2 || true
exit 1
