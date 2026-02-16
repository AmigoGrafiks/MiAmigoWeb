#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "[1/4] Writing project-local .npmrc (registry + sane defaults)"
cat > .npmrc <<'NPMRC'
registry=https://registry.npmjs.org/
strict-ssl=true
fund=false
audit=false
fetch-retries=1
fetch-retry-factor=1
fetch-retry-maxtimeout=10000
fetch-timeout=15000
NPMRC

echo "[2/4] Cleaning npm cache metadata"
npm cache verify >/dev/null 2>&1 || true

echo "[3/4] Running npm ping with proxy env removed"
if env -u npm_config_http_proxy -u npm_config_https_proxy -u HTTP_PROXY -u HTTPS_PROXY -u http_proxy -u https_proxy -u YARN_HTTP_PROXY -u YARN_HTTPS_PROXY npm ping >/tmp/npm-ping.log 2>&1; then
  echo "npm ping: OK"
else
  echo "npm ping: FAILED"
  cat /tmp/npm-ping.log
  echo ""
  echo "Your environment still cannot reach the npm registry directly."
  echo "If you're on a corporate network, configure an allow-listed npm mirror:"
  echo "  npm config set registry https://<your-internal-npm-mirror>/"
fi

echo "[4/4] Installing dependencies with proxy env removed (bounded to 60s)"
if timeout 60s env -u npm_config_http_proxy -u npm_config_https_proxy -u HTTP_PROXY -u HTTPS_PROXY -u http_proxy -u https_proxy -u YARN_HTTP_PROXY -u YARN_HTTPS_PROXY npm install; then
  echo "Install completed successfully."
else
  code=$?
  if [ "$code" -eq 124 ]; then
    echo "Install timed out after 60s (network blocked or unreachable registry)."
  fi
  exit "$code"
fi
