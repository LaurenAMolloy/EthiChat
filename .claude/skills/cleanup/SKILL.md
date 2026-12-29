---
name: cleanup
description: Look through the whole EthiChat project for things to tidy, and fix only what Lauren chooses.
argument-hint: "check|run"
disable-model-invocation: true
allowed-tools: Bash(git status *), Bash(git log *), Bash(git branch --show-current), Bash(git ls-files *), Bash(git grep --untracked -n "console\." -- src prisma), Bash(git grep --untracked -nE "TODO|FIXME|HACK|XXX" -- src prisma), Bash(git grep --untracked -nE "@ts-ignore|@ts-expect-error|@ts-nocheck|eslint-disable" -- src prisma), Bash(git grep --untracked -nwE "env|secrets" -- src prisma prisma.config.ts next.config.ts .github), Bash(npm run lint), Bash(npm test), Bash(npm run build)
---

# Clean up

Lauren typed: `/cleanup $ARGUMENTS`

## Where things stand

Branch:
!`git branch --show-current`

Files not committed yet:
!`git status --short --untracked-files=all`

## Choose the mode

| Lauren typed | Mode |
|---|---|
| nothing, or `check` | **Check:** report only |
| `run` or `fix`, with or without numbers | **Run:** report, ask, then fix |

For anything else, show these two modes and stop.

### Check

1. Do all the checks. Don't change, create or delete any project files.
2. Give the report, then stop. Say that `/cleanup run` can fix things.

### Run

1. Do all the checks and give the same report. Don't change anything yet.
2. If there is nothing to fix, say so and stop.
3. Ask: "Which items would you like me to fix? Type numbers like 1, 3, 5, or all, or none." **Wait for the answer.** Typing `/cleanup run` is not an answer.

   If Lauren typed numbers after `run`, use them only if they come from a report earlier in this conversation and the project hasn't changed since. Say which items they are, then go to step 4. Otherwise the numbers may point to different items, so give a new report and ask.
4. If the branch is `main`, offer to make a branch called `chore/cleanup` before changing anything, and wait for a yes.
5. Fix only the items Lauren chose. If you notice something else, mention it but leave it alone.
6. Before deleting any file or folder, name it and ask separately, even if Lauren chose its number or said "all". Wait for a yes.
7. Run `npm run lint`, `npm test` and `npm run build`. If one fails, say what went wrong and how you would put it right.
8. Say what changed, file by file. Don't commit or push.

## The checks

Do all of them. Type the searches exactly as written, because only those can run without asking Lauren. Skip `src/generated/`, because Prisma writes it. A search that finds nothing ends with exit code 1: that is not an error.

### Code

1. **Unused imports and variables:** run `npm run lint`. It reports these as warnings, so read the output even when it passes.
2. **Leftover `console.log`:** `git grep --untracked -n "console\." -- src prisma`. In `prisma/seed.ts`, messages are fine, because it runs in the terminal.
3. **Old notes to self:** `git grep --untracked -nE "TODO|FIXME|HACK|XXX" -- src prisma`. For each one, look at the code and say whether it is already done.
4. **Silenced errors:** `git grep --untracked -nE "@ts-ignore|@ts-expect-error|@ts-nocheck|eslint-disable" -- src prisma`. Say what each one hides and whether it still seems needed. Don't remove it to find out in check mode.

### Unused files

5. List the files with `git ls-files --cached --others --exclude-standard -- src public`, and search for where each one is imported or named. These count as used, even if nothing imports them:
   - Next.js files in `src/app/`: `page`, `layout`, `globals.css`, icons and similar
   - tests (`*.test.ts`)
   - files named in a settings file, such as `package.json`, `components.json` or `prisma.config.ts`

   Before calling a file unused, check whether `context/project-spec.md` or `context/project-overview.md` plans to use it. If so, list it as "not used yet" and don't suggest deleting it. `src/lib/prisma.ts` is one example, until pages use the database.

### Notes

6. **History order:** the dates under "History" in `context/current-feature.md` run from oldest to newest. If they don't, suggest moving lines, never rewording them.
7. **Notes match the project:** compare `CLAUDE.md` and the files in `context/` with the real project: commands, packages and versions in `package.json`, folders, colours in `src/app/globals.css`, database tables in `prisma/schema.prisma`, and ticks in Next Steps. Plans for later phases are not mistakes. If the notes and the code disagree, say so and ask which is right.

### Variable names

8. Find the names the code uses with `git grep --untracked -nwE "env|secrets" -- src prisma prisma.config.ts next.config.ts .github`, and compare them with `.env.example`. Report names missing from either side. Skip `NODE_ENV`, which is set automatically. Compare names only, and never open another `.env` file. Remind Lauren that this can't show what is set in Vercel or GitHub.

## The report

Number every item in one list, so Lauren can choose by number. For each one give:

- the file and line, as a link
- what was found, in plain language
- the fix you suggest, and whether it is safe or needs her decision

Then list the checks that found nothing, so she knows they were done. If a check couldn't be done, say so.

## Always

- Explain in plain language. Lauren has to explain this project in her coursework.
- **Never open a `.env` file**, except `.env.example`.
- Never change the questions, red lines, verdict rules, database or packages as part of a clean-up. Report them instead.
