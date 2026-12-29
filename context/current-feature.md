# Current Feature

## Feature: Automatic deployment

**Status:** Done (one check to repeat, see Requirements)

### Goal

When a pull request is merged into `main`, the website updates itself and any new migrations run on the `production` database. This completes Phase 2.

### Requirements

- [x] `.github/workflows/migrate.yml` runs migrations after a merge into `main`
- [x] `vercel.json` sets the server region to Frankfurt, and `package.json` sets Node 26
- [x] Production connection string saved in GitHub, for `main` only
- [ ] `production` has the three tables and no example data (the migration succeeded, but Neon's Tables page showed an error, so nobody has looked at the tables yet)
- [x] Website live on Vercel at https://ethichat.vercel.app, and checked on a laptop and a phone
- [x] A small change merged into `main` appears online by itself (the register page sentence, 29 December)

### Out of scope (later features)

- A database password in Vercel: not needed until a page uses the database

### Notes

- Prisma advises against running migrations inside Vercel's build, so GitHub Actions does it
- Before sign-in (Phase 4), make the website wait for the migration. At the moment both start at the same time, which is safe only while no page uses the database
- Vercel's Web Analytics and Speed Insights stay off, to match the GDPR rules

---

## Up next

1. Claude Code setup (Phase 3)
2. Sign-in (Phase 4)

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
- **2026-12-29:** Two small improvements after testing the live site: "Start review" shows a leaf and "Getting ready…" until the page's JavaScript has loaded (`useHydrated`), and the results end with "Review another tool". The next review still replaces the current one, so a note suggests printing first.
- **2026-12-29:** Automatic deployment done, which completes Phase 2. The website is live at https://ethichat.vercel.app and updates itself after a merge into `main`, and GitHub Actions runs new migrations on `production`. Still to look at: the `production` tables, once Neon's Tables page loads.
