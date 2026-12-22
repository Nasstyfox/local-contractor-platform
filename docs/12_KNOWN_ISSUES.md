# 12 — Known Issues

| Item | Type | Severity | Evidence | Status | Next action |
|---|---|---|---|---|---|
| README was create-next-app default | Docs debt | Low | Prior README | Addressed on docs branch | Keep README updated |
| Yoco columns vs Paystack integration | Inconsistency | Medium | Schema vs `PaystackButton` / env | Open | Rename columns or document dual support |
| No RLS in checked-in migration | Security risk | High | `_initial_schema.sql` | Open | Add policies; document in repo |
| No automated tests | Technical debt | Medium | package.json scripts | Open | Add critical path tests |
| Admin route may rely mainly on UI role checks | Security | High | Middleware only gates auth for `/dashboard` | Open | Enforce role on server for `/admin` |
| Metadata title still “Create Next App” | Polish | Low | `layout.tsx` | Open | Set ProFind branding |
| Service role usage surface | Risk | Medium | `admin.ts` + env | Open | Audit call sites |

## Confirmed defects

None newly verified in this documentation pass beyond inconsistencies above.

## Unverified concerns

- Paystack webhook / server-side payment verification completeness
- Storage bucket policies for credential files
- Guest service request abuse controls
