# 10 — Deployment

## Targets

| Target | Status |
|---|---|
| Local dev | Implemented (`pnpm dev`) |
| Vercel / Node host | Template-oriented; **Not configured** in-repo beyond default Next setup |
| CI/CD | Not configured |

## Build

```bash
pnpm build
pnpm start
```

## Required production configuration

- Production Supabase project with RLS and Auth redirect URLs
- Production Paystack keys
- Env vars set in the host (same keys as `src/lib/env.ts`)
- `NEXT_PUBLIC_APP_URL` set to the public site URL
- Seed data for categories/suburbs

## Rollback

Depends on host (e.g. Vercel deployment rollback). Database rollbacks require migration discipline not yet elaborated in-repo.

## Current status

Development / staging-style use assumed. No verified production release pipeline in the repository.
