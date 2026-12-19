#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

usage() {
  cat <<'USAGE'
Usage:
  bun run release:dry <version> [--rc N]
  bun run release <version> [--rc N]
  bun run release:create:dry
  bun run release:create

Examples:
  bun run release 1.0.0 --rc 1   # 1.0.0-rc.1 on npm next
  bun run release 1.0.0-rc.2     # 1.0.0-rc.2 on npm next
  bun run release 1.0.0          # 1.0.0 on npm latest

Environment:
  POCKETBUN_RELEASE_CI_WAIT_SECONDS  Seconds to wait for GitHub CI before publishing (default: 1800)
  POCKETBUN_RELEASE_CI_POLL_SECONDS  Seconds between GitHub CI checks (default: 30)
USAGE
}

json_field() {
  local file="$1"
  local field="$2"
  bun --eval "const data=JSON.parse(await Bun.file(\"$file\").text()); console.log(data[\"$field\"]);"
}

ensure_clean_tree() {
  if ! git diff --quiet || ! git diff --cached --quiet; then
    echo "Release blocked: working tree must be clean." >&2
    git status --short
    exit 1
  fi
}

ensure_unpublished() {
  local name="$1"
  local version="$2"
  local output

  if output="$(npm view "${name}@${version}" version 2>&1)"; then
    echo "Release blocked: ${name}@${version} already exists on npm." >&2
    exit 1
  fi

  if ! grep -Eq '(^|[[:space:]])(E404|404)([[:space:]]|$)' <<< "$output"; then
    echo "Release blocked: unable to check npm for ${name}@${version}." >&2
    echo "$output" >&2
    exit 1
  fi
}

ensure_tag_missing() {
  local tag="$1"
  if git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
    echo "Release blocked: tag already exists: $tag" >&2
    exit 1
  fi
}

ensure_npm_auth() {
  local whoami_output
  local whoami_failed=0
  if ! whoami_output="$(npm whoami 2>&1)"; then
    whoami_failed=1
  fi

  if [[ "$whoami_failed" -eq 0 && -n "$whoami_output" ]]; then
    return 0
  fi

  if [[ -t 0 && -t 1 ]]; then
    echo "npm authentication is missing or expired; running 'npm login'..." >&2
    if npm login; then
      if whoami_output="$(npm whoami 2>/dev/null)" && [[ -n "$whoami_output" ]]; then
        echo "npm authenticated as '$whoami_output'." >&2
        return 0
      fi
    fi
  fi

  echo "Release blocked: npm authentication check failed." >&2
  if [[ -n "$whoami_output" ]]; then
    echo "$whoami_output" >&2
  fi
  echo "Run 'npm login' (or set/refresh NPM_TOKEN) and retry." >&2
  exit 1
}

ensure_gh_cli() {
  if ! command -v gh >/dev/null 2>&1; then
    echo "Release blocked: GitHub CLI ('gh') is required to verify CI before publishing." >&2
    exit 1
  fi
}

ci_state_for_sha() {
  local sha="$1"
  local runs_json

  if ! runs_json="$(gh run list --workflow ci.yml --commit "$sha" --limit 20 --json databaseId,status,conclusion,url 2>&1)"; then
    echo "Release blocked: unable to query GitHub CI runs for ${sha}." >&2
    echo "$runs_json" >&2
    exit 1
  fi

  bun --eval '
const runs = JSON.parse(await Bun.stdin.text());
const fields = (state, run) =>
  [state, run?.databaseId ?? "", run?.status ?? "", run?.conclusion ?? "", run?.url ?? ""].join("\t");
const success = runs.find((run) => run.status === "completed" && run.conclusion === "success");
const active = runs.find((run) => run.status !== "completed");
const latest = runs[0];

if (success) {
  console.log(fields("success", success));
} else if (active) {
  console.log(fields("active", active));
} else if (latest) {
  console.log(fields("failed", latest));
} else {
  console.log(fields("missing"));
}
' <<< "$runs_json"
}

ensure_successful_ci_for_head() {
  ensure_gh_cli

  local sha
  local wait_seconds
  local poll_seconds
  local deadline
  sha="$(git rev-parse HEAD)"
  wait_seconds="${POCKETBUN_RELEASE_CI_WAIT_SECONDS:-1800}"
  poll_seconds="${POCKETBUN_RELEASE_CI_POLL_SECONDS:-30}"
  deadline=$((SECONDS + wait_seconds))

  echo "==> Verify GitHub CI passed for ${sha}"

  while true; do
    local state
    local run_id
    local status
    local conclusion
    local url
    IFS=$'\t' read -r state run_id status conclusion url <<< "$(ci_state_for_sha "$sha")"

    case "$state" in
      success)
        # Another task may have changed the checkout while CI was running.
        ensure_clean_tree
        if [[ "$(git rev-parse HEAD)" != "$sha" ]]; then
          echo "Release blocked: HEAD changed while waiting for CI on ${sha}." >&2
          exit 1
        fi
        echo "CI passed: ${url}"
        return 0
        ;;
      active)
        if ((SECONDS >= deadline)); then
          echo "Release blocked: CI did not finish within ${wait_seconds}s for ${sha}." >&2
          echo "Latest run ${run_id}: ${status} ${url}" >&2
          exit 1
        fi
        echo "CI ${status} for ${sha}; waiting ${poll_seconds}s..."
        sleep "$poll_seconds"
        ;;
      failed)
        echo "Release blocked: CI did not pass for ${sha}." >&2
        echo "Latest run ${run_id}: ${status}/${conclusion}" >&2
        echo "$url" >&2
        exit 1
        ;;
      missing)
        if ((SECONDS >= deadline)); then
          echo "Release blocked: no CI run appeared within ${wait_seconds}s for ${sha}." >&2
          exit 1
        fi
        echo "No CI run found for ${sha}; waiting ${poll_seconds}s..."
        sleep "$poll_seconds"
        ;;
      *)
        echo "Release blocked: unknown CI state '${state}' for ${sha}." >&2
        exit 1
        ;;
    esac
  done
}

