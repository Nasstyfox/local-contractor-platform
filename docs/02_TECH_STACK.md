# 02 — Technology Stack

Versions from `package.json` unless noted.

## Languages and runtime

| Technology | Version / notes |
|---|---|
| TypeScript | ^5.6.3 |
| Node (implied) | Compatible with Next 15 |

## Framework and UI

| Technology | Version / notes |
|---|---|
| Next.js | ^15.0.0 (App Router under `src/app`) |
| React / React DOM | ^19.0.0 |
| Tailwind CSS | 3.4.17 |
| PostCSS / Autoprefixer | 8.4.49 / 10.4.20 |
| Geist fonts | via `next/font/google` |

## Backend / data

| Technology | Version / notes |
|---|---|
| Supabase JS | ^2.45.4 |
| Supabase SSR | ^0.5.2 |
| Supabase CLI (dev) | ^1.192.5 |
| Postgres schema | `supabase/migrations/_initial_schema.sql` |

## Payments

| Technology | Version / notes |
|---|---|
| Paystack Inline JS | ^2.28.2 |
| Types | `src/types/paystack.d.ts` |

Schema still contains Yoco-oriented column names (`yoco_customer_id`, `yoco_subscription_token`); treat as legacy naming unless migrated.

## Validation and tooling

| Technology | Version / notes |
|---|---|
| Zod | ^3.23.8 (env schema) |
| ESLint + eslint-config-next | 8.57.0 / 15.5.29 |
| Prettier + Tailwind plugin | ^3.3.3 / ^0.6.8 |
| pnpm | lockfile present |

## Scripts

```bash
pnpm dev      # next dev
pnpm build    # next build
pnpm start    # next start
pnpm lint     # next lint
```

## External platforms

- Supabase (Auth, Postgres, likely Storage for document URLs — file upload targets not fully enumerated in this pass)
- Paystack (contractor subscription payments)
- Optional deploy target: Vercel (template README)
