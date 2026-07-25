#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CACHE="$ROOT/.cache/ant-design-6.5.2"
TAG="6.5.2"
REPO="https://github.com/ant-design/ant-design.git"

if [[ -d "$CACHE/.git" ]]; then
  echo "==> Updating existing upstream cache at $CACHE"
  git -C "$CACHE" fetch --depth 1 origin "tag/$TAG" 2>/dev/null || git -C "$CACHE" fetch --tags origin
  git -C "$CACHE" checkout -f "$TAG" 2>/dev/null || git -C "$CACHE" checkout -f "tags/$TAG"
else
  echo "==> Cloning ant-design $TAG into $CACHE"
  mkdir -p "$(dirname "$CACHE")"
  git clone --depth 1 --branch "$TAG" "$REPO" "$CACHE"
fi

echo "==> Upstream ready: $(git -C "$CACHE" rev-parse --short HEAD)"
