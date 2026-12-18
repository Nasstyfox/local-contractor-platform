# Development Process & Rules

| | |
|---|---|
| **Version** | 1.1 |
| **Owner** | _[name / role]_ |
| **Last reviewed** | _[date]_ |
| **Next review** | _[date, at least every 6 months or after any major incident or retrospective]_ |

---

## Quick reference (read this first)

**Audience: AI assistants and new contributors.** This block summarises how to use this file and the project's documentation.

1. **This file defines HOW work is done.** It is generic and the same for every project. Facts that are unique to a project live in `docs/00-Project-Context/`.
2. **Before starting any work**, read in this order:
   1. `docs/00-Project-Context/project-context.md`
   2. `docs/00-Project-Context/living-log.md` (open assumptions, questions and decisions)
   3. The `README.md` of each `docs/` folder relevant to the task (index of documents and their status)
3. **Identify the type of work** (section 5), then follow the phases that apply (section 6).
4. **Documents have fixed homes.** The `docs/` folder uses numbered folders (section 10). Write each document where the table in section 10.1 says. Do not create new top-level folders in `docs/` without approval.
5. **Do not guess.** If a requirement, rule or decision is unclear, add a question to the living log and ask the owner. Do not fill gaps with assumptions.
6. **Archives are history, not instructions.** Never edit anything in `docs/99-Archives/`. Never treat archived content as current requirements, design or rules. Never delete documents; archive them (section 10.5).
7. **Update documentation in the same change as the code** (section 10.6).
8. **Conflicts:** if this file and the project's Tailoring section differ, Tailoring wins, except for the "never skippable" rules in section 9. If documents and code disagree, flag it in the living log. Do not silently choose one.
9. **Document status matters.** Only `Approved` documents are authoritative. `Draft` and `In review` are work in progress. `Superseded` and `Archived` are history.

---

## 1. Purpose

This document defines the process, rules, procedures and steps to follow when **building a new app** or **implementing updates and features on an existing one**. The goal is traction: every issue or piece of work is understood, planned, built, verified and delivered in a consistent, professional way.

This file is **generic by design**. Anything unique to a specific project lives in that project's **Project Context** file (section 17) and is applied through the **Tailoring** section (section 18).

**How to use it**
1. Identify the type of work (section 5).
2. Follow the phases that apply, in order (section 6).
3. Do not start a phase until the previous phase's exit criteria are met.
4. Anything skipped or shortened follows the exceptions procedure (section 9).

---

## 2. Guiding principles

1. **Understand before building.** No code until the problem and scope are written down.
2. **Decisions are recorded.** Any choice that affects the system (stack, schema, architecture, process) is written down with its reason.
3. **Small, reviewable changes.** Prefer many small deliveries over one large one.
4. **Nothing is "done" until it is verified.** Tested, reviewed, documented.
5. **Ask rather than assume.** Unclear requirements are raised as questions, not filled in with guesses.
6. **Security, privacy and operability are part of the work**, not afterthoughts.
7. **Everything is traceable.** From request, to requirement, to design, to task, to test, to release.
8. **Document reality.** Documentation matches what was actually built.

---

## 3. Governance of this document

- **Owner:** one named person is responsible for keeping this file accurate.
- **Versioning:** use semantic versions (major = process change, minor = new section or checklist, patch = wording). Record each change in the change log below.
- **Review cadence:** at least every 6 months, and after any major incident, failed release or retrospective that exposes a gap.
- **Changing the rules:** propose via pull request, with the reason. Approved by the owner (and the team, where one exists).
- **Where it lives:** in the version-controlled `rules/` folder at the project root, alongside the `docs/` folder (section 10).

**Change log**

| Version | Date | Change | By |
|---|---|---|---|
| 1.0 | _[date]_ | Initial version | _[name]_ |
| 1.1 | 2026-12-18 | Added `docs/` folder structure, naming and archive rules, and a quick reference for AI assistants | _[name]_ |

---

## 4. Roles & escalation

One person may hold several roles on a small project, but each role should be explicitly assigned.

