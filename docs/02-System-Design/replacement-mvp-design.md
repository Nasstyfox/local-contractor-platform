---
title: WorkNass Replacement MVP - Initial System Design
status: Approved
version: 0.3
owner: Project owner / technical lead
last_updated: 2026-12-18
related: FR-001–FR-024, NFR-001–NFR-007, D-14–D-22, A-06–A-08, Q-02–Q-14
supersedes:
superseded_by:
---

# WorkNass Replacement MVP - Initial System Design

## Status and scope

This initial Phase 3 design is approved as the baseline for phased local implementation. It does not authorize production database inspection or changes, real identity/trade-document collection, or deployment. The existing application remains a prototype/reference; its legacy business logic and schema are not authoritative for replacement behavior.

The design covers a nationwide home/property-services marketplace: public contractor cards, authenticated client discovery and requests, contractor verification and lead response, contact approval, tracked hire, completion confirmations, success-fee checkout, Featured Pro, flags, and admin review.

## Proposed architecture

**Owner-approved design baseline A-08:** Use Next.js/TypeScript and Supabase as a modular web application, with Paystack for WorkNass checkout and server-side workflows. Keep WhatsApp behind a replaceable adapter; the provider remains unselected. Do not copy the existing application's business logic or treat its current schema as authoritative. This stack decision does not approve implementation or production changes.

```mermaid
flowchart LR
    Browser[Public, client, contractor, admin browser]
    Web[Next.js web app and server-side workflow modules]
    Auth[Supabase Auth]
    DB[(Supabase PostgreSQL)]
    Store[Private Supabase Storage]
    Paystack[Paystack checkout and verified callbacks]
    WhatsApp[WhatsApp Business API adapter]
    Browser --> Web
    Web <--> Auth
    Web <--> DB
    Web --> Store
    Web <--> Paystack
    Web <--> WhatsApp
```

| Component | Responsibility | Design constraints |
|---|---|---|
| Web application | Role-aware pages, request workflows, admin tools, server-side validation, and provider orchestration. | Keep authorization and state transitions on the server; do not trust browser-supplied role, price, fee state, or contractor eligibility. |
| Supabase Auth | Email/password sign-in, email verification, and password recovery. | No email notifications or marketing. Email changes use new-address confirmation and old-address notice. |
| PostgreSQL | Accounts, catalogues, requests, jobs, statuses, fees, ratings, flags, and audit history. | Row-level policies complement server authorization. Production schema and policies remain unknown until explicitly authorized inventory. |
| Private object storage | Identity, company, and trade documents. | Private bucket; authorized, short-lived access only. Retention and deletion rules remain unresolved. |
| Paystack adapter | Manual WorkNass success-fee checkout and separate Featured Pro payments. | Verify provider callbacks server-side, use idempotent event processing, and restore visibility only after confirmed payment. |
| WhatsApp adapter | Contractor invitations/status, opted-in client status/rating prompts, and official-number reports. | Provider is unselected. Store consent and delivery state; do not use public Nominatim or unrelated third-party services for private user data. |

No separate microservices are proposed for the MVP. Use clear internal modules (identity, catalogue, matching, jobs, billing, messaging, verification, administration) so components can be separated later if measured need justifies it.

## Logical data model (not a migration schema)

The following entities describe information and relationships, not approved table names, columns, constraints, or deployed schema. Final ERD must follow read-only production inventory and owner review.

```mermaid
erDiagram
    AUTH_USER ||--|| PROFILE : owns
    PROFILE ||--o| CONTRACTOR_PROFILE : may_have
    CONTRACTOR_PROFILE ||--o{ VERIFICATION_SUBMISSION : submits
    CONTRACTOR_PROFILE }o--o{ SERVICE_AREA : serves
    CATEGORY ||--o{ CATEGORY : parent_of
    METRO ||--o{ LOCALITY : contains
    SERVICE_REQUEST }o--|| CATEGORY : requests
    SERVICE_REQUEST }o--|| LOCALITY : located_in
    SERVICE_REQUEST ||--o{ INVITATION : creates
    INVITATION ||--o| CONTACT_APPROVAL : may_receive
    SERVICE_REQUEST ||--o| JOB : may_create
    JOB ||--o{ COMPLETION_CONFIRMATION : records
    JOB ||--o{ CANCELLATION_CONSENT : records
    JOB ||--o| INTERNAL_RATING : may_receive
    PROFILE ||--o{ FLAG_REPORT : reports_or_is_target
    CONTRACTOR_PROFILE ||--o{ ACCESS_PERIOD : receives
    CONTRACTOR_PROFILE ||--o{ FEATURED_PERIOD : subscribes
    ACCESS_PERIOD ||--o{ PAYMENT_EVENT : records
    FEATURED_PERIOD ||--o{ PAYMENT_EVENT : records
    PROFILE ||--o{ ADMIN_AUDIT_EVENT : is_actor
```

