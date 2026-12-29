---
name: feature
description: Manage the current feature from idea to pull request - load, start, review, explain or complete.
argument-hint: "load|start|review|explain|complete"
disable-model-invocation: true
allowed-tools: Bash(git status *), Bash(git diff *), Bash(git log *), Bash(git branch --show-current), Bash(npm run lint), Bash(npm test), Bash(npm run build)
---

# Feature workflow

Takes one EthiChat feature from idea to pull request.

Lauren typed: `/feature $ARGUMENTS`

## Where things stand

Branch:
!`git branch --show-current`

Files not committed yet:
!`git status --short --untracked-files=all`

## Actions

The first word Lauren typed is the action. Anything after it is extra detail for that action. Read the file for that action, and follow only that one.

| Action | What it does | Instructions |
|---|---|---|
| `load` | Turns an idea or a spec file into the current feature | [actions/load.md](actions/load.md) |
| `start` | Makes a branch, agrees a plan, then builds | [actions/start.md](actions/start.md) |
| `review` | Checks the work against the goals and rules | [actions/review.md](actions/review.md) |
| `explain` | Explains what changed and why | [actions/explain.md](actions/explain.md) |
| `complete` | Records, commits, pushes and writes the pull request | [actions/complete.md](actions/complete.md) |

If there is no action, or it isn't in the table, show the actions, suggest which one fits next, and stop.

Do one action at a time. When it is finished, say which action usually comes next, but don't start it.

## The working file

`context/current-feature.md` describes the one feature being worked on. Read it before every action. Keep its headings:

- `## Feature:` the name
- `**Status:**` Not started, In progress or Done
- `### Goal`: one or two sentences
- `### Requirements`: a tick list of things that can be checked
- `### Out of scope (later features)`
- `### Notes`
- `## Up next`
- `## History`: only ever add to the end

## Always

- Explain in plain language. Lauren has to explain this project in her coursework.
- **Never open a `.env` file**, except `.env.example`.
- Never push to `main`, force push or merge a pull request.
- Ask before adding a package, deleting files, or changing the database, questions, red lines or verdict rules.
