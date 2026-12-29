# Review

Check the work and report. Don't change any files until Lauren agrees.

## 1. See what changed

Use `git diff main` and `git log main..HEAD --oneline`. The diff leaves out brand new files (marked `??` in `git status --short --untracked-files=all`), so read those too.

## 2. Run the checks

Run `npm run lint`, `npm test` and `npm run build`. If one fails, say what the error means and how you would fix it.

## 3. Compare with the requirements

For each requirement, say met, not met or not checked, and how you know. Point out anything built that wasn't asked for.

## 4. Check the project's rules

Look only at what changed:

- **Privacy:** no student data, no people's names in reviews or the register (roles only), no analytics, tracking or third-party scripts
- **Secrets:** no `.env` file apart from `.env.example`, and no passwords, keys or connection strings. If you find one, name the file but never repeat the value
- **Accessibility:** real buttons and labels, works with a keyboard, 4.5:1 text contrast, 44px touch targets
- **Tidy code:** no `console.log`, no commented-out code, no `any`, no hard-coded colours in components
- **Words people see:** UK English and plain language
- **Tests:** each new function in `src/lib/` has a test
- **Ask-first changes:** any change to the questions, red lines, verdict rules, database or packages

## 5. Report

List problems with file and line, most important first. A failed check, or a privacy or secrets problem, must be fixed before `complete`. Ask Lauren which of the others to fix. After any fix, run the checks again.

Next: `/feature explain`, or `/feature complete` if she is ready
