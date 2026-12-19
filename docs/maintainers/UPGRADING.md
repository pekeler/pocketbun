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

   When adding the PocketBun upgrade entry in `CHANGELOG.md`, include a direct link to the upstream PocketBase release notes (for example `https://ganigeorgiev.com/pocketbase/pocketbase/releases?expr=tag%3D%22v0.41.0%22` for `v0.41.0`). Older release notes remain on GitHub; preserve historical changelog links.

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

Choose the next stable `X.Y.Z` according to the impact of all pending changes on PocketBun users. Apply the same rules to upstream syncs, even when PocketBase labels a breaking change as a patch.

- **Major** for breaking API, hook, CLI, or deployment changes, including a higher minimum Bun version.
- **Minor** for compatible features, deprecations, and substantial improvements.
- **Patch** for backward-compatible fixes.

Keep the changes under one non-empty `## Unreleased` heading. Run `bun run release:check` and commit the pending work. Start with a clean working tree. Pass the target version to the release command without a leading `v`. The script updates `package.json` and the generated docs metadata for you.

| Goal | Preview | Publish |
| --- | --- | --- |
| First candidate | `bun run release:dry 1.0.0 --rc 1` | `bun run release 1.0.0 --rc 1` |
| Another candidate if needed | `bun run release:dry 1.0.0-rc.2` | `bun run release 1.0.0-rc.2` |
| Stable release | `bun run release:dry 1.0.0` | `bun run release 1.0.0` |

`1.0.0 --rc 1` and `1.0.0-rc.1` select the same version. A preview stages the requested version in a temporary directory and runs `npm publish --dry-run`. Both modes reject downgrades, occupied versions and existing tags.

- **Candidates** go to npm `next` and GitHub prereleases. Each tag captures the current `## Unreleased` notes. The starter and hosted docs stay on the stable release.
- **Validation** can finish in one session. Pin the exact candidate in a consuming app with `bun add --exact pocketbun@1.0.0-rc.1`. Check startup and migrations on a copy of the data, sign in, exercise important hooks and API calls, and verify a backup and restart. If a fix is needed, publish the next numbered candidate and retest.
- **Stable releases** can ship as soon as validation passes. The command dates the notes, updates the starter caret range for a new major, and publishes to npm `latest`. The generator has its own release cycle.

## Notes

- The `examples/` directory is PocketBun-specific and does not exist upstream. Keep the example projects runnable after upgrades, but exclude them from upstream mapping audits and avoid treating missing upstream examples as porting gaps.
- Publication commits changed release files, pushes the commit, waits for successful GitHub CI on that commit, publishes to npm, and pushes the matching Git tag. The GitHub release title and notes include the PocketBase tag from `pocketbase_tag.txt`.
- `bash scripts/release.sh publish create-pocketbun` also pushes the current release commit and waits for successful GitHub CI on that exact commit before publishing or tagging.
- Hosted docs are deployed by `.github/workflows/docs-pages.yml` after the GitHub Release workflow succeeds for a stable PocketBun release tag. Manual reruns must pass the release tag to avoid publishing docs from unreleased `master` changes.
