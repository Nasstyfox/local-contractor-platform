---
title: Supabase Service Availability Incident
status: Draft
version: 0.1
owner: Project owner to be confirmed
last_updated: 2026-12-18
related: ISSUE-002, A-04, A-05
supersedes:
superseded_by:
---

# Incident: Supabase services paused

Date / time detected: 2026-12-18; exact time and pause duration unknown
Severity: Unassessed
Incident lead: Project owner

## Summary

The project owner reported that Supabase services had been paused. Login and authentication failures occurred while services were paused. The owner reactivated the services and confirmed that login/authentication and the contractor documents page work again.

## Timeline

- Supabase services were paused; when and for how long is unknown.
- Login/authentication requests failed while the services were paused.
- The owner reactivated the services and confirmed that login/authentication and the documents page worked again.
- After reactivation, an authenticated local test of `/dashboard/contractor/documents` returned successfully and displayed the existing document list.

## Impact

Login/authentication was unavailable or impaired during the service pause, according to the owner. The number of affected users, exact duration, and any wider data or business impact are unknown. No data loss has been reported.

## Root cause

The reported login/authentication failures were caused by Supabase services being paused, as confirmed by the project owner. The owner confirmed the documents page also works after reactivation, making the service pause the likely cause of its reported error. Vercel was not inspected.

## What worked / what did not

- Reactivating Supabase restored login/authentication and the documents page according to the owner.
- The authenticated local documents page loaded successfully after reactivation.
- The original deployment error and affected time window were not independently inspected; Vercel investigation is out of scope under A-04.
- Monitoring, pause notifications, and recovery procedures have not been assessed.

## Fix applied

The project owner reactivated Supabase services. No application code change, database write, migration, or deployment was performed for this incident.

## Follow-up actions

| Action | Owner | Status |
|---|---|---|
| Confirm `/dashboard/contractor/documents` works in the intended environment now that Supabase is active. | Project owner | Complete |
| Determine Supabase pause-notification and service-resumption procedures as part of operations readiness. | Project owner | Pending |
