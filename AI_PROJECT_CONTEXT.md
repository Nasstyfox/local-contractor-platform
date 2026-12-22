# AI Project Context — Local Contractor Platform (ProFind)

> Shared AI memory and handover for this repository only.

## 9.1 Project identity

| Field | Value |
|---|---|
| Project name | Local Contractor Platform (UI: ProFind) |
| Repository | `Nasstyfox/local-contractor-platform` |
| Default branch | `main` |
| Documentation branch | `docs/project-documentation` |
| Type / platform | Next.js 15 web app (App Router) |
| Intended users | Clients, contractors, admins |
| Main technologies | Next.js, React 19, TypeScript, Supabase, Tailwind, Paystack, Zod, pnpm |
| Date last verified | 2026-12-23 |

## 9.2 Project objectives and scope

Connect clients with local contractors via search, verified profiles, service requests/leads, and contractor subscriptions.

**In scope:** auth, role dashboards, directory search, leads, document verification UI, Paystack billing UI, admin user directory.

**Out of scope / incomplete:** Yoco integration (schema names only), formal test suite, in-repo RLS, polished production deploy pipeline.

## 9.3 Architecture and technical overview

Full-stack Next.js with Supabase Auth/Postgres and Server Actions. Middleware refreshes sessions and protects `/dashboard`. See `docs/03_ARCHITECTURE.md` and `docs/04_DATABASE.md`.

## 9.4 Features and implementation status

| Feature | Status | Evidence | Notes |
|---|---|---|---|
| Public search | Implemented | `src/app/page.tsx` | |
| Auth + password recovery | Implemented | login/signup/forgot/update | |
| Client / contractor / admin UX | Implemented | dashboard + admin routes | |
| Leads & requests | Implemented | request + lead tables/actions | |
| Credentials workflow | Implemented | documents routes | |
| Paystack billing UI | Implemented | `PaystackButton` | |
| RLS in repo | Not configured | migration | |
| Automated tests | Not implemented | | |

## 9.5 Confirmed requirements and decisions

| Date | Decision | Source | Implications |
|---|---|---|---|
| — | None formally recorded in SimFusion requirements for this pass | — | Treat code + this context as working definition until owner confirms |

## 9.6 Current progress

| Workstream | Status | Latest evidence | Next action |
|---|---|---|---|
| Core multi-role product | Implemented | App routes Nov 2026 commits | Harden security & tests |
| Documentation standard | In Progress | docs branch | Owner review → commit |
| Payments naming cleanup | Open | Yoco vs Paystack | Owner decision |
| RLS & admin hardening | Open | schema / middleware | Prioritise before prod |

## 9.7 Known issues, risks and technical debt

See `docs/12_KNOWN_ISSUES.md`. Highest priority: RLS, admin authorisation, secrets hygiene, Paystack verification completeness.

## 9.8 Open questions and blockers

| Question | Why it matters | Needed from owner | Status |
|---|---|---|---|
| Keep Yoco columns or migrate fully to Paystack naming? | Schema clarity | Decision | Open |
| Where are RLS policies managed today? | Security | Supabase export or confirm | Open |
| Production domain and Supabase project? | Deploy | Values | Open |
| Merge docs branch into `main`? | Git | Approval after review | Open |

## 9.9 Development conventions and safeguards

- Use pnpm.
- Validate env via `src/lib/env.ts`.
- Prefer Server Actions + Supabase server client for mutations.
- Never expose service role or Paystack secret to the client.
- Do not commit `.env.local`.
- Update docs when schema or major flows change.

## 9.10 Current session handover

| Field | Value |
|---|---|
| Date | 2026-12-23 |
| Branch | `docs/project-documentation` |
| Base commit | `a0162e237669b066f7d61debd48a962c3f1c5596` (`main`) |
| Working tree | Documentation files added; not committed |
| Tests run | None |
| Recommended next step | Owner reviews diff; approve commit/push if satisfied |

## 9.11 Activity log

| Date | Contributor | Work | Files affected | Tests | Notes |
|---|---|---|---|---|---|
| 2026-12-23 | Grok | Applied documentation standard to local-contractor-platform | AGENTS.md, AI_PROJECT_CONTEXT.md, README.md, docs/01–12 | None | Awaiting owner review |
