---
title: Next AI Handover and To-Do
status: Active
version: 1.0
owner: Project owner / next AI
last_updated: 2026-12-18
related: backlog.md, traceability-matrix.md, ../../HANDOFF-REVIEW-TEMP.md
supersedes:
superseded_by:
---

# Next AI Handover and To-Do

Updated 2026-12-18, 17:24 SAST. This is the short operational handover for continuing the WorkNass implementation. Read the project context and current handoff before changing code or databases.

## Read first

1. [`rules/development-process.md`](../../rules/development-process.md) - required workflow and documentation rules.
2. [`docs/00-Project-Context/project-context.md`](../00-Project-Context/project-context.md) - current app and product context.
3. [`docs/00-Project-Context/living-log.md`](../00-Project-Context/living-log.md) - decisions, authorization, and open questions.
4. [`docs/02-System-Design/replacement-mvp-design.md`](../02-System-Design/replacement-mvp-design.md) - approved target behavior.
5. [`HANDOFF-REVIEW-TEMP.md`](../../HANDOFF-REVIEW-TEMP.md) - implementation detail, tests, and current blockers.

## Current state - important

- Repository: branch `v3`, HEAD `bb7d347` (`v3`). Worktree is dirty with multiple prior user/assistant changes. **Do not reset, checkout, clean, or discard changes. Do not commit or push unless asked.**
- The dashboard at `localhost:3001` still uses the legacy workflow. Its current `.env.local` points to production, and the feature gate deliberately prevents the new path from running against that URL.
- The owner explicitly authorized an additive production schema change on 2026-12-18. Two migrations were applied to `contractor-platform-prod` (`gobjylaldanjbyaxkfrf`, PostgreSQL 17):
  - `20261218170000_worknass_request_lifecycle`
  - `20261218171500_revoke_anon_worknass_rpc`
- Verification after apply: both migrations are in Supabase migration history; five `worknass_*` tables exist, all have RLS enabled, and all are empty; seven WorkNass RPCs deny `anon` execution and allow `authenticated` execution. No request, invitation, eligibility, or job records were inserted.
- The new path implements only a first slice: exact-suburb matching to up to 3 contractors, invitation accept/decline, client contact approval, hire, and participant-specific read RPCs. It has **not** been tested end-to-end.
- `pnpm exec tsc --noEmit` passed. Targeted `git diff --check` passed. No SQL/workflow acceptance tests have run.
- Local Supabase is not ready: Docker is unavailable; installed CLI is v1.226.4 and rejects several untracked config fields/PostgreSQL 17; `supabase/seed.sql` is missing; tracked `_initial_schema.sql` is not a verified reset baseline.
- WhatsApp provider is undecided. Real identity/trade-document collection remains gated on verified requirements and retention/access/deletion rules.

## Safety boundaries

- **Keep `WORKNASS_REQUEST_FLOW_V2` off for production. Do not bypass the URL guard or send test requests to production.**
- Never print, copy into docs, or commit `.env.local`, keys, tokens, service-role credentials, or personal data.
- The production schema change does not authorize additional writes, seeds, test users, migrations, deployment, or turning the workflow on. Obtain owner approval for each new production-impacting step.
- Prefer a hosted Supabase development branch/project for testing without Docker, subject to owner approval and project cost/branch limits. The existing feature guard only accepts localhost; change it narrowly to allow an explicitly identified non-production project, never a generic remote URL.
- Do not infer eligibility, verification, WhatsApp ownership, or consent for existing contractor accounts. Synthetic tests need synthetic accounts and explicit fixture-only eligibility.

## Ordered to-do

### P0 - Preserve state and align migrations

- [ ] Re-read the current git status and preserve every existing edit; identify the next change before editing.
- [ ] Compare both SQL migration files under `supabase/migrations/` with the two applied migration records and verify the SQL/versions in the Supabase project. Do not reapply them to production.
- [ ] Keep project documentation synchronized with the production migration fact and the feature-off state.
- [ ] Confirm the app's active Supabase URL by hostname/ref without exposing any credentials; production must remain gated off.

**Exit:** migration history and source SQL agree; no unexplained edits lost; production feature remains disabled.

### P1 - Establish an isolated test database (no Docker required if hosted)

