# Current Feature

## Feature: Project setup and theme

**Status:** In progress (setup done, theme next)

### Goal

A fresh Next.js 16 project that runs, with the EthiChat look in place, so every later screen starts from the right colours and fonts. No screens or saving yet.

### Requirements

- [x] Next.js 16 with TypeScript, App Router, `src/` folder, ESLint
- [x] Tailwind CSS v4 set up
- [ ] shadcn/ui set up
- [ ] Theme colours from `project-overview.md` as CSS variables in `globals.css`, wired into Tailwind and shadcn
- [ ] Fraunces (headings) and Inter (body) loaded with `next/font/google`
- [ ] Background gradient on the page
- [x] Remove the Next.js starter content, default styles, Geist fonts and starter SVGs
- [ ] Replace the Next.js starter page with a simple placeholder: the EthiChat logo text and "Coming soon"
- [x] `AI-DECLARATION.md` created with the first log entry
- [ ] `npm run lint` and `npm run build` pass

### Out of scope (later features)

- Start, question and results screens
- Database, Prisma, authentication

### Notes

- Design reference: `context/screenshots/` and https://claude.ai/artifact/4kosLBCVnH2joZg3GjG3Vz
- Explain each setup step to Lauren as you go.

---

## Up next

1. Start screen (static)
2. Question screen with local state
3. Verdict rules with tests
4. Results screen

---

## History

- **2026-12-28:** Project setup part of "Project setup and theme" done: clean Next.js 16 base with Tailwind, committed as `chore: project base` and pushed to `main`. Theme still to do.
