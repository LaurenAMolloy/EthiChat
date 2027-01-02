# Current Feature

## Feature: Keyboard and screen reader fixes

**Status:** Done

### Goal

Fix the two keyboard problems found by the accessibility review, and four quick improvements on the same screens, before sign-in is built. The codes match `scan-findings.md`.

### Requirements

- [x] **A1:** on the start form, the field you are in has a clear outline, with and without an error, and in Chrome's high-contrast simulation
- [x] **A2:** after "Start review", focus moves to the first question, and the next Tab goes to its answers
- [x] **A2:** "Review another tool" and "Start a review" are checked too, and fixed if the keyboard loses its place
- [x] **P1:** the privacy note says what EthiChat keeps, including the role, and asks people not to enter anyone's name, including their own
- [x] **A4:** when a new red-line question appears, screen readers are given "Red line" along with the question
- [x] **A5:** the main heading on the results page includes "Review result" as well as the tool's name, and looks the same as now
- [x] **A8:** the start form says that all fields are required
- [x] Checked in Chrome by keyboard, at desktop and phone sizes
- [x] The accessibility reviewer scans the changed files again, and its findings are checked
- [x] The fixed findings are ticked in `scan-findings.md`

### Out of scope (later features)

- The other findings in `scan-findings.md`, such as the "Clear this review" button (P2)
- Changes to the questions, red lines or verdict rules

### Notes

- The second scan found that the fix for A2 crashed older versions of Safari. Fixed before it went live (A11 in `scan-findings.md`)
- `FocusOnNavigation` covers every page, including later ones. A page with a changing address, such as `/register/[id]`, may need it wrapped in `Suspense`, because it uses `usePathname`
- Findings need checking: `code-scanner` once missed two faint focus outlines, and the accessibility reviewer listed a real problem (A2) as only "needs checking"
- The `.env` rule in an agent is an instruction, not a block. A deny rule in the project's Claude settings would be stronger
- When a second form needs `FieldError`, move it out of the `review/` folder to somewhere shared
- Not tried yet: a real screen reader such as VoiceOver, and Safari
- Before sign-in: look at the 4 high-severity `npm audit` warnings. They come from Prisma's command-line tool. Don't run `npm audit fix --force`, because it changes Prisma to version 8
- Before sign-in: make the website wait for the migration. At the moment both start at the same time, which is safe only while no page uses the database
- When a page first uses the database, the build on GitHub may need a `DATABASE_URL`, because `prisma.ts` stops without one
- Still to check: the focus outlines in Windows high-contrast mode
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
