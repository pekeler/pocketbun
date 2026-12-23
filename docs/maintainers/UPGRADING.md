# Upgrading PocketBun to a new PocketBase release

This document describes the upgrade process we follow when PocketBase publishes a new tag. The goal is to keep PocketBun API-compatible with the upstream release and to make the changes repeatable.

## Steps

Check published releases at https://ganigeorgiev.com/pocketbase/pocketbase/releases or its machine-readable Atom feed, https://ganigeorgiev.com/meta/pocketbase/pocketbase/releases.atom, and compare with `pocketbase_tag.txt`. The web interface requires JavaScript; use the feed for automated checks and Git for source/history access. Git tags alone do not establish that a release was published.

1) Update the pinned upstream tag.

   Edit `pocketbase_tag.txt` and set it to the new PocketBase tag (for example `v0.36.2`).

2) Refresh the compatibility information.

   Update the PocketBase compatibility line in `README.md`. Run `bun run docs:version` to refresh both versions in the docs header. The CLI and package exports read the same two sources at build time.

   Keep `package.json` on the latest published PocketBun version until release preparation. Collect pending notes under `## Unreleased` in `CHANGELOG.md`.

3) Review release notes and prepare a diff.

   PocketBase keeps release notes in `CHANGELOG.md` and older changelog files in the upstream repo. Before changing code, read the entries for the target tag so you know which areas to double‑check.

   Add a compatibility entry to `CHANGELOG.md` only when upgrading PocketBase. Include the tag, a direct link to the upstream release notes, and the commit on the same line. For example, “Now compatible with PocketBase `v0.43.3` [release notes](https://ganigeorgiev.com/pocketbase/pocketbase/releases?filter=tag%3D%27v0.43.3%27) (upstream commit `4149fda`).” The GitHub release workflow reuses that commit for subsequent releases on the same tag. Preserve historical changelog links.

   Then generate a diff between the old and new tags using a temporary clone (with `.git`) so we don’t miss silent changes. Keep the previous tag in a variable before editing `pocketbase_tag.txt`:

       OLD_TAG="v0.36.1"
       NEW_TAG="v0.36.2"
       tmpdir="$(mktemp -d)"
       git clone --depth=1 --branch "$NEW_TAG" https://ganigeorgiev.com/git/pocketbase/pocketbase "$tmpdir/pocketbase"
       git -C "$tmpdir/pocketbase" fetch --depth=1 origin tag "$OLD_TAG"
       git -C "$tmpdir/pocketbase" diff --name-status "$OLD_TAG..$NEW_TAG"
       git -C "$tmpdir/pocketbase" diff "$OLD_TAG..$NEW_TAG"

   The `--name-status` output tells you exactly which files changed. The full diff highlights the API, behavior, and test changes we need to port.

   If you want a side-by-side directory diff, keep a snapshot of the old upstream checkout before syncing:

       cp -R .upstream/pocketbase ".upstream/pocketbase_prev_${OLD_TAG}"
       diff -ru ".upstream/pocketbase_prev_${OLD_TAG}" .upstream/pocketbase

4) Sync the upstream checkout and Admin UI assets.

   Run:

       bun run upstream:sync

   This refreshes `.upstream/pocketbase` to the pinned tag, updates `vendor/pocketbase-admin-ui/dist`, and removes `.upstream/pocketbase/.git` to avoid IDE confusion.

5) Run the file mapping audit.

   Use the audit script (see `scripts/audit_upstream_mapping.ts`) to identify missing source and test files after the upgrade:

       bun run upstream:audit

   Capture any gaps in `.agents/EXECPLAN.md` (Progress and TODOs) or in a dedicated audit report.

6) Update user docs using the deterministic pipeline (instead of raw upstream docs diffs).

   The upstream docs repo (`pocketbase/site`) has many generated/structural changes that can make raw git diffs noisy and low-signal. For release upgrades, treat the **generated PocketBun docs output** as the review surface.

   Run:

       bun run docs:rebuild:full

   This performs:
   - upstream docs source snapshot sync (`scripts/docs/sync_upstream_site_docs.sh`)
   - deterministic docs generation (`scripts/docs/rebuild_from_upstream.ts`)
   - deterministic PocketBun patches (`scripts/docs/apply_pocketbun_patches.ts`)
   - parity checks (`scripts/docs/check_generated_docs.ts`)

   Then review only the local generated outputs and mapping metadata:

       git diff -- docs/users docs/assets/upstream/screenshots docs/maintainers/upstream-docs-manifest.json

   Rules:
   - Do not hand-edit generated user docs pages as part of routine upgrades.
   - If output is wrong/noisy, adjust generator/patch logic in `scripts/docs/rebuild_from_upstream.ts` and/or `scripts/docs/apply_pocketbun_patches.ts`, then rerun.
   - Keep PocketBun-only behavior notes in `docs/users/differences.md` (and summarize in README when relevant).
   - Keep `docs/maintainers/upstream-docs-map.md` current when upstream docs structure changes (new routes/sections).
   - The upstream docs snapshot is pinned by `pocketbase_site_ref.txt`; do not treat `pocketbase/site@master` as an implicit input anymore.

   When you intentionally refresh the upstream docs snapshot:

       SITE_SHA="$(git ls-remote https://ganigeorgiev.com/git/pocketbase/site refs/heads/master | cut -f1)"
       test -n "$SITE_SHA"
       printf '%s\n' "$SITE_SHA" > pocketbase_site_ref.txt

   Then rerun `bun run docs:rebuild:full` and review the generated diff.

7) Fix any breakages.

   Reconcile upstream changes in code and tests. Prefer mechanical ports, keep 1:1 file mapping where feasible, and document unavoidable deviations.

8) Validate and document.

   Run the full validation suite:

       bun run format:fix
       bun run check:versions
       bun run lint
       bun run typecheck
       bun test --only-failures --concurrent

   Update README compatibility notes and any known differences if behavior changed.

9) Commit.

   Commit the upstream sync changes and any fixes or tests. Keep commits focused and note the new upstream tag in commit messages or release notes.

## Preparing a PocketBun release

Choose the PocketBun version based on the impact of all pending changes, including upstream updates. Raising the minimum Bun version is a breaking change.

Keep the changes under one non-empty `## Unreleased` heading. Run `bun run release:check` and commit the pending work.

For a private integration test, run `bun pm pack`. The `prepack` hook builds the package from the current checkout using the version in `package.json`. Install the resulting file in the consuming app with `bun add /path/to/pocketbun-1.0.0.tgz`, using the path Bun printed. Switch back to the registry dependency after testing.

From a clean working tree, preview with `bun run release:dry 1.0.0` and publish with `bun run release 1.0.0`, substituting the desired version. The script updates `package.json`, the docs header, the changelog date, and the starter range for a new major.

## Notes

- The `examples/` directory is PocketBun-specific and does not exist upstream. Keep the example projects runnable after upgrades, but exclude them from upstream mapping audits and avoid treating missing upstream examples as porting gaps.
- Publication commits changed release files, pushes the commit, waits for successful GitHub CI on that commit, publishes to npm, and pushes the matching Git tag. The GitHub release title and notes include the PocketBase tag from `pocketbase_tag.txt`.
- `bash scripts/release.sh publish create-pocketbun` also pushes the current release commit and waits for successful GitHub CI on that exact commit before publishing or tagging.
- `.github/workflows/docs-pages.yml` deploys the docs after a successful GitHub release for a `vX.Y.Z` tag. Use the release tag for manual reruns.
