---
title: WorkNass System Design Diagram Plan
status: Draft
version: 1.0
owner: Project owner / technical lead
last_updated: 2026-12-18
related: replacement-mvp-design.md, ../01-System-Analysis/requirements.md
supersedes:
superseded_by:
---

# WorkNass System Design Diagram Plan

## Recommended number

The development process and approved replacement design do not set a mandatory number of diagrams. Based on the system-design deliverables and workflows in this project, a useful complete design set is **10 diagrams**. Two are already embedded in [replacement-mvp-design.md](replacement-mvp-design.md), leaving **8 diagrams to create or complete**.

The Phase 3 UI/UX deliverable also needs a user screen-flow and key wireframes. These are listed separately because wireframes are interface design artifacts, not system diagrams.

This is a drawing plan, not approval of unresolved technical choices. Keep unselected providers, location data, hosting, and detailed schema visibly marked as undecided or conceptual.

## Diagram checklist

| # | Diagram | Type | Status / priority |
|---|---|---|---|
| 1 | System context and component architecture | C4 context/container or component diagram | Existing; review and refine |
| 2 | Logical data model | Conceptual ERD | Existing; complete and review |
| 3 | Client request-to-hire journey | Activity diagram with role-based swimlanes | To create; high priority |
| 4 | Request and invitation lifecycle | UML state machine | To create; high priority |
| 5 | Job completion and cancellation lifecycle | UML state machine | To create; high priority |
| 6 | Contractor onboarding and verification | UML state machine | To create; important |
| 7 | Success-fee and Featured Pro lifecycle | UML state machine | To create; high priority |
| 8 | WhatsApp invitation delivery | UML sequence diagram | To create; conceptual until provider is selected |
| 9 | Paystack checkout and callback | UML sequence diagram | To create; important |
| 10 | Personal-data access and disclosure | Data-flow diagram (DFD) / trust-boundary diagram | To create; high priority |

### 1. System context and component architecture - existing

- **Type:** C4 system-context/container diagram, or a component diagram at the same level.
- **Where:** The “Proposed architecture” Mermaid flowchart in [replacement-mvp-design.md](replacement-mvp-design.md).
- **Show:** Public/client/contractor/admin browser, Next.js app and server-side modules, Supabase Auth, PostgreSQL, private Storage, Paystack, and a replaceable WhatsApp adapter. Label who initiates each connection and what crosses the boundary.
- **Refine:** Distinguish external providers from WorkNass-owned components. Show the server as the authority for validation, authorization, matching, state changes, and provider callbacks. Do not imply the WhatsApp provider or hosting platform has been selected.

### 2. Logical data model - existing

- **Type:** Conceptual ERD.
- **Where:** The “Logical data model” Mermaid ER diagram in [replacement-mvp-design.md](replacement-mvp-design.md).
- **Show:** Profiles, contractor profile and verification, catalogue/location, service areas, requests, invitations, contact approvals, jobs, completion/cancellation evidence, ratings, flags, admin audit, access periods, and payment events.
- **Refine:** Mark it explicitly as conceptual, not a physical database schema. Indicate ownership, cardinalities, and important constraints such as at most one active job per contractor and no contact release without per-invitation approval. Reconcile it with verified schema and migration history before treating it as implementation truth.

### 3. Client request-to-hire journey

- **Type:** Activity diagram using swimlanes.
- **Swimlanes:** Client, WorkNass application/database, matching service, invited contractor, and messaging provider (provider boundary remains abstract).
- **Show:** Validate request; match eligible contractors; invite a first batch of up to three; contractor accepts/declines or times out; client reviews acceptance; client approves or declines contact sharing; disclose approved contact details; client hires one; mark other invitations not selected. Include no-match, delivery failure, expiry, retry/escalation, and concurrent action branches where defined.
- **Important rule:** Do not model same-metro fallback, replacement batches, or a nine-invitation maximum as implemented until those behaviors exist and are verified. Label them as required future behavior if included.

### 4. Request and invitation lifecycle

- **Type:** UML state machine (or two linked state machines if one becomes unreadable).
- **Request states:** Draft/validation is UI-level if needed; then matching, awaiting client, no match, assigned, completed, cancelled. Confirm exact terminal states with the approved requirements before implementation.
- **Invitation states:** Pending, accepted, declined, expired, hired, not selected. Show timers and the actor/event that causes each transition.
- **Show:** Whether transitions are server/database-controlled; prevent duplicate responses; model accepted invitations awaiting client decision and the client’s 24-hour approval deadline.
- **Caution:** The current first-slice migration does not yet implement all listed states or expiration/replacement behavior. Keep the diagram as target design and label implemented versus planned transitions.

### 5. Job completion and cancellation lifecycle

- **Type:** UML state machine with two-party events.
- **Show:** Active job; either party confirms completion; cancellation requested by one party; cancellation agreed by both; disagreement remains open; completed/cancelled terminal state; contractor availability and success-fee consequences.
- **Rules:** A completion confirmation by either party triggers the defined fee rule; silence alone does not count as completion. A cancellation closes only after both parties agree. Admin does not decide the outcome of a client-contractor dispute.
- **Include:** Evidence/actor/timestamp recording and duplicate confirmation handling.

