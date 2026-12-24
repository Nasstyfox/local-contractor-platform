---
title: Product Requirements
status: Draft
version: 0.4
owner: Project owner
last_updated: 2026-12-18
related: D-01–D-22, Q-01–Q-14, T-001–T-019
supersedes:
superseded_by:
---

# Product Requirements

The owner confirmed these discovery rules on 2026-12-18 as the basis for updating project documents. This document remains **Draft**: detailed UX, architecture, data design, integration choices, acceptance review, and release approval are still outstanding. Do not treat the current application or legacy notes as an approved implementation design.

## Product scope

The replacement MVP is a nationwide South African marketplace for home/property services and construction, in English. It supports homeowners, tenants, landlords/property managers, and small businesses; larger businesses and institutions are out of scope. The existing app remains a prototype/reference while replacement work proceeds in approved slices.

## Public access, client accounts, and discovery

| ID | Requirement | Acceptance outcome |
|---|---|---|
| FR-001 | Signed-out visitors shall see a minimal contractor-card feed with eligible Featured Pro contractors first. Cards may show business name, trade/category, general city/service area, and Featured badge only. | Signed-out users cannot search, open full profiles, or submit requests. Cards reveal no phone, exact address, identity documents, or internal ratings. |
| FR-002 | Signed-in clients shall be able to search by service category and city/suburb, open contractor profiles, and submit requests. | Search and profile access require a client account; client accounts never appear in contractor results. |
| FR-003 | Categories and locations shall come from an admin-maintained searchable catalogue. Contractors select service suburbs from the catalogue. Matching shall search the exact suburb first, then nearby suburbs in the same metro by approximate distance. | Unmapped free text may be retained as a note but cannot drive automatic matching. No automatic cross-metro matching occurs. The 12 broad category groups and one primary category plus service tags are accepted as the design baseline; location source selection/licensing and production data remain open (Q-02). |
| FR-004 | A client request shall require category, city/suburb, and work description. Photos, budget, and preferred timing are optional. | Invalid requests are rejected; a valid request is visible to the client and eligible matching flow. |
| FR-005 | Matching shall prioritize service and location fit, then apply Featured Pro and internal rating rules. | The same eligibility and ordering rules are used consistently by search and lead matching; test cases cover tier ordering and ties. |
| FR-006 | Each request shall be sent to up to 3 suitable contractors at a time. A contractor's 24-hour response window starts when the WhatsApp provider accepts the outbound invitation for processing. After that window, nonresponses/expired opportunities may be replaced by the next candidates in batches, up to 9 invitations total. | Invitations stop at 9; if the metro has no suitable matches or the cap is reached, the client is told to change the location/service or resubmit. Failed sends are surfaced and do not count as a response. |
| FR-007 | An accepting contractor shall not receive the client's phone number until the client approves that match. The client may approve contact sharing with up to 3 accepting contractors, with a 24-hour decision window. | A dashboard status indicator shows acceptance and deadline, including to a client without WhatsApp. Expired matches are closed and the next candidate may be invited within the cap. |
| FR-008 | Before each contact release, the client shall be told that payment is direct to the contractor and WorkNass does not handle job payments. The client's phone number is collected at this approval step; both parties' numbers and request details are then shared only with that approved pair. | No contact details are public or shared before explicit per-match approval. |
| FR-009 | After reviewing accepted matches, a client shall be able to choose one contractor using a “Hire” action. The assignment takes effect immediately and creates the tracked job. | Other accepted matches do not create chargeable jobs; the client sees the chosen assignment and job state. |
| FR-010 | A contractor may have only one active assigned job. While a job is active, the contractor is hidden from new client suggestions. | A completion confirmation by either party closes the active job and releases the contractor. An agreed cancellation also releases the contractor. |
| FR-011 | If the parties agree to cancel an assigned job, it shall close without a success fee. A disputed cancellation stays open until both parties agree; the contractor remains visible but cannot accept another assignment. | Admins do not decide the cancellation outcome. A disputed assignment does not release the active-job slot. |

## Accounts, contractor verification, and communications

| ID | Requirement | Acceptance outcome |
|---|---|---|
| FR-012 | Clients and contractors shall use email/password sign-in. Email may be used for essential account verification and password recovery only; no email notifications or marketing are in scope. Client full name is not client-editable. Contractor legal name is tied to verified identity; business/trading name is separate and changes require admin approval. | Authentication email changes require confirmation at the new address, notification to the old address, and update only after the new address is confirmed. Password recovery uses a secure email reset flow. |
| FR-024 | All client and contractor account holders shall be at least 18 years old. | Signup requires an affirmative 18+ self-attestation, checked server-side; no date of birth is collected or stored. The self-attestation is not independent age verification. No guardian exception is in scope. |
| FR-013 | Contractor onboarding shall support individuals/sole traders and companies. All contractors provide ID/passport images; company accounts additionally provide company registration details/proof. Trade credentials are required where legally required. Before receiving leads, contractors explicitly accept terms requiring reporting of WorkNass-originated jobs and payment of the success-triggered fee. | Verification criteria are applied before listing or lead receipt; the legally required trade checklist must be validated before launch. Terms acceptance is recorded; final terms need review. |
| FR-014 | Verification files shall be private and available only to the submitting contractor and authorized admins. Contractors may see their private verification status. Rejected/incomplete files may be resubmitted; approved files are locked. Admin may request replacement for expired/invalid credentials and hide the contractor until re-approved. | ID cards require front/back images; passports require the identity page. No public or unrelated-account access; decisions, reasons, and status changes are recorded. No review-time SLA is promised. Retention period remains unresolved. |
| FR-015 | Contractors must provide and verify ownership of a WhatsApp number before receiving their first lead and consent to transactional WorkNass messages. Clients with WhatsApp may opt in for transactional status/rating messages; client WhatsApp is optional. The intended automated channel is the official WhatsApp Business API; provider/setup/cost research is deferred to integration planning. | No in-app chat is provided. Clients without WhatsApp still see dashboard status indicators but cannot receive WhatsApp messages or reminders. No marketing messages. |
| FR-016 | Contractors shall send job quotes directly to clients by WhatsApp or phone. WorkNass shall not store or mediate quote amounts or job payments. | Contractor and client can continue communication after approved contact release; public contractor cards do not expose phone numbers. |