| Role | Responsibility |
|---|---|
| **Requester / Stakeholder** | Raises needs, answers questions, accepts delivered work |
| **Product owner** | Owns scope and priorities; decides what is built and in what order |
| **Analyst / Designer** | Produces analysis and design deliverables |
| **Developer** | Builds, tests and documents the work |
| **Reviewer** | Reviews code and documents; must not be the author |
| **Approver** | Signs off at defined gates (section 16) |
| **Release owner** | Runs deployment and rollback |
| **Operations / On-call** | Monitors production and handles incidents |

**Decision rights**
- Scope and priority: Product owner
- Technical design and stack: Designer/lead developer, with Approver sign-off
- Release go/no-go: Release owner with Approver
- Process exceptions: Approver (section 9)

**Escalation path**
1. Raise the blocker or dispute with the task owner.
2. If unresolved within an agreed time (e.g. 1 working day), escalate to the Product owner.
3. If still unresolved, escalate to the Approver, who decides and records the decision.

Blocked work is flagged immediately and visibly. It is never left silent.

---

## 5. Types of work

| Type | Description | Phases required |
|---|---|---|
| New app | Building from scratch | 0–10 (all) |
| New feature | Adding capability to an existing app | 0–10, with analysis and design scoped to the feature |
| Update / enhancement | Changing existing behaviour | 0, 1, 2, 3 (impact only), 5–10 |
| Bug fix | Correcting incorrect behaviour | 0, 1, 2 (root cause), 6–10 |
| Hotfix | Urgent production fix | 6–10 fast-tracked, then retro-document (section 12) |
| Refactor / tech debt | Internal change, no behaviour change | 0, 2 (impact), 3, 6–10 |
| Infrastructure / config | Hosting, pipeline or environment change | 0, 2 (impact), 3, 5–10 |

---

## 6. The process

### Phase 0: Intake & prioritisation

**Goal:** Every request enters the pipeline the same way and is ranked fairly.

- [ ] Request logged in one agreed place (issue tracker or backlog), with requester, date and a short description
- [ ] Type of work assigned (section 5)
- [ ] Triaged: valid, duplicate, or needs more information
- [ ] Severity set for bugs and incidents (section 12)
- [ ] Priority set using agreed criteria (e.g. business value, risk, effort, urgency, dependency)
- [ ] Owner assigned
- [ ] Requester told the outcome of triage

**Exit criteria:** The item is logged, typed, prioritised and owned, or closed with a reason.

---

### Phase 1: Discovery & requirements

**Goal:** Agree on what problem is being solved and for whom.

- [ ] Problem statement written (what is wrong or missing, and why it matters)
- [ ] Users and stakeholders identified
- [ ] Goals and success criteria defined (how we know it worked)
- [ ] Scope defined: **in scope** and **out of scope**
- [ ] Functional requirements listed, each with a unique ID (e.g. `FR-001`)
- [ ] Non-functional requirements listed with IDs (e.g. `NFR-001`): performance, security, availability, accessibility, compliance
- [ ] Constraints noted (budget, timeline, existing systems, regulations)
- [ ] Open questions logged and assigned in the project log (section 18.3)

**Exit criteria:** Requirements are written and numbered, open questions are resolved or explicitly parked, scope is agreed.

---

### Phase 2: System analysis

**Goal:** Understand the current and required state of the system.

- [ ] Business rules documented
- [ ] User roles and permissions identified
- [ ] Use cases / user stories written with acceptance criteria
- [ ] Process flows mapped (happy path, edge cases, failure paths)
- [ ] Data identified: entities, attributes, relationships, ownership, retention (section 14)
- [ ] External integrations identified (section 15)
- [ ] For existing apps: impact analysis (what else does this change touch?)
- [ ] Compliance and legal obligations identified (section 14)
- [ ] Assumptions listed and confirmed
- [ ] Risks identified with likelihood, impact and mitigation

**Deliverables:** Requirements/analysis document (SRS or equivalent), use cases, process flows, risk register.

**Exit criteria:** Analysis is reviewed and approved; no unresolved assumptions.

---

### Phase 3: System design

**Goal:** Define how the system will meet the requirements.

- [ ] Architecture overview (components, layers, how they communicate)
- [ ] Data model / ERD
- [ ] API design (endpoints, request/response contracts, errors, versioning)
- [ ] UI/UX design (wireframes or mockups, key user flows)
- [ ] Authentication and authorisation design
- [ ] Integration design (webhooks, retries, timeouts, failure handling)
- [ ] Error handling, logging and monitoring approach
- [ ] Security and privacy design (secrets, input validation, data protection)
- [ ] Capacity and performance expectations (section 16.1)
- [ ] Operational design: backups, recovery, runbook needs (section 13)
- [ ] Migration plan (schema changes, data backfill, rollback) for existing systems
- [ ] Design reviewed against requirements from Phase 2

