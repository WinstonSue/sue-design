#!/usr/bin/env bash

set -euo pipefail

if timeout --kill-after=15s 4m pnpm run build; then
  exit 0
else
  build_status=$?
fi

case "$build_status" in
  124|137)
    printf '::warning::Package build stopped with exit status %s. Retrying once serially.\n' "$build_status"
    export npm_config_workspace_concurrency=1
    exec timeout --kill-after=15s 5m pnpm run build
    ;;
  *)
    exit "$build_status"
    ;;
esac
