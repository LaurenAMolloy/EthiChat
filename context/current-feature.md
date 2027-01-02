# Current Feature

## Feature: Get ready for sign-in

**Status:** Done, with checks to do at the merge

### Goal

Close the four safety gaps noted in earlier features before sign-in is built, so that staff accounts go onto a website that updates safely and is better protected. The codes match `scan-findings.md`.

### Requirements

**Migration order**

- [ ] A new version of the website goes live only after its migrations have finished on `production`. *Set up in Vercel. Can only be seen working at a merge*
- [ ] If a migration fails, the new version doesn't go live, and the old one keeps working. *Not tested, because it would mean breaking the real database. Vercel's guide implies it*
- [x] Preview versions of the website, made from pull requests, never change the `production` database

**Security headers (S3)**

- [x] Every page tells browsers not to show EthiChat inside another website (frame protection), not to guess file types (`nosniff`), and to share less about the page someone came from (referrer policy)
- [x] The start, questions, results and register pages still work in Chrome, with no new errors in the console

**Pinned GitHub Actions (S4)**

- [x] Every action in `ci.yml` and `migrate.yml` is pinned to an exact commit, with its version in a comment
- [ ] The checks pass on the pull request. *Can only be seen once it is open*

**Prisma warnings**

- [x] Each `npm audit` warning is looked at, with a plain note of whether it affects EthiChat and why
- [x] A safe fix is made if there is one. If not, the reason for waiting is written down
- [x] Prisma stays on version 7

**Records**

- [x] S3 and S4 are ticked in `scan-findings.md`

### Out of scope (later features)

- Sign-in itself, and its database tables
- Moving to Prisma 8
- A full Content Security Policy (rules for which scripts can run), which needs its own testing
- The other findings in `scan-findings.md`

### Notes

- The way chosen for the migration order: Vercel's Deployment Checks wait for the "Run migrations" job on GitHub. The database password stays only in GitHub. Lauren added the check in Vercel on 2 January 2027 (Settings, Build and Deployment), and auto-assign for the production domain is on
- Vercel has no database settings yet, so previews can't reach any database. When a page first uses the database, add `DATABASE_URL` to Vercel, with the `production` address for Production only
- To check at the merge: that Vercel waits for "Run migrations", that `ethichat.vercel.app` is held back too, and that the live site sends the security headers
- While a migration runs, and for a moment after, the old website uses the new tables. So a migration should add things first, and remove or rename them only in a later release
- If a migration fails, fix it with a new pull request. Don't use "Force Promote" in Vercel, because it skips the check
- The 4 `npm audit` warnings on 2 January 2027 were two flaws, each counted again for the Prisma packages that use them. `npm audit` now finds none. Neither looked likely to affect EthiChat:
  - `effect` (a specially written text can freeze the program): only affects programs that check text from strangers with one particular feature. In EthiChat, only Prisma's command-line tool uses it, to read our own settings
  - `mysql2` (a way to slip commands into a database): only affects MySQL databases with an unusual setting. EthiChat uses PostgreSQL
- The fix is `overrides` in `package.json`, which makes npm use the patched versions (`effect` 3.22.6 and `mysql2` 3.25.0) while Prisma stays on 7.10.1. Prisma didn't choose these exact versions, so when Prisma is updated, try removing the overrides and run `npm audit` again. Still don't run `npm audit fix --force`, because it changes Prisma to version 8
- When a page first uses the database, the build on GitHub may need a `DATABASE_URL`, because `prisma.ts` stops without one
- `FocusOnNavigation` covers every page, including later ones. A page with a changing address, such as `/register/[id]`, may need it wrapped in `Suspense`, because it uses `usePathname`
- When a second form needs `FieldError`, move it out of the `review/` folder to somewhere shared
- Findings from the agents need checking: `code-scanner` once missed two faint focus outlines, and the accessibility reviewer listed a real problem (A2) as only "needs checking"
- The `.env` rule in an agent is an instruction, not a block. A deny rule in the project's Claude settings would be stronger
- Not tried yet: a real screen reader such as VoiceOver, Safari, and the focus outlines in Windows high-contrast mode
- Still to check from `/cleanup`: that `/feature` and `/cleanup` appear in the menu, that `/cleanup` runs its searches without asking after its permissions were narrowed, that it offers a `chore/cleanup` branch on `main`, and that it asks before deleting any file
- Vercel's Web Analytics and Speed Insights stay off, to match the GDPR rules

---

## Up next

1. The `/research` and `/list-components` skills (Phase 3)
2. Neon MCP server, development branch only (Phase 3)
3. Sign-in (Phase 4)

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
- **2026-12-29:** Accessibility fixes done, after a code scan of `src/components`: full-strength focus outlines on buttons and links, and touch targets of at least 44px for the advice button, "Still to answer" links and logo. Measured in Chrome. Still to do: check the outlines in Windows high-contrast mode.
- **2026-12-29:** `code-scanner` agent done, the first subagent of Phase 3. It reads the code and reports problems, but can't edit files. A scan of `src/components` with its instructions led to the accessibility fixes above, and both scans led to five more fixes, including that a review with no questions is now "Review incomplete". Still to do: try it on the whole project.
- **2026-12-29:** First `code-scanner` scan of the whole project, and its three warnings fixed: the start form is empty after "Review another tool", a damaged saved review shows "No review in progress" instead of crashing (`parseReview`, with tests), and the "View the AI register" link is 44px high. Checked in Chrome. The 11 smaller suggestions are not done.
- **2027-01-02:** Form validation with Zod done, the first step of Phase 4. The "Start a review" form checks its three fields with `startReviewSchema` (14 tests), shows each error under its field and moves to the first problem. Checked in Chrome, including by keyboard. Also fixed: a long web link no longer makes the page too wide on a phone. Still to do: try it with a real screen reader and in Safari.
- **2027-01-02:** `accessibility-reviewer` and `privacy-reviewer` agents done (Phase 3). They read the code and report problems, but can't edit files. Each set of instructions found all nine problems planted in a made-up file. The first scans of the real project found nothing critical, and no student data, secrets or tracking. Still to do: fix the two keyboard problems they led to (A1 and A2 in `scan-findings.md`) before sign-in.
- **2027-01-02:** Keyboard and screen reader fixes done, from the accessibility and privacy reviews. The field you are in has a clear outline, focus moves to the main heading on every page change (`FocusOnNavigation`), and screen readers are given "Red line" and "Review result". The privacy note now covers anyone's name and says the role is kept. A second scan found that one fix crashed older versions of Safari, and it was corrected before going live. Checked in Chrome by keyboard. Still to do: try it with a real screen reader and an older Apple device.
- **2027-01-02:** "Get ready for sign-in" done: three security headers on every page, GitHub Actions pinned to exact commits, and patched versions of two packages Prisma uses, so `npm audit` finds nothing. Vercel is set to hold back a new version until "Run migrations" passes on GitHub. Checked in Chrome. Still to do: watch the new order work at the merge, and check the headers on the live site.
