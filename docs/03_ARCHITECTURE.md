# 03 — Architecture

## Architecture style

**Next.js App Router full-stack application** with:

- Server Components and Server Actions for data loading and mutations
- Supabase as BaaS (Auth + Postgres)
- Middleware-based session refresh and route protection for `/dashboard`
- Role-based UI branching (client / contractor / admin) largely inside dashboard pages

## Main layers

```
┌──────────────────────────────────────────────────────────┐
│  App Router UI (src/app)                                 │
│  pages, layouts, Server Actions, forms                  │
├──────────────────────────────────────────────────────────┤
│  Middleware (src/middleware.ts)                          │
│  Supabase session update + /dashboard auth gate          │
├──────────────────────────────────────────────────────────┤
│  Lib (src/lib)                                           │
│  env (Zod), supabase client/server/admin/middleware      │
├──────────────────────────────────────────────────────────┤
│  Supabase                                                │
│  Auth · Postgres (schema in supabase/migrations)         │
├──────────────────────────────────────────────────────────┤
│  Paystack (client SDK)                                   │
│  Subscription checkout from contractor billing UI        │
└──────────────────────────────────────────────────────────┘
```

## Important modules

| Area | Path | Responsibility |
|---|---|---|
| Public home / search | `src/app/page.tsx` | Category + suburb search; list trial/active contractors |
| Auth UI | `src/app/login`, `signup`, `forgot-password`, `update-password` | Email/password flows |
| Auth routes | `src/app/auth/callback`, `auth/signout` | OAuth/code exchange & sign-out |
| Dashboard hub | `src/app/dashboard/page.tsx` | Role-specific dashboard |
| Client flows | `src/app/dashboard/client/**` | Profile, request, history |
| Contractor flows | `src/app/dashboard/contractor/**` | Setup, profile, documents, billing |
| Admin | `src/app/admin/**` | User directory and user detail |
| Contractor public profile | `src/app/contractors/[id]` | Profile + lead form |
| Components | `src/components` | e.g. `SuburbSearch` |
| Supabase helpers | `src/lib/supabase/*` | Browser, server, middleware, admin clients |
| Env | `src/lib/env.ts` | Zod-validated environment |

## Control flows

### Authentication
1. Signup stores `full_name` and `role` in user metadata; trigger `handle_new_user` creates `profiles` row.
2. Login via `signInWithPassword`; redirect to `/dashboard`.
3. Middleware refreshes session cookies; unauthenticated `/dashboard` → `/login`.

### Search / directory
- Public and client dashboards query `contractors` filtered to `trial` / `active`, joined to categories and suburbs, ordered featured first.

### Leads
- Service requests create rows in `service_requests`; matching produces `leads` for contractors (see request actions).
- Contractors close leads via dashboard actions.

### Billing
- Contractor dashboard embeds `PaystackButton` for standard / featured plans when status is trial, expired, or active-but-not-featured.

## External boundaries

- Supabase Auth & Postgres
- Paystack payment popup
- No separate custom REST API server in this repository

## Source references

- Middleware: `src/middleware.ts`, `src/lib/supabase/middleware.ts`
- Schema: `supabase/migrations/_initial_schema.sql`
- Env: `src/lib/env.ts`
