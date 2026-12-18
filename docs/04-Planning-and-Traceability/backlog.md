---
title: WorkNass Replacement Backlog
status: Draft
version: 0.2
owner: Project owner
last_updated: 2026-12-18
related: FR-001–FR-023, NFR-001–NFR-007, D-01–D-13
supersedes:
superseded_by:
---

# WorkNass Replacement Backlog

This backlog reflects the owner-confirmed discovery rules. It is not authorization to replace the application, inspect production data, or apply database changes. Follow the phases in [`rules/development-process.md`](../../rules/development-process.md); do not start implementation before requirements and design approval.

| ID | Work item | Priority | Status / dependency | Requirements | Exit evidence |
|---|---|---|---|---|---|
| T-001 | Inspect and document the current repository, routes, data model, integrations, tests, and local behavior. | Must | Complete | All | Local baseline and known code/SQL gaps recorded in analysis. |
| T-002 | Resolve product name, MVP scope, pricing, visibility, matching, contact, and job rules. | Must | Complete; owner confirmed consolidated rules on 2026-12-18 | FR-001–FR-023 | Decisions recorded in living log and requirements. |
| T-003 | Define location behavior and per-match contact disclosure. | Must | Complete at product-rule level; national data source remains open | FR-003, FR-007–FR-008 | Same-metro fallback and explicit contact approval documented. |
| T-004 | Specify roles, verification transitions, personal-data handling, and admin boundaries. | Must | In progress; legal/privacy review not planned and retention unresolved | FR-012–FR-022, NFR-001–NFR-005 | Design and risk decisions reviewed; unresolved privacy gap made explicit. |
| T-005 | Design the replacement data model and migration/rollback approach. | Must | Blocked on design and authorized schema/data inventory; no discovery DB changes | FR-003–FR-021, NFR-006 | ERD, data mapping, backup, rollback, and migration review. |
| T-006 | Implement and verify public cards, authenticated discovery, catalogue search, ranking, and profile flow. | Must | Blocked on approved design, data source, and T-005 | FR-001–FR-005, FR-023 | Acceptance and access-control tests pass. |
| T-007 | Implement client request, contact approval, hire, job status, and history flows. | Must | Blocked on approved design and T-005 | FR-004, FR-006–FR-011, FR-017 | Full client journey and privacy tests pass. |
| T-008 | Implement contractor onboarding, private verification, lead response, availability, and fee flows. | Must | Blocked on approved design, verification checklist, and T-005 | FR-010–FR-019 | Contractor journeys, payment-state tests, and private-file checks pass. |
| T-009 | Implement admin verification, abuse review, flags, and billing-error operations. | Must | Blocked on approved design and T-005 | FR-014, FR-021–FR-022 | Admin-only access, audit, notice, and appeal checks pass. |
| T-010 | Include and verify secure email password recovery. | Must | Scope decided; implementation follows replacement design | FR-012 | End-to-end reset and account-change checks pass. |
| T-011 | Research official WhatsApp Business API provider/setup/cost and consent/template requirements. | Should | Deferred until system design, per owner | FR-015, FR-017, FR-020–FR-021, NFR-004 | Provider decision, cost/operational assessment, and consent flow approved. |
| T-012 | Triage ISSUE-001 and ISSUE-002 against local source/runtime. | Closed from current evidence | Complete; Vercel not inspected | — | ISSUE-001 fixed locally. ISSUE-002 login/auth and documents page recovered after Supabase reactivation; no code fix needed. |
| T-013 | Apply WorkNass branding and slogan to the replacement UI. | Must | Deferred until replacement UI design; verify legal/domain availability first | D-01 | User-facing identity is consistent and brand availability is checked before public launch. |
| T-014 | Draft the nationwide home/property-services category catalogue for owner review. | Must | Draft complete; owner review required | FR-003, FR-013 | Review the proposal in [category-catalogue-assumptions.md](../01-System-Analysis/category-catalogue-assumptions.md); approve category boundaries and regulated-trade notes. |
| T-015 | Research a reliable, licensed nationwide city/metro/suburb data source and admin maintenance workflow. | Must | Initial research complete; source selection and licence review remain open | FR-003, FR-023, NFR-007 | Source, licence, update process, and mapping policy documented; OSM/Geofabrik and MDB are candidates only. |
| T-016 | Define document retention, consent, and personal-data lifecycle; resolve the unplanned legal/privacy review. | Must / high risk | Owner has said qualified review is not planned; explicit risk remains | FR-013–FR-015, NFR-002, NFR-004–NFR-005 | Retention and access rules are documented; owner records a risk decision or obtains review before real sensitive-data collection. |
| T-017 | Produce interaction flows/state model, architecture, access controls, payment integration design, and test plan. | Must | After requirements review; include cancellation, no-WhatsApp, fee, and matching edge cases | All | Requirements trace to approved design and acceptance tests. |
| T-018 | Perform read-only production schema/data inventory and classify records. | Must before migrations | Deferred; requires explicit owner authorization after design | NFR-006 | Schema, RLS, storage, data classification, backup and rollback evidence reviewed. |
| T-019 | Prepare and review migrations, data seeding, backup, rollback, and staging validation. | Must before implementation rollout | Blocked on T-005/T-018 and explicit approval | All data-changing requirements | Reviewed migration plan; no production write until approved. |

## Legacy phase labels

Older notes use Phase 0–9 and separate Phases A–E; those sequences conflict and do not map cleanly to the process phases. Use the process-defined phases in [`rules/development-process.md`](../../rules/development-process.md).

## Reported issues

| ID | Report | Status | Source |
|---|---|---|---|
| ISSUE-001 | The top button on `/dashboard/contractor/setup` was reported as blue/broken; source showed a button wrapping a link with conflicting styles. | Fixed locally; not deployed. | [Archived issue note](../99-Archives/Legacy-Source-Material/Planning-Notes/2026-12-18_root-issues.md) |
| ISSUE-002 | `/dashboard/contractor/documents` was reported to show a server-side application error. | Resolved from the owner's perspective after Supabase reactivation; login/authentication and documents page work again. No application code fix was needed. Vercel was not inspected per A-04. | [Archived issue note](../99-Archives/Legacy-Source-Material/Planning-Notes/2026-12-18_root-issues.md) |

## Database and destructive-work gate

No database changes, migrations, or broader schema queries were performed during discovery. Any future production-targeted schema replacement is blocked until design approval, explicit authorization for read-only inventory, verification that no real customer/contractor/identity/financial data will be lost, backup, and reviewed migration/rollback. The old category/suburb catalogue is intended to be replaced only after the new national catalogue is approved.
