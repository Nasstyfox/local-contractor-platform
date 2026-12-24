---
title: Project Context: WorkNass
status: Draft
version: 0.4
owner: Project owner
last_updated: 2026-12-18
related: FR-001–FR-024, NFR-001–NFR-007, D-01–D-22
supersedes:
superseded_by:
---

# Project Context: WorkNass

## Brief and discovery status

WorkNass is a proposed nationwide South African marketplace for home/property services and construction. The owner selected the name **WorkNass** and slogan **“We can do it, at the right price.”** ProFind is legally taken according to the owner; WorkNass legal and domain availability have not been independently checked.

The owner confirmed the product rules in the [living log](living-log.md). Requirements remain Draft where detailed acceptance and deferred decisions are open; the initial replacement design is approved as the baseline for phased implementation. The existing application remains a prototype/reference. Design approval alone does not authorize production database changes, real identity-document collection, or deployment; the separately authorized production migration is recorded in the [living log](living-log.md).

## Current repository evidence

The following describes the checked-out source, not the deployed application or live database:

- The application is a Next.js 15 / React 19 / TypeScript project using Supabase; the current branch is `v3`, tracking `origin/v3`.
- Source includes the public contractor directory, client profile/request/history, contractor setup/profile/documents/billing/leads, admin user and verification pages, and password recovery routes.
- The source integrates Paystack Inline and uses older R100 Standard/R250 Featured Pro and trial assumptions. The intended product model is now different: R150 success-triggered access payments and a separate manually renewed R150/month Featured Pro plan, with manual Paystack checkout. The current integration must be redesigned and verified rather than assumed to meet this rule.
- The checked-in SQL baseline is `supabase/migrations/_initial_schema.sql`. It lacks columns used by the source, including `profiles.address`, `service_requests.urgency`, and Paystack-related fields, and does not define RLS policies. Read-only inspection of the production public schema/catalog and selected policies found the expected request/catalogue tables and category/suburb foreign keys; full schema/data classification and storage inventory remain incomplete. On 2026-12-18, after explicit owner authorization, two additive WorkNass lifecycle migrations were applied to `contractor-platform-prod`; see the living log and handoff. No request, invitation, eligibility, or job records were inserted.
- An untracked `supabase/config.toml` now exists for local development, but the installed Supabase CLI v1.226.4 rejects multiple fields in it, PostgreSQL major version 17, and the configured `seed.sql` file is absent. Docker is unavailable, and the legacy SQL baseline is not verified for local reset. Local Supabase setup is therefore blocked.
- `.env.local` currently targets the production Supabase project. The WorkNass feature flag requires development mode, an explicit flag, and a localhost Supabase URL; it remains off. Do not bypass this guard or submit test requests to production. The production schema is in place, but the flow has not been validated end-to-end.
- Existing source still uses ProFind and generic “Local Contractor Platform” metadata. Branding work is deferred until the replacement scope and design are approved.
- The package scripts do not include a test command. Deployment state, production schema, and production logs have not been inspected.
- The repository had pre-existing local edits, including `src/app/globals.css`; unrelated worktree changes are not to be reverted.
- The project owner reported Supabase services were paused during login/authentication failures. After reactivation, the owner confirmed login/authentication and `/dashboard/contractor/documents` work again; an authenticated local test also loaded the document list. No application code fix was needed. See the [Supabase service availability incident record](../06-Release-and-Operations/supabase-service-availability-incident-2026-12-18.md).
- Original PDFs, notes, phase files, SQL draft, and screenshots are retained under `docs/99-Archives/Legacy-Source-Material/`; archives are historical input, not current requirements.

## Users and scope

- **Clients:** homeowners, tenants, landlords/property managers, and small businesses; not larger businesses or institutions.
- **Contractors:** individuals/sole traders and companies offering home/property services or construction work.
- **Administrator:** initially the project owner; handles verification and platform abuse/billing-error review. No document-review response-time promise is set.
- **Language and geography:** English only; nationwide South Africa from launch.

## Confirmed product rules

Detailed functional requirements are in [requirements.md](../01-System-Analysis/requirements.md); decision history and outstanding items are in [living-log.md](living-log.md). Key rules:

