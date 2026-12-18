---
title: Project Living Log
status: Draft
version: 0.2
owner: Project owner
last_updated: 2026-12-18
related: D-01–D-13, Q-01–Q-13, A-01–A-07
supersedes:
superseded_by:
---

# Project Living Log

This log records owner-confirmed discovery decisions and unresolved work. On 2026-12-18 the owner confirmed the consolidated product rules below as the basis for updating project documents. This is not a technical design approval or authorization to change the application or database.

## Confirmed decisions

| ID | Decision | Current rule |
|---|---|---|
| D-01 | Product name | **WorkNass**, slogan **“We can do it, at the right price.”** ProFind is taken according to the owner. WorkNass legal/domain availability still needs verification. |
| D-02 | Product scope | Replacement marketplace for nationwide South African home/property services and construction, English-only MVP. Preserve the existing application as a prototype until the replacement design is approved. |
| D-03 | Public/client access | Signed-out visitors see minimal contractor cards only (business name, trade, general service area, Featured badge); no public search, profile opening, or request. Signed-in clients can search, view profiles, and request work. Client accounts never appear as contractor cards. |
| D-04 | Location and categories | Admin-maintained city/metro, suburb, and category catalogues. Match the exact suburb first, then nearby suburbs in the same metro by approximate distance. No automatic cross-metro matching. Unmapped free text may be retained as a note but cannot drive matching. |
| D-05 | Request and matching | Request requires category, city/suburb, and description; photos, budget, and timing are optional. Send to up to 3 suitable contractors; after 24 hours replace nonresponses/expired matches in batches, with at most 9 invitations total. If no suitable metro match exists, ask the client to change the location or service. |
| D-06 | Contact approval and hire | Contractor acceptance does not itself disclose contact details. The client sees a dashboard status indicator and has 24 hours to approve sharing with each accepted contractor; up to 3 may be approved. On approval, collect the client’s phone, disclose direct-payment terms, and share both parties’ phone numbers and request details. The client selects one contractor with **Hire**; assignment starts immediately. |
| D-07 | Active work and cancellation | One active assigned job per contractor. While active, hide the contractor from new suggestions. Either party can confirm completion and close the job. A mutually agreed cancellation closes with no success fee and releases the contractor. A disputed cancellation stays open until both parties agree; the contractor remains visible but cannot accept another assignment. Admin does not decide the cancellation outcome. |
| D-08 | Job payment and WorkNass success fee | Client pays contractor directly; contractor quotes by WhatsApp or phone; WorkNass does not handle job payments. An explicit completion confirmation by either party triggers the success-fee rule even if the job is disputed. No response alone is not success; send a neutral reminder after 2 days only to clients who opted in to WhatsApp messages. |
| D-09 | Success-fee access cycle | R150 is due at the first successful job; each confirmed R150 payment grants 30 days of access. Further successes before day 29 do not trigger another fee; from day 29 onward, the next success triggers R150. If no success occurs as the period expires, expiry alone does not hide the contractor or charge them; a later success triggers payment. If payment is due, hide the contractor until a manual Paystack checkout is confirmed. No WorkNass fee refunds for job disputes; duplicate or clearly erroneous WorkNass charges may be corrected. |
| D-10 | Featured Pro and ranking | Separate R150/month plan, manually renewed, available after contractor approval. Its term runs while the contractor is hidden. Location/service fit comes first; Featured ranks above Standard, and internal rating then approximate distance order contractors within the applicable tier. Featured does not bypass verification, active-job, or unpaid-fee restrictions. |
| D-11 | Accounts, WhatsApp, and email | Client and contractor sign-in use email/password; email is limited to essential verification and password recovery, with no email notifications or marketing. Contractors must have WhatsApp and verify ownership before their first lead, with consent for transactional messages. Client WhatsApp is optional. The official WhatsApp Business API is the intended channel; provider/setup/cost research is deferred until design. No in-app chat. |
| D-12 | Ratings, flags, and contractor verification | Optional 1–5 client rating per completed job via WhatsApp; scores are internal, disclosed as ranking input, and contractors may request admin review. Five admin-validated flags from distinct accounts in a rolling 12 months trigger review, not automatic blocking; urgent safety/fraud reports get prompt review. Contractors may be individuals or companies; collect front/back ID images or passport identity page for all, company proof for company accounts, and trade credentials where legally required. Documents stay private; rejected documents may be resubmitted, approved documents are locked, and admin-requested re-verification hides the contractor until approval. |
| D-13 | Contractor terms before leads | Before receiving leads, contractors must explicitly accept WorkNass terms requiring them to report WorkNass-originated jobs and pay the success-triggered fee. Record acceptance; legal review is not planned and validity remains unverified. |

