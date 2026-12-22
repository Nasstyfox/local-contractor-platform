# ProFind — Local Contractor Platform

Next.js application that helps clients find trusted local contractors and helps contractors get verified, receive leads, and manage subscriptions.

## Purpose

- Clients search by service category and suburb, view profiles, and submit service requests.
- Contractors complete profiles, upload verification documents, manage leads, and subscribe (Paystack).
- Admins search and review users and contractor status.

## Main features

- Public directory search (trial/active contractors; featured sorting)
- Supabase Auth (signup with role, login, password recovery)
- Role-based dashboards (client, contractor, admin)
- Service requests → leads workflow
- Contractor document verification UI
- Paystack billing UI for standard / featured plans

Details and status: [docs/07_FEATURES_AND_FUNCTIONALITY.md](docs/07_FEATURES_AND_FUNCTIONALITY.md).

## Technology stack

| Area | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS |
| Backend | Supabase Auth + Postgres |
| Payments | Paystack (`@paystack/inline-js`) |
| Validation | Zod (environment) |
| Package manager | pnpm |

Full list: [docs/02_TECH_STACK.md](docs/02_TECH_STACK.md).

## Architecture overview

Server Components and Server Actions talk to Supabase. Middleware refreshes the session and redirects unauthenticated users away from `/dashboard`. See [docs/03_ARCHITECTURE.md](docs/03_ARCHITECTURE.md).

## Database

Postgres schema in `supabase/migrations/_initial_schema.sql` (profiles, contractors, categories, suburbs, credentials, service_requests, leads, subscriptions, enums and triggers). See [docs/04_DATABASE.md](docs/04_DATABASE.md).

**Note:** Some column names still reference Yoco; the running integration uses Paystack.

## Setup

```bash
pnpm install
# create .env.local — see docs/06_SETUP_AND_INSTALLATION.md
pnpm dev
```

Required env vars are defined and validated in `src/lib/env.ts`.

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Testing

No dedicated test suite is configured yet. Use `pnpm lint` and `pnpm build`. See [docs/09_TESTING.md](docs/09_TESTING.md).

## Current status

Multi-role product flows are implemented. Harden RLS, admin authorisation, and payment verification before production. Known issues: [docs/12_KNOWN_ISSUES.md](docs/12_KNOWN_ISSUES.md).

## Documentation

| Doc | Description |
|---|---|
| [AI_PROJECT_CONTEXT.md](AI_PROJECT_CONTEXT.md) | AI handover / project memory |
| [AGENTS.md](AGENTS.md) | Agent instructions (+ Next.js rules block) |
| [docs/01_PROJECT_OVERVIEW.md](docs/01_PROJECT_OVERVIEW.md) | Overview |
| [docs/02_TECH_STACK.md](docs/02_TECH_STACK.md) | Stack |
| [docs/03_ARCHITECTURE.md](docs/03_ARCHITECTURE.md) | Architecture |
| [docs/04_DATABASE.md](docs/04_DATABASE.md) | Database |
| [docs/05_API_DOCUMENTATION.md](docs/05_API_DOCUMENTATION.md) | Integrations / actions |
| [docs/06_SETUP_AND_INSTALLATION.md](docs/06_SETUP_AND_INSTALLATION.md) | Setup |
| [docs/07_FEATURES_AND_FUNCTIONALITY.md](docs/07_FEATURES_AND_FUNCTIONALITY.md) | Features |
| [docs/08_SECURITY.md](docs/08_SECURITY.md) | Security |
| [docs/09_TESTING.md](docs/09_TESTING.md) | Testing |
| [docs/10_DEPLOYMENT.md](docs/10_DEPLOYMENT.md) | Deployment |
| [docs/11_CHANGELOG.md](docs/11_CHANGELOG.md) | Changelog |
| [docs/12_KNOWN_ISSUES.md](docs/12_KNOWN_ISSUES.md) | Known issues |
