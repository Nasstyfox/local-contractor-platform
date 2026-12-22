# 05 — API Documentation

## Status

The app does **not** expose a standalone public REST/GraphQL API. Data access is via:

1. **Supabase client** (from Server Components, Server Actions, and browser client)
2. **Next.js Server Actions** (`'use server'` modules under route folders)
3. **Paystack** client-side checkout

## Supabase usage patterns

| Client | File | Use |
|---|---|---|
| Browser | `src/lib/supabase/client.ts` | Client components needing auth/data |
| Server | `src/lib/supabase/server.ts` | RSC / Server Actions with cookies |
| Middleware | `src/lib/supabase/middleware.ts` | Session refresh |
| Admin | `src/lib/supabase/admin.ts` | Service-role operations (when used) |

Primary tables queried: `profiles`, `contractors`, `categories`, `suburbs`, `leads`, `service_requests`, `contractor_credentials`, junctions.

## Server Actions (representative)

Located alongside pages, for example:

- `src/app/login/actions.ts` — `login`, `signup`
- `src/app/forgot-password/actions.ts`, `update-password/actions.ts`
- `src/app/dashboard/actions.ts` — e.g. close lead
- `src/app/dashboard/client/**/actions.ts` — profile, requests
- `src/app/dashboard/contractor/**/actions.ts` — profile, documents, billing
- `src/app/contractors/[id]/actions.ts` — lead submission
- `src/app/admin/actions.ts` — admin mutations

Exact action exports should be confirmed in each file before documenting request shapes as stable APIs.

## Auth routes

- `src/app/auth/callback/route.ts` — auth callback handler
- `src/app/auth/signout/route.ts` — sign out

## Paystack

- Client SDK: `@paystack/inline-js`
- UI entry: `src/app/dashboard/contractor/billing/PaystackButton.tsx`
- Env: `PAYSTACK_SECRET_KEY`, `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
- Server-side verification of webhooks/transactions: **Not verified** in this documentation pass (confirm before production).

## Error handling

Auth actions often `redirect` with query `message=` on failure and log to the server console. UI error presentation is page-dependent.