## Open questions and deferred work

| ID | Type | Description | Owner | Status | Resolution / next step |
|---|---|---|---|---|---|
| Q-01 | Follow-up | Is WorkNass available as a legal business/product name and suitable domain? | Project owner | Open | Verify before public launch; the name was selected, not legally cleared. |
| Q-02 | Research | Which licensed, reliable source should supply nationwide city/metro/suburb data, and how will it be maintained? | Project owner / technical lead | Open | OSM via Geofabrik is a candidate only; ODbL, attribution/share-alike, and South African source provenance need review. MDB may help with administrative boundaries but is not a suburb catalogue. No source is approved. |
| Q-03 | Review | What exact categories belong in the national home/property-services catalogue? | Project owner | Open | Draft proposal is in `../01-System-Analysis/category-catalogue-assumptions.md`; owner approval is required before reference data is loaded. |
| Q-04 | Deferred | What age/guardian eligibility policy applies? | Project owner | Deferred | Owner skipped this decision for now; resolve before final eligibility design. |
| Q-05 | Deferred | What measurable launch success targets apply? | Project owner | Deferred | Not set; do not invent targets. |
| Q-06 | High-risk gap | Qualified South African legal/privacy review before launch? | Project owner | Not planned | Owner said no review is planned. Record as a significant unresolved risk; identity-document retention and legal compliance remain unverified. |
| Q-07 | Deferred | Exact retention/deletion period for identity and trade documents. | Project owner | Deferred | Not specified; do not invent a period. |
| Q-08 | Deferred | Does production Supabase schema/data match the local source and proposed replacement? | Project owner / technical lead | Deferred | No live schema or data inspection, writes, or migrations during discovery. Before any destructive work, perform a read-only inventory, verify no real customer/contractor/identity/financial data, back up, and review migration/rollback. |
| Q-09 | Deferred | Exact WhatsApp API provider, template approval, setup, and messaging costs. | Project owner / technical lead | Deferred | Owner accepts the official API direction but says provider/cost work is ahead of the current discovery stage; research at design. |
| Q-10 | Follow-up | Define precise day-29 boundary/time-zone semantics for the repeat fee. | Product owner / technical lead | Open | Product rule is “from day 29 onward”; specify timestamp and idempotent payment behavior in design. |
| Q-11 | Follow-up | Define handling for no-WhatsApp clients’ inability to rate, dispute, or report. | Project owner | Accepted risk | Client may use WorkNass without WhatsApp but has no such submission channel; contractor confirmation is relied upon. Revisit as a privacy/fairness and abuse risk. |
| Q-12 | Deferred | Authorize a read-only production schema/data inventory. | Project owner | Deferred | Production is the eventual schema-replacement target by prior owner direction, but no inspection or destructive action is authorized by this discovery confirmation. |
| Q-13 | Resolved | What happens when both parties disagree about cancellation? | Project owner | Resolved | No admin outcome decision; keep the job open until both agree. Contractor remains visible but cannot take another assignment. |

## Earlier findings and assumptions

| ID | Type | Description | Status | Resolution / evidence |
|---|---|---|---|---|
| A-01 | Assumption | The staged folder was preparation material, not the application repository to modify. | Confirmed | The requester stated this was not the project folder and would move it later. |
| A-02 | Assumption | Legacy phase summaries are not implementation evidence. | Confirmed | Verify behavior against the target repository and runtime rather than relying on summaries. |
| A-03 | Assumption | Original notes and attachments should be preserved as historical source material. | Confirmed | Retained under `docs/99-Archives/Legacy-Source-Material/`; archives remain read-only. |
| A-04 | Decision | ISSUE-002 investigation was limited to local repository/runtime; exclude Vercel and deployed-environment diagnosis. | Confirmed | Owner authorized read-only Supabase requests needed for local testing only; no writes, migrations, or broader schema reconciliation. |
| A-05 | Finding | Supabase services were paused during reported login/authentication failures. | Confirmed | Owner reactivated the services and confirmed login/authentication and the documents page work again. See the incident record under `docs/06-Release-and-Operations/`. |
| A-06 | Assumption | The proposed category groups in `../01-System-Analysis/category-catalogue-assumptions.md` are a starting taxonomy for WorkNass home/property and construction services. | Draft / owner review | Category labels, subcategories, optional professional services, and any qualification requirements are not approved. |
| A-07 | Assumption | OSM South Africa data via Geofabrik may be a useful candidate source for locality names/coordinates, with MDB products as possible administrative-boundary references. | Draft / licence review | Not approved for production use. Verify ODbL obligations, South African source provenance, MDB product terms, coverage, and update process before any ingestion or redistribution. |

