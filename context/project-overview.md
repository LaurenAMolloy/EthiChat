# EthiChat - Project Overview

> A shared, ethical process for deciding whether a school should use an AI tool

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Target Users](#target-users)
- [Features](#features)
- [Data Architecture](#data-architecture)
- [Tech Stack](#tech-stack)
- [GDPR by Design](#gdpr-by-design)
- [UI/UX Guidelines](#uiux-guidelines)
- [Suggested Project Structure](#suggested-project-structure)
- [Next Steps](#next-steps)

---

## Problem Statement

AI tools arrive in schools faster than schools can decide about them:

| Problem                             | What happens now                                   |
| ----------------------------------- | -------------------------------------------------- |
| Tools chosen by individual teachers | No shared check of safety, privacy or age limits   |
| Tools arriving through updates      | Nobody decides; they are simply there              |
| Unclear responsibility              | No one is named when a tool gets something wrong   |
| Families left out                   | Parents don't know which tools are used, or why    |
| One-off decisions                   | Tools are never reviewed, even when terms change   |

**The Result:** risks to children's safety and privacy, and lost trust.

**The Solution:** EthiChat gives a school ONE clear review process based on its Ethical AI Policy, and ONE public AI register that shows families what was decided and when it will be reviewed again.

EthiChat is Lauren Molloy's project for the AI and Ethics module of her MA in AI, EdTech and Innovation. It started as a rule-based Python chatbot in Colab.

---

## Target Users

| User Type                     | Primary Needs                                                  |
| ----------------------------- | -------------------------------------------------------------- |
| **AI review panel**           | Review a tool together, get a verdict, record the decision     |
| **Teachers and staff**        | Check whether a tool is approved, and on what conditions       |
| **Parents and families**      | See which tools are used with their children, and why          |
| **School leaders, governors** | See what's due for review and what was decided                 |

---

## Features

### A. Review Questionnaire

17 questions, each answered Yes / No / Not sure. The questions come from the Ethical AI Policy for K-12 Schools (v1), grouped by five human values in priority order (Friedman & Kahn, 2003), then a governance check (Hawking & Coxon, 2027).

| Group                  | Questions | Red lines |
| ---------------------- | :-------: | :-------: |
| 1. Human welfare       |     3     |   2 (ids 1, 2)  |
| 2. Privacy and consent |     4     |   3 (ids 5, 6, 7) |
| 3. Trust               |     3     |     0     |
| 4. Accountability      |     3     |     0     |
| 5. Freedom from bias   |     2     |     0     |
| Governance check       |     2     |   1 (id 17) |

Questions live in `src/data/questions.json`, not the database. Fields: `id`, `principle`, `question`, `safe_answer` ("yes" for all), `advice`, `critical`.

### B. Verdict Rules

```mermaid
flowchart TD
    A[Answers] --> B{Any red line<br/>No or Not sure?}
    B -- yes --> R1[Not yet]
    B -- no --> C{Any question<br/>unanswered?}
    C -- yes --> I[Review incomplete]
    C -- no --> D{Concerns<br/>No + Not sure}
    D -- 0 --> G[Go ahead]
    D -- 1 to 2 --> Y[Use with caution]
    D -- 3 or more --> R2[Not yet]
```

### C. Results

- Verdict banner
- "Red lines not met" box
- Every answer grouped by value, with advice under each concern
- Print button

### D. AI Register (two tiers)

Modelled on the Amsterdam and Helsinki algorithm registers and the UK Algorithmic Transparency Recording Standard.

| Tier            | For            | Shows                                                                 |
| --------------- | -------------- | --------------------------------------------------------------------- |
| **Public card** | Families       | Plain-language summary, purpose, year groups, status, conditions, review dates |
| **Panel view**  | Panel, leaders | Full answers, red lines, conditions, sign-off role                    |

- Next review date = 12 months after the review, can be set earlier (vendor changes its terms)
- **Review overdue** is worked out from the next review date, never stored

### E. Authentication

- NextAuth v5, panel members only
- Public register needs no sign-in

### F. AI-Drafted Summary for Families (later feature)

When saving to the register, the panel can ask AI to draft the plain-language public summary. It follows the policy's own rules for using AI:

| Rule                     | In EthiChat                                                               |
| ------------------------ | ------------------------------------------------------------------------- |
| Human sign-off           | AI writes a draft; the panel edits and approves it. Never auto-published |
| Minimum data             | Sends only tool name, purpose, verdict, red lines and conditions          |
| Rules decide             | The verdict comes from `getVerdict`; the AI only puts it into words       |
| Openness                 | Card says "Summary drafted with AI and approved by the AI review panel"   |
| Optional                 | The panel can always write the summary themselves                         |

```mermaid
flowchart LR
    R[Saved review] --> P[Build prompt:<br/>tool info only]
    P --> AI[Claude API<br/>server only]
    AI --> D[Draft summary]
    D --> E[Panel edits]
    E --> A{Approve?}
    A -- yes --> REG[Register card<br/>labelled AI-drafted]
    A -- no --> E
```

**Evals:** `src/lib/summary.eval.ts` runs the drafting on a small set of example reviews in `src/data/eval-reviews.json` and checks each draft:

- Never says the tool is approved when the verdict is Not yet
- Mentions every condition
- Contains no names or personal data
- Reads at a plain-language level (short sentences)

Run with `npm run eval`. It calls the API, so it is run by hand, not on every build.

---

## Data Architecture

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ REVIEW : starts
    REVIEW ||--o| REGISTER_ENTRY : becomes

    USER {
        string id PK
        string email
        string role
        datetime createdAt
    }

    REVIEW {
        string id PK
        string toolName
        string purpose
        string reviewedByRole
        json answers
        enum verdict
        datetime createdAt
        string userId FK
    }

    REGISTER_ENTRY {
        string id PK
        string toolName
        string purpose
        string publicSummary
        string ownerRole
        string yearGroups
        enum status
        string conditions
        date dateReviewed
        date nextReviewDate
        string vendorTermsNote
        boolean summaryAiDrafted
        datetime createdAt
        datetime updatedAt
        string reviewId FK
    }
```

### Prisma Schema (draft)

> Prisma 7 changed how the generator and database URL are set up. Fetch the latest Prisma docs before creating the schema; the models below are the part that matters.

```prisma
// prisma/schema.prisma

enum Verdict {
  GO_AHEAD
  USE_WITH_CAUTION
  NOT_YET
  INCOMPLETE
}

enum RegisterStatus {
  APPROVED
  APPROVED_WITH_CONDITIONS
  NOT_YET
}

// Panel members only. No names: email and role.
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  role      String   // e.g. "AI lead"
  createdAt DateTime @default(now())

  reviews Review[]

  @@map("users")
}

model Review {
  id             String   @id @default(cuid())
  toolName       String
  purpose        String   @db.Text
  reviewedByRole String   // e.g. "AI review panel"
  answers        Json     // { "1": "yes", "2": "no", ... }
  verdict        Verdict
  createdAt      DateTime @default(now())

  userId String?
  user   User?   @relation(fields: [userId], references: [id], onDelete: SetNull)

  registerEntry RegisterEntry?

  @@index([createdAt])
  @@map("reviews")
}

model RegisterEntry {
  id              String         @id @default(cuid())
  toolName        String
  purpose         String         @db.Text
  publicSummary   String         @db.Text
  ownerRole       String
  yearGroups      String
  status          RegisterStatus
  conditions      String?        @db.Text
  dateReviewed    DateTime       @db.Date
  nextReviewDate  DateTime       @db.Date
  vendorTermsNote  String?
  summaryAiDrafted Boolean        @default(false) // shown on the public card
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  reviewId String @unique
  review   Review @relation(fields: [reviewId], references: [id], onDelete: Cascade)

  @@index([nextReviewDate])
  @@map("register_entries")
}
```

---

## Tech Stack

```mermaid
flowchart TB
    subgraph Client["Client"]
        Browser["Browser (panel, staff, families)"]
    end

    subgraph NextJS["Next.js 16 Application"]
        Pages["SSR Pages"]
        Components["React 19 Components"]
        Actions["Server Actions"]
    end

    subgraph Services["Services"]
        Auth["NextAuth v5"]
        AI["Claude API (later)"]
    end

    subgraph Database["Database"]
        Neon["Neon PostgreSQL"]
        Prisma["Prisma 7 ORM"]
    end

    Browser --> NextJS
    Pages --> Components
    Components --> Actions
    Actions --> Auth
    Actions --> AI
    Actions --> Prisma
    Prisma --> Neon
```

| Category           | Technology                  | Notes                                       |
| ------------------ | --------------------------- | ------------------------------------------- |
| **Framework**      | Next.js 16 / React 19       | SSR pages, Server Actions, single codebase  |
| **Language**       | TypeScript                  | Type safety throughout                      |
| **Database**       | Neon PostgreSQL             | Serverless Postgres                         |
| **ORM**            | Prisma 7                    | Fetch latest docs before setting up         |
| **Authentication** | NextAuth v5                 | Panel members only                          |
| **Styling**        | Tailwind CSS v4 + shadcn/ui | Themed to match the design prototype        |
| **Icons**          | Lucide React                | Leaf, ShieldCheck, Lock, Scale, etc.        |
| **AI (later)**     | Claude API (Anthropic)      | Drafts public summaries; server-side only   |
| **Tests**          | Vitest                      | Verdict rules and date helpers              |

### Important Development Notes

> **Database Migrations**
>
> **NEVER** use `prisma db push` or directly update the database structure.
>
> ```bash
> # Create migration
> npx prisma migrate dev --name <migration_name>
>
> # Apply to production
> npx prisma migrate deploy
> ```

> **Next.js 16**
>
> Next.js 16 has breaking changes from older versions. Read `AGENTS.md` and the docs in `node_modules/next/dist/docs/` before using an API.

### Recommended Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://authjs.dev)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Neon PostgreSQL](https://neon.tech/docs)
- [Claude API](https://docs.claude.com)

---

## GDPR by Design

| Rule                                                      | Why                                    |
| --------------------------------------------------------- | -------------------------------------- |
| Never store student names or any student personal data    | The app is about tools, not children   |
| Record **roles**, never people's names, in the register   | The register is public                 |
| Panel accounts: email and role only                       | Data minimisation                      |
| No analytics, tracking or third-party scripts             | Families' and staff's privacy          |
| `.env` files never committed or read by AI tools          | Protects the database connection       |
| AI calls send only tool information, from the server      | No personal data leaves the school     |
| AI drafts are approved by a person and labelled           | Accountability and openness            |

---

## UI/UX Guidelines

### Design Principles

- **Optimistic and warm** - a "solarpunk" vision of ethical technology
- **Purple and lilac** with warm sunrise gradients
- **Botanical** - soft leaf shapes as decoration
- **Organic layouts** - rounded cards (24-32px radius), pill buttons, generous whitespace
- **Plain language** - UK English, short sentences, no jargon
- **Accessible** - real buttons and labels, 4.5:1 text contrast, 44px touch targets

### Design Reference

The prototype is a Claude Design canvas: https://claude.ai/artifact/4kosLBCVnH2joZg3GjG3Vz

Use these exported screenshots as the reference. It does not have to be pixel-exact:

- @context/screenshots/start.png
- @context/screenshots/question.png
- @context/screenshots/result.png

### Layout Structure

```
┌───────────────────────────────────────────────────────────────┐
│  🌿 EthiChat                              View the AI register │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  AI TOOL REVIEW                    ┌───────────────────────┐  │
│  Should our school use             │ Start a review        │  │
│  this AI tool?                     │ Tool name  [_______]  │  │
│                                    │ Purpose    [_______]  │  │
│  Intro text                        │ Role       [_______]  │  │
│  (Human welfare) (Privacy) ...     │ No student data note  │  │
│  ⓘ Six questions are red lines     │ [ Start review → ]    │  │
│                                    └───────────────────────┘  │
│                                                         🌿    │
└───────────────────────────────────────────────────────────────┘
```

### Colours (CSS Variables)

Defined in `src/app/globals.css`. Shared names follow shadcn/ui, so `muted` is a soft background and `muted-foreground` is secondary text. Use them as Tailwind classes, e.g. `bg-primary`, `text-ink`.

```css
:root {
  /* Page and cards */
  --background: #f6f1fc; /* lilac ground */
  --foreground: #3b2a5c; /* body text */
  --card: #ffffff; /* use at 86-94% opacity, e.g. bg-card/90 */
  --card-foreground: #3b2a5c;
  --popover: #ffffff;
  --popover-foreground: #3b2a5c;
  --border: #e4d8f8;
  --input: #9480c0; /* field outlines: at least 3:1 contrast (WCAG 1.4.11) */
  --ring: #5b3fa6; /* keyboard focus outline */

  /* Buttons, links and soft lilac areas */
  --primary: #5b3fa6;
  --primary-foreground: #ffffff;
  --secondary: #efe7fc;
  --secondary-foreground: #5b3fa6;
  --accent: #efe7fc;
  --accent-foreground: #5b3fa6;
  --muted: #efe7fc;
  --muted-foreground: #6a5c82; /* secondary text */
  --destructive: #8e3020;

  /* Headings, gradient and leaves */
  --ink: #2e2050;
  --sunrise: #ffe3b8;
  --sunset: #f2a65a; /* end of the progress bar */
  --blush: #fbe6f1;
  --leaf: #9cc48e;
  --leaf-light: #b7d6a6;
  --lilac-leaf: #d9c9f7;

  /* Answers and verdicts */
  --yes: #2c5e32;
  --yes-bg: #e3f1de;
  --unsure: #7a500c;
  --unsure-bg: #fcefd6;
  --no: #8e3020;
  --no-bg: #fbe4de;

  --radius: 0.625rem;
}
```

Background gradient: `radial-gradient(120% 80% at 100% 0%, var(--sunrise) 0%, var(--blush) 32%, var(--background) 62%)`

### Typography

| Use      | Font     | Weight   |
| -------- | -------- | -------- |
| Headings | Fraunces | 650      |
| Body     | Inter    | 400, 600 |

Load with `next/font/google`.

### Verdict Display

| Verdict           | Colour      | Text                                   |
| ----------------- | ----------- | -------------------------------------- |
| Go ahead          | green       | Record the approval in the AI register |
| Use with caution  | amber       | Approve only with conditions           |
| Not yet           | red         | Resolve and review again               |
| Review incomplete | muted grey  | Questions still to answer              |

### Responsive Behaviour

| Viewport          | Layout                                   |
| ----------------- | ---------------------------------------- |
| Desktop (≥1024px) | Two columns on the start screen          |
| Tablet / Mobile   | Columns stack; buttons wrap; full width  |

### Micro-interactions

- **Transitions** - smooth 150-200ms easing
- **Advice** - opens automatically when an answer raises a concern
- **Toast notifications** - when a review or register entry is saved
- **Reduced motion** - respect `prefers-reduced-motion`

---

## Suggested Project Structure

```
ethichat/
├── context/                  # these planning files
│   └── screenshots/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── app/
│   │   ├── page.tsx              # start screen
│   │   ├── review/page.tsx       # questions + results
│   │   ├── register/
│   │   │   ├── page.tsx          # public cards
│   │   │   └── [id]/page.tsx     # panel view
│   │   ├── (auth)/login/
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                   # shadcn components
│   │   ├── review/               # QuestionCard, AnswerButtons, AdviceBox, ProgressBar
│   │   ├── results/              # VerdictBanner, RedLines, AnswerTable
│   │   ├── register/             # RegisterCard, StatusBadge
│   │   └── layout/               # Header, Footer, LeafDecoration
│   ├── data/
│   │   ├── questions.json
│   │   └── eval-reviews.json     # example reviews for evals (later)
│   ├── lib/
│   │   ├── verdict.ts            # verdict rules (+ verdict.test.ts)
│   │   ├── dates.ts              # next review date helpers
│   │   ├── summary.ts            # AI draft summary (later) + summary.eval.ts
│   │   ├── prisma.ts
│   │   └── auth.ts
│   └── types/
├── public/
├── AI-DECLARATION.md
├── .env.example
└── package.json
```

---

## Next Steps

The phases are explained in `project-spec.md`.

**Phase 1: Prototype**

1. [x] Initialise Next.js 16 project with TypeScript, Tailwind v4 and shadcn/ui
2. [x] Theme: colours, fonts and background from the design prototype
3. [x] Start screen
4. [x] Question screen (one question at a time)
5. [x] Verdict rules in `lib/verdict.ts`, with tests
6. [x] Results screen, with print styles

**Phase 2: Database and CI/CD**

7. [ ] GitHub Actions: lint, tests and build on every pull request
8. [ ] Prisma with Neon PostgreSQL, and the first migration
9. [ ] Automatic deployment, with migrations

**Phase 3: Claude Code setup**

10. [ ] Custom skills and subagents
11. [ ] Neon MCP server, development branch only

**Phase 4: Sign-in**

12. [ ] NextAuth v5 with Google, invitations and roles

**Phase 5: Save, register and dashboard**

13. [ ] Save, list and open reviews
14. [ ] Save to register form, with automatic next review date
15. [ ] Public parent cards and panel view
16. [ ] Dashboard
17. [ ] PDF register

**Phase 6: The school's own policy**

18. [ ] Policy document uploads to Cloudflare R2
19. [ ] Question manager with versions

**Phase 7: AI extras (optional)**

20. [ ] AI-drafted summary for families, with panel approval, and evals
21. [ ] Draft questions from a policy

**Throughout:** example tools with expected verdicts, user testing with colleagues, accessibility checks.

---

_Last updated: December 2026_
