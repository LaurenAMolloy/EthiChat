# EthiChat

@AGENTS.md

EthiChat helps a school's **AI review panel** decide whether to use an AI tool, and publishes a public **AI register** with review dates. It is Lauren Molloy's project for the AI and Ethics module of her MA in AI, EdTech and Innovation, based on her *Ethical AI Policy for K-12 Schools (v1)*. It started as a rule-based Python chatbot (Colab); this is the web version.

The build plan, with what "done" means for each step, is in `docs/ROADMAP.md`. Work through it in order.

## Stack
- Next.js 16 (App Router) + React 19 + TypeScript. **Read `AGENTS.md` first:** this Next.js version differs from older training data; check `node_modules/next/dist/docs/` before using an API.
- Postgres on **Neon**, via **Drizzle ORM** (`drizzle-orm/neon-http`) and `@neondatabase/serverless`.
- Plain CSS in `src/app/globals.css` (no Tailwind). Fonts via `@fontsource`.
- Tests: Vitest.

## Commands
- `npm run dev`: run locally at http://localhost:3000
- `npm test`: verdict logic tests (must pass)
- `npm run build`: type-check and build (must pass)
- `npm run lint`
- `npm run db:generate`: create a migration from `src/db/schema.ts`
- `npm run db:migrate`: apply migrations to Neon (**ask Lauren first**)
- `npm run db:studio`: browse the database

## Definition of done (every task)
1. `npm test`, `npm run lint` and `npm run build` all pass.
2. New logic has a test in a `*.test.ts` file next to it.
3. `docs/ROADMAP.md` checkbox ticked, and `AI-DECLARATION.md` log updated with a one-line entry.
4. Commit with a clear message on a feature branch, not `main`. Lauren reviews and merges.

## How to work with Lauren
- She learned HTML, CSS and JavaScript at a bootcamp and is rusty on React, TypeScript and Next.js. Explain changes in plain JS terms, and keep short comments in the code.
- Make small, reviewable steps. Before a big change, show a short plan and wait.
- UK English in all user-facing text.
- Ask before: adding a dependency, changing the database schema, running migrations, or changing the questions or verdict rules.

## Hard rules
- **GDPR by design.** Never store student names or any personal data about students, and never store reviewers' names: record **roles** only (e.g. "AI lead"). Nothing personal goes into the database, logs or test data.
- `db` (`src/db/index.ts`) is imported only in server code (Server Components, Server Actions, route handlers), never in a `"use client"` file.
- Never read, print or commit `.env.local`. The connection string lives only there (see `.env.example`).
- No analytics, tracking or third-party scripts.
- The questions (`src/data/questions.json`) and verdict rules (`src/lib/verdict.ts`) come from Lauren's policy. Don't reword or change them without asking.

## Where things are
- `src/data/questions.json`: 17 questions (`id`, `principle`, `question`, `safe_answer` = "yes", `advice`, `critical`). Grouped by the policy's five human values in priority order (Friedman & Kahn, 2003), then a governance check (Hawking & Coxon, 2027). Red lines: ids 1, 2, 5, 6, 7, 17.
- `src/lib/verdict.ts` (+ `verdict.test.ts`): verdict rules, in order:
  1. Any critical question answered "no" or "unsure" → **Not yet** (red line)
  2. Any question unanswered → **Review incomplete**
  3. Count concerns (no + unsure): 0 = **Go ahead**, 1–2 = **Use with caution**, 3+ = **Not yet**
- `src/app/page.tsx`: start → questionnaire → results (client component, state in `useState`).
- `src/db/schema.ts`: the `register_entries` table. `src/db/index.ts`: the Neon connection.
- Style: matches the policy infographic. Space Grotesk headings, Inter body; cream #F6F5F1, teal #0F6E6A, dark teal #0F3F3D, terracotta #B4501A. Reuse the CSS variables in `globals.css`.

## Neon MCP
`.mcp.json` connects Claude Code to Neon's MCP server (OAuth sign-in on first use). Use it to inspect tables and test queries on a **development branch** of the database. Never run destructive SQL on the main branch.
