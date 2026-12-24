---
title: WorkNass Replacement Backlog
status: Draft
version: 0.4
owner: Project owner
last_updated: 2026-12-18
related: FR-001–FR-024, NFR-001–NFR-007, D-01–D-22
supersedes:
superseded_by:
---

# WorkNass Replacement Backlog

This backlog reflects the owner-confirmed discovery rules and the approved design baseline. Phased local implementation may proceed only for owner-confirmed requirement slices. This is not authorization to inspect production data or apply database changes; unresolved requirements and gates remain blocked.

| ID | Work item | Priority | Status / dependency | Requirements | Exit evidence |
|---|---|---|---|---|---|
| T-001 | Inspect and document the current repository, routes, data model, integrations, tests, and local behavior. | Must | Complete | All | Local baseline and known code/SQL gaps recorded in analysis. |
| T-002 | Resolve product name, MVP scope, pricing, visibility, matching, contact, and job rules. | Must | Complete; owner confirmed consolidated rules on 2026-12-18 | FR-001–FR-023 | Decisions recorded in living log and requirements. |
| T-003 | Define location behavior and per-match contact disclosure. | Must | Complete at product-rule level; national data source remains open | FR-003, FR-007–FR-008 | Same-metro fallback and explicit contact approval documented. |
| T-004 | Specify roles, verification transitions, personal-data handling, and admin boundaries. | Must | In progress; real-document collection gated pending verification of applicable requirements and retention/access/deletion rules | FR-012–FR-024, NFR-001–NFR-005 | Design and risk decisions reviewed; no real sensitive-document collection before the gate is satisfied. |
| T-005 | Design the replacement data model and migration/rollback approach. | Must | Design baseline approved; blocked on explicit authorization for read-only schema/data inventory | FR-003–FR-021, NFR-006 | ERD, data mapping, backup, rollback, and migration review. |
| T-006 | Implement and verify public cards, authenticated discovery, catalogue search, ranking, and profile flow. | Must | Partial local access-boundary slice implemented; full behavior remains gated on verified location source and T-005. Legacy `trial`/`active` eligibility is still in use; acceptance/access-control tests remain outstanding. | FR-001–FR-005, FR-023 | Acceptance and access-control tests pass against the replacement rules and approved data model. |
| T-007 | Implement client request, contact approval, hire, job status, and history flows. | Must | First-slice code and additive database schema are present. Two migrations were applied to production after explicit owner authorization; all five new tables are empty, RLS is enabled, and anonymous RPC execution was revoked. The application remains gated off for production and the workflow has not been tested end-to-end. Local Supabase setup remains blocked by Docker/CLI/config/baseline issues. Still missing same-metro fallback, replacement batches/9-invitation cap, provider delivery/timers, completion/cancellation, and acceptance/access-control tests. | FR-004, FR-006–FR-011, FR-017 | Synthetic end-to-end, privacy, and concurrency tests pass; documented gaps are resolved or explicitly deferred. Any further production write requires authorization. |
| T-008 | Implement contractor onboarding, private verification, lead response, availability, and fee flows. | Must | Design baseline approved; broader flows wait on verification checklist/T-005; signup age gate tracked in T-020 | FR-010–FR-019, FR-024 | Contractor journeys, payment-state tests, and private-file checks pass. |
| T-009 | Implement admin verification, abuse review, flags, and billing-error operations. | Must | Design baseline approved; blocked on T-005 and detailed admin workflow/test decisions | FR-014, FR-021–FR-022 | Admin-only access, audit, notice, and appeal checks pass. |
| T-010 | Include and verify secure email password recovery. | Must | Scope decided; implementation follows replacement design | FR-012 | End-to-end reset and account-change checks pass. |
| T-011 | Research official WhatsApp Business API provider/setup/cost and consent/template requirements. | Should | Deferred to integration planning; adapter boundary and invitation timer are defined | FR-015, FR-017, FR-020–FR-021, NFR-004 | Provider decision, cost/operational assessment, and consent flow approved before integration/release planning. |
| T-012 | Triage ISSUE-001 and ISSUE-002 against local source/runtime. | Closed from current evidence | Complete; Vercel not inspected | — | ISSUE-001 fixed locally. ISSUE-002 login/auth and documents page recovered after Supabase reactivation; no code fix needed. |
| T-013 | Apply WorkNass branding and slogan to the replacement UI. | Must | Deferred until replacement UI design; verify legal/domain availability first | D-01 | User-facing identity is consistent and brand availability is checked before public launch. |
| T-014 | Draft the nationwide home/property-services category catalogue for owner review. | Must | Complete for initial design baseline; regulated-trade requirements and final production data remain open | FR-003, FR-013 | Baseline recorded in [category-catalogue-assumptions.md](../01-System-Analysis/category-catalogue-assumptions.md); verify qualification requirements and actual data before loading. |
| T-015 | Research a reliable, licensed nationwide city/metro/suburb data source and admin maintenance workflow. | Must | Source-neutral design accepted; source selection and licence/coverage review remain open | FR-003, FR-023, NFR-007 | Source, licence, provenance, coverage, update process, and mapping policy verified before ingestion. |
| T-016 | Define document retention, consent, and personal-data lifecycle; resolve the unplanned legal/privacy review. | Must / high risk | Real-document collection gated; qualified review remains unplanned and retention unresolved | FR-013–FR-015, NFR-002, NFR-004–NFR-005 | Verify applicable requirements and document retention/access/deletion rules before collecting real sensitive documents; test with synthetic data meanwhile. |
| T-017 | Produce interaction flows/state model, architecture, access controls, payment integration design, and test plan. | Must | Approved as the baseline for phased local implementation; unresolved gates remain open | All | Requirements trace to approved design and acceptance tests. |
| T-018 | Perform read-only production schema/data inventory and classify records. | Must before migrations | In progress; owner authorized scoped read-only MCP inspection. Public schema, selected RLS policies, and category/suburb catalogue reviewed; full data classification and storage inventory remain outstanding. | NFR-006 | Schema, RLS, storage, data classification, backup and rollback evidence reviewed. |
| T-019 | Prepare and review migrations, data seeding, backup, rollback, and staging validation. | Must before implementation rollout | Blocked on T-005/T-018 and explicit approval | All data-changing requirements | Reviewed migration plan; no production write until approved. |
| T-020 | Enforce an 18+ self-attestation during signup without collecting date of birth. | Must | Complete for the initial signup flow; self-attestation is not independent age verification | FR-024 | Server action rejects a missing attestation before Supabase signup; signup displays the age error; no date of birth is collected or stored. |