**Deliverables:** Architecture diagram, ERD, API spec, wireframes, design decisions.

**Exit criteria:** Every requirement maps to part of the design (traceability matrix started), and the design is approved.

---

### Phase 4: Stack & tooling decisions

**Goal:** Understand and agree on the technology used, and why.

For **each** technology (language, framework, library, database, hosting, service) record:

| Item | Purpose | Version | Why chosen | Alternatives considered | Licence | Maintenance status | Cost |
|---|---|---|---|---|---|---|---|
| _example_ | | | | | | | |

**Rules**
- Prefer what is already in use unless there is a documented reason to change.
- Every new dependency needs justification: does it solve a real need, is it maintained, is the licence acceptable, what is its security record, what does it cost?
- Pin versions. Commit lockfiles.
- Record significant choices in a Decision Record (section 19).

**Also define**
- [ ] Environments (local, staging, production) and how they differ
- [ ] Hosting and infrastructure
- [ ] Tooling: version control, CI/CD, issue tracking, testing, linting, formatting
- [ ] Secrets and configuration management
- [ ] Dependency update and vulnerability scanning policy

**Exit criteria:** Stack documented, dependencies justified, environments defined.

---

### Phase 5: Planning & breakdown

**Goal:** Turn the design into deliverable work.

- [ ] Work broken into small tasks (ideally completable in 1–2 days)
- [ ] Each task has acceptance criteria and references the requirement IDs it satisfies
- [ ] Dependencies and order identified
- [ ] Priorities set (must / should / could)
- [ ] Estimates and milestones set
- [ ] Testing approach per task decided
- [ ] Stakeholder communication points planned (section 16.2)

**Definition of Ready (a task can be started when):**
- Requirements and acceptance criteria are clear
- Design is available
- Dependencies are unblocked
- Open questions are resolved

---

### Phase 6: Implementation

**Goal:** Build it to standard.

**Version control**
- Never commit directly to the main branch.
- One branch per task: `feature/<short-name>`, `fix/<short-name>`, `chore/<short-name>`.
- Small, focused commits with clear messages (e.g. `feat: add subscription cancel endpoint`).
- Reference the task or requirement ID in commits or the pull request.

**Code standards**
- Follow the agreed style guide; linter and formatter must pass.
- Keep functions small and single-purpose; avoid duplication.
- Meaningful names; comments explain *why*, not *what*.
- Validate all input; handle errors explicitly; never swallow errors silently.
- No secrets, keys or credentials in code or commits.
- Database changes go through versioned migrations only.
- Log meaningfully, without logging sensitive data.

**Rules**
- If something unclear surfaces during implementation, stop and raise it. Do not guess.
- If scope changes, return to Phase 1/2 for that change and update documents.

---

### Phase 7: Testing & verification

**Goal:** Prove it works and does not break anything else.

- [ ] Unit tests for logic
- [ ] Integration tests for components, database and external services (using sandbox or mocks)
- [ ] End-to-end tests for critical user flows
- [ ] Edge cases and failure paths tested, including third-party failure (section 15)
- [ ] Regression check on affected existing functionality
- [ ] Security checks (auth, permissions, input handling, dependency vulnerabilities)
- [ ] Performance check against the agreed expectations
- [ ] Accessibility and responsive check for UI
- [ ] Every acceptance criterion verified and recorded in the traceability matrix

**Exit criteria:** All tests pass, acceptance criteria are met, no known critical or high issues open.

---

### Phase 8: Code review

- [ ] Pull request describes what changed, why, how to test, and links the task and requirement IDs
- [ ] At least one reviewer other than the author (where a team exists)
- [ ] Reviewer checks: correctness, readability, tests, security, privacy, docs, migration safety
- [ ] All comments resolved before merge
- [ ] CI is green

---

### Phase 9: Release & deployment