### 6. Contractor onboarding and verification

- **Type:** UML state machine.
- **Show:** Signup and 18+ self-attestation; profile setup; document submission using synthetic data during development; pending review; approval/rejection; resubmission; admin-requested re-verification; eligible/visible and hidden states.
- **Annotate:** WhatsApp ownership verification, transactional consent, WorkNass terms acceptance, fee-due status, and active-job availability are separate eligibility gates, not substitutes for identity/trade verification.
- **Safety:** Clearly show the real identity/trade-document collection gate. Do not draw the current legacy `trial`/`active` status as the approved replacement eligibility model.

### 7. Success-fee and Featured Pro lifecycle

- **Type:** UML state machine, with separate lanes or submachines for the two products.
- **Show:** Pre-first-success, fee due, checkout pending, payment confirmed/access period, next qualifying success, one outstanding fee, and failed/duplicate/late callback handling. Show Featured Pro as an independent manually renewed monthly period.
- **Rules:** R150 success fee; 696 full elapsed hours since the most recent confirmed fee payment; access period starts at confirmed payment; expiry alone does not trigger a fee; no stacked outstanding fees; Featured does not bypass other eligibility restrictions.
- **Do not imply:** Any browser redirect alone confirms payment.

### 8. WhatsApp invitation delivery

- **Type:** UML sequence diagram.
- **Participants:** WorkNass application/outbox, abstract WhatsApp Business API provider, contractor, and scheduled worker/timer.
- **Show:** Consent and eligibility check, outbound message, provider acceptance, delivery/failure status, retry handling, provider-accepted event starting the 24-hour contractor response window, contractor response, and expiration/replacement event.
- **Open decision:** Provider is not selected. Use a generic provider boundary and do not invent provider endpoints, callback guarantees, or timing behavior.

### 9. Paystack checkout and callback

- **Type:** UML sequence diagram.
- **Participants:** Contractor, WorkNass UI/server, Paystack checkout, verified callback/webhook handler, and database.
- **Show:** Server creates the correct fee/product checkout; contractor completes or abandons checkout; signed callback arrives; server verifies signature, amount, currency, reference and event identity; transaction is processed idempotently; status and access period update; UI refreshes from server state.
- **Include:** Invalid signature, wrong amount/reference, duplicate callback, out-of-order callback, and provider failure. Never put secrets or trusted pricing decisions in the browser.

### 10. Personal-data access and disclosure

- **Type:** Data-flow diagram with trust boundaries (DFD Level 1 is sufficient).
- **Show:** Client, contractor, admin, browser, Next.js server, Supabase Auth/PostgreSQL/Storage, Paystack, and abstract WhatsApp provider. Mark personal data classes such as phone, request description, identity/trade documents, and payment references.
- **Annotate:** Which actor can see each data item, when contact data is disclosed, server-side authorization checks, RLS, private storage, and external-provider transfers.
- **Review focus:** Anonymous public card projection; authenticated client-only discovery; request ownership; invitation participant access; per-invitation contact approval; short-lived document access; secret handling; logging/redaction.
- **Caution:** This diagram documents intended controls and is not proof that the current implementation enforces them.

## Separate Phase 3 UI/UX artifact

### User screen-flow and key wireframes

- **Type:** Screen-flow/navigation diagram plus low-fidelity wireframes (not included in the 10-diagram count).
- **Screens to cover:** Public landing/cards; client discovery and contractor profile; request form; client request/history with invitation status, contact approval, and hire; contractor invitation response and active job; verification/onboarding; admin review; payment status/checkout return.
- **Show:** Role-specific access, primary actions, validation/error states, empty states, and mobile layouts.
- **Do not expose:** Phone numbers or full request details to a contractor before the client approves that specific invitation.

## Suggested drawing order

1. Refine the architecture and conceptual ERD so all later visuals use consistent names and boundaries.
2. Draw the request-to-hire activity diagram and request/invitation state machine.
3. Draw the job and contractor-verification state machines.
4. Draw the billing state machine and Paystack sequence.
5. Draw the WhatsApp sequence when documenting it as provider-neutral; update it once a provider is chosen.
6. Draw the personal-data DFD and role-specific UI screen flow/wireframes.

Use Mermaid for diagrams that remain easy to review in Markdown (`flowchart`, `erDiagram`, `stateDiagram-v2`, `sequenceDiagram`). Use a dedicated drawing tool for polished wireframes or where a swimlane/DFD becomes unreadable in text. Store editable sources next to the design document, as required by the development process.

## Approval and evidence

This plan does not itself approve every diagram's contents. Keep unresolved behavior labelled as open, proposed, or deferred. Link each completed diagram to the applicable requirements and tests in the traceability matrix. A diagram is not evidence that the depicted workflow has been implemented or verified.
