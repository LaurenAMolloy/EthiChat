# Current Feature

## Feature: /cleanup skill

**Status:** Done

### Goal

One command that looks through the whole project for things to tidy, and fixes only what Lauren chooses. It is adapted from the skill used on her Udemy course.

### Requirements

- [x] `.claude/skills/cleanup/SKILL.md` exists, and only runs when Lauren types `/cleanup`
- [x] `/cleanup` or `/cleanup check` gives a numbered report and changes nothing
- [x] `/cleanup run` (or `fix`) gives the same report, asks which numbers to fix, waits, then fixes only those
- [x] Checks the code for leftover `console.log`, unused imports, old TODO comments, unused files, and `@ts-ignore` comments that may no longer be needed
- [x] Checks that the history in this file runs from oldest to newest, and that the files in `context/` match the real project
- [x] Checks that `.env.example` lists every variable name the code uses, without opening any other `.env` file
- [ ] Asks before deleting any file, and runs lint, tests and build after any fix (the checks ran each time; the rule about asking was made clearer after an empty folder was deleted without a separate question, and the new version has not been tried)
- [x] `check` and `run` both tried on EthiChat

### Out of scope (later features)

- Fixing what `/cleanup` finds, apart from what is needed to try `run`
- The `/research` and `/list-components` skills
- Subagents for accessibility and privacy reviews
- Neon's MCP server, on the development branch only

### Notes

- Different from the course version: it compared `.env` with `.env.production`. EthiChat's rules say AI tools never read those files, so this compares the code with `.env.example` instead. It can't tell whether a variable is missing from Vercel or GitHub: Lauren checks that herself
- `/feature load` and `/feature start` were tried for the first time on this feature, and both worked
- Still to check: that `/feature` and `/cleanup` appear in the menu, that `/cleanup` runs its searches without asking after its permissions were narrowed, and that it offers a `chore/cleanup` branch on `main`
- From automatic deployment: before sign-in (Phase 4), make the website wait for the migration. At the moment both start at the same time, which is safe only while no page uses the database
- Vercel's Web Analytics and Speed Insights stay off, to match the GDPR rules

---

## Up next

1. The `/research` and `/list-components` skills (Phase 3)
2. Subagents for accessibility and privacy reviews (Phase 3)
3. Neon MCP server, development branch only (Phase 3)
4. Sign-in (Phase 4)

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
- **2026-12-29:** Automatic deployment done, which completes Phase 2. The website is live at https://ethichat.vercel.app and updates itself after a merge into `main`, and GitHub Actions runs new migrations on `production`. The `production` tables are there and empty.
- **2026-12-29:** `/finish-feature` skill written, the first piece of Phase 3. Its steps were followed by hand to finish this feature, because the command did not load in the session that made it. Still to do: type the command in a new session and check that it runs.
- **2026-12-29:** `/feature` skill done, replacing `/finish-feature`: load, start, review, explain and complete, adapted from a skill on Lauren's Udemy course. `review` found that `load` could edit an out-of-date file, so it now gets the latest `main` first. Still to do: check that it appears in the menu, and try `load` and `start` on the next feature.
- **2026-12-29:** `/cleanup` skill done, adapted from a skill on Lauren's Udemy course: `check` reports, and `run` fixes only what Lauren chooses. It compares the code with `.env.example`, because AI tools never read the other `.env` files. Trying it out corrected the project overview (database, sign-in roles, folders), the coding standards and the screenshot names.
