---
name: finish-feature
description: Check, record, commit and push a finished EthiChat feature, then write its pull request.
argument-hint: "[anything Claude should know]"
disable-model-invocation: true
allowed-tools: Bash(git status *), Bash(git diff *), Bash(git log *), Bash(git branch *), Bash(npm run lint), Bash(npm test), Bash(npm run build)
---

# Finish a feature

Lauren has finished a feature and wants it checked, recorded and ready for a pull request. Work through the steps in order. Explain results in plain language, because she has to explain this project in her coursework.

Anything Lauren added: $ARGUMENTS

## Where things stand

Branch:
!`git branch --show-current`

Files not committed yet:
!`git status --short --untracked-files=all`

Commits on this branch that are not in main:
!`git log main..HEAD --oneline`

## 1. Check the branch

- If the branch is `main`, stop. Suggest a branch name (`feature/...`, `docs/...` or `ci/...`) and offer to create it.
- If there are no changes and no new commits, say there is nothing to finish, and stop.
- Read what changed with `git diff main`. It leaves out brand new files (marked `??` above), so read those too. **Never open a `.env` file**, except `.env.example`: go by the file name only.
- If some changes don't seem to belong to this feature, ask about them.

## 2. Run the checks

Run `npm run lint`, `npm test` and `npm run build`.

If one fails, stop here. Say which one failed, what the error means and how you would fix it. Wait for Lauren to agree before changing any code, then run all three again.

## 3. Check the project's rules

Look only at what changed:

- **Privacy:** no student data, no people's names in reviews or the register (roles only), no analytics, tracking or third-party scripts
- **Secrets:** no `.env` file apart from `.env.example`, and no passwords, keys or connection strings anywhere. If you find one, name the file but never repeat the value
- **Tidy code:** no `console.log`, no commented-out code, no `any`
- **Words people see:** UK English and plain language
- **Tests:** each new function in `src/lib/` has a test
- **Ask-first changes:** point out any change to the questions, red lines, verdict rules, database schema or packages, and check that Lauren agreed to it

List any problems with file and line. A privacy or secrets problem must be fixed before going on. For the others, ask Lauren whether to fix them now.

## 4. Update the records

**Ask Lauren what her role was in this feature, and wait for her answer.** AI-DECLARATION.md is part of her coursework, so never guess or fill this in for her. You can tidy her wording, but don't add anything she didn't say.

Then update:

1. `context/current-feature.md`: tick only the requirements that have really been checked, and leave the others unticked with a short reason. Set the status, and add a dated line to the end of the history.
2. `AI-DECLARATION.md`: add a row to the end of the log with the date, the tool and model, what the AI helped with, and Lauren's role. Match the rows above it.
3. `context/project-overview.md`: tick the matching item in Next Steps, if there is one and all of it is done.

## 5. Show, then ask

Show Lauren:

- a short summary of the changes and the check results
- the exact wording added to the records
- the files to be committed, and the commit message or messages. Match the recent style: `feat:`, `fix:`, `docs:`, `ci:` or `chore:`, then a short description

Then ask whether to commit these files and push this branch to GitHub. **Wait for a clear yes.** Typing `/finish-feature` is not a yes.

After the yes, add the files by name (never `git add .` or `git add -A`), commit, and push with `git push -u origin <branch>`. Never force push, and never push to `main`. If the push fails, explain the error and stop.

## 6. Write the pull request

Give Lauren the link to open it, `https://github.com/LaurenAMolloy/<repository>/compare/main...<branch>?expand=1` (get the repository name from `git remote -v`), with a title and a description to paste, each in its own code block:

- **What changed:** two or three plain sentences
- **Why**
- **How it was checked:** only checks that were really done
- **To know:** anything unfinished, or that needs care after merging. If there is a new migration, say it will run on `production` after the merge

Then stop. **Never merge the pull request.** Lauren does that on GitHub once the checks pass.
