# Project status — Mathing

Last verified: 2026-12-06 (on `main` at commit `cf8e9b0`)

## Snapshot

- **Stage:** Pre-beta foundation (`v0.2.0`); core app architecture and rules exist, content library and live deployment are in progress.
- **Beta gate:** Locked until `110/110` mapped lessons are published and `>= 900` reviewed questions exist (`1/110` lessons and `4/900` questions currently ready).

## Build and checks

- `npm run typecheck` — passing (`tsc --noEmit`)
- `npm test` — passing (3 test files, 11 tests in `lib/learning/engine.test.ts`, `lib/learning/answers.test.ts`, and `lib/content/study-plan.test.ts`)
- `npm run content:validate` — passing (`110 mapped lessons, 1 published lessons, 4 reviewed questions`)
- `npm run build` — passing (`next build`, 15 routes)

## Implemented

- **Auth and access control:** Supabase Google OAuth (`/auth/google`, `/auth/callback`, `/logout`), invite-only gate (`/access-pending`), owner invite management (`/admin/invites`), and local `NEXT_PUBLIC_DEMO_MODE=true` bypass for UI preview.
- **Database and RLS:** Initial PostgreSQL migration (`supabase/migrations/202611150001_initial.sql`) with 10 tables and row-level security policies.
- **Curriculum map:** 110 micro-lessons mapped in `lib/content/curriculum.ts` across 4 tracks: Foundations (20), Probability & statistics (40), Linear algebra (30), Calculus & optimisation (20).
- **Learning engine and grading:** 15/30/45/60-minute session allocations, review interval schedule (`1, 3, 7, 14, 30, 60` days), retention rule (`isRetained`), and server-only grading for `numeric`, `choice`, `multi_select`, `ordering`, `expression` (`@cortex-js/compute-engine`), and `reflection`.
- **Study routes:** `/today`, `/plan` (10-week Feb 2027 exam roadmap), `/topics`, `/lesson/[id]` (KaTeX + MDX), `/memory`, `/onboarding`, `/diagnostic`, `/login`, `/access-pending`, and `/admin/invites`.
- **Scope and planning docs:** Product, system, content, roadmap, Feb 2027 exam study plan (`docs/FEB_2027_STUDY_PLAN.md`), release checklist, and mathematics scope research documented under `docs/`.

## Partial or pending

- **Content authoring (main blocker):** Only `content/lessons/conditional-probability.mdx` (`1/110`) and 4 questions in `lib/content/question-bank.ts` (`4/900`) exist.
- **Recommendation and session wiring:** `getTodayPlan` (`lib/learning/today.ts`) reads due reviews and unresolved mistakes from Supabase, then appends hardcoded `conditional-probability` / `conditional-die-even` candidates instead of dynamic prerequisite progression; `/today` budget toggles do not persist `study_sessions` yet.
- **Review and mastery updates:** `submitAttempt` saves attempts, creates `mistakes`, and schedules 1-day `review_items`, but does not yet advance existing review intervals or recompute `lesson_progress` retention states.
- **Diagnostic persistence:** `components/diagnostic.tsx` runs a 5-item client-side flow without saving placement to `enrollments` or implementing the 3-stage adaptive diagnostic in `docs/MATHEMATICS_SCOPE_RESEARCH.md`.
- **Minor UI copy drift:** `app/(study)/topics/page.tsx` describes "Eighty-five small lessons" while `curriculum.ts` defines 110.
- **Production cutover:** Supabase project, Google OAuth, and Vercel deployment/verification are pending; legacy prototype artifacts (`dist/`, `.openai/hosting.json`) remain until cutover.

## Next priorities

1. Author and validate Sprint 1 lessons and questions (`content/lessons/`, `lib/content/question-bank.ts`) toward the `110` lesson / `900+` question beta threshold.
2. Wire `getTodayPlan`, `study_sessions`, review-interval advancement, `lesson_progress` mastery updates, and persistent diagnostic placement.
3. Configure Supabase + Google OAuth + Vercel preview/production, pass `docs/RELEASE_CHECKLIST.md`, and remove `dist/` and `.openai/hosting.json`.
