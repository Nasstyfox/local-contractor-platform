---
title: System Analysis and Risks
status: Draft
version: 0.4
owner: Project owner
last_updated: 2026-12-18
related: FR-001–FR-024, NFR-001–NFR-007, D-01–D-22
supersedes:
superseded_by:
---

# System Analysis and Risks

The owner confirmed the product rules in the [living log](../00-Project-Context/living-log.md) as the basis for this analysis on 2026-12-18. This remains a Draft analysis; it is not a technical design or release approval. The existing app is a prototype to preserve, not an authority for the replacement's requirements.

## Roles and access

- **Signed-out visitor:** sees minimal contractor cards only; cannot search, open profiles, or request work.
- **Client:** must be at least 18 and self-attest during signup; signs in with email/password and can search, inspect profiles, submit requests, approve contact release, hire one contractor, and see their own job state. Their phone is collected at contact approval.
- **Contractor:** must be at least 18 and self-attest during signup; signs in with email/password, provides verified WhatsApp before first lead, manages a business listing/service areas and private verification documents, responds to assigned leads, and confirms completion.
- **Administrator:** initially the project owner. Reviews contractor verification, reported abuse patterns, and erroneous WorkNass billing. Does not arbitrate service quality, contractor-client payments, or disputed cancellations.

The present repository and live database authorization policies have not been comprehensively re-audited for the replacement requirements. Current implementation behavior must not be assumed to satisfy these rules.

## High-level product flows

### Contractor verification

Register as an individual/sole trader or company (18+) → provide ID/passport and, for companies, registration details/proof → provide trade credentials where legally required → admin review → contractor-visible status → approved contractor becomes eligible. Rejection permits resubmission; approval locks documents. Admin-requested re-verification hides the contractor until approval. Do not collect real documents until applicable requirements and retention, access, and deletion rules are verified; synthetic/test documents may be used during development.

### Client request and contact

Signed-in adult client chooses service and city/suburb → provides required description and optional photos/budget/timing → request is sent to up to 3 matching contractors → the contractor's 24-hour response window begins when the messaging provider accepts the invitation; the client approval window remains 24 hours after contractor acceptance; replacement candidates are capped at 9 invitations → client approves contact sharing with up to 3 accepted contractors → share both phone numbers and request details → client selects one contractor with Hire. Clients without WhatsApp see a dashboard status indicator but receive no WhatsApp message.

### Job and payment

Hire creates an active assigned job → contractor and client communicate/quote directly by WhatsApp or phone and settle job payment directly → either party may confirm completion → completion confirmation triggers the WorkNass success-fee rule, even if disputed. A success at or after 696 full elapsed hours since the most recent confirmed R150 payment triggers another fee; only one unpaid fee may be outstanding. No response alone is not success; after 2 days, send a neutral reminder if the client has not responded. Client without WhatsApp has no rating/dispute/report channel; contractor confirmation is relied upon.

### Cancellation and availability

Mutually agreed cancellation closes the job without a success fee and releases the contractor. Disputed cancellation remains open until both parties agree; the contractor remains visible but cannot take another assignment. Admin does not decide the outcome. An active contractor is otherwise hidden from new suggestions until completion or agreed cancellation.

### Contractor ranking and plans

Service/location fit comes first. Featured Pro ranks above Standard after fit; within a tier, internal rating and approximate distance break ties. Verification, active-job availability, and unpaid success fee remain hard eligibility limits. Featured time runs while a contractor is hidden.

## Data domains and design implications

Expected domains include accounts/roles; contractor profiles and service areas; category and location reference data; private identity/trade-document submissions; requests, invitations, match approvals, jobs and cancellations; status confirmations; internal ratings and flags; success-fee access periods; Featured subscriptions; payment-provider events; and admin audit history.

The current SQL baseline does not establish a safe production model for these domains. The proposed schema replacement is aimed at the current production Supabase project, but no production schema/data inspection, write, migration, or destructive operation has occurred in this discovery. Before any such work, inventory schema and data read-only, verify the owner’s test-data assumption, create a backup, and review migration/rollback.

## Local repository baseline (checked 2026-12-18)

