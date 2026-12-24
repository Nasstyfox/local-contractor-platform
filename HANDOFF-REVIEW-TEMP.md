# Temporary Project Handoff Review

Updated: 2026-12-18 17:24 SAST
Purpose: Current orientation note for phased WorkNass replacement implementation. Requirements and analysis remain Draft; the design baseline is approved.

## Repository and change boundary

- Repository branch: `v3` (tracking `origin/v3`).
- The existing application remains a prototype/reference while the replacement is built in phases.
- The current worktree contains the first-slice request lifecycle implementation (migration, RPCs, server actions, and gated UI). After explicit owner authorization, two additive schema migrations were applied to `contractor-platform-prod`. Their tables are empty, and the feature is not enabled. TypeScript validation passes; the application flow has not been exercised end-to-end.
- Legacy notes, PDFs, SQL drafts, and screenshots remain read-only under `docs/99-Archives/Legacy-Source-Material/`.
- The owner confirmed the consolidated discovery rules on 2026-12-18. See `docs/00-Project-Context/living-log.md`, `docs/01-System-Analysis/requirements.md`, and `docs/01-System-Analysis/analysis-and-risks.md`.

## Confirmed product direction

- WorkNass; “We can do it, at the right price”; legal/domain availability still needs checking.
- Nationwide South Africa for home/property services and construction; English-only MVP.
- Signed-out users see minimal contractor cards only; signed-in clients search, inspect profiles, and submit requests.
- Requests match up to 3 contractors at a time, with 24-hour replacement batches and a 9-invitation cap. Client approval is required before exchanging phone numbers; the client hires one contractor in WorkNass.
- Job payments are direct between client and contractor. WorkNass uses an R150 success-triggered access fee collected by manual Paystack checkout and a separate manually renewed R150/month Featured Pro plan.
- Official WhatsApp Business API is the intended messaging channel; provider, setup, templates, and costs are deferred to integration planning. No in-app chat or email notifications.
- Disputed cancellations remain open until both parties agree; the contractor stays visible but cannot take another assignment. Admin does not arbitrate job outcomes.
- The owner said qualified legal/privacy review is not planned despite identity-document collection. This is recorded as a significant unresolved launch risk, not as evidence of compliance.
- The owner approved the Next.js/TypeScript, Supabase, and Paystack design baseline; the WhatsApp provider remains unselected.
- The owner resolved the invitation timer (provider acceptance), repeat fee boundary (696 elapsed hours), one-outstanding-fee behavior, initial category baseline, and 18+ account eligibility. Signup requires a server-validated self-attestation; no date of birth is collected or stored, and this is not independent age verification. Numeric launch targets are deferred to pilot planning.
- Real identity/trade-document collection is blocked until applicable requirements and retention, access, and deletion rules are verified. Synthetic/test documents may be used during development.

## Local implementation progress

- Signup now requires an 18+ self-attestation validated by the server action; no date of birth is collected or stored. This is not independent age verification.
- Signed-out homepage visitors now receive minimal contractor cards without search controls, profile links, bios, or contact details. Search and profile routes require a client account; the profile no longer exposes contractor legal name/phone or offers a direct quote request.
- The first localhost:3001 smoke check exposed a runtime mismatch: Supabase returned nested category/suburb relations as objects, while the UI assumed arrays. A shared normalizer now accepts either shape in both the directory and profile page.
- The legacy client request form now handles a missing category or unselected suburb with an inline validation message rather than a server exception. The suburb field requires selecting a suggestion; this does not implement the approved bounded invitation/contact-approval/hire workflow.
- This is a partial local access-boundary slice, not completion of T-006. The current routes still use legacy `trial`/`active` statuses; replacement eligibility, location matching, and full access-control acceptance tests remain outstanding.
- The existing dashboard request action still broadcasts to all exact matches and does not implement the approved bounded invitations/contact-approval flow. Do not treat it as compliant replacement behavior.
- The legacy contractor dashboard shows only “Mark as Done” for a lead. Its action sets the lead status to `closed` and hides it; it is not the approved completion/hire workflow. The lead card also displays client contact details before any client approval, contrary to the approved access boundary.

### Lifecycle slice boundary

- The new local-only WorkNass path is drafted behind a guard requiring development mode, `WORKNASS_REQUEST_FLOW_V2=true`, and a localhost Supabase URL. It uses additive workflow tables/RPCs for exact-suburb matching to up to 3 eligible contractors, accept/decline, explicit contact approval, and client-controlled hire. The legacy path is preserved while the guard is off.
- Do not enable the path or submit requests yet. `.env.local` points to production, and the feature guard correctly keeps this path off for that URL. The production schema is installed, but no requests, invitations, eligibility rows, or jobs were added. Contractor eligibility must be explicitly configured for synthetic test accounts; existing accounts are not automatically treated as WhatsApp-verified/consenting.
- This is not the complete approved workflow: same-metro fallback, later replacement batches and the 9-invitation cap, provider delivery and 24-hour provider-acceptance timer, completion/cancellation, and success-fee flows are not implemented.

