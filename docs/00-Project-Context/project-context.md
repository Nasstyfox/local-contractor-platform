---
title: Project Context: WorkNass
status: Draft
version: 0.2
owner: Project owner
last_updated: 2026-12-18
related: FR-001–FR-023, NFR-001–NFR-007, D-01–D-13
supersedes:
superseded_by:
---

# Project Context: WorkNass

## Brief and discovery status

WorkNass is a proposed nationwide South African marketplace for home/property services and construction. The owner selected the name **WorkNass** and slogan **“We can do it, at the right price.”** ProFind is legally taken according to the owner; WorkNass legal and domain availability have not been independently checked.

On 2026-12-18 the owner confirmed the product rules in the [living log](living-log.md) as the basis for updating the project documents. Requirements remain Draft; interaction, data, integration, and migration designs are not approved. The current application is to be preserved as a prototype until the replacement design is approved. No application or database changes were authorized by this discovery.

## Current repository evidence

The following describes the checked-out source, not the deployed application or live database:

- The application is a Next.js 15 / React 19 / TypeScript project using Supabase; the current branch is `feature/v2-dashboards`.
- Source includes the public contractor directory, client profile/request/history, contractor setup/profile/documents/billing/leads, admin user and verification pages, and password recovery routes.
- The source integrates Paystack Inline and uses older R100 Standard/R250 Featured Pro and trial assumptions. The intended product model is now different: R150 success-triggered access payments and a separate manually renewed R150/month Featured Pro plan, with manual Paystack checkout. The current integration must be redesigned and verified rather than assumed to meet this rule.
- The checked-in SQL baseline is `supabase/migrations/_initial_schema.sql`. It lacks columns used by the source, including `profiles.address`, `service_requests.urgency`, and Paystack-related fields, and does not define RLS policies. The deployed database may differ. No live schema/data inspection, migration, or database write has been performed as part of this discovery.
- `supabase/config.toml` is absent, so linked remote migration/schema history could not be queried from this checkout.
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
- Admins maintain category and city/metro/suburb reference lists. Match exact suburb first, then nearby suburbs in the same metro; no automatic cross-metro fallback. A national category list and licensed location-data source still need review.
- A request requires category, city/suburb, and description. It is sent to up to 3 contractors at a time, with 24-hour replacement batches and a maximum of 9 invitations.
- A contractor must accept; the client then has 24 hours to approve contact sharing. A dashboard status indicator is provided, including for clients without WhatsApp. Contact details are shared only after approval; the client later hires one contractor in WorkNass.
- Client and contractor job payments are direct. Contractors set and communicate quotes by WhatsApp or phone. WorkNass does not handle client job payments or refunds.
- A completion confirmation by either party triggers the WorkNass fee rule even if the job is disputed. Admin does not adjudicate client–contractor job outcomes. No response alone is not success.
- The success-triggered access fee is R150, collected by manual Paystack checkout. Featured Pro is a separate manual-renew R150/month plan. Feature ranking never overrides eligibility restrictions.
- Contractors must accept WorkNass job-reporting and success-fee terms before receiving leads; the terms have not had legal review.
- Contractors require verified WhatsApp before first lead. Client WhatsApp is optional; the intended automated channel is the official WhatsApp Business API, whose provider and costs are deferred to design. No in-app chat or email notifications.
- Contractors submit private identity/trade documents. Document retention and applicable legal obligations remain unresolved; the owner said no qualified legal/privacy review is planned. This is a significant launch risk, not a compliance determination.

## Constraints and risks

- Direct client-to-contractor payment cannot guarantee that every successful job is reported. WorkNass accepts this risk and relies on tracked bookings, confirmations, terms, ratings, and abuse review.
- Clients without WhatsApp cannot provide a rating, dispute, or report through WorkNass; contractor confirmation is relied upon. This creates fairness, evidence, and abuse risks.
- A nationwide service and location catalogue needs a reliable, licensed data source and an owner-reviewed category list.
- The owner has not planned qualified legal/privacy review despite planned collection of identity documents and WhatsApp processing. Retention/deletion rules, consent wording, and legal compliance have not been validated.
- The source SQL is a draft, not a verified production schema. Before any destructive migration, inventory and back up data, verify no real customer, contractor, identity, or financial data is at risk, and review migration/rollback.
- WorkNass brand availability and measurable launch success criteria remain unresolved. No age eligibility policy is approved.

## Stack and operations

The local package manifest and source confirm Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase Auth/PostgreSQL/Storage clients, pnpm, and an existing Paystack integration. Intended WhatsApp API provider/setup/cost research is deferred. Exact deployed versions, provider accounts, runtime configuration, hosting, backups, and monitoring are unverified. See the [stack register](../03-Stack-and-Decisions/stack-register.md).

Do not inspect or copy `.env.local` values into documentation. Do not query or change the live database during discovery.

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
