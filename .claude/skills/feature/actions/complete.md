# Complete

## 1. Check it is ready

- On `main`: stop. Offer to make a branch.
- No changes and no commits that `main` doesn't have: say there is nothing to complete, and stop.
- Do everything in [review.md](review.md), even if it was done earlier, because files may have changed since. Stop if a check fails or there is a privacy or secrets problem.
- If a requirement isn't met, ask whether to finish it now or record it as unfinished.

## 2. Update the records

**Ask Lauren what her role was in this feature, and wait for her answer.** AI-DECLARATION.md is part of her coursework, so never guess. Tidy her wording if needed, but don't add anything she didn't say.

Then update:

1. `context/current-feature.md`: tick only what has really been checked, and give a short reason for anything unticked. Set the status, and add a dated line to the end of the history.
2. `AI-DECLARATION.md`: add a row to the end of the log with the date, the tool and model, what the AI helped with, and Lauren's role. Match the rows above it.
3. `context/project-overview.md`: tick the matching item in Next Steps, but only if all of it is done.

## 3. Show, then ask

Show Lauren the check results, the exact wording added to the records, the files to commit and the commit messages. Match the recent style: `feat:`, `fix:`, `docs:`, `ci:` or `chore:`, then a short description.

Ask whether to commit these files and push this branch to GitHub. **Wait for a clear yes.** Typing `/feature complete` is not a yes.

After the yes, add the files by name (never `git add .` or `git add -A`), commit, and push with `git push -u origin <branch>`. If the push fails, explain the error and stop.

## 4. Write the pull request

Give Lauren the link `https://github.com/LaurenAMolloy/EthiChat/compare/main...<branch>?expand=1`, with a title and a description to paste, each in its own code block:

- **What changed:** two or three plain sentences
- **Why**
- **How it was checked:** only checks that were really done
- **To know:** anything unfinished, or that needs care after merging. If there is a new migration, say it will run on `production` after the merge

Then stop. **Never merge.** Lauren does that on GitHub once the checks pass.

Next, after the merge: switch to `main`, get the latest version, then `/feature load`
