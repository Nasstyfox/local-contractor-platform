# 07 — Features and Functionality

| Feature | Status | Evidence | Notes |
|---|---|---|---|
| Public contractor search | Implemented | `src/app/page.tsx` | Category + suburb; trial/active only |
| Suburb typeahead | Implemented | `SuburbSearch.tsx` | |
| Contractor public profile | Implemented | `src/app/contractors/[id]` | Lead form on profile |
| Email/password signup | Implemented | `signup` + login actions | Role: client or contractor |
| Login / logout | Implemented | login actions, auth/signout | |
| Password recovery | Implemented | forgot/update-password routes | |
| Session middleware | Implemented | protects `/dashboard` | |
| Client dashboard search | Implemented | dashboard when role=client | |
| Client service request | Implemented | `dashboard/client/request` | |
| Client request history | Implemented | `dashboard/client/history` | Closed lead status display |
| Client profile edit | Implemented | `dashboard/client/profile` | |
| Contractor setup | Implemented | `dashboard/contractor/setup` | |
| Contractor profile edit | Implemented | `dashboard/contractor/profile` | |
| Document upload / verification UI | Implemented | contractor documents routes | Status pending/approved/rejected |
| Contractor leads inbox | Implemented | dashboard contractor section | Hide closed |
| Close lead | Implemented | dashboard actions | |
| Paystack subscribe / upgrade | Implemented | `PaystackButton` | standard + featured |
| Admin user directory | Implemented | dashboard admin + `/admin` | Search + role filter |
| Admin user deep-dive | Implemented | `admin/users/[id]` | |
| Yoco billing | Not implemented in app code | schema column names only | Paystack used instead |
| Automated tests | Not implemented | no project test suite found | |
| Production RLS policies in repo | Not configured | migration has no RLS | Configure in Supabase |

## User workflows (high level)

1. **Client:** Sign up → search → open contractor → submit lead / create service request → track history.
2. **Contractor:** Sign up as contractor → complete setup → upload documents → await verification → trial visibility → subscribe via Paystack → manage leads.
3. **Admin:** Sign in with admin role profile → search users → open profile → manage verification (as implemented in admin actions/pages).

## Known limitations

- Default README/metadata still say “Create Next App”.
- Billing provider naming mismatch (Yoco schema vs Paystack code).
- Guest vs authenticated request rules depend on action implementations and RLS (verify before production).
