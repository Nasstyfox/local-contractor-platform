# 04 — Database

## Technology

- **PostgreSQL** via Supabase
- Schema source of truth in repo: `supabase/migrations/_initial_schema.sql`
- Auth users: Supabase `auth.users` (not owned by app migrations beyond FK/trigger)

## Enums

| Enum | Values |
|---|---|
| `user_role` | `client`, `contractor`, `admin` |
| `contractor_status` | `pending_verification`, `trial`, `active`, `expired`, `paused`, `rejected` |
| `lead_status` | `new`, `contacted`, `closed` |
| `doc_status` | `pending`, `approved`, `rejected` |

## Tables

### profiles
Links 1:1 to `auth.users`. Fields: `id`, `role`, `full_name`, `phone`, timestamps.

### categories
Service types: `id`, `name` (unique), `slug` (unique).

### suburbs
Location directory: `id`, `name`, `city`, `province`.

### contractors
1:1 with profile for contractor accounts: `business_name`, `bio`, `status`, `trial_ends_at`, `is_featured`, `yoco_customer_id` (legacy name), timestamps.

### contractor_categories / contractor_suburbs
Many-to-many junction tables.

### contractor_credentials
Verification documents: `document_type`, `file_url`, `status`, `admin_notes`.

### service_requests
Client or guest requests: optional `client_id`, guest contact fields, `category_id`, `suburb_id`, `description`.

### leads
Dispatch of a request to a contractor: `request_id`, `contractor_id`, `status`.

### subscriptions
Billing records: `plan_type`, `status`, `yoco_subscription_token` (legacy name), `current_period_end`.

## Triggers / functions

- `handle_new_user` — after insert on `auth.users`, inserts `profiles` with metadata name/role.
- `update_modified_column` — maintains `updated_at` on profiles and contractors.

## Relationships (summary)

```
auth.users 1—1 profiles 1—0..1 contractors
contractors M—N categories (contractor_categories)
contractors M—N suburbs (contractor_suburbs)
contractors 1—N contractor_credentials
contractors 1—N subscriptions
profiles 0—N service_requests (client_id nullable for guests)
service_requests 1—N leads N—1 contractors
```

## Local vs remote

All persistent app data is in Supabase (cloud Postgres). No local SQLite/other DB in the Next app.

## Naming inconsistency

Billing columns still say **Yoco**; application payment integration is **Paystack**. Document both; do not assume Yoco is active in code.

## RLS / policies

**Not verified** in the migration file inspected (no RLS policies in `_initial_schema.sql`). Policies may exist only in the remote Supabase project. Treat as **Not verified / Not configured in-repo**.
