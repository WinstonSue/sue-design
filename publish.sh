#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NPMRC_PATH="$ROOT_DIR/.npmrc"

PACKAGE_DIRS=(
  "packages/design-web-vue"
  "packages/design-web-react"
  "packages/design-web-scenarios"
  "packages/design-web-skill"
)
ORIGINAL_PACKAGE_NAMES=()
ORIGINAL_PACKAGE_VERSIONS=()

DIST_TAG=""
RELEASE_TYPE=""
PUBLISH_STARTED=false
BUILD_TIMEOUT_SECONDS="${PUBLISH_BUILD_TIMEOUT_SECONDS:-900}"
NPM_TIMEOUT_SECONDS="${PUBLISH_NPM_TIMEOUT_SECONDS:-1200}"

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

read_package_field() {
  local manifest="$1"
  local field="$2"

  node - "$manifest" "$field" <<'NODE'
const fs = require('fs');

const [manifest, field] = process.argv.slice(2);
const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8'));
const value = pkg[field];

if (typeof value !== 'string' || value.length === 0) {
  process.exit(1);
}

process.stdout.write(value);
NODE
}

restore_package_versions() {
  local package_dir
  local package_manifest
  local package_name
  local original_version
  local index

  for package_dir in "${PACKAGE_DIRS[@]}"; do
    package_manifest="$ROOT_DIR/$package_dir/package.json"
    package_name="$(read_package_field "$package_manifest" name)" || continue
    original_version=""

    for index in "${!ORIGINAL_PACKAGE_NAMES[@]}"; do
      if [[ "${ORIGINAL_PACKAGE_NAMES[$index]}" == "$package_name" ]]; then
        original_version="${ORIGINAL_PACKAGE_VERSIONS[$index]}"
        break
      fi
    done

    if [[ -n "$original_version" ]]; then
      update_package_version "$package_manifest" "$original_version"
    fi
  done
}

cleanup_before_publish_failure() {
  local status=$?

  if [[ "$PUBLISH_STARTED" != "true" && ${#ORIGINAL_PACKAGE_NAMES[@]} -gt 0 ]]; then
    echo "==> Restoring package versions because publish did not start." >&2
    restore_package_versions
  fi

  exit "$status"
}

fail_before_publish() {
  local message="$1"
  local status="${2:-1}"

  echo "Error: $message" >&2

  if [[ ${#ORIGINAL_PACKAGE_NAMES[@]} -gt 0 ]]; then
    echo "==> Restoring package versions because publish did not start." >&2
    restore_package_versions
  fi

  exit "$status"
}

update_package_version() {
  local manifest="$1"
  local version="$2"

  node - "$manifest" "$version" <<'NODE'
const fs = require('fs');

const [manifest, version] = process.argv.slice(2);
const text = fs.readFileSync(manifest, 'utf8');
const pkg = JSON.parse(text);

if (pkg.version === version) {
  process.exit(0);
}

if (typeof pkg.version !== 'string') {
  console.error(`Missing string version field in ${manifest}`);
  process.exit(1);
}

const next = text.replace(
  /^(\s*"version"\s*:\s*)"[^"]*"(,?)$/m,
  (_match, prefix, suffix) => `${prefix}${JSON.stringify(version)}${suffix}`,
);

if (next === text) {
  console.error(`Could not update version field in ${manifest}`);
  process.exit(1);
}

fs.writeFileSync(manifest, next);
NODE
}

assert_supported_version_format() {
  local version="$1"

  if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+(-beta)?$ ]]; then
    die "Unsupported version format: $version. Expected x.y.z or x.y.z-beta. Please update package versions before publishing."
  fi
}

calculate_next_version() {
  local version="$1"
  local release_type="$2"

  node - "$version" "$release_type" <<'NODE'
const [version, releaseType] = process.argv.slice(2);
const match = /^(\d+)\.(\d+)\.(\d+)(-beta)?$/.exec(version);

if (!match) {
  console.error(`Unsupported version format: ${version}. Expected x.y.z or x.y.z-beta. Please update package versions before publishing.`);
  process.exit(1);
}

let [, major, minor, patch, beta] = match;
major = Number(major);
minor = Number(minor);
patch = Number(patch);
const isBeta = beta !== undefined;

let next;

switch (releaseType) {
  case 'beta':
    next = isBeta
      ? `${major}.${minor}.${patch}-beta`
      : `${major}.${minor}.${patch + 1}-beta`;
    break;
  case 'patch':
    next = isBeta
      ? `${major}.${minor}.${patch}`
      : `${major}.${minor}.${patch + 1}`;
    break;
  case 'minor':
    next = `${major}.${minor + 1}.0`;
    break;
  case 'major':
    next = `${major + 1}.0.0`;
    break;
  default:
    console.error(`Unsupported release type: ${releaseType}`);
    process.exit(1);
}

process.stdout.write(next);
NODE
}

select_release_type() {
  local choice

  echo "请选择发布类型："
  echo "  1) beta   -> 自动提升 beta 版本，npm publish --tag beta"
  echo "  2) patch  -> 自动提升 patch 正式版本，npm publish --tag latest"
  echo "  3) minor  -> 自动提升 minor 正式版本，npm publish --tag latest"
  echo "  4) major  -> 自动提升 major 正式版本，npm publish --tag latest"
  read -r -p "输入 1/2/3/4 或 beta/patch/minor/major: " choice

  case "$choice" in
    1|beta)
      RELEASE_TYPE="beta"
      DIST_TAG="beta"
      ;;
    2|patch)
      RELEASE_TYPE="patch"
      DIST_TAG="latest"
      ;;
    3|minor)
      RELEASE_TYPE="minor"
      DIST_TAG="latest"
      ;;
    4|major)
      RELEASE_TYPE="major"
      DIST_TAG="latest"
      ;;
    *)
      die "Invalid publish type: $choice"
      ;;
  esac
}

