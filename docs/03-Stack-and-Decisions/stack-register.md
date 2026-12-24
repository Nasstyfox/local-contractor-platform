---
title: Stack and External Service Register
status: Draft
version: 0.3
owner: Project owner / technical lead
last_updated: 2026-12-18
related: D-08–D-11, D-14, Q-08–Q-09
supersedes:
superseded_by:
---

# Stack and External Service Register

The inventory distinguishes existing source evidence from owner-confirmed product direction and unselected technical details. It is not a technical design or proof of production configuration.

| Item | Reported purpose | Reported technology/service | Verification needed |
|---|---|---|---|
| Web framework | Application routes and UI | Next.js 15 (`^15.0.0` manifest; 15.5.29 installed) | Owner approved Next.js/TypeScript and Supabase as the replacement design baseline; confirm deployed version. No legacy code reuse is approved. |
| Language/UI | Application | TypeScript 5, React 19 | Manifest verified; confirm compiler options and deployed build. |
| Styling | UI | Tailwind CSS 3.4 | Manifest verified. |
| Database/auth/storage | Data, accounts, files | Supabase JS/SSR clients | Source verified; live project/schema/policies remain unknown (Q-08). |
| Payments | WorkNass fees | Existing source integrates Paystack Inline with old R100/R250 and trial assumptions. Owner approved Paystack as the replacement design baseline, with manual checkout: R150 success-triggered access fee and separate manual-renew R150/month Featured Pro. | Existing integration does not prove the approved workflow is implemented; redesign and verify before use. Production provider account/status remain unverified. |
| Hosting | Web deployment | Vercel mentioned in notes | Deployment/configuration not verified. |
| Email | Authentication only | Existing auth provider email; runtime not verified | Owner allows essential verification and password recovery only; no email notifications or marketing. |
| Messaging | Contractor leads, client status/ratings, reports | Official WhatsApp Business API is the intended channel | Owner accepts API direction; provider, setup, templates, consent implementation, and costs are deferred to integration planning (Q-09). No in-app chat. |
| Location data | Nationwide city/metro/suburb matching | No source selected | Keep design source-neutral; verify licensing, provenance, coverage, and maintenance before selecting or loading a source (Q-02). |
| Package manager | Dependencies | pnpm; `pnpm-lock.yaml` present | Repository files verified. |

This inventory documents source evidence and confirmed product direction, not approved deployment decisions. Qualified legal/privacy review is not planned; data retention and applicable requirements remain unresolved. Real identity/trade-document collection is gated until those requirements and retention, access, and deletion rules are verified. Record design decisions using section 19 of [`rules/development-process.md`](../../rules/development-process.md).
