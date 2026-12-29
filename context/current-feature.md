# Current Feature

## Feature: Results screen

**Status:** Complete

### Goal

After question 17, the panel sees the verdict and every answer, and can print it. This completes Phase 1.

### Requirements

- [x] Verdict banner with the tool name, purpose, reviewer and date, in the verdict's colour
- [x] Overview by value: how many questions are met for each human value and the governance check
- [x] "Red lines not met" box, shown only if there are any
- [x] "Review incomplete" lists the unanswered questions, with a link to each
- [x] Every question and answer grouped by value, with advice under each concern
- [x] "Change answers" and "Print result" buttons
- [x] Print styles: no buttons or background artwork, sensible page breaks
- [x] Works with the keyboard and on a phone, for all four verdicts
- [x] `npm run lint`, `npm test` and `npm run build` pass

### Out of scope (later features)

- "Save to register": Phase 5, once there is a database and sign-in

### Notes

- Design reference: `context/screenshots/3. Result@1x.png`
- Question 16's advice now says "Record their roles in the register", not names, to match the GDPR rules in `project-spec.md`

---

## Up next

1. GitHub Actions checks
2. Database: Neon and Prisma

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme followed the same day.
- **2026-12-28:** Theme done: Fraunces and Inter, shadcn/ui with Base UI, EthiChat colours, background gradient and a "Coming soon" page. Some colour names changed to match shadcn/ui (see `project-overview.md`).
- **2026-12-28:** Start screen (static) done: header, footer, intro, form and leaves, plus a placeholder page at `/register`. Field outlines are darker than in the design, to meet WCAG AA contrast. "Start review" is not connected yet.
- **2026-12-29:** Question screen done: 17 questions one at a time, answer buttons, advice, progress bar, and the start form connected. The review is kept in `sessionStorage`. Starting a new review replaces the current one without a warning. Results are still a "coming soon" message.
- **2026-12-29:** Verdict rules done: `getVerdict` with 27 tests, using Vitest. `@types/node` moved from 20 to 26, because Vitest needs it.
- **2026-12-29:** Results screen done, which completes Phase 1: verdict banner, red lines not met, skipped questions, overview by value, every answer with advice, and printing. "Back to result" added to the question cards.