- [ ] Deploy to staging first and verify there
- [ ] Release notes / changelog updated (written so non-technical readers understand them)
- [ ] Database migrations reviewed and backup taken before running
- [ ] Rollback plan written and tested
- [ ] Configuration and secrets confirmed per environment
- [ ] Operational readiness confirmed: monitoring, alerts and runbook updated (section 13)
- [ ] Release go/no-go sign-off (section 16.2)
- [ ] Deploy to production (off-peak where possible)
- [ ] Smoke test after deploy
- [ ] Stakeholders notified

---

### Phase 10: Post-release & maintenance

- [ ] Monitor logs, errors and key metrics after release
- [ ] Confirm success criteria from Phase 1 are met
- [ ] Update all documentation to match what was actually built
- [ ] Log known issues and tech debt as tracked tasks
- [ ] Review costs against expectations (section 16.1)
- [ ] Retrospective: what went well, what to improve (feed back into this document, section 3)

---

## 7. Traceability

Every requirement must be traceable through to its verification. Maintain a traceability matrix per project or per feature, stored at `docs/04-Planning-and-Traceability/traceability-matrix.md`.

| Request | Requirement ID | Design reference | Task(s) | Test(s) | Release | Status |
|---|---|---|---|---|---|---|
| _#123_ | FR-001 | ERD v2, API `/x` | T-45, T-46 | TC-12 | v1.2.0 | Verified |

**Rules**
- A requirement with no task is **unbuilt**. A task with no requirement is **scope creep**. A requirement with no test is **unverified**.
- Review the matrix at the end of Phase 3 (design coverage) and Phase 7 (test coverage).
- Update it in the same pull request as the change.

---

## 8. Definition of Done

Work is done only when **all** of these are true:

- Acceptance criteria met and verified
- Traceability matrix updated
- Tests written and passing
- Code reviewed and merged
- Documentation updated
- Deployed and smoke tested
- Monitoring and runbook updated where relevant
- No unresolved critical or high issues

---

## 9. Exceptions & deviations

Skipping or shortening a phase is allowed only when it is deliberate, approved and recorded.

**Procedure**
1. State which step is being skipped or shortened, and why.
2. State the risk and how it is mitigated.
3. Get approval from the Approver (section 4).
4. Record it using the Exception Record template (section 19).
5. Schedule follow-up to close the gap, with a date and owner.

**Never skippable:** secret and credential handling, backups before migrations, rollback planning, security review of authentication and payment-related changes, and recording the exception itself.

---

## 10. Documentation structure & rules

Every project uses the same documentation layout, so that anyone (human or AI) knows where to find and put things.

### 10.1 Folder structure

```
<project-root>/
├── rules/
│   └── development-process.md        <- this file (generic, shared across projects)
├── docs/
│   ├── 00-Project-Context/
│   │   ├── README.md
│   │   ├── project-context.md
│   │   └── living-log.md
│   ├── 01-System-Analysis/
│   │   └── README.md
│   ├── 02-System-Design/
│   │   └── README.md
│   ├── 03-Stack-and-Decisions/
│   │   └── README.md
│   ├── 04-Planning-and-Traceability/
│   │   └── README.md
│   ├── 05-Testing/
│   │   └── README.md
│   ├── 06-Release-and-Operations/
│   │   └── README.md
│   └── 99-Archives/
│       └── README.md
└── (source code and other project files)
```

| Folder | Purpose | Typical contents | Process phase |
|---|---|---|---|
| `00-Project-Context` | Everything unique to this project; read first | `project-context.md`, `living-log.md` (assumptions, questions, decisions), tailoring | All (kept current throughout) |
| `01-System-Analysis` | **What** the system must do | Requirements / SRS (with FR and NFR IDs), use cases, process flows, business rules, roles and permissions, data and compliance analysis, risk register, impact analyses | Phases 1–2 |
| `02-System-Design` | **How** the system will do it | Architecture, ERD, API spec, UI/UX, security and auth design, integration design, migration plans, capacity expectations | Phase 3 |
| `03-Stack-and-Decisions` | Technology choices and recorded decisions | Stack table, Decision Records, Exception Records | Phase 4, and whenever a decision or exception is made |
| `04-Planning-and-Traceability` | Turning design into work and proving coverage | Task breakdown, milestones, traceability matrix | Phase 5 (matrix kept current through Phase 7) |
| `05-Testing` | Evidence of verification | Test plans, test cases, test reports, security and performance check results | Phase 7 |
| `06-Release-and-Operations` | Shipping and running the system | Release notes / changelog, deployment and rollback plans, runbooks, backup and recovery plan, monitoring setup, incident reports | Phases 9–10, sections 12–13 |
| `99-Archives` | Superseded or obsolete documents (history only) | Old versions, organised by original folder | Any time a document is replaced |

