# Current Feature

## Feature: Start screen (static)

**Status:** Complete

### Goal

The "Start a review" page from the design, on desktop and mobile. You can type in the form, but nothing is saved yet.

### Requirements

- [x] Header: leaf logo and a "View the AI register" link
- [x] Footer: policy reference and AI credit
- [x] Placeholder page at `/register`, so the header link works
- [x] Intro: heading, text, value chips and red lines note, with the number of questions and red lines counted from `questions.json`
- [x] Form: tool name, what it will be used for, reviewed by (role), the "no student names" note and the "Start review" button
- [x] Leaf decoration, hidden from screen readers and clear of the text on small screens
- [x] Two columns from 1024px, stacked below that
- [x] Works with the keyboard
- [x] `npm run lint` and `npm run build` pass

### Out of scope (later features)

- "Start review" doing anything: it is connected when the question screen is built
- The real AI register
- Saving, database, sign-in

### Notes

- Design reference: `context/screenshots/1. Start a review@1x (1).png`

---

## Up next

1. Question screen with local state
2. Verdict rules with tests
3. Results screen

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme followed the same day.
- **2026-12-28:** Theme done: Fraunces and Inter, shadcn/ui with Base UI, EthiChat colours, background gradient and a "Coming soon" page. Some colour names changed to match shadcn/ui (see `project-overview.md`).
- **2026-12-28:** Start screen (static) done: header, footer, intro, form and leaves, plus a placeholder page at `/register`. Field outlines are darker than in the design, to meet WCAG AA contrast. "Start review" is not connected yet.
