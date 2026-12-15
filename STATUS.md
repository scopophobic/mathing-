# Project status — Mathing

Last verified: 2026-12-15 (on `main` after `9949643`)

## Snapshot

- **Stage:** Personal study-ready (`v0.2.0`); core app, 29 lessons, 90 reviewed questions, 10-week study plan, and both Supabase + browser-local persistence are operational. Public multi-user beta remains gated until full 110/900 content threshold.
- **Beta gate:** Locked for external invites until `110/110` mapped lessons are published and `>= 900` reviewed questions exist (`29/110` lessons and `90/900` questions ready; owner access via `BOOTSTRAP_ADMIN_EMAILS` or `NEXT_PUBLIC_DEMO_MODE=true` works immediately).

## Build and checks

- `npm run typecheck` — passing (`tsc --noEmit`)
- `npm test` — passing (4 test files, 14 tests in `engine.test.ts`, `answers.test.ts`, `study-plan.test.ts`, and `question-bank.test.ts`)
- `npm run content:validate` — passing (`110 mapped lessons, 29 published lessons, 90 reviewed questions`)
- `npm run build` — passing (`next build`, 15 routes)

## Implemented

- **Auth and access control:** Supabase Google OAuth (`/auth/google`, `/auth/callback`, `/logout`), invite-only gate (`/access-pending`), owner invite management (`/admin/invites`), and local `NEXT_PUBLIC_DEMO_MODE=true` bypass for UI preview.
- **Database and RLS:** Initial PostgreSQL migration (`supabase/migrations/202611150001_initial.sql`) with 10 tables and row-level security policies.
- **Curriculum map:** 110 micro-lessons mapped in `lib/content/curriculum.ts` across 4 tracks: Foundations (20), Probability & statistics (40), Linear algebra (30), Calculus & optimisation (20).
- **Learning engine and grading:** 15/30/45/60-minute session allocations, review interval schedule (`1, 3, 7, 14, 30, 60` days), retention rule (`isRetained`), and server-only grading for `numeric`, `choice`, `multi_select`, `ordering`, `expression` (`@cortex-js/compute-engine`), and `reflection`.
- **Study routes:** `/today`, `/plan` (10-week Feb 2027 exam roadmap), `/topics`, `/lesson/[id]` (KaTeX + MDX), `/memory`, `/onboarding`, `/diagnostic`, `/login`, `/access-pending`, and `/admin/invites`.
- **Scope and planning docs:** Product, system, content, roadmap, Feb 2027 exam study plan (`docs/FEB_2027_STUDY_PLAN.md`), release checklist, and mathematics scope research documented under `docs/`.

## Partial or pending

- **Content authoring:** `29/110` core lessons published across all 4 tracks and `90/900` reviewed questions authored (`choice`, `numeric`, `expression`, `ordering`, `multi_select`).
- **Recommendation and session wiring:** `getTodayPlan` prioritizes due reviews, open mistakes, `lesson_progress`, and active week from `studyPlanWeeks`; `/today` includes a countdown timer, topic switcher, mixed practice mode, KaTeX rendering, and Supabase or `localStorage` persistence.
- **Review and mastery updates:** `submitAttempt` advances `review_items` intervals via `nextReviewInterval`, updates `lesson_progress` via `isRetained`, and `/memory` supports completing reviews, repairing mistakes, and resolving doubts.
- **Diagnostic persistence:** `components/diagnostic.tsx` grades answers across 5 foundational areas, preserves "not assessed" for skips, and persists placement to Supabase (`saveDiagnostic`) or `localStorage`.
- **Production cutover:** Supabase project, Google OAuth, and Vercel deployment/verification are pending; legacy prototype artifacts (`dist/`, `.openai/hosting.json`) remain until cutover.

## Next priorities

1. Deploy to Vercel (`NEXT_PUBLIC_DEMO_MODE=true` for immediate single-browser office study, or configure Supabase + Google OAuth + `BOOTSTRAP_ADMIN_EMAILS` for cross-device sync).
2. Continue authoring remaining `81` lessons and `810` questions toward the `110` / `900` public beta threshold.
3. Pass `docs/RELEASE_CHECKLIST.md` in production and remove `dist/` and `.openai/hosting.json`.