### Entity and integrity notes

- **Profile and contractor profile:** separate account role and contractor business data. A verified legal name is not an editable public business name. Store company registration information only for company accounts.
- **Verification submission/document:** keep document metadata, decision, reason, reviewer, and timestamps separate from private file objects. Do not expose file paths in public/client views.
- **Category and location catalogue:** hierarchical categories/service tags; metro/locality records with aliases and approximate representative coordinates. Store source/provenance and admin verification metadata. OSM/Geofabrik and MDB are candidates only; see [category assumptions](../01-System-Analysis/category-catalogue-assumptions.md).
- **Service area:** contractor-to-locality relationship; unrecognized free text is a note, not a matchable locality until an admin maps it.
- **Request and invitation:** a request has a bounded invitation history; enforce no more than 9 distinct invitations and avoid duplicate invitation to the same contractor for one request.
- **Contact approval:** per accepted invitation, record client consent, disclosure version/time, and contact-release time. Contact details remain inaccessible to unapproved contractors.
- **Job and confirmations:** the Hire action creates one assigned job. Store completion confirmations by actor separately from the job status so the trigger/audit remains explainable.
- **Cancellation consent:** record each party's decision. A disputed cancellation remains unresolved until mutual agreement; admin cannot force-close it.
- **Access period/payment event:** keep the R150 success-fee ledger distinct from job payment (which is direct between client and contractor) and from Featured Pro.
- **Flags and admin audit:** record reporter, target, job reference if any, review status, action, reason, notice, appeal, and audit history. Counting uses distinct validated reporters in a rolling 12 months.

Suggested integrity rules for later schema design include: one active assigned job per contractor; unique request/contractor invitation; at most one client rating per completed job; unique provider event ID; and no contact release without an explicit match-level approval. Confirm exact constraints after data and concurrency review.

## Workflow/state proposals

### Request, invitation, and contact

1. Client submits a valid request; server validates category/locality, creates the request, and selects up to 3 eligible contractors.
2. Eligibility excludes contractors not approved, without verified/consented WhatsApp, already on an active job, or hidden because an R150 fee is due. Apply service/location fit, then Featured/Standard tier and internal ranking.
3. Send an invitation; record provider delivery state. An accepted invitation waits for client contact approval. Client has 24 hours to approve; approval shares both phones and request details only with the approved pair.
4. Expire nonresponses/approvals after the relevant 24-hour window and invite the next candidates, never exceeding 9 invitations for the request.
5. If the exact locality has too few eligible candidates, expand within the same metro by approximate distance. Do not match across metros automatically. If no suitable metro candidate exists, ask the client to change service/location.
6. Client's Hire action assigns one contractor immediately; the other accepted leads do not become jobs.

**Owner decision D-15:** Start the contractor invitation's 24-hour response timer when the WhatsApp provider accepts the outbound message for processing, not when delivery is later confirmed. Retry and surface failed sends rather than silently treating them as a response. The separate client contact-approval window remains 24 hours after contractor acceptance.

### Job, completion, cancellation, and contractor availability