**Not stored in `docs/`:**
- Phase 0 intake records live in the issue tracker or backlog.
- Phase 6 (implementation) and Phase 8 (code review) live in the code repository and pull requests.

### 10.2 Naming conventions

- **Folders:** `NN-Title-Case-With-Hyphens`. Two-digit prefix, no spaces.
- **Files:** lowercase `kebab-case`, Markdown (`.md`) by default. Keep diagram source files and exported images next to the document that uses them.
- **Number ranges:** `00`–`06` are defined above. `07`–`98` are reserved for project-specific additions (for example `07-Integrations`). `99` is always the archive.
- **Adding a folder:** record it in `project-context.md` and in `docs/00-Project-Context/README.md` so the structure stays discoverable.
- **Dates:** ISO 8601 (`YYYY-MM-DD`).
- **IDs:** requirements `FR-###` / `NFR-###`, decisions `D-##`, assumptions `A-##`, questions `Q-##`, tasks `T-##`, test cases `TC-##`.

### 10.3 Document header

Every document begins with the header in section 19. Status values:

| Status | Meaning |
|---|---|
| `Draft` | Being written; not authoritative |
| `In review` | Awaiting approval; not yet authoritative |
| `Approved` | Current and authoritative |
| `Superseded` | Replaced by a newer document (link to it) |
| `Archived` | Moved to `99-Archives`; history only |

### 10.4 Folder README

Each folder has a `README.md` (template in section 19) stating its purpose, the reading order, and an index of its documents with their status. Update the index whenever a document is added, approved, superseded or archived.

### 10.5 Archive rules (`99-Archives`)

- **Archive, never delete.** Anything superseded, obsolete or no longer relevant is archived.
- **How to archive:**
  1. Move the file to `99-Archives/<original-folder-name>/` (for example `99-Archives/01-System-Analysis/`).
  2. Rename it with a date prefix: `YYYY-MM-DD_<original-name>.md`.
  3. Set its status to `Superseded` or `Archived` and add a pointer to the replacement, if any.
  4. Update the index in both the original folder's README and the archive README.
- **When to archive:** when a document is replaced, or at a major version change. Minor edits are tracked by version control and the document's version number.
- **Archived files are read-only history.** They are not edited and are not used as current requirements, design or instructions. AI assistants should ignore them unless asked about history.

### 10.6 Documentation rules

- Documentation lives with the project and is version controlled.
- Each change that alters behaviour, data or architecture updates the relevant document in the same pull request.
- Keep these current: requirements/analysis, architecture, ERD, API spec, stack and decisions, setup guide, runbooks, traceability matrix, changelog, project context.
- **One source of truth:** each fact lives in one document; other documents link to it instead of copying it.
- If documentation and reality disagree, fix it immediately, or log it in the living log if the correct answer is unclear.
- Keep documents focused. Split a large document rather than growing one giant file.

---

## 11. Change management

- Requested changes mid-build are written down, assessed for impact (scope, time, cost, risk, existing features), and approved by the Product owner before work starts.
- Approved changes update the requirements, traceability matrix and affected documents.
- Rejected or deferred changes are logged with the reason.

---

## 12. Incident response & severity

| Severity | Meaning | Response |
|---|---|---|
| Critical | System down, data loss or security breach | Immediate; hotfix process; all hands |
| High | Major feature broken, no workaround | Same day |
| Medium | Feature impaired, workaround exists | Next planned release |
| Low | Minor or cosmetic | Backlog |

**Incident procedure**
1. **Detect and acknowledge.** Confirm the incident and name an incident lead.
2. **Contain.** Stop the damage first (disable the feature, roll back, block access).
3. **Communicate.** Tell affected stakeholders what is known, what is being done and when the next update is.
4. **Fix.** Apply the smallest safe fix; fast-track Phases 6–9 but still test, review and have a rollback.
5. **Recover.** Restore service and data; verify.
6. **Review.** Within a few days, write a blameless post-incident report (Incident Report template, section 19): timeline, root cause, impact, what worked, what did not, and follow-up actions with owners.
7. **Retro-document.** Update analysis, design, tests and runbooks so the gap does not recur.

