#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

BUILD_PACKAGE_NAMES=(
  "@sue/design-web-vue"
  "@sue/design-web-react"
  "@sue/design-web-scenarios"
  "@sue/design-web-skill"
)

USING_LEGACY_BUILD_TIMEOUT=false
if [[ -z "${BUILD_TIMEOUT_SECONDS:-}" && -n "${PUBLISH_BUILD_TIMEOUT_SECONDS:-}" ]]; then
  USING_LEGACY_BUILD_TIMEOUT=true
fi

BUILD_TIMEOUT_SECONDS="${BUILD_TIMEOUT_SECONDS:-${PUBLISH_BUILD_TIMEOUT_SECONDS:-900}}"
BUILD_HEARTBEAT_SECONDS=60

die() {
  echo "Error: $*" >&2
  exit 1
}

timestamp() {
  date '+%Y-%m-%d %H:%M:%S'
}

log() {
  echo "==> [$(timestamp)] $*"
}

log_error() {
  echo "==> [$(timestamp)] $*" >&2
}

format_command() {
  local formatted=""
  local arg
  local escaped

  for arg in "$@"; do
    printf -v escaped '%q' "$arg"
    if [[ -n "$formatted" ]]; then
      formatted+=" "
    fi
    formatted+="$escaped"
  done

  printf '%s' "$formatted"
}

require_command() {
  command -v "$1" >/dev/null 2>&1 || die "Required command not found: $1"
}

assert_positive_integer() {
  local name="$1"
  local value="$2"

  [[ "$value" =~ ^[0-9]+$ && "$value" -gt 0 ]] || die "$name must be a positive integer."
}

terminate_process_tree() {
  local pid="$1"
  local children
  local child

  children="$(pgrep -P "$pid" 2>/dev/null || true)"
  for child in $children; do
    terminate_process_tree "$child"
  done

  kill -TERM "$pid" 2>/dev/null || true
}

kill_process_tree() {
  local pid="$1"
  local children
  local child

  children="$(pgrep -P "$pid" 2>/dev/null || true)"
  for child in $children; do
    kill_process_tree "$child"
  done

  kill -KILL "$pid" 2>/dev/null || true
}

print_process_snapshot() {
  local pid="$1"

  log_error "Relevant process snapshot for PID $pid:"
  if command -v ps >/dev/null 2>&1; then
    ps -o pid,ppid,stat,etime,command -ax \
      | {
          IFS= read -r header || true
          if [[ -n "${header:-}" ]]; then
            echo "$header" >&2
          fi
          grep -E '[b]uild\.sh|[p]ublish\.sh|[p]npm|[n]pm|[n]ode|[v]ite|[t]sdown|[t]sx|[r]un-[sp]|[n]pm-run-all' >&2 || true
        }
  else
    log_error "ps command is not available; skipping process snapshot."
  fi
}

run_with_timeout() {
  local label="$1"
  local timeout_seconds="$2"
  shift 2

  local command_text
  command_text="$(format_command "$@")"
  local started_at
  started_at="$(date +%s)"

  "$@" &
  local pid=$!
  local elapsed=0
  local last_heartbeat=0
  local status=0
  local duration=0

  log "Starting: $label"
  log "Command: $command_text"
  log "PID: $pid, timeout: ${timeout_seconds}s"

  while kill -0 "$pid" 2>/dev/null; do
    if (( elapsed >= timeout_seconds )); then
      duration=$(( $(date +%s) - started_at ))
      log_error "Timed out after ${duration}s: $label"
      log_error "Timed out command: $command_text"
      print_process_snapshot "$pid"
      terminate_process_tree "$pid"
      sleep 5

      if kill -0 "$pid" 2>/dev/null; then
        log_error "Process tree still alive after SIGTERM; sending SIGKILL."
        kill_process_tree "$pid"
      fi

      wait "$pid" 2>/dev/null || true
      log_error "Failed: $label (exit code 124, duration: ${duration}s)"
      return 124
    fi

    if (( elapsed >= BUILD_HEARTBEAT_SECONDS && elapsed - last_heartbeat >= BUILD_HEARTBEAT_SECONDS )); then
      log "Still running: $label (elapsed: ${elapsed}s, PID: $pid)"
      last_heartbeat=$elapsed
    fi

    sleep 1
    elapsed=$((elapsed + 1))
  done

  wait "$pid" || status=$?
  duration=$(( $(date +%s) - started_at ))

  if (( status == 0 )); then
    log "Completed: $label (duration: ${duration}s)"
  else
    log_error "Failed: $label (exit code $status, duration: ${duration}s)"
    log_error "Failed command: $command_text"
  fi

  return "$status"
}

run_build() {
  local package_name="$1"

  run_with_timeout "Building $package_name" "$BUILD_TIMEOUT_SECONDS" pnpm --filter "$package_name" run build
}

main() {
  [[ $# -eq 0 ]] || die "build.sh does not accept arguments. Run ./build.sh from the repository root."

  require_command pnpm

  assert_positive_integer BUILD_TIMEOUT_SECONDS "$BUILD_TIMEOUT_SECONDS"

  if [[ "$USING_LEGACY_BUILD_TIMEOUT" == "true" ]]; then
    log "PUBLISH_BUILD_TIMEOUT_SECONDS is deprecated; use BUILD_TIMEOUT_SECONDS instead."
  fi

  log "Build timeout: ${BUILD_TIMEOUT_SECONDS}s per package."
  log "Building publish packages (run this before ./publish.sh)."

  local package_name
  for package_name in "${BUILD_PACKAGE_NAMES[@]}"; do
    run_build "$package_name" || die "Build failed for $package_name."
  done

  log "Build flow completed."
}

main "$@"
