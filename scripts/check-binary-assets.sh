#!/usr/bin/env bash
set -euo pipefail

# Lists tracked binary-ish assets and highlights larger files.
# Useful before commits so designers/devs can move heavy source files to Git LFS.

THRESHOLD_MB=${1:-5}
THRESHOLD_BYTES=$((THRESHOLD_MB * 1024 * 1024))

echo "Scanning tracked assets (threshold: ${THRESHOLD_MB}MB)..."

files=$(git ls-files | rg '\.(png|jpg|jpeg|webp|gif|ico|psd|ai|eps|pdf|zip|sketch)$' || true)

if [ -z "$files" ]; then
  echo "No tracked binary assets matched the configured extensions."
  exit 0
fi

while read -r f; do
  [ -f "$f" ] || continue
  size=$(wc -c <"$f")
  if [ "$size" -ge "$THRESHOLD_BYTES" ]; then
    printf 'LARGE  %8.2f MB  %s\n' "$(awk -v s="$size" 'BEGIN { print s/1024/1024 }')" "$f"
  else
    printf 'OK     %8.2f MB  %s\n' "$(awk -v s="$size" 'BEGIN { print s/1024/1024 }')" "$f"
  fi
done <<< "$files"