| Event | Proposed state effect | Fee/availability effect |
|---|---|---|
| Client hires | Request becomes assigned; job becomes active. | Contractor cannot receive another assignment. |
| Either party confirms completion | Job closes as completed; record actor/time/evidence channel. | Apply the success-fee rule even if the other party disputes; release active-job slot, subject to fee-due visibility restriction. |
| No client response | Keep completion unconfirmed; send a neutral reminder after 2 days only to an opted-in WhatsApp client. | Silence alone creates no success or fee. For a client without WhatsApp, rely on contractor confirmation. |
| One party requests cancellation | Record consent request; await the other party. | Keep job open; contractor remains visible but not assignable. |
| Both agree to cancel | Close as mutually cancelled. | No success fee; release contractor. |
| Parties disagree | Keep cancellation unresolved until they agree. | Admin does not adjudicate; contractor remains visible but not assignable. |

### Success fee and Featured Pro

- The first explicit completion confirmation creates a success event. It does not assert that WorkNass received the client's job payment.
- If the contractor is in the free pre-first-success state, create an R150 due state. Otherwise, a success at or after 696 full elapsed hours since the most recent confirmed R150 success-fee payment triggers the next fee. The 30-day access period starts at the confirmed payment timestamp; expiry alone does not trigger a fee.
- Keep one outstanding R150 fee per contractor. Additional completions while that fee is unpaid or its checkout is pending do not create stacked fees. A new access period begins only after payment is confirmed.
- When a fee is due, suppress the contractor from eligible search/matching until a manual Paystack checkout is confirmed. Do not automatically charge a stored payment method.
- Verify Paystack callback signatures and process provider event IDs idempotently. Keep payment attempts, confirmed events, and access periods auditable.
- Featured Pro is an independent manually renewed R150/month period. Its clock runs while hidden; it does not override verification, active-job, or fee-due restrictions.

Process late and out-of-order provider callbacks idempotently; keep payment attempts and confirmed events auditable. Apply a new access period only to a confirmed payment.

## API and server action boundaries (proposed)

These are logical operations, not a final route naming contract. Implement via authenticated server actions or route handlers after API design review.

| Operation | Authorized actor | Main rule |
|---|---|---|
| Read public contractor cards | Public | Return only the approved card projection; never expose search/profile/contact details. |
| Search contractors / create request | Signed-in client | Validate catalogue IDs and request fields; server performs matching and invitation creation. |
| Accept/decline invitation | Verified contractor | Verify invitation ownership and status; prevent concurrent/duplicate acceptance. |
| Approve contact release | Request-owning client | Require explicit disclosure consent per contractor; collect client phone at this point; record release audit. |
| Hire contractor | Request-owning client | Create one job atomically; reject if contractor became ineligible or already has an active job. |
| Confirm completion | Client or assigned contractor | Record actor/time; idempotently create the success event; do not infer payment between parties. |
| Request/agree cancellation | Client or assigned contractor | Record each party's own consent; close only after both agree. |
| Start fee/Featured checkout | Eligible contractor | Create checkout for the correct product and amount server-side; never trust client-provided price. |
| Receive Paystack callback | Verified provider | Verify signature, provider event identity, amount/currency/reference, then idempotently update payment/access state. |
| Review verification/flags/billing errors | Admin | Enforce admin role; record decisions, reasons, notices, and audit events. |

Use a consistent error response with a stable machine code, safe human-readable message, correlation ID, and optional field errors. Distinguish authentication, authorization, validation, conflict/expired state, provider failure, and internal failure. Never return private document URLs or raw provider secrets.

## Authentication, authorization, and privacy controls

- Require authentication for client/contractor dashboards and all request/job actions. Enforce role and ownership server-side; use database RLS as defense in depth.
- Require an 18+ self-attestation during signup and validate it in the server action. Do not collect or store date of birth; the attestation is not independent age verification.
- Build public cards from an explicit allowlist projection. Do not query or serialize full contractor/profile rows for anonymous visitors.
- Gate contractor contact details on the recorded client approval for that exact invitation. Gate the client's number to the approved contractor only.
- Put verification files in a private bucket. Authorize each read, issue short-lived access only when needed, and log admin access.
- Store message consent purpose/version/time and WhatsApp ownership-verification state. Keep marketing consent separate; marketing is out of scope.
- Validate every state-changing request and provider callback. Apply rate limits to sign-up, invitations, flags, and admin login; add abuse monitoring.
- Keep secrets server-side. Redact identity documents, phone numbers, access tokens, and payment secrets from logs.
- Retention/deletion, breach response, legal basis, and document access policies are unresolved. Qualified legal/privacy review is not planned. Per owner decision D-20, do not collect real identity or trade documents until applicable requirements and retention, access, and deletion rules are verified; synthetic/test documents may be used during development. Do not claim compliance.