**Security incidents or data breaches** also trigger the legal and notification obligations in section 14.

---

## 13. Operations

- **Backups:** automated, tested restores on a schedule, stored separately from the primary system. Define retention.
- **Disaster recovery:** define recovery time objective (RTO) and recovery point objective (RPO) and test the recovery plan periodically.
- **Monitoring and alerting:** track availability, errors, latency, resource usage and key business events. Every alert must have an owner and an action; remove noisy alerts.
- **Runbooks:** for each critical component and recurring failure, document how to detect, diagnose and fix it, written so someone unfamiliar with the system can follow it.
- **On-call / support:** define who responds, when, and how they are reached.
- **Routine maintenance:** dependency updates, security patches, certificate and secret rotation, log and data clean-up, on a schedule.
- **Access control:** least privilege; review access regularly; remove access promptly when it is no longer needed.

---

## 14. Data lifecycle & compliance

Applies to any work that creates, stores, moves or deletes data.

- **Classify data:** public, internal, confidential, or sensitive/personal.
- **Collect only what is needed**, with a stated purpose.
- **Protect it:** encryption in transit and at rest where appropriate; restricted access; no sensitive data in logs or source control.
- **Retention:** define how long each data type is kept and why.
- **Deletion:** define how data is deleted on request or at end of retention, including from backups and third parties.
- **Subject rights:** know how to access, correct, export or delete a person's data when the law requires it.
- **Legal and regulatory:** identify the laws, regulations and contractual or provider requirements that apply (data protection, financial, industry-specific). Record them in the Project Context file.
- **Breach handling:** know who must be notified, by when, and who makes that call.
- **Test data:** never use real personal data in non-production environments without approval and protection.

---

## 15. Third-party & external services

For every external service (payments, email, SMS, hosting, APIs, libraries with remote services):

- [ ] Purpose, owner and account holder recorded
- [ ] Sandbox / test environment used for development and testing
- [ ] Credentials stored securely, separated per environment, with a rotation plan
- [ ] Failure behaviour designed: timeouts, retries with backoff, idempotency, graceful degradation, fallback
- [ ] Webhook and callback handling is validated, idempotent and logged
- [ ] Rate limits, quotas and pricing understood
- [ ] Terms, fees and API versions monitored for changes; deprecations tracked
- [ ] Data shared with the provider is minimised and covered by section 14
- [ ] Exit plan considered: how hard is it to replace this service?

---

## 16. Cost, capacity, and communication

### 16.1 Cost & capacity

- Estimate running costs (hosting, services, licences, support) during design and record them.
- State expected load and growth, and the performance targets (e.g. response times, throughput).
- Review actual cost and performance after release and periodically; raise variances early.
- Decide what happens at limits (scale, throttle, degrade).

### 16.2 Communication & sign-off

- **Status updates:** regular, in plain language, covering progress, risks, blockers and decisions needed.
- **Sign-off gates** (record who approved and when):
  1. Requirements and analysis (end of Phase 2)
  2. Design and stack (end of Phases 3–4)
  3. Release go/no-go (Phase 9)
  4. Acceptance of delivered work by the requester (Phase 10)
- **Release communication:** release notes for users and stakeholders, covering what changed, what to expect and known issues.
- **Incident communication:** follows section 12.

---

## 17. Project Context file

The rules above stay generic. Each project keeps a **Project Context** file at `docs/00-Project-Context/project-context.md` that captures what is unique to it. Read it before starting any work on the project.

It should contain: project brief, users, glossary, business rules, constraints, stack summary, environments, integrations, applicable legal/compliance obligations, known risks, key contacts, and links to the main documents (template in section 19).

Keep it current. Update it as part of Phase 10 of every piece of work.

---

## 18. Tailoring & living logs

### 18.1 Tailoring

Each project may **add to or override** these rules where it has a real reason. Overrides are written in a Tailoring section of the Project Context file, with a reason and an approver. Rules marked "never skippable" (section 9) cannot be overridden.

