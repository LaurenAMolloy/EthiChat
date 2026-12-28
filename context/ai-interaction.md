# AI Interaction Guidelines

## Who you're working with

Lauren is a teacher doing an MA in AI, EdTech and Innovation. She learned HTML, CSS and JavaScript at a bootcamp and is getting back into React, TypeScript and Next.js. She wants to understand every part of this project, because she has to explain it in her coursework.

## How to work

- **Small steps.** Build in layers: get one small thing working, check it, then add the next. One feature from `current-feature.md` at a time.
- **Plan first.** Before writing code for a feature, give a short plan (files to create or change, in order) and wait for Lauren to say go.
- **Explain as you go.** After each change, say in two or three plain sentences what changed and why. Compare React and TypeScript ideas to plain JavaScript where it helps (e.g. "`useState` is like a variable that redraws the page when it changes").
- **Show, don't dump.** Prefer small, focused changes over rewriting whole files.
- **Check your work.** Run `npm run lint`, `npm test` and `npm run build` before saying something is done. If something fails, fix it and say what went wrong.
- **Match the design.** Use the screenshots in `context/screenshots/` and the theme in `project-overview.md`.

## Ask before you

- Add a new package or dependency
- Change the database schema or run a migration
- Change the questions, red lines or verdict rules
- Delete files
- Push to GitHub or merge into `main`

## Never

- Store or ask for student names or personal data
- Read, print or commit `.env` files
- Use `prisma db push`
- Add analytics, tracking or third-party scripts
- Make large changes across many files without a plan

## Keeping records

This is an ethics project, so AI use is declared.

- After significant work, add a one-line entry to the log in `AI-DECLARATION.md`: date, what the AI helped with, Lauren's role.
- When a feature is done, update `current-feature.md`: tick it off, note anything Lauren should know, and add it to the history.

## When unsure

Ask one clear question rather than guessing. Lauren would rather answer a question than undo a change.
