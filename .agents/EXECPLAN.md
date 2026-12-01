# Upgrade PocketBun to PocketBase v0.43.0

This living plan follows .agents/PLANS.md. Leave work uncommitted for owner review.

## Purpose / Big Picture

Match the published November 30 release: app-scoped contexts and timeout bindings, OAuth2 confirmation when IP changes, collision-resistant relation joins, and unchanged upstream Admin UI assets. Users can use app.withContext(ctx) consistently and confirm cross-IP OAuth2 authentication.

## Progress

- [x] 2026-12-01: Parsed HTTPS Atom feed; verified v0.43.0 publication and clean working tree. Downloaded source at 928fa9bcfc4744c5c3dc057d3766dd28984c2e99 with previous v0.42.3 tag.
- [x] 2026-12-01: Port context APIs, propagation, validators, database builders and timeout binding with upstream tests.
- [x] 2026-12-01: Port OAuth2 system pages, realtime changes and join aliases with regression tests.
- [x] 2026-12-01: Bump versions, sync unchanged UI, rebuild docs and audit mappings.
- [x] 2026-12-01: Run full checks and Ponytail review; fix findings and report for owner review.

## Context and Orientation

src/core/base.ts implements App, persistence and transactions. src/core/db_builder.ts wraps Bun SQLite. Fields and model validators live alongside core. src/plugins/jsvm exposes hook globals and generated declarations. src/apis handles OAuth2 and realtime, including PocketBun cluster forwarding. Source comparison is in /tmp/pocketbase-upstream-check-043 (git diff v0.42.3 v0.43.0). Never edit upstream source.

## Plan of Work and Milestones

First replace explicit context arguments with app.Context()/WithContext() and JS-style aliases, carrying context through query builders, hooks, transactions and backup operations. Update all callers and tests of removed methods and field validator arguments. Port TimeoutContext for hooks. Verify cancellation and shared app state through focused tests.

Second port systemui OAuth2 pages and confirmation flow, preserving cluster delivery. Update resolver alias delimiters and upstream regression expectations. Verify confirmation cancellation, changed-IP success and same-IP success.

Third update pocketbase_tag.txt to v0.43.0 and package.json to 0.43.0-pocketbun.0, run bun run upstream:sync, bun run upstream:audit and bun run docs:rebuild:full. Record compatibility and upstream changes under CHANGELOG.md Unreleased. Review generated docs, JSVM declarations and vendored UI equality.

Finally run bun run format:fix, bun test --concurrent, bun run typecheck, bun run lint, bun run check:versions and bun run typecheck:package. Apply Ponytail review to final diff and connected callers; resolve findings. No commit.

## Validation and Acceptance

All checks must pass without warnings. New tests must establish context identity and clone isolation, cancellation before database writes, changed-IP confirmation before OAuth2 delivery and unambiguous join aliases. Mapping audit must have no unexplained gaps. Vendored UI must equal upstream ui/dist.

## Idempotence and Recovery

Initial working tree was clean. Sync and generated documentation commands are repeatable. Keep source clone for comparison and inspect changes before any rollback. UI sync stages assets automatically; this does not authorize committing.

## Surprises & Discoveries

This is a breaking upstream developer API change touching validators, backups and event contexts. Existing PocketBun WithContext persistence methods ignored their context arguments. Bun private fields require explicitly sharing app state; hooks are now grouped, matching upstream. Context database wrappers must unwrap for transaction serialization and rollback. File cleanup deliberately uses a background context after cancellation, matching upstream. Timer intervals above 2,147,483,647 ms must be chunked to avoid Bun overflow warnings. Cluster ownership must be validated before rate-limiter or Apple-name allocation; probe IPC payloads must be nonempty.

## Decision Log

Preserve Bun-native synchronous database and async hook adaptations while implementing observable context behavior. Use existing helpers and no speculative dependencies. User instruction overrides the upgrade guide commit step. Keep existing generated JSVM declaration adaptations and mechanically update public signatures; omit newly exposed Go-private appHooks/contextDBBuilder interfaces in the audited internal omission list. Keep the existing pinned docs snapshot and rebuild its generated output. Share package-relative UI asset resolution between serving and system pages. Custom contexts wrap databases lazily, so default query paths avoid proxy allocation; OAuth2 alone adds an ownership probe in cluster mode.

## Outcomes & Retrospective

Completed on master, uncommitted for owner review. Full suite passed 2,065 tests with zero failures and seven snapshots. A subsequently added partial-upload cleanup regression passed in a 21-test focused run, and the final test-resource cleanup passed in a 27-test base run. Format, typecheck, lint (zero warnings/errors), package build/types, version checks, generated docs parity, mapping audit and diff checks pass. Mapping audit has zero missing source/test files. Vendored UI equals upstream exactly.

Ponytail reviewed context and OAuth2 changes separately. Fixed transaction proxy identity and rollback cleanup, event.App and validator context routing, timeout overflow and sticky errors, filesystem cancellation, malformed OAuth2 body handling, ownership-before-state ordering, packaged CSS resolution and silent cluster ownership probes. Real cluster integration now verifies changed-IP confirmation on another worker and empty confirmation state. Final reviewers report no remaining actionable findings. No live S3 or browser OAuth-provider login was performed.

The first full run found stale resolver/declaration expectations. A later run exposed a cluster probe validation error and a transient timed logger test failure after a roughly four-minute scheduling pause. The probe was fixed and both tests plus the final full suite passed. No warnings remain.

## Artifacts and Interfaces

Feed evidence: v0.43.0 published 2026-11-30T16:25:52Z. New APIs are app.context(), app.withContext(ctx), and new TimeoutContext(seconds, parent?). Removed upstream APIs and argument changes are enumerated in upstream CHANGELOG.md v0.43.0.

Plan created 2026-12-01 after reviewing release notes and changed-file inventory.

Plan completed 2026-12-01 after full validation and iterative Ponytail reviews. UI assets are staged by upstream:sync; all work remains uncommitted.
