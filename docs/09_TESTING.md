# 09 — Testing

## Frameworks

No project-level unit/integration/e2e test framework is configured in `package.json` scripts beyond `next lint`.

| Area | Status |
|---|---|
| Unit tests | Not implemented |
| Integration tests | Not implemented |
| E2E tests | Not implemented |
| Lint | Implemented (`pnpm lint`) |

## How to run checks that exist

```bash
pnpm lint
pnpm build   # typecheck + production build
```

## Results

**Not verified** in this documentation session — lint/build were not executed here.

## Recommended test areas

- Auth actions (login/signup failure paths)
- Middleware redirect for unauthenticated dashboard access
- Role-based dashboard branching
- Lead creation and close flows
- Admin-only mutations reject non-admin users
- Paystack success callback handling (once server verification exists)
- Critical RLS policies with anon vs authenticated vs service role
