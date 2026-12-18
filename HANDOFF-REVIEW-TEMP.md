# Temporary Project Handoff Review

Updated: 2026-12-18
Purpose: Current orientation note while WorkNass requirements and replacement design are prepared. The canonical project documents remain Draft.

## Repository and change boundary

- Repository branch: `feature/v2-dashboards`.
- The existing application is preserved as a prototype. The owner intends a replacement after analysis/design; no app implementation or database changes were made as part of this discovery-documentation update.
- Existing local worktree changes include client profile, contractor setup, CSS, `.vscode/`, and documentation. Do not revert unrelated work.
- Legacy notes, PDFs, SQL drafts, and screenshots remain read-only under `docs/99-Archives/Legacy-Source-Material/`.
- The owner confirmed the consolidated discovery rules on 2026-12-18. See `docs/00-Project-Context/living-log.md`, `docs/01-System-Analysis/requirements.md`, and `docs/01-System-Analysis/analysis-and-risks.md`.

## Confirmed product direction

- WorkNass; “We can do it, at the right price”; legal/domain availability still needs checking.
- Nationwide South Africa for home/property services and construction; English-only MVP.
- Signed-out users see minimal contractor cards only; signed-in clients search, inspect profiles, and submit requests.
- Requests match up to 3 contractors at a time, with 24-hour replacement batches and a 9-invitation cap. Client approval is required before exchanging phone numbers; the client hires one contractor in WorkNass.
- Job payments are direct between client and contractor. WorkNass uses an R150 success-triggered access fee collected by manual Paystack checkout and a separate manually renewed R150/month Featured Pro plan.
- Official WhatsApp Business API is the intended messaging channel; provider, setup, templates, and costs are deferred to system design. No in-app chat or email notifications.
- Disputed cancellations remain open until both parties agree; the contractor stays visible but cannot take another assignment. Admin does not arbitrate job outcomes.
- The owner said qualified legal/privacy review is not planned despite identity-document collection. This is recorded as a significant unresolved launch risk, not as evidence of compliance.

## Next moves

1. Draft a comprehensive national home/property-services category catalogue for owner review.
2. Research a reliable, licensed nationwide city/metro/suburb source and its maintenance process.
3. Review the Draft requirements and convert them into approved interaction flows, state models, architecture, access controls, and test design.
4. Keep WhatsApp API provider/setup/cost research for the design stage, as requested.
5. Before any database work, obtain explicit authorization for a read-only production schema/data inventory; verify data classification and prepare backup/rollback. No live schema/data inspection, writes, or migrations occurred during discovery.
6. Resolve or formally accept the age, launch-metric, retention, legal/privacy, and WorkNass name/domain gaps before public launch.
7. Begin replacement implementation only after requirements/design approval; preserve the current app until then.

## Existing baseline and incident

- The local source is Next.js 15 / React 19 / TypeScript with Supabase and an existing Paystack integration. Its old subscription/trial assumptions do not implement the approved new fee model by definition.
- The checked-in SQL baseline lacks columns used by source and contains no RLS policies; deployed schema may differ.
- Supabase services were paused during reported login/authentication failures. The owner reactivated them and confirmed login/authentication and the documents page work. An authenticated local page check also succeeded after reactivation; no code fix was needed. Vercel was not inspected. See `docs/06-Release-and-Operations/supabase-service-availability-incident-2026-12-18.md`.
- Earlier local checks: `pnpm exec tsc --noEmit` passed. `pnpm build` compiled/generated routes but the existing lint step reported invalid ESLint options. A local authenticated `/dashboard/contractor/documents` check returned HTTP 200 after Supabase reactivation. These validate the prior local baseline only, not the replacement requirements.

No tests or builds were run for this documentation-only update.