- Implemented source includes a public directory and contractor profile/quote form; client profile, request, and history; contractor setup, profile, documents, billing, and lead inbox; admin user directory, detail, and contractor approval/rejection; and password recovery pages.
- Existing source uses a different product model, including Paystack Inline Standard/Featured prices and trial behavior. It is not the approved new business logic and must be reassessed during replacement design.
- The client profile form and server action previously allowed `full_name` updates; the local change made the field read-only and removed it from the server-side update.
- The contractor setup page previously nested a Next `Link` inside a submit button; a local fix replaced it with a single styled navigation link (ISSUE-001).
- Application code reads/writes `profiles.address`, `service_requests.urgency`, and Paystack-related columns absent from the sole checked-in SQL baseline. That baseline also defines no RLS policies. The live schema may differ.
- Current document upload/view does not fully implement the new re-verification and visibility rules.
- The owner reports Supabase services were paused during login/authentication failures and confirms login/authentication and the documents page work after reactivation. An authenticated local `/dashboard/contractor/documents` check also loaded documents. No application code fix was needed. See the [incident record](../06-Release-and-Operations/supabase-service-availability-incident-2026-12-18.md).

## Risks

| Risk | Impact | Mitigation / evidence needed |
|---|---|---|
| Owner does not plan qualified legal/privacy review despite ID collection and WhatsApp processing. | Potential unlawful or unfair collection/use, unclear user rights, and unresolved retention/deletion obligations. | Keep this a high-risk launch gap; do not claim compliance. Do not collect real identity/trade documents until applicable requirements and retention, access, and deletion rules are verified. |
| Clients without WhatsApp cannot rate, dispute, or report. | Contractor-only evidence may be incomplete or biased; abusive or erroneous completion reports may go unchallenged. | Accepted by owner for now; document clearly, keep contractor confirmation auditable, and revisit before launch. |
| Direct job payments and success reporting can be bypassed. | WorkNass may miss fee-triggering jobs and cannot verify price/payment. | Owner accepts this model; use tracked hire, clear contractor terms, confirmations, rating, and abuse review without claiming bypass can be prevented. |
| Nationwide location coverage lacks an approved source; regulated-trade requirements need verification. | Poor matching, missing locations, licence obligations, and ongoing admin burden. | Category groups are accepted as a design baseline. Keep the data source unapproved until licensing, provenance, coverage, maintenance, and qualification requirements are verified. |
| Repeat-fee/payment behavior is sensitive to duplicate events and boundary interpretation. | Duplicate or mistimed contractor charges and visibility changes. | Apply the 696-hour threshold, maintain one outstanding fee, and process provider events idempotently; test payment-state transitions. |
| Existing code, SQL baseline, and intended replacement model differ. | Unsafe migrations, failed flows, or access-control defects. | Preserve app as prototype; inspect local code and production schema/data before migration; backup and review rollback plan. |
| Disputed cancellation remains open until mutual agreement. | Contractor may be visible but unable to accept work for an indefinite period. | Make status and next action explicit to both parties; owner chose no admin outcome decision. |
| WorkNass brand availability and numeric launch targets are unresolved. | Brand conflict and inability to measure launch outcome. | Verify name/domain before public launch; set numeric targets during pilot planning and instrument outcomes beforehand. |
| Official WhatsApp API integration has no provider/cost plan yet. | Integration delays, template/consent constraints, and operating costs. | Defer provider/setup/cost research to integration planning, as requested. |
| Supabase service availability previously disrupted auth and document access. | Repeat outage may block sign-in and workflows. | Preserve the incident record; define availability monitoring and recovery in operations design. |

## Remaining analysis and design work

- The initial broad category baseline is accepted; verify regulated-trade requirements and research licensing/coverage/maintenance for metro/suburb data.
- Review the replacement design draft, refine any needed journeys, state machines, failure paths, admin workflows, and approve the design before implementation.
- Define document data lifecycle, user rights, messaging consent, and retention; legal/privacy review is not planned and remains a high risk.
- During integration planning, assess WhatsApp Business API provider/setup/cost and redesign the existing Paystack integration against the approved rules.
- After design and explicit authorization, inventory the current production schema/data read-only; verify data classification and prepare backup/rollback before any migration.
- Define security tests for roles, private documents, contact release, matching, cancellations, flags, and payment callbacks.
