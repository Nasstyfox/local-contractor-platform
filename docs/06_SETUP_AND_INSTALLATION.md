# 06 — Setup and Installation

## Prerequisites

- Node.js compatible with Next.js 15
- **pnpm** (repo uses `pnpm-lock.yaml`)
- Supabase project (URL, anon key, service role key)
- Paystack account (public + secret keys) for billing features
- Git

## Repository setup

```bash
git clone https://github.com/Nasstyfox/local-contractor-platform.git
cd local-contractor-platform
pnpm install
```

## Environment configuration

Create a `.env.local` (not committed) with at least:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY

PAYSTACK_SECRET_KEY=sk_test_or_live
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_or_live

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Validated by Zod in `src/lib/env.ts`. Missing or invalid values will throw at import time.

**Never commit real secrets.**

## Database setup

1. Link or create a Supabase project.
2. Apply the schema from `supabase/migrations/_initial_schema.sql` (via Supabase SQL editor or CLI migrations workflow you adopt).
3. Confirm the `on_auth_user_created` trigger is present so profiles are created on signup.
4. Seed `categories` and `suburbs` as needed for search to return results.
5. Configure Auth URL redirects for local and production (`/auth/callback`).

RLS policies are **not** defined in the checked-in migration; configure them in Supabase before exposing the app.

## How to run

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm build && pnpm start   # production-mode local run
pnpm lint
```

## Common setup problems

| Symptom | Likely cause | Resolution |
|---|---|---|
| Crash on boot referencing env | Missing `.env.local` | Add all keys required by `env.ts` |
| Auth redirect errors | Site URL / redirect URLs | Set in Supabase Auth settings |
| Empty search results | No seed data or no trial/active contractors | Seed categories/suburbs; approve/trial contractors |
| Signup succeeds but no profile | Trigger missing | Re-apply migration functions/triggers |
| Paystack button fails | Keys or domain | Check public key and Paystack dashboard |