assert_version_not_published() {
  local package_name="$1"
  local version="$2"
  local view_output

  log "Checking registry for $package_name@$version"
  if view_output="$(npm view "$package_name@$version" version --userconfig "$NPMRC_PATH" 2>&1)"; then
    die "$package_name@$version already exists in the npm registry."
  fi

  if ! grep -Eq 'E404|404 Not Found|is not in this registry' <<<"$view_output"; then
    echo "$view_output" >&2
    die "Could not verify whether $package_name@$version exists."
  fi

  log "Registry check passed for $package_name@$version"
}

publish_package() {
  local package_dir="$1"
  local package_name="$2"
  local publish_args=(publish --tag "$DIST_TAG" --userconfig "$NPMRC_PATH" --ignore-scripts)

  if [[ "$RELEASE_TYPE" == "beta" ]]; then
    publish_args+=(--force)
  fi

  log "Preparing to publish $package_name with tag '$DIST_TAG' from $package_dir"
  (
    cd "$ROOT_DIR/$package_dir"
    run_with_timeout "Publishing $package_name" "$NPM_TIMEOUT_SECONDS" npm "${publish_args[@]}"
  )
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
          grep -E '[p]ublish\.sh|[p]npm|[n]pm|[n]ode|[v]ite|[t]sdown|[t]sx|[r]un-[sp]|[n]pm-run-all' >&2 || true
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
  [[ $# -eq 0 ]] || die "publish.sh does not accept arguments. Run ./publish.sh and choose a release type."

  require_command node
  require_command npm
  require_command pnpm

  assert_positive_integer PUBLISH_BUILD_TIMEOUT_SECONDS "$BUILD_TIMEOUT_SECONDS"
  assert_positive_integer PUBLISH_NPM_TIMEOUT_SECONDS "$NPM_TIMEOUT_SECONDS"

  [[ -f "$NPMRC_PATH" ]] || die "Missing root .npmrc: $NPMRC_PATH"

  for package_dir in "${PACKAGE_DIRS[@]}"; do
    [[ -f "$ROOT_DIR/$package_dir/package.json" ]] || die "Missing package manifest: $package_dir/package.json"
  done

  local source_manifest="$ROOT_DIR/packages/design-web-vue/package.json"
  local source_version target_version
  source_version="$(read_package_field "$source_manifest" version)" || die "Could not read source version."
  assert_supported_version_format "$source_version"

  local initial_package_name initial_package_version initial_manifest
  for package_dir in "${PACKAGE_DIRS[@]}"; do
    initial_manifest="$ROOT_DIR/$package_dir/package.json"
    initial_package_name="$(read_package_field "$initial_manifest" name)" || die "Could not read package name from $initial_manifest"
    initial_package_version="$(read_package_field "$initial_manifest" version)" || die "Could not read package version from $initial_manifest"
    assert_supported_version_format "$initial_package_version"
    ORIGINAL_PACKAGE_NAMES+=("$initial_package_name")
    ORIGINAL_PACKAGE_VERSIONS+=("$initial_package_version")
  done

  trap cleanup_before_publish_failure ERR INT TERM

  select_release_type
  [[ "$RELEASE_TYPE" == "beta" || "$RELEASE_TYPE" == "patch" || "$RELEASE_TYPE" == "minor" || "$RELEASE_TYPE" == "major" ]] || die "Invalid release type: $RELEASE_TYPE"
  [[ "$DIST_TAG" == "beta" || "$DIST_TAG" == "latest" ]] || die "Invalid dist-tag: $DIST_TAG"
  target_version="$(calculate_next_version "$source_version" "$RELEASE_TYPE")" || die "Could not calculate target version."

  log "Source version: $source_version"
  log "Target version: $target_version"
  log "Selected release type: $RELEASE_TYPE"
  log "Selected npm dist-tag: $DIST_TAG"
  log "Build timeout: ${BUILD_TIMEOUT_SECONDS}s per package."
  log "npm publish timeout: ${NPM_TIMEOUT_SECONDS}s per package."

  local package_dir package_manifest package_name
  if [[ "$RELEASE_TYPE" != "beta" ]]; then
    for package_dir in "${PACKAGE_DIRS[@]}"; do
      package_manifest="$ROOT_DIR/$package_dir/package.json"
      package_name="$(read_package_field "$package_manifest" name)" || die "Could not read package name from $package_manifest"
      assert_version_not_published "$package_name" "$target_version"
    done
  else
    log "Skipping existing version check for beta publish; the private registry is expected to allow overwrites."
  fi

  log "Synchronizing package versions to $target_version"
  for package_dir in "${PACKAGE_DIRS[@]}"; do
    update_package_version "$ROOT_DIR/$package_dir/package.json" "$target_version"
  done

  log "Building packages"
  run_build @sue/design-web-vue || fail_before_publish "Build failed for @sue/design-web-vue." "$?"
  run_build @sue/design-web-scenarios || fail_before_publish "Build failed for @sue/design-web-scenarios." "$?"
  run_build @sue/design-web-skill || fail_before_publish "Build failed for @sue/design-web-skill." "$?"

  PUBLISH_STARTED=true
  for package_dir in "${PACKAGE_DIRS[@]}"; do
    package_manifest="$ROOT_DIR/$package_dir/package.json"
    package_name="$(read_package_field "$package_manifest" name)" || die "Could not read package name from $package_manifest"
    publish_package "$package_dir" "$package_name"
  done

  log "Publish flow completed."
  trap - ERR INT TERM
}

main "$@"