## Job completion, fees, trust, and administration

| ID | Requirement | Acceptance outcome |
|---|---|---|
| FR-017 | Either the client or contractor may confirm completion. A neutral reminder is sent after 2 days if an opted-in WhatsApp client has not responded; silence alone does not count as completion. A completion confirmation triggers the success-fee rule even if the job is disputed. | No inference of completion from nonresponse. Admin reviews abuse patterns, not the underlying client–contractor service/payment outcome. For clients without WhatsApp, contractor confirmation is the available evidence; they have no rating, dispute, or report submission channel. |
| FR-018 | The success-triggered WorkNass access fee is R150. Approved contractors are visible without this fee until their first success. Each confirmed R150 payment grants 30 days of access starting at its confirmed payment timestamp. Payment is requested through manual Paystack checkout when due; a contractor whose fee is due is hidden until payment is confirmed. A success at or after 696 full elapsed hours since the most recent confirmed R150 payment triggers another fee. Expiry alone does not trigger a charge or hide the contractor. Only one R150 fee may be outstanding; further completions while it is unpaid or checkout is pending do not stack fees. | Payment state is verified from Paystack and processed idempotently; duplicate/clearly erroneous WorkNass charges can be corrected. WorkNass does not refund its fee for job disputes. |
| FR-019 | Featured Pro shall be a separate R150/month subscription, manually renewed and available immediately after contractor approval. Its term continues while a contractor is otherwise hidden. | Featured status never overrides verification, active-job, or unpaid-fee restrictions. Location/service fit comes first; Featured ranks above Standard, then internal rating and approximate distance break ties. |
| FR-020 | The client may submit one optional 1–5 rating per completed job through WhatsApp. Ratings are hidden from clients and contractors, used internally for ranking, and disclosed as a ranking input; a contractor may request admin review. | No response does not change job status or trigger a fee. The rating is not publicly displayed. |
| FR-021 | Users may report flags through the official WorkNass WhatsApp number, linked to the sender's account/job where possible. Five admin-validated flags from distinct accounts against one user in a rolling 12 months trigger review, not automatic blocking. Safety/fraud reports receive prompt review. | Admin can dismiss, warn, restrict, suspend, or ban after review; record reason, notify the user, and allow appeal. Reset active counts without deleting audit history. |
| FR-022 | Admin operations initially belong to the project owner. Admins review contractor documents, flags/abuse patterns, and duplicate or clearly erroneous WorkNass billing. | Role access is restricted; no admin arbitration of job quality, cancellation, or client–contractor payment is implied. |
| FR-023 | If the location/service selection has no suitable contractor in the requested suburb, matching may broaden only within the same metro. If no suitable metro match exists, the client is asked to change location or service. | Results identify general service area; no unrequested cross-metro match is made. |

## Non-functional requirements

| ID | Requirement | Acceptance outcome |
|---|---|---|
| NFR-001 | Access to profiles, requests, leads, billing data, flags, and verification documents shall enforce least privilege for public, client, contractor, and admin roles. | Authorization is enforced server-side and by database/storage policies, with allow/deny tests. |
| NFR-002 | Verification documents and personal contact data shall remain private and be exposed only for an authorized purpose. | Anonymous and unrelated users cannot retrieve documents or contact details; contact release follows explicit per-match consent. |
| NFR-003 | User input and provider callbacks shall be validated; failures must be surfaced without leaking secrets or personal data. | Invalid data and duplicate payment events are handled safely; logs and user-facing errors do not expose credentials or private files. |
| NFR-004 | WhatsApp messages shall be transactional, consent-based, and limited to the approved job/status/rating purposes; marketing is out of scope. | Contractor consent is recorded; client WhatsApp is optional; no message is sent to a client without a WhatsApp number/opt-in. |
| NFR-005 | Personal-data purpose, consent, retention/deletion, access, correction, and breach processes require explicit design. | No retention period or compliance claim is inferred. Qualified legal/privacy review is not planned; do not collect real identity/trade documents until applicable requirements and retention, access, and deletion rules are verified. |
| NFR-006 | Production schema changes shall be safe, reversible where practical, and based on verified schema/data state. | Before destructive work, perform read-only inventory, verify data classification, back up, and review migration/rollback. No database changes during discovery. |
| NFR-007 | Nationwide categories and location data shall be reliable, maintainable, and used in accordance with their source licence. | Select and document a source/licence and owner-maintenance workflow before loading the production catalogue. |

## Explicitly unresolved or deferred

- Location-data source/licensing/coverage and actual production catalogue approval; the category baseline is accepted for design only.
- WorkNass legal/domain availability; numeric success targets are deferred to pilot planning.
- Qualified legal/privacy review is not planned; retention and applicable requirements remain unverified. Real identity/trade-document collection is gated until those requirements are verified.
- Exact retention period, WhatsApp API provider/setup/cost, and read-only production schema/data inventory remain deferred.
- All account holders must be 18 or older (resolved); invitation timing and the 696-hour repeat-fee boundary are defined in the design.
- The approved design allows phased local implementation of owner-confirmed requirement slices. Production database changes, schema queries, migrations, real identity-document collection, and deployment remain unauthorized until their separate gates are satisfied.