- [ ] Ask/confirm before creating a hosted Supabase branch/project if it may incur cost or use project resources.
- [ ] Choose one isolated target: hosted development branch/project or a repaired local Supabase setup. Never use production as the test target.
- [ ] Resolve migration baseline drift: current project migration history was empty before the two new changes, while the tracked `_initial_schema.sql` is older/incomplete. Establish a reproducible dev schema without running `db reset`, `db push`, or linking writes to production.
- [ ] Configure ignored development-only environment values for the isolated target. Verify hostname/project ref and feature-flag behavior before any request submission.
- [ ] Add local/dev-only synthetic catalogue and client/contractor fixtures. Clearly separate fixtures from real users and explicitly set test eligibility/consent fields.

**Exit:** isolated DB and synthetic setup are reproducible; an automated check proves production URL cannot enable v2.

### P2 - Review and test the first slice

- [ ] Review the migration/RPC authorization and schema constraints against the actual Supabase schema. Ensure row-level access only returns the authenticated participant's fields.
- [ ] Add focused automated tests for: client-only request creation; exact category/suburb matching; maximum initial 3 invitations; zero-match result; contractor eligibility; invitation ownership and repeat response rejection; 24-hour client decision deadline; approval limit; contact data hidden until approval; only one hire per request; one active job per contractor; and concurrent accept/hire behavior.
- [ ] Test RLS and RPC permissions as `anon`, client A, client B, invited contractor, unrelated contractor, and admin. Test unauthorized views as well as action failures.
- [ ] Fix any SQL/UI defects revealed. Run `pnpm exec tsc --noEmit`, targeted tests, and `git diff --check`.
- [ ] Test the client and contractor pages in the isolated app. Confirm no request, phone, or description leaks before approval.

**Exit:** the first slice passes isolated functional, privacy, authorization, and concurrency tests. This still does not make the feature production-ready.

### P3 - Complete approved request/invitation behavior

- [ ] Add same-metro fallback with distance ranking only after the locality model/source is approved; do not match across metros.
- [ ] Implement replacement batches, expiry/replacement scheduling, and a hard total cap of 9 distinct invitations. The current schema/function does not enforce the total cap or perform subsequent batches.
- [ ] Select and integrate an official WhatsApp Business API provider before implementing provider delivery state and D-15's timer (start the response window on provider acceptance). Handle retries and permanent delivery errors visibly.
- [ ] Implement completion confirmations by either party, fee-due state, mutual cancellation, disputed cancellation, and contractor availability rules.
- [ ] Add Paystack success-fee and Featured Pro flows only in their approved separate scope; verify callbacks, idempotency, and fee rules server-side.

**Exit:** all approved request, job, and billing requirements are implemented and acceptance-tested; deferred integrations and policies are explicitly tracked.

### P4 - Documentation, release review, and production decision

- [ ] Update [`backlog.md`](backlog.md), [`traceability-matrix.md`](traceability-matrix.md), [`living-log.md`](../00-Project-Context/living-log.md), and [`HANDOFF-REVIEW-TEMP.md`](../../HANDOFF-REVIEW-TEMP.md) as behavior and evidence change.
- [ ] Resolve remaining production inventory, backup/restore, data classification, migration review, location source/licensing, privacy/retention, and legal/domain questions before launch.
- [ ] Prepare a reviewed release/rollback plan and request explicit owner approval before any further production migration or feature activation.
- [ ] Deploy/enable only after isolated acceptance, security/privacy review, rollback readiness, and explicit release approval.

**Exit:** written approval and rollback readiness; production behavior demonstrably matches the approved flow.

## Known gaps in current draft

- Exact-suburb matching only; no same-metro fallback.
- One initial batch only; no timer worker, replacement batches, or enforced 9-invitation cap.
- No WhatsApp provider or delivery records; response timing is currently approximated from contractor acceptance, not provider acceptance.
- No completion/cancellation workflow or success-fee lifecycle in the new schema.
- Eligibility has no admin workflow; new rows default false. Do not manually mark real contractors eligible as a test shortcut.
- SQL and UI have not been tested end-to-end. Migration application proves DDL execution, not correctness of the user journey.

## Useful validation

```powershell
pnpm exec tsc --noEmit
git diff --check
```

These are not substitutes for isolated database/RLS/RPC acceptance tests.
