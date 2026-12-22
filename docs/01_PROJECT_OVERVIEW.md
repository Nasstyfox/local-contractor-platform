# 01 — Project Overview

## Project purpose and background

**Local Contractor Platform** (product UI name in signup: **ProFind**) is a Next.js web application that connects clients with local service contractors (e.g. plumbers, electricians). Clients can search by category and suburb, view contractor profiles, and submit service requests that become leads for matching contractors. Contractors manage profiles, verification documents, leads, and paid subscriptions. Admins manage users and verification.

## Problem being addressed

Clients need a way to find verified local tradespeople. Contractors need visibility, lead intake, and a path from trial to paid listing (including optional featured placement).

## Objectives

- Public directory search by service category and suburb.
- Role-based experience: client, contractor, admin.
- Contractor verification workflow via document upload and admin review.
- Lead generation from service requests to matching contractors.
- Subscription / billing integration for contractor visibility (Paystack in app code).
- Secure authentication via Supabase Auth.

## Intended users and usage context

| Role | Intent |
|---|---|
| Client | Find contractors, submit requests, track request history |
| Contractor | Build profile, upload credentials, receive leads, subscribe |
| Admin | Search users, review contractor status and documents |

Web browser; deployed as a Next.js app (Vercel-oriented template).

## Project scope and exclusions

**In scope (present in codebase):**
- Auth (signup/login/password reset), session middleware protecting `/dashboard`
- Public home search and contractor profile pages
- Client dashboard search + service request + history
- Contractor setup, profile, documents, leads, Paystack billing UI
- Admin user directory and per-user deep dive
- Supabase Postgres schema (profiles, contractors, categories, suburbs, leads, credentials, subscriptions, etc.)

**Notable gaps / inconsistencies to treat carefully:**
- Schema comments reference **Yoco** for recurring billing; application code and env use **Paystack**.
- README is still the default create-next-app text (not product documentation).
- No dedicated automated test suite was found beyond framework defaults.

## Current project status

**Status:** Feature-rich prototype / mid-build. Core flows for all three roles exist. Recent commits (Nov 2026) focused on admin directory, contractor dashboard layout, documents, and client history status.

## Confirmed constraints and assumptions

- Stack: Next.js App Router, React 19, Supabase (Auth + Postgres), Tailwind, Zod env validation, Paystack client SDK.
- Environment variables required at runtime (see `src/lib/env.ts`).
- Package manager in repo: **pnpm** (`pnpm-lock.yaml`, `pnpm-workspace.yaml`).
