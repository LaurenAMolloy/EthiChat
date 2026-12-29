# Current Feature

## Feature: Verdict rules

**Status:** Complete

### Goal

A tested function that turns a review's answers into a verdict. No results screen yet.

### Requirements

- [x] Vitest installed, run with `npm test`
- [x] `getVerdict` in `src/lib/verdict.ts` follows the rules in `project-spec.md`, in order
- [x] Tests for every rule and its edges, using the real questions
- [x] A red line never stops the panel moving on to the next questions
- [x] `npm run lint`, `npm test` and `npm run build` pass

### Out of scope (later features)

- Showing the verdict: that is the results screen

---

## Up next

1. Results screen
2. GitHub Actions checks
3. Database: Neon and Prisma

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme followed the same day.
- **2026-12-28:** Theme done: Fraunces and Inter, shadcn/ui with Base UI, EthiChat colours, background gradient and a "Coming soon" page. Some colour names changed to match shadcn/ui (see `project-overview.md`).
- **2026-12-28:** Start screen (static) done: header, footer, intro, form and leaves, plus a placeholder page at `/register`. Field outlines are darker than in the design, to meet WCAG AA contrast. "Start review" is not connected yet.
- **2026-12-29:** Question screen done: 17 questions one at a time, answer buttons, advice, progress bar, and the start form connected. The review is kept in `sessionStorage`. Starting a new review replaces the current one without a warning. Results are still a "coming soon" message.
- **2026-12-29:** Verdict rules done: `getVerdict` with 27 tests, using Vitest. `@types/node` moved from 20 to 26, because Vitest needs it.
