# 08 — Security

## Authentication

- Supabase Auth email/password (and callback route for session exchange).
- Session cookies managed via `@supabase/ssr` in middleware and server client.
- `/dashboard` requires an authenticated user (middleware redirect to `/login`).

## Authorisation

- Application-level role checks using `profiles.role` (`client` | `contractor` | `admin`).
- Admin UI is shown when role is `admin`; **server-side enforcement must be verified** on every admin Server Action and in RLS.
- Middleware does **not** currently role-gate `/admin` paths separately from general auth (confirm and harden as needed).

## Data protection

- Contractor credentials store `file_url` values; ensure Storage buckets and URLs are not world-readable without signed access.
- Service role key (`SUPABASE_SERVICE_ROLE_KEY`) must never be exposed to the browser.

## Secrets

| Secret | Exposure |
|---|---|
| `NEXT_PUBLIC_*` | Browser |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only |
| `PAYSTACK_SECRET_KEY` | Server only |

Use `.env.local`; do not commit secrets.

## Network

TLS provided by hosting and Supabase/Paystack endpoints. No custom certificate pinning in app code.

## Input validation

- Env validated with Zod.
- Form fields use required HTML attributes and server actions; comprehensive Zod schemas per action are not universal — review each action before production.

## Known security limitations

| Item | Notes |
|---|---|
| RLS not in repo migration | Must be configured in Supabase |
| Admin route hardening | Verify every admin mutation checks role server-side |
| Document file access | Confirm Storage policies |
| Paystack webhook verification | Not verified in this pass |
| Signup role self-selection | Users choose client/contractor; admin must be assigned safely |
