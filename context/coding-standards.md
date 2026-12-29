# Coding Standards

## General

- TypeScript everywhere. Avoid `any`; define types in `src/types/` when they're shared.
- Small, focused files. One component per file, named in PascalCase (`QuestionCard.tsx`).
- Short comments that explain *why*, written for someone who knows JavaScript but is new to React and TypeScript.
- UK English in all user-facing text (colour, organise, behaviour).
- No dead code, no commented-out code, no `console.log` left behind.

## Next.js 16 and React 19

- Read `AGENTS.md` and `node_modules/next/dist/docs/` before using a Next.js API. Next.js 16 differs from older versions.
- Server Components by default. Add `"use client"` only when a component needs state, effects or event handlers.
- Keep `"use client"` components small and push them down the tree (e.g. `AnswerButtons`, not the whole page).
- Use Server Actions for saving data. Validate input on the server with Zod.
- Never import Prisma or the database in a `"use client"` file.

## Components

- shadcn/ui components live in `src/components/ui/`. Restyle them with the theme, don't fork them.
- Feature components live in a folder per feature: `review/`, `results/`, `register/`, `layout/`.
- Props are typed with a `type ...Props = { ... }` above the component.
- Accessible by default: real `<button>`, `<a>`, `<label>`; `aria-label` on icon-only buttons; decorative SVGs get `aria-hidden="true"`.

## Styling

- Tailwind CSS v4 classes. Theme colours and fonts are defined once as CSS variables in `globals.css` (see `project-overview.md`).
- No hard-coded hex colours in components; use the theme.
- Mobile works: flex-wrap and stacking, no fixed widths that overflow.
- Respect `prefers-reduced-motion`.

## Data and Logic

- The questions come from `src/data/questions.json`. Do not reword or change questions, red lines or verdict rules without asking Lauren.
- Business logic lives in `src/lib/` as plain functions (e.g. `getVerdict`, `getNextReviewDate`), not inside components.
- Every function in `src/lib/` has a Vitest test next to it (`verdict.test.ts`).

## Form Validation

- Every form has a Zod schema in `src/lib/validation/`, used in the browser and on the server. The rules for each form are in `form-validation.md`.
- Every Server Action that takes form data checks the user's role, then runs `safeParse`, and saves only the parsed data.
- Errors show under the field in plain UK English, linked with `aria-describedby`.
- Never log raw form input.

## Database

- Prisma 7 with Neon PostgreSQL.
- NEVER use `prisma db push`. Always `npx prisma migrate dev --name <name>`.
- Ask Lauren before changing the schema or running a migration.
- Never store student data. Store roles, not people's names.

## AI Calls (later feature)

- Call the Claude API only from server code (Server Actions or `src/lib/summary.ts`), never from the browser.
- Send only tool information: name, purpose, verdict, red lines, conditions. Never personal data.
- The API key lives in `.env.local` as `ANTHROPIC_API_KEY`.
- AI output is always a draft a person approves. Never save it straight to the public register.
- If the AI call fails, the panel can still write the summary by hand.

## Security and Privacy

- Secrets only in `.env.local`, never committed, never read or printed by AI tools. Keep `.env.example` up to date.
- No analytics, tracking or third-party scripts.
- In every Server Action that writes data, check that the user is signed in and that their role (admin, panel member or staff) allows it.

## Git

- Work on a feature branch, never directly on `main`.
- Small commits with clear messages: `Add QuestionCard component`, `Fix verdict for unanswered red lines`.
- Before committing: `npm run lint`, `npm test` and `npm run build` all pass.