publish_package() {
  local dir="$1"
  local dry="$2"
  local dist_tag="$3"
  pushd "$dir" >/dev/null
  if [[ "$dry" -eq 1 ]]; then
    npm publish --access public --tag "$dist_tag" --dry-run
  else
    npm publish --access public --tag "$dist_tag"
  fi
  popd >/dev/null
}

push_release_head() {
  echo "==> Push current release commit"
  git push
}

release_pocketbun() (
  local mode="$1"
  local version="$2"
  local release_tag="v${version}"
  local dist_tag="latest"
  local files=(package.json docs/_data/pocketbun.yml CHANGELOG.md create-pocketbun/template/simple/package.json)

  # Prepare both modes from the same tracked files. A preview or failed preflight
  # must not modify the working tree, its generated docs, or its dist/ directory.
  local staging
  staging="$(mktemp -d)"
  trap 'rm -rf -- "$staging"' EXIT
  git checkout-index --all --prefix="$staging/"
  ln -s "$ROOT_DIR/node_modules" "$staging/node_modules"
  (
    cd "$staging"
    bun scripts/release_version.ts "$version"
    bun run docs:version
    bun run check:versions
  )

  if [[ "$version" == *-rc.* ]]; then
    dist_tag="next"
  fi
  echo "==> pocketbun@${version} (npm ${dist_tag}, Git ${release_tag})"
  ensure_unpublished pocketbun "$version"
  ensure_tag_missing "$release_tag"

  if [[ "$mode" == "dry" ]]; then
    publish_package "$staging" 1 "$dist_tag"
    echo "Dry-run complete."
    return 0
  fi

  ensure_npm_auth
  ensure_clean_tree
  local file
  for file in "${files[@]}"; do
    if ! cmp -s "$staging/$file" "$file"; then
      cp "$staging/$file" "$file"
    fi
  done
  if ! git diff --quiet -- "${files[@]}"; then
    git add -- "${files[@]}"
    git commit -m "chore(release): ${version}"
  fi

  push_release_head
  ensure_successful_ci_for_head

  echo "==> Publish pocketbun@${version}"
  publish_package "$ROOT_DIR" 0 "$dist_tag"
  git tag -m "Release pocketbun@${version}" "$release_tag"
  git push origin "$release_tag"
)

release_create_pocketbun() {
  local mode="$1"
  local package_json="create-pocketbun/package.json"
  local package_dir="$ROOT_DIR/create-pocketbun"
  local package_name
  local package_version
  local release_tag

  package_name="$(json_field "$package_json" "name")"
  package_version="$(json_field "$package_json" "version")"
  release_tag="create-pocketbun-v${package_version}"

  if [[ "$mode" == "publish" ]]; then
    ensure_npm_auth
  fi

  ensure_unpublished "$package_name" "$package_version"
  ensure_tag_missing "$release_tag"

  if [[ "$mode" == "dry" ]]; then
    echo "==> Dry-run ${package_name}@${package_version}"
    publish_package "$package_dir" 1 latest
    echo "Dry-run complete."
    return 0
  fi

  push_release_head
  ensure_successful_ci_for_head

  echo "==> Publish ${package_name}@${package_version}"
  publish_package "$package_dir" 0 latest

  git tag -m "Release ${package_name}@${package_version}" "$release_tag"
  git push origin "$release_tag"
}

MODE="${1:-}"
TARGET="${2:-}"
if [[ -z "$TARGET" || ( "$MODE" != "dry" && "$MODE" != "publish" ) ]]; then
  usage >&2
  exit 1
fi
shift 2
if [[ "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

case "$TARGET" in
  pocketbun)
    if [[ $# == 3 && "$2" == "--rc" && "$3" =~ ^[1-9][0-9]*$ ]]; then
      VERSION="$1-rc.$3"
    elif [[ $# == 1 ]]; then
      VERSION="$1"
    else
      usage >&2
      exit 1
    fi
    ensure_clean_tree
    release_pocketbun "$MODE" "$VERSION"
    ;;
  create-pocketbun)
    if [[ $# != 0 ]]; then
      usage >&2
      exit 1
    fi
    ensure_clean_tree
    release_create_pocketbun "$MODE"
    ;;
  *)
    usage >&2
    exit 1
    ;;
esac

echo "Release flow complete."