## Local implementation validation and blocker

- `pnpm exec tsc --noEmit` passes after the lifecycle UI/action changes. Targeted `git diff --check` passes for the implementation files.
- The Supabase CLI binary was restored from its package release and reports v1.226.4. Running `supabase status` reports that the untracked `supabase/config.toml` contains unsupported fields, rejects PostgreSQL major version 17, and references a missing `supabase/seed.sql`.
- Docker is not installed/running. The tracked `_initial_schema.sql` is outdated and not a safe, verified local reset baseline. Local database validation is blocked until the runtime, config/CLI version, and baseline are resolved.
- The local feature guard remains off with the current production-targeting `.env.local`. Production now contains the two explicitly authorized additive migrations; verification confirmed the five tables are empty with RLS enabled, all seven RPCs deny anon execution and allow authenticated execution, and the two migrations appear in project migration history. No test request or workflow data was created.

## Next moves

1. Keep the production feature flag off. For a hosted development branch/project (no Docker required), first change the guard to accept only that explicitly identified non-production project; alternatively resolve local Supabase config/baseline issues.
2. Provide isolated development credentials, configure the development environment, and verify the feature guard targets only that isolated database before running synthetic end-to-end/privacy/concurrency checks. Never test this flow against the production project.
3. Add and run synthetic acceptance/access-control tests for the public-card and client-only discovery boundaries; keep production data out of local browser checks.
4. Implement same-metro fallback, replacement batches/9-invitation cap, provider delivery/timers, and the remaining job lifecycle before calling the workflow complete.
5. Keep location data source-neutral until a source's licensing, provenance, coverage, and maintenance are verified; no production catalogue ingestion yet.
6. Verify applicable requirements and document retention/access/deletion rules before collecting real identity/trade documents.
7. Keep WhatsApp provider/setup/cost research deferred to integration planning; verify WorkNass legal/domain availability before public launch and set numeric targets during pilot planning. Further production writes or migrations require separate authorization.

## Existing baseline and incident

- The local source is Next.js 15 / React 19 / TypeScript with Supabase and an existing Paystack integration. Its old subscription/trial assumptions do not implement the approved new fee model by definition.
- The checked-in SQL baseline lacks columns used by source and contains no RLS policies; deployed schema may differ.
- Supabase services were paused during reported login/authentication failures. The owner reactivated them and confirmed login/authentication and the documents page work. An authenticated local page check also succeeded after reactivation; no code fix was needed. Vercel was not inspected. See `docs/06-Release-and-Operations/supabase-service-availability-incident-2026-12-18.md`.
- Earlier local checks: `pnpm exec tsc --noEmit` passed. `pnpm build` compiled/generated routes but the existing lint step reported invalid ESLint options. A local authenticated `/dashboard/contractor/documents` check returned HTTP 200 after Supabase reactivation. These validate the prior local baseline only, not the replacement requirements.
- Signup age-gate validation: `pnpm exec tsc --noEmit` passed. Browser validation confirmed the unchecked required box is invalid; a dummy submission with the attestation omitted was rejected by the server action and redirected to the age error before Supabase signup. No account was created. Targeted ESLint remains blocked by the existing `eslint.config.mjs` import error.
- Public-access slice validation: `pnpm exec tsc --noEmit` and `git diff --check` passed. The anonymous localhost:3001 smoke check now renders the landing page with no search form, profile links, or application error. It read contractor rows through the app's configured Supabase connection; that environment was not independently verified. This smoke check does not replace route acceptance/access-control tests.
- Request-form validation: a missing/invalid category or unselected suburb now redirects to an inline validation message rather than throwing a server exception. The suburb input requires a value, and typing clears any prior selected suburb ID. TypeScript and `git diff --check` passed. A localhost:3001 test forced an invalid form submission and confirmed the server guard returns the message before database operations; no request or lead was created.
- Supabase MCP inspection: owner-authorized, read-only inspection of project `contractor-platform-prod` found the expected public request/catalogue tables and category/suburb foreign keys. Direct counts returned 6 categories, 4 suburbs, 6 contractors, 6 service requests, and 5 leads; only public category/suburb labels and selected RLS policy metadata were queried. Later, two additive lifecycle migrations were applied after separate explicit authorization. Verification confirmed the new workflow tables contain zero rows, RLS is enabled, and anon cannot execute the seven WorkNass RPCs. No personal row contents were accessed. Full data classification and storage/schema inventory remain incomplete.

The backend environment used by earlier local browser smoke checks was not independently verified.
