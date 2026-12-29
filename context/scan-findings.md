# Code Scan Findings

The full list from the first `code-scanner` scan of the whole project, on 29 December 2026. Tick each one off when it is fixed, or note why it was left.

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

- [ ] **S3. No security headers (before sign-in, Phase 4).** `next.config.ts`. No frame protection, `nosniff` or referrer policy. Low risk while nothing is sent to a server. Fix: add `headers()`.
- [ ] **S4. GitHub Actions use version tags that can be moved (before sign-in, Phase 4).** `.github/workflows/migrate.yml`, lines 30 and 33; `.github/workflows/ci.yml`, lines 26 and 30. The migration job can use the production database password. Fix: pin each action to an exact commit.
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
