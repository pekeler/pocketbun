#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

usage() {
  cat <<'USAGE'
Usage:
  bun pm pack                     Build a local tarball from this checkout
  bun run release:dry <X.Y.Z>     Preview a PocketBun release
  bun run release <X.Y.Z>         Publish PocketBun
  bun run release:create:dry      Preview create-pocketbun
  bun run release:create          Publish create-pocketbun

Environment:
  POCKETBUN_RELEASE_CI_WAIT_SECONDS  Seconds to wait for GitHub CI before publishing (default: 1800)
  POCKETBUN_RELEASE_CI_POLL_SECONDS  Seconds between GitHub CI checks (default: 30)
USAGE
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

commit_release_files() {
  local staging="$1"
  local version="$2"
  local files=(package.json docs/_data/pocketbun.yml CHANGELOG.md create-pocketbun/template/simple/package.json)
  local file
  ensure_clean_tree
  for file in "${files[@]}"; do
    if ! cmp -s "$staging/$file" "$file"; then
      cp "$staging/$file" "$file"
    fi
  done
  if ! git diff --quiet -- "${files[@]}"; then
    git add -- "${files[@]}"
    git commit -m "chore(release): ${version}"
  fi
}

remind_create_pocketbun() {
  local mode="$1"
  local staging="${2:-}"
  local latest_tag create_version create_tag next_version changed=0

  latest_tag="$(git tag -l 'create-pocketbun-v*' --sort=-v:refname | awk 'NR==1{print}')"
  if [[ -z "$latest_tag" ]]; then
    changed=1
  elif ! git diff --quiet "$latest_tag"..HEAD -- create-pocketbun/; then
    changed=1
  elif [[ -n "$staging" && -f "$staging/create-pocketbun/template/simple/package.json" ]] && ! cmp -s "$staging/create-pocketbun/template/simple/package.json" create-pocketbun/template/simple/package.json; then
    changed=1
  fi

  if [[ "$changed" -eq 0 ]]; then
    return 0
  fi

  create_version="$(bun --eval 'console.log((await Bun.file("create-pocketbun/package.json").json()).version)')"
  create_tag="create-pocketbun-v${create_version}"

  echo ""
  if ! git rev-parse -q --verify "refs/tags/$create_tag" >/dev/null; then
    echo "==> Reminder: create-pocketbun/ changed since ${latest_tag:-initial commit} (create-pocketbun@${create_version} is unpublished)"
    if [[ "$mode" == "dry" ]]; then
      echo "After publishing pocketbun, publish create-pocketbun@${create_version}:"
    else
      echo "Next, publish create-pocketbun@${create_version}:"
    fi
    echo "  bun run release:create:dry"
    echo "  bun run release:create"
  else
    next_version="$(bun --eval '
const [major, minor, patch] = process.argv[1].split("-")[0].split(".").map(Number);
console.log(`${major}.${minor}.${patch + 1}`);
' "$create_version")"
    echo "==> Reminder: create-pocketbun/ changed since ${latest_tag} (create-pocketbun/package.json is still ${create_version})"
    if [[ "$mode" == "dry" ]]; then
      echo "After publishing pocketbun, bump and publish create-pocketbun@${next_version}:"
    else
      echo "Next, bump and publish create-pocketbun@${next_version}:"
    fi
    echo "  npm --prefix create-pocketbun version ${next_version} --no-git-tag-version"
    echo "  git add create-pocketbun/package.json && git commit -m \"chore(create-pocketbun): ${next_version}\""
    echo "  bun run release:create:dry"
    echo "  bun run release:create"
  fi
}

release() (
  local mode="$1" name="$2" version="${3:-}"
  local tag package_dir staging

  ensure_clean_tree
  if [[ "$name" == "pocketbun" ]]; then
    # Stage from tracked files so a preview or failed preflight leaves the checkout untouched.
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
    package_dir="$staging"
    tag="v${version}"
  else
    package_dir="$ROOT_DIR/create-pocketbun"
    version="$(bun --eval 'console.log((await Bun.file("create-pocketbun/package.json").json()).version)')"
    tag="create-pocketbun-v${version}"
  fi

  echo "==> ${name}@${version} (Git ${tag})"
  ensure_unpublished "$name" "$version"
  ensure_tag_missing "$tag"
  if [[ "$mode" == "dry" ]]; then
    (cd "$package_dir" && npm publish --access public --tag latest --dry-run)
    echo "Dry-run complete."
    if [[ "$name" == "pocketbun" ]]; then
      remind_create_pocketbun "$mode" "$staging"
    fi
    return 0
  fi

  ensure_npm_auth
  if [[ "$name" == "pocketbun" ]]; then
    commit_release_files "$staging" "$version"
    package_dir="$ROOT_DIR"
  fi

  echo "==> Push current release commit"
  git push
  ensure_successful_ci_for_head

  echo "==> Publish ${name}@${version}"
  (cd "$package_dir" && npm publish --access public --tag latest)
  git tag -m "Release ${name}@${version}" "$tag"
  git push origin "$tag"
  if [[ "$name" == "pocketbun" ]]; then
    remind_create_pocketbun "$mode" "$staging"
  fi
)

if [[ "${3:-}" == "--help" ]]; then
  usage
  exit 0
fi

case "${1:-}" in
  dry|publish) ;;
  *) usage >&2; exit 1 ;;
esac

case "${2:-}:$#" in
  pocketbun:3|create-pocketbun:2) release "$@" ;;
  *) usage >&2; exit 1 ;;
esac
