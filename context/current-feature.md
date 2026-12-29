# Current Feature

## Feature: GitHub Actions checks

**Status:** Working; the rule for `main` is still to be turned on

### Goal

GitHub runs lint, tests and build on every pull request into `main`, so mistakes are found before they are merged. This is the first part of Phase 2.

### Requirements

- [x] Workflow in `.github/workflows/ci.yml`, with a comment explaining each part
- [x] Uses the same main version of Node as the laptop, and can only read the code
- [x] A good change gets a green tick
- [x] A broken test gets a red cross
- [ ] `main` only takes changes that pass, if the GitHub plan allows it

### Out of scope (later features)

- Database and automatic deployment: the next parts of Phase 2

### Notes

- No new packages, passwords or school data are needed
- Tested in pull request #2 by breaking a test on purpose, then undoing it. Both commits stay in the history as evidence
- "Able to merge" on GitHub only means there are no conflicts; the result to look for is "Lint, test and build"

---

## Up next

1. Database: Neon and Prisma
2. Automatic deployment, with migrations

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme followed the same day.
- **2026-12-28:** Theme done: Fraunces and Inter, shadcn/ui with Base UI, EthiChat colours, background gradient and a "Coming soon" page. Some colour names changed to match shadcn/ui (see `project-overview.md`).
- **2026-12-28:** Start screen (static) done: header, footer, intro, form and leaves, plus a placeholder page at `/register`. Field outlines are darker than in the design, to meet WCAG AA contrast. "Start review" is not connected yet.
- **2026-12-29:** Question screen done: 17 questions one at a time, answer buttons, advice, progress bar, and the start form connected. The review is kept in `sessionStorage`. Starting a new review replaces the current one without a warning. Results are still a "coming soon" message.
- **2026-12-29:** Verdict rules done: `getVerdict` with 27 tests, using Vitest. `@types/node` moved from 20 to 26, because Vitest needs it.
- **2026-12-29:** Results screen done, which completes Phase 1: verdict banner, red lines not met, skipped questions, overview by value, every answer with advice, and printing. "Back to result" added to the question cards.
- **2026-12-29:** GitHub Actions checks working: lint, tests and build run on every pull request into `main`. Seen to pass, to fail on a broken test, and to pass again.