## Integrations and failure handling

### WhatsApp Business API

Provider/setup/cost research is deferred by the owner. Design an adapter/outbox so provider choice can change without rewriting job workflows. Persist message purpose, consent, template/version, provider ID, delivery status, retry count, and timestamps. Retry transient provider errors with bounded backoff; surface permanent failures to admin and do not silently treat an undelivered message as a user response. Do not submit confidential user data to public geocoding services.

### Paystack

Use explicit checkout for each due WorkNass fee and a separate product reference for Featured Pro. A browser redirect alone is not proof of payment. Validate callbacks, amounts, currency, and references server-side; handle duplicates/out-of-order events idempotently. Keep a contractor hidden when a success fee is due until confirmed payment. Billing-error corrections require an auditable admin action.

### Supabase availability and operations

The prior Supabase pause disrupted authentication/documents; see the incident record. Design health checks and operator alerts for auth, database, storage, Paystack callbacks, and WhatsApp delivery. Define backup frequency, restore test, incident owner, and service recovery runbook during operational design; none are approved by this draft.

## Capacity and performance proposal

- Use the internal indexed catalogue for typeahead and matching; do not call public geocoders for every keystroke or bulk-list localities from public APIs.
- Index request status, locality, category, contractor eligibility, invitation expiry, active job, and payment/access state as confirmed by query plans.
- Paginate client search, admin user lists, and audit views. Keep card projections small.
- Run invitation expiry and notification retry work through a reliable scheduled/background mechanism; ensure jobs are idempotent if run more than once.
- No request-volume, latency, availability, or recovery targets have been chosen. Establish measurable targets before production sizing.

## Migration and release safety

1. Keep the production database untouched during local implementation; treat the existing app as a prototype/reference and replace behavior in reviewed slices.
2. After design approval, obtain explicit authorization for read-only inspection of the production schema, RLS, storage policies, migration history, and data inventory.
3. Verify whether records are truly test-only; identify personal, identity, contractor, and financial data. Do not discard based only on the owner's earlier assumption.
4. Create and verify a restorable backup; write a data mapping, migration plan, rollback plan, and staging validation.
5. Replace the old category/suburb catalogue only after the new list and data-source licence are approved.
6. Apply changes only after the owner reviews the migration and explicitly authorizes the target environment.

No query, migration, write, destructive action, or replacement implementation is authorized by this design draft. Real identity/trade-document collection is separately gated on verification of applicable requirements and retention, access, and deletion rules.

## Requirement mapping and approval gates

| Design area | Requirements |
|---|---|
| Public cards, client discovery, location matching | FR-001–FR-005, FR-023, NFR-007 |
| Invitations, consent, hire, job/cancellation states | FR-006–FR-011, FR-017 |
| Accounts, verification, WhatsApp, direct quotes | FR-012–FR-016, NFR-001–NFR-005 |
| Fee cycle and Featured Pro | FR-018–FR-019, NFR-003 |
| Ratings, flags, admin/audit | FR-020–FR-022, NFR-001–NFR-003 |
| Data migration, backup, rollback | NFR-006 |

### Approval scope and remaining implementation gates

The owner approved this design as the baseline for phased local implementation. The stack baseline, invitation timer, repeat-fee threshold, pending-fee behavior, category baseline, age eligibility, and launch-metric timing are recorded in the living log and requirements.

1. Implement only owner-confirmed requirement slices; keep unresolved behaviors and dependent work blocked.
2. Keep the location source unapproved until licensing, provenance, coverage, and maintenance are verified. Do not seed production catalogue data before this gate.
3. Do not collect real identity/trade documents until applicable requirements and retention, access, and deletion rules are verified; synthetic/test documents are allowed during development.
4. Obtain separate explicit authorization for any read-only production schema/data inventory. This approval does not authorize database access or changes.
5. Defer WhatsApp provider/setup/cost research to integration planning; verify WorkNass legal/domain availability before public launch and define numeric success targets during pilot planning.

