# Code Scan Findings

What Claude Code's agents have found in EthiChat. Tick each one off when it is fixed, or note why it was left.

- [Whole-project code scan](#whole-project-code-scan-29-december-2026), 29 December 2026
- [Accessibility review](#accessibility-review-2-january-2027), 2 January 2027
- [Privacy review](#privacy-review-2-january-2027), 2 January 2027

---

# Whole-project code scan, 29 December 2026

The full list from the first `code-scanner` scan of the whole project.

The agent found these by reading the code. The three warnings were then checked and fixed. **The suggestions have not been checked**, so confirm each one before changing anything. Line numbers are from the day of the scan and may have moved.

**Result:** 0 critical, 3 warnings, 11 suggestions.

## Warnings (all fixed)

- [x] **W1. The start form kept the last tool's details for the next review.** `src/components/review/StartReviewForm.tsx`. Fixed with `form.reset()` after saving.
- [x] **W2. A damaged saved review crashed `/review`.** `src/hooks/useReview.ts`. Fixed with `parseReview` in `src/lib/review.ts`, with tests. The scan also suggested an optional `src/app/review/error.tsx`, which has not been added.
- [x] **W3. The "View the AI register" link was 40px high, below the 44px rule.** `src/app/page.tsx`. Fixed.

## Suggestions

### Useful soon

- [ ] **S1. `safe_answer` can be any text.** `src/types/question.ts`, line 6. A typo such as "Yes" in `questions.json` would quietly turn good answers into concerns. Fix: add a test that every `safe_answer` is "yes". The questions don't change.
- [ ] **S2. The example-data script could run on the production database.** `prisma/seed.ts`, lines 24-73. Only a comment says it is for development. Fix: make it stop unless it is clearly allowed to run, for example with an opt-in variable.
- [ ] **S9. `/review` is blank for a moment while it loads.** `src/components/review/ReviewFlow.tsx`, lines 28-33. Fix: show a short "Getting ready…" message, as the start form does.
- [ ] **S10. The README is thin and has a wording slip.** `README.md`, line 2: "help learning K-12 learning communities", with double spaces. Fix: correct it, and add the commands and the `.env.local` step.

### Before later phases

- [x] **S3. No security headers (before sign-in, Phase 4).** `next.config.ts`. No frame protection, `nosniff` or referrer policy. Low risk while nothing is sent to a server. Fix: add `headers()`. **Fixed on 2 January 2027:** every page sends all three. Checked in Chrome, which refused to show EthiChat inside another page.
- [x] **S4. GitHub Actions use version tags that can be moved (before sign-in, Phase 4).** `.github/workflows/migrate.yml`, lines 30 and 33; `.github/workflows/ci.yml`, lines 26 and 30. The migration job can use the production database password. Fix: pin each action to an exact commit. **Fixed on 2 January 2027:** `checkout` is pinned to v7.0.1 and `setup-node` to v7.2.0. They no longer update themselves, so check for new versions now and then.
- [ ] **S11. A register entry and its review could belong to different schools (when saving is built, Phase 5).** `prisma/schema.prisma`, lines 76-81. Fix: check this in the Server Action. Ask Lauren before any schema change.

### Tidying, no rush

- [ ] **S5. `tw-animate-css` looks unused.** `src/app/globals.css`, line 2; `package.json`, line 24. Fix: remove it, but ask Lauren first, because shadcn components added later may need it.
- [ ] **S6. `shadcn` is listed as a runtime dependency.** `package.json`, line 23. It is only needed to build the app. Fix: move it to `devDependencies`, then check the build.
- [ ] **S7. Some text is tied to the current questions.** `src/components/review/Intro.tsx`, lines 8 and 25: "five human values" is typed by hand and "Governance check" is matched by name. `src/components/review/ProgressBar.tsx`, lines 5-12: short names depend on the full group titles. Fix: count the values, and keep group names in `src/lib/groups.ts`.
- [ ] **S8. The same button styling appears four times.** `src/components/review/QuestionCard.tsx`, lines 85 and 98; `src/components/results/ResultsScreen.tsx`, lines 85 and 101. Fix: add one button variant.

## Nothing found

The agent reported no problems with:

- Exposed secrets or API keys (`.env` files were not opened, apart from `.env.example`)
- SQL injection or cross-site scripting (XSS)
- Slow repeated database queries, large imports or unoptimised images
- Very large files, or components doing too much
- Leftover `console.log`, TODO comments, `any` or `@ts-ignore`
- Unused variables or imports, unexplained numbers, file structure and naming

It could not run lint, tests, the build or the app.

---

# Accessibility review, 2 January 2027

The first `accessibility-reviewer` scan of `src/app` and `src/components`. Each finding says how far it has been checked. Line numbers are from the day of the scan and may have moved.

**Agent's result:** 0 critical, 2 warnings, 7 suggestions, 5 to check. A2 was first listed as "needs checking", and turned out to be a real problem.

## Fix first

- [x] **A1. A field with an error looks the same whether or not you are in it.** `src/components/ui/input.tsx`, line 11; `src/components/ui/textarea.tsx`, line 9. The red error style replaces the focus style, so only the text cursor shows where you are. Affects people using a keyboard. Fix: add a real focus outline to `fieldStyles` in `StartReviewForm.tsx`. *Confirmed in Chrome.* **Fixed on 2 January 2027:** `fieldStyles` now has a purple outline outside the border.
- [x] **A2. The keyboard loses its place after "Start review".** `src/components/review/StartReviewForm.tsx`, line 68. The questions page opens with nothing focused, so the next Tab goes to the logo. Affects people using a keyboard or screen reader. Fix: move focus to the first question. Check "Review another tool" and "Start a review" too. *Confirmed in Chrome for "Start review" only.* **Fixed on 2 January 2027:** `FocusOnNavigation` moves focus to the main heading on every page change.

## Suggestions

- [x] **A3. Focus on a field is faint in Windows high-contrast mode.** Same lines as A1. Only the thin border changes colour. The agent called this a warning, because it expected no change at all. The fix for A1 solves it too. *Checked in Chrome's simulation, not in Windows.* **Fixed on 2 January 2027:** The outline from A1 shows in Chrome's high-contrast simulation. Not tried in Windows.
- [x] **A4. "Red line" isn't read out when a new question appears.** `src/components/review/QuestionCard.tsx`, lines 50-68. The tags come before the heading that gets focus. Fix: link them to the heading with `aria-describedby`. *Confirmed in the code.* **Fixed on 2 January 2027:** The tags are linked to the heading with `aria-describedby`.
- [x] **A5. The results page only announces the tool's name.** `src/components/results/ResultsScreen.tsx`, lines 53-62. Fix: put "Review result" inside the `<h1>`. *Confirmed in the code.* **Fixed on 2 January 2027:** Both lines are now inside the `<h1>`.
- [ ] **A6. The browser tab still says "Review questions" on the results.** `src/app/review/page.tsx`, line 5. It may also become the name of a saved PDF. Fix: change the title while the results show. *Confirmed in the code.*
- [ ] **A7. The advice opens above its button.** `src/components/review/AdviceBox.tsx`, lines 16-37. It is announced, but comes before the button in reading order. Fix: put the button first. *Confirmed in the code.*
- [x] **A8. The form doesn't say that every field is required.** `src/components/review/StartReviewForm.tsx`, line 106. Screen readers are told, but nothing shows on the page. Fix: add "All fields are required." *Confirmed in the code.* **Fixed on 2 January 2027:** The form says "All fields are required."
- [ ] **A9. A second failed save may not be read out.** `src/components/review/ReviewFlow.tsx`, line 43; `src/components/review/StartReviewForm.tsx`, lines 42-63. The message stays the same, so a screen reader may say nothing. Fix: clear the message before trying again. *Not checked.*
- [ ] **A10. The page language could be British English.** `src/app/layout.tsx`, line 25. Fix: `lang="en-GB"`. *Confirmed in the code.*

## Second scan, after the fixes

The reviewer read the changed files again on 2 January 2027. It agreed that A1, A2, A3, A4, A5 and A8 were fixed, and found one new problem.

- [x] **A11. The fix for A2 crashed the app in Safari 16.4 to 17.3.** `src/components/layout/FocusOnNavigation.tsx`. It used `checkVisibility()`, which older versions of Safari don't have. *Confirmed by removing that feature in Chrome.* **Fixed on 2 January 2027, before it went live:** it now uses `getClientRects()`, which every browser has. Not tried on an older Apple device.

## Still to check by hand

- [ ] The page heading isn't read twice, or cut off, after moving to another page. Next.js may announce the page as well
- [ ] The "couldn't save" message never hides the focused control at 200% and 400% zoom (`ReviewFlow.tsx`, line 49)
- [ ] Buttons and answers fit on a 320px screen with text at 200% (`button.tsx`, line 6; `AnswerButtons.tsx`, line 41)
- [ ] The progress bar in high-contrast mode (`ProgressBar.tsx`, lines 36-41)
- [ ] Lists are read as lists by VoiceOver in Safari (`AnswersByValue.tsx`, line 21; `ValueOverview.tsx`, line 28; `Intro.tsx`, line 28)
- [ ] A real screen reader, contrast over the gradient and leaves, and whether a saved PDF can be read by a screen reader

---

# Privacy review, 2 January 2027

The first `privacy-reviewer` scan of the app code, database files, GitHub workflows, settings and `.env.example`. It checks EthiChat's own rules, and doesn't give legal advice.

**Agent's result:** 0 critical, 0 warnings, 2 suggestions, 2 to check. It found no student data, secrets or tracking.

## Suggestions

- [x] **P1. The privacy note isn't quite accurate.** `src/components/review/StartReviewForm.tsx`, lines 148-149. It says EthiChat only records information about the tool, but the role is kept too. It also doesn't ask staff to leave out their own name. Fix: reword it. *Confirmed in the code.* **Fixed on 2 January 2027:** The note now covers anyone's name, and says the role is kept.
- [ ] **P2. A finished review stays in the browser tab.** `src/hooks/useReview.ts`, lines 7 and 22; `src/components/results/ResultsScreen.tsx`, lines 96-108. It stays until the tab is closed or a new review starts, so the next person at a shared computer could open it. Fix: add a "Clear this review" button. *Confirmed in the code.*

## Needs checking

- [ ] **P3. The browser may suggest what was typed before.** `src/components/review/StartReviewForm.tsx`, lines 87-98. Check in Chrome, Edge and Safari. Fix, if it does: add `autoComplete: "off"`. *Not checked.*
- [x] **P4. The `cn` package has an unfamiliar name.** `package.json`, line 18. No problem found: its details point to shadcn's own GitHub project, it joins class names, and a search of its code found nothing that sends data.

## What the app holds now

| Data | Where it is kept | Who can see it |
|---|---|---|
| Tool name, purpose, role, answers, start time and place in the review | One browser tab (`sessionStorage`) | Anyone using that tab |
| The same, if printed or saved as a PDF | Paper or a file | Whoever has the copy |
| Made-up example school, review and register entry | The `development` database | Anyone with access to it |

No page uses the database yet.

## Questions for a person

- **Settings:** are Web Analytics and Speed Insights still off in Vercel? Who has access to Neon? Is the GitHub `production` environment limited to `main`?
- **For a school's data protection lead:** should the website's hosting logs, which usually include visitors' IP addresses, be in the "How data is used" table?
- **For a school's data protection lead:** if only one person has a certain role, does naming it on a public register identify them?
