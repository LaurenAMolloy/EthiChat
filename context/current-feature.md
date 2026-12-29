# Current Feature

## Feature: Database with Neon and Prisma

**Status:** Complete

### Goal

EthiChat has a working database with its first tables and one made-up example. No page reads or writes it yet, because saving comes after sign-in.

### Requirements

- [x] Prisma 7 installed, with three tables in `prisma/schema.prisma`: School, Review and RegisterEntry
- [x] `src/lib/prisma.ts` for connecting the app, and `.env.example` with blank values
- [x] Neon project in an EU region, with a `development` branch
- [x] First migration run on `development`, after Lauren approves the SQL
- [x] Example review and register entry added and read back
- [x] GitHub's checks pass without a database password

### Out of scope (later features)

- Sign-in tables: Phase 4. Question sets and policy documents: Phase 6
- The `production` branch stays empty until automatic deployment

### Notes

- Tables are added only when a feature needs them, so there are fewer than in `project-spec.md`
- Prisma stays on version 7, because its matching parts are not all on 8 yet
- `npm install` also runs `prisma generate`, which writes the database code in `src/generated/`. After changing the schema, run `npx prisma generate`
- `npx prisma db seed` adds the made-up example. It is safe to run again, but only on `development`

---

## Up next

1. Automatic deployment, with migrations
2. Claude Code setup (Phase 3)

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme followed the same day.
- **2026-12-28:** Theme done: Fraunces and Inter, shadcn/ui with Base UI, EthiChat colours, background gradient and a "Coming soon" page. Some colour names changed to match shadcn/ui (see `project-overview.md`).
- **2026-12-28:** Start screen (static) done: header, footer, intro, form and leaves, plus a placeholder page at `/register`. Field outlines are darker than in the design, to meet WCAG AA contrast. "Start review" is not connected yet.
- **2026-12-29:** Question screen done: 17 questions one at a time, answer buttons, advice, progress bar, and the start form connected. The review is kept in `sessionStorage`. Starting a new review replaces the current one without a warning. Results are still a "coming soon" message.
- **2026-12-29:** Verdict rules done: `getVerdict` with 27 tests, using Vitest. `@types/node` moved from 20 to 26, because Vitest needs it.
- **2026-12-29:** Results screen done, which completes Phase 1: verdict banner, red lines not met, skipped questions, overview by value, every answer with advice, and printing. "Back to result" added to the question cards.
- **2026-12-29:** GitHub Actions checks working: lint, tests and build run on every pull request into `main`. Seen to pass, to fail on a broken test, and to pass again.
- **2026-12-29:** `Protect Main` rule turned on in GitHub: changes to `main` need a pull request and passing checks.
- **2026-12-29:** Database done: Neon in Frankfurt, Prisma 7, the first migration (School, Review, RegisterEntry) and a made-up example, on the `development` branch only. No page uses it yet. The NextAuth tables come with sign-in, in Phase 4.
