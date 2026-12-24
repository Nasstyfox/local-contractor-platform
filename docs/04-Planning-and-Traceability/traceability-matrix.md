---
title: Requirements Traceability Matrix
status: Draft
version: 0.4
owner: Project owner / developer
last_updated: 2026-12-18
related: FR-001–FR-023, NFR-001–NFR-007
supersedes:
superseded_by:
---

# Requirements Traceability Matrix

The test cases below are planned coverage, not evidence that tests exist or have passed. Add approved design references and actual test/release evidence as work proceeds.

| Request source | Requirement IDs | Design reference | Task(s) | Test(s) | Release | Status |
|---|---|---|---|---|---|---|
| Public directory and access | FR-001–FR-003, FR-005, FR-023 | Approved baseline [replacement design](../02-System-Design/replacement-mvp-design.md) | T-006, T-014, T-015, T-017 | TC-001, TC-002 | — | Partial local slice: anonymous allowlist cards and client-only search/profile routes implemented; legacy eligibility statuses remain, and acceptance/access-control tests plus location/data-model gates are outstanding |
| Requests, matching, consent, hire, cancellation | FR-004, FR-006–FR-011 | Approved baseline [replacement design](../02-System-Design/replacement-mvp-design.md) | T-007, T-017 | TC-003–TC-005 | — | First-slice code is local-only; additive schema/RPC migrations were applied to production after explicit authorization. Tables are empty, RLS is enabled, and anon RPC execution is revoked. No end-to-end workflow validation; production feature flag remains off. Same-metro fallback, replacement batches/9-invitation cap, provider timers/delivery, completion/cancellation, and acceptance/access-control tests remain outstanding. |
| Accounts, contractor onboarding, verification, communication | FR-012–FR-016, FR-024 | Approved baseline [replacement design](../02-System-Design/replacement-mvp-design.md) | T-008, T-010, T-011, T-016–T-017, T-020 | TC-007, TC-009 | — | Signup self-attestation implemented; real-document collection gated; API provider deferred |
| Job completion, success fee, Featured Pro | FR-017–FR-019 | Approved baseline [replacement design](../02-System-Design/replacement-mvp-design.md) | T-008, T-017 | TC-005, TC-006 | — | Fee boundary and pending-fee behavior defined; implementation pending |
| Ratings, flags, and admin operations | FR-020–FR-022 | Approved baseline [replacement design](../02-System-Design/replacement-mvp-design.md) | T-009, T-011, T-017 | TC-008, TC-009 | — | Design approved; implementation pending |
| Security, privacy, migration, location licensing | NFR-001–NFR-007 | Approved baseline [replacement design](../02-System-Design/replacement-mvp-design.md) | T-004–T-005, T-015–T-019 | TC-007–TC-010 | — | Real-document gate, location-source selection, and authorized production inventory remain open |

## Planned test coverage areas

- **TC-001:** Signed-out users see only minimal cards and cannot search, open profiles, or request; signed-in clients can.
- **TC-002:** Exact-suburb and same-metro fallback, category/location catalogue validation, eligibility, Featured ordering, rating, and distance ties.
- **TC-003:** Request validation, 3-at-a-time invitations, 24-hour response timer starting at provider acceptance, client approval expiry, and 9-invitation cap.
- **TC-004:** Contact information remains private until per-match client approval; approval is limited to 3; only the hired match creates an active job.
- **TC-005:** One active job per contractor; either-party completion closes and applies the fee trigger; agreed/disputed cancellation follows the respective rules.
- **TC-006:** R150 success-fee timing at 696 elapsed hours, one outstanding unpaid fee, access cycle starting on confirmed Paystack payment, no charge on silence/expiry alone, visibility when fee is due, Featured renewal, and duplicate/erroneous payment handling.
- **TC-007:** Contractor verification, resubmission/lock/re-verification, private document storage, role-based access, server rejection when 18+ self-attestation is missing, and a production gate preventing real-document collection until requirements and lifecycle rules are verified.
- **TC-008:** Five validated distinct flags in 12 months trigger review but not automatic blocking; admin actions are logged and notice/appeal flows work.
- **TC-009:** WhatsApp consent and eligibility, no email notifications/marketing, dashboard status for no-WhatsApp clients, and restricted admin access.
- **TC-010:** Production data inventory, backup/rollback, data classification, and safe migration are verified before any destructive operation.

No tests for the replacement requirements have been run. Documentation updates do not validate current application behavior.