## Legacy phase labels

Older notes use Phase 0–9 and separate Phases A–E; those sequences conflict and do not map cleanly to the process phases. Use the process-defined phases in [`rules/development-process.md`](../../rules/development-process.md).

## Reported issues

| ID | Report | Status | Source |
|---|---|---|---|
| ISSUE-001 | The top button on `/dashboard/contractor/setup` was reported as blue/broken; source showed a button wrapping a link with conflicting styles. | Fixed locally; not deployed. | [Archived issue note](../99-Archives/Legacy-Source-Material/Planning-Notes/2026-12-18_root-issues.md) |
| ISSUE-002 | `/dashboard/contractor/documents` was reported to show a server-side application error. | Resolved from the owner's perspective after Supabase reactivation; login/authentication and documents page work again. No application code fix was needed. Vercel was not inspected per A-04. | [Archived issue note](../99-Archives/Legacy-Source-Material/Planning-Notes/2026-12-18_root-issues.md) |

## Database and destructive-work gate

No database changes, migrations, or broader schema queries were performed during discovery. Any future production-targeted schema replacement is blocked until design approval, explicit authorization for read-only inventory, verification that no real customer/contractor/identity/financial data will be lost, backup, and reviewed migration/rollback. The old category/suburb catalogue is intended to be replaced only after the new national catalogue and its data source are approved.