Examples of valid tailoring: extra compliance steps for regulated data, a different release process for a mobile app, a lighter process for a very small internal tool.

### 18.2 Where unique issues get handled

Project-specific problems are surfaced and resolved through:
- Phase 1 and 2 risk registers and open questions
- Impact analysis for existing systems
- Decision Records
- The living log below
- Post-incident and retrospective findings

### 18.3 Living log: assumptions, open questions, decisions

Keep one running log per project at `docs/00-Project-Context/living-log.md`, reviewed at every phase gate. Nothing proceeds on an unconfirmed assumption.

| ID | Type | Description | Owner | Raised | Status | Resolution / Decision | Date closed |
|---|---|---|---|---|---|---|---|
| A-01 | Assumption | | | | Open / Confirmed / Rejected | | |
| Q-01 | Question | | | | Open / Answered | | |
| D-01 | Decision | | | | Accepted / Superseded | | |

---

## 19. Templates

### Document header (top of every file in `docs/`)

```
---
title: <document title>
status: Draft | In review | Approved | Superseded | Archived
version: 1.0
owner: <name / role>
last_updated: YYYY-MM-DD
related: <requirement IDs, decision IDs, related documents>
supersedes: <document and version, if any>
superseded_by: <document and version, if any>
---
```

### Folder README (one per folder in `docs/`)

```
# <NN-Folder-Name>

Purpose: <what belongs in this folder>
Process phase(s): <which phases produce these documents>
Reading order: <which documents to read first>

| Document | Status | Version | Last updated | Summary |
|---|---|---|---|---|
| <file-name>.md | Draft | 0.1 | YYYY-MM-DD | <one line> |
```

### Decision Record

```
# Decision: <title>
ID:
Date:
Status: Proposed | Accepted | Superseded by <ID>
Context: What problem or choice prompted this?
Options considered: A, B, C
Decision: What was chosen?
Reasons: Why?
Consequences: Trade-offs, risks, follow-up work
Approved by:
```

### Feature / Change Brief

```
# <Feature or change name>
Request ID:
Type: New feature | Update | Bug fix | Refactor | Infrastructure
Priority / Severity:
Problem:
Goal / success criteria:
In scope:
Out of scope:
Requirements (with IDs):
Impact on existing system:
Compliance / data considerations:
Third-party involvement:
Risks:
Open questions:
```

### Pull Request

```
What changed:
Why:
Linked task / requirement IDs:
How to test:
Migrations / config changes:
Security / privacy impact:
Docs updated: yes / no
Traceability matrix updated: yes / no
```

### Exception Record

```
# Exception: <title>
Date:
Step skipped or shortened:
Reason:
Risk:
Mitigation:
Approved by:
Follow-up action, owner and due date:
Closed on:
```

### Incident Report

```
# Incident: <title>
Date / time detected:
Severity:
Incident lead:
Summary:
Timeline:
Impact (users, data, money, duration):
Root cause:
What worked / what did not:
Fix applied:
Follow-up actions (owner, due date):
Documents updated:
```

### Project Context

```
# Project Context: <project name>
Last updated:
Brief: What it is and why it exists
Users and stakeholders:
Glossary:
Business rules:
Constraints:
Stack summary (link to stack table):
Environments:
Integrations / third parties:
Legal, regulatory and compliance obligations:
Data classification and retention summary:
Known risks:
Key contacts and roles:
Links: requirements, architecture, ERD, API spec, runbooks, traceability matrix, living log
Tailoring (additions and overrides to the general rules, with reason and approver):
```

---

## 20. Setup checklist for this project

Fill these in so the document reflects your actual setup:

- [ ] Document owner and review date (section 3)
- [ ] Roles assigned (section 4)
- [ ] Intake location and prioritisation criteria (Phase 0)
- [ ] Stack table (Phase 4)
- [ ] Branching strategy and main-branch rules
- [ ] Code style guide and linter configuration
- [ ] Testing tools and minimum coverage expectations
- [ ] Environments and deployment method
- [ ] Backup, recovery targets and monitoring setup (section 13)
- [ ] Applicable legal and compliance obligations (section 14)
- [ ] Third-party register (section 15)
- [ ] Project Context file created (section 17)
- [ ] Living log created (section 18.3)
- [ ] `docs/` folder created with the structure in section 10.1, with a `README.md` in each folder