- Signed-out visitors see only minimal contractor cards. They cannot search, open profiles, or request work. Signed-in clients can search and submit requests.
- Admins maintain category and city/metro/suburb reference lists. Match exact suburb first, then nearby suburbs in the same metro; no automatic cross-metro fallback. The 12 broad service groups are accepted as the design baseline; the location-data source and production catalogue remain unapproved pending review.
- A request requires category, city/suburb, and description. It is sent to up to 3 contractors at a time, with a 24-hour contractor response timer starting at provider acceptance, replacement batches, and a maximum of 9 invitations.
- A contractor must accept; the client then has 24 hours to approve contact sharing. A dashboard status indicator is provided, including for clients without WhatsApp. Contact details are shared only after approval; the client later hires one contractor in WorkNass.
- Client and contractor job payments are direct. Contractors set and communicate quotes by WhatsApp or phone. WorkNass does not handle client job payments or refunds.
- A completion confirmation by either party triggers the WorkNass fee rule even if the job is disputed. Admin does not adjudicate client–contractor job outcomes. No response alone is not success.
- The success-triggered access fee is R150, collected by manual Paystack checkout. A later success at or after 696 elapsed hours since the latest confirmed fee payment triggers a fee; only one unpaid fee may be outstanding. Featured Pro is a separate manual-renew R150/month plan. Feature ranking never overrides eligibility restrictions.
- Contractors must accept WorkNass job-reporting and success-fee terms before receiving leads; the terms have not had legal review.
- Contractors require verified WhatsApp before first lead. Client WhatsApp is optional; the intended automated channel is the official WhatsApp Business API, whose provider and costs are deferred to integration planning. No in-app chat or email notifications.
- Contractors submit private identity/trade documents. Do not collect real documents until applicable requirements and retention, access, and deletion rules are verified. Qualified legal/privacy review is not planned; this remains a significant launch risk, not a compliance determination.
- All client and contractor account holders must be at least 18 years old; signup requires a server-validated self-attestation, without collecting or storing date of birth.

## Constraints and risks

- Direct client-to-contractor payment cannot guarantee that every successful job is reported. WorkNass accepts this risk and relies on tracked bookings, confirmations, terms, ratings, and abuse review.
- Clients without WhatsApp cannot provide a rating, dispute, or report through WorkNass; contractor confirmation is relied upon. This creates fairness, evidence, and abuse risks.
- A nationwide service and location catalogue needs a verified, licensed data source. The initial category baseline is owner-accepted, but final data and regulated-trade requirements need review.
- The owner has not planned qualified legal/privacy review despite planned collection of identity documents and WhatsApp processing. Retention/deletion rules, consent wording, and legal compliance have not been validated.
- The source SQL is a draft, not a verified production schema. Before any destructive migration, inventory and back up data, verify no real customer, contractor, identity, or financial data is at risk, and review migration/rollback.
- WorkNass brand availability remains unresolved. Numeric launch targets are deferred to pilot planning; age eligibility is resolved as 18+ for all account holders.

## Stack and operations

The local package manifest and source confirm Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase Auth/PostgreSQL/Storage clients, pnpm, and an existing Paystack integration. The owner approved this stack as the replacement design baseline, not reuse of legacy business logic/schema or production changes. WhatsApp API provider/setup/cost research is deferred to integration planning. Exact deployed versions, provider accounts, runtime configuration, hosting, backups, and monitoring are unverified. See the [stack register](../03-Stack-and-Decisions/stack-register.md).

Do not copy `.env.local` values into documentation. The scoped read-only schema/catalog inspection is documented in the living log; no production writes or migrations are authorized.

## Key documents

- Requirements: [requirements.md](../01-System-Analysis/requirements.md)
- Analysis and risks: [analysis-and-risks.md](../01-System-Analysis/analysis-and-risks.md)
- Draft category and location assumptions: [category-catalogue-assumptions.md](../01-System-Analysis/category-catalogue-assumptions.md)
- Design status: [System Design README](../02-System-Design/README.md)
- Stack register: [stack-register.md](../03-Stack-and-Decisions/stack-register.md)
- Backlog and traceability: [04-Planning-and-Traceability](../04-Planning-and-Traceability/)
- Decisions and open questions: [living-log.md](living-log.md)

## Tailoring

No project-specific overrides to [`rules/development-process.md`](../../rules/development-process.md) have been approved.
