# Current Feature

## Feature: Question screen

**Status:** Complete

### Goal

Fill in the start form, then answer the 17 questions one at a time. No verdict yet.

### Requirements

- [x] `/review` shows one question at a time, with its value name, a "Red line" tag, and Back and Next buttons
- [x] A question can be skipped and come back to
- [x] "Results coming soon" message after the last question
- [x] Yes, No and Not sure as radio buttons, in the theme's answer colours
- [x] Advice opens by itself on No or Not sure; "Why does this matter?" opens it at any time
- [x] Progress bar with "Question 2 of 17 · 1 answered" and the group names
- [x] All three start form fields are required, and "Start review" opens `/review`
- [x] Tool name shown at the top of the question screen
- [x] Answers and tool details kept in `sessionStorage`, so a refresh doesn't lose them
- [x] Works with the keyboard and on a phone
- [x] `npm run lint` and `npm run build` pass

### Out of scope (later features)

- Verdict rules and the results screen
- Saving to a database

### Notes

- Design reference: `context/screenshots/2. Question@1x.png`
- `sessionStorage` stays in the browser tab. Nothing is sent to a server.

---

## Up next

1. Verdict rules with tests
2. Results screen
3. GitHub Actions checks
4. Database: Neon and Prisma

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme followed the same day.
- **2026-12-28:** Theme done: Fraunces and Inter, shadcn/ui with Base UI, EthiChat colours, background gradient and a "Coming soon" page. Some colour names changed to match shadcn/ui (see `project-overview.md`).
- **2026-12-28:** Start screen (static) done: header, footer, intro, form and leaves, plus a placeholder page at `/register`. Field outlines are darker than in the design, to meet WCAG AA contrast. "Start review" is not connected yet.
- **2026-12-29:** Question screen done: 17 questions one at a time, answer buttons, advice, progress bar, and the start form connected. The review is kept in `sessionStorage`. Starting a new review replaces the current one without a warning. Results are still a "coming soon" message.
