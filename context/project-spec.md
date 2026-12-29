# EthiChat Project Specification

## Problem (Core Idea)

Schools are adopting AI tools quickly, often without a clear process:

- Teachers find tools themselves and start using them with students
- Tools arrive through other apps and updates, without anyone deciding
- Nobody is sure who is responsible when a tool gets something wrong
- Privacy policies, age limits and consent rules go unchecked
- Families don't know which AI tools are used with their children, or why
- Decisions are made once and never reviewed, even when vendors change their terms
- Every school has its own policy, but no easy way to turn it into a review process

This puts children's safety and privacy at risk and erodes trust. EthiChat gives a school ONE clear, shared process for deciding whether to use an AI tool, based on the school's own Ethical AI Policy, and ONE public register that shows families what has been decided and when it will be reviewed again.

EthiChat is my project for the AI and Ethics module of my MA in AI, EdTech and Innovation. It started as a rule-based Python chatbot in Colab. This is the web version.

## Users

- **School admin / AI lead**:
  Sets up the school, manages the question set, uploads the school's policy documents, invites panel members, publishes the register.

- **AI review panel** (safeguarding lead, data protection lead, teachers, SEN and EAL coordinators):
  Reviews a tool together, gets a verdict, records the decision and its conditions.

- **Teachers and staff**:
  Check whether a tool is approved before using it, and under what conditions. Can request a review of a new tool.

- **Parents and families**:
  See which AI tools the school uses with their children, why, and when each is next reviewed. No sign-in.

- **School leaders and governors**:
  See which tools are due for review and download the register as a PDF.

## Features

### A. Review questionnaire

The panel answers questions about one tool. Each answer is Yes, No or Not sure.

- Starts with the default question set: 17 questions from my Ethical AI Policy for K-12 Schools (v1), grouped by five human values in priority order (Friedman & Kahn, 2003), then a governance check (Hawking & Coxon, 2027)
- Six default questions are red lines (critical)
- Each question has advice: why it matters and what to record
- One question at a time, with a progress bar and "Why does this matter?"
- Advice opens automatically when an answer raises a concern
- Answers can be changed before saving
- A red line never stops the review: the panel can always carry on, so they get an overview of the tool across all the human values

### B. Verdict

The verdict follows these rules, in order:

1. Any red-line question answered No or Not sure → **Not yet**
2. Any question unanswered, or no questions at all → **Review incomplete**
3. Count concerns (No + Not sure): 0 = **Go ahead**, 1–2 = **Use with caution**, 3+ = **Not yet**

A red line that is skipped, not answered, counts as unanswered (rule 2). The verdict is only shown at the end, not while answering.

The rules stay the same whichever question set is used. A school can mark which of its questions are red lines.

### C. Results

- Verdict banner, red lines not met, every answer grouped by value with advice under each concern
- Print or save as PDF

### D. Teacher dashboard (admin and panel)

One place to run the school's AI governance:

- **Overview**: tools by status, reviews due in the next 30 days, overdue reviews, review requests from staff
- **Question manager** (admin):
  - Edit the default questions, add new ones, reorder them, mark red lines, edit advice
  - Group questions under the school's own values
  - Questions are saved as **versions**: publishing changes creates a new version, so past reviews always show the exact questions they were answered against
- **Policy documents** (admin):
  - Upload the school's own policy documents (PDF or Word)
  - Each document is linked to the question set it informs, and shown on the public register so families can read the policy
  - Later: AI suggests draft questions from an uploaded policy; the admin edits and approves each one (see H)
- **Reviews**: start, continue and look back at reviews
- **Panel members** (admin): invite by email, set roles

### E. AI register

Two tiers, modelled on the Amsterdam and Helsinki algorithm registers and the UK Algorithmic Transparency Recording Standard.

**Parent cards (public, no sign-in)**

One card per tool, in plain language:

- Tool name and what it's used for
- Year groups
- Status: Approved / Approved with conditions / Not yet / Review overdue
- Conditions, in plain language
- Plain-language summary of the decision
- Last reviewed and next review date
- Link to the school's policy

**Panel view (signed in)**

- Full answers, red lines, conditions, sign-off role, vendor terms checked
- The question set version used

**PDF register**

- Download the whole register, or one tool's card, as a PDF
- Branded with the school's name, dated, and with the policy version
- For governors' meetings, the school website and families without internet access

### F. Review dates

- Next review date set automatically: 12 months after the review
- Can be set earlier, for example when the vendor changes its terms or the tool adds new features
- **Review overdue** status appears automatically once the date has passed
- The dashboard lists reviews due soon and overdue
- Later: email reminders to the tool's owner 30 days before review

### G. Authentication (NextAuth v5)

- **Sign in with Google** (Gmail and Google Workspace accounts) using NextAuth v5 (Auth.js) with the Google provider and the Prisma adapter
- **Invite only**: the `signIn` callback lets a person in only if their email has been invited by the admin, and (optionally) matches the school's email domain
- Roles: **admin**, **panel member**, **staff** (can view the panel register and request reviews)
- The role is added to the session in the `session` callback, so every page and Server Action can check it
- Every Server Action that writes data checks the signed-in user's role first
- Parent cards and the public register need no sign-in

### H. AI features (later, optional)

AI is used the way the Ethical AI Policy says AI should be used:

- **Draft summaries for families**: drafts the plain-language summary for a parent card from the review
- **Draft questions from a policy**: suggests questions from an uploaded policy document

Rules for both:

- **Draft only**: a person edits and approves everything; nothing is published automatically
- **No personal data**: only tool information or policy text is sent, never student or staff data
- **Rules decide**: the verdict always comes from the rules, never from AI
- **Openness**: AI-drafted content is labelled ("Drafted with AI and approved by the AI review panel")
- **Checked with evals**: a small set of examples checks drafts never say "approved" when the verdict is Not yet, include every condition, and use plain language
- The app works fully without AI

## Data

A rough model, not set in stone.

### NextAuth tables (from the Prisma adapter)

NextAuth needs these to sign people in with Google. Their shape comes from the Auth.js Prisma adapter, so follow its docs.

**USER**

- id, email, emailVerified
- name, image: part of the adapter's model, but **left empty**: the Google `profile` callback returns only the email, so names and photos are never saved
- role (ADMIN | PANEL | STAFF), schoolId: EthiChat's own fields

**ACCOUNT**

- id, userId, type, provider ("google"), providerAccountId, refresh_token, access_token, expires_at, token_type, scope, id_token, session_state
- Links a user to their Google account. Created and used only by NextAuth.

**SESSION**

- id, sessionToken, userId, expires
- Keeps a person signed in. Deleted when they sign out or it expires.

**VERIFICATIONTOKEN**

- identifier, token, expires
- Only needed if email (magic link) sign-in is added later.

### EthiChat tables

**SCHOOL**

- id, name, allowedEmailDomain, createdAt

**INVITATION**

- id, schoolId, email, role, invitedByUserId, createdAt, acceptedAt
- The `signIn` callback checks this before letting someone in

**QUESTIONSET**

- id, schoolId, version, status (draft | published), publishedAt
- One set is the school's current published version

**QUESTION**

- id, questionSetId, principle (value group), text, advice, critical, order

**POLICYDOCUMENT**

- id, schoolId, title, fileUrl, fileName, uploadedAt, questionSetId (optional)

**REVIEW**

- id, schoolId, questionSetId (the version answered), toolName, purpose, reviewedByRole, answers (question id → yes | no | unsure), verdict, createdAt, userId

**REGISTERENTRY**

- id, schoolId, reviewId, toolName, purpose, publicSummary, ownerRole, yearGroups, status (APPROVED | APPROVED_WITH_CONDITIONS | NOT_YET), conditions, dateReviewed, nextReviewDate, vendorTermsNote, summaryAiDrafted, createdAt, updatedAt

**REVIEWREQUEST**

- id, schoolId, toolName, reason, requestedByRole, status (open | in_review | done), createdAt

"Review overdue" is worked out from nextReviewDate, not stored.

## How data is used

| Data | Whose | Why it's needed | Who can see it | Kept until |
|---|---|---|---|---|
| Email address | Staff | Sign-in and invitations | Admin | The account is removed |
| Role | Staff | Decides what each person can do; shown instead of names | Admin, panel | The account is removed |
| Google account link and tokens (Account) | Staff | NextAuth needs them to sign in with Google | Nobody in the app; only NextAuth uses them | The account is removed |
| Session | Staff | Keeps a person signed in | Nobody in the app | Sign-out or expiry |
| Tool details, answers, verdicts | The school | The review and the register | Panel; public card shows the summary only | The tool is retired, plus one year |
| Policy documents | The school | Basis for the questions; shown to families | Everyone | Replaced by a new version |

**Never collected:** student names or any student data, staff names or photos, analytics or tracking data.

**Removing an account:** the admin can remove a staff member; their User, Account and Session rows are deleted. Their reviews stay, recorded by role only.

## GDPR by design

- NEVER store student names or any personal data about students
- Staff accounts store only email, role and school; Google names and photos are not saved
- The public register shows roles, never people's names
- Policy documents must not contain personal data; the upload screen says so
- AI calls send only tool information or policy text
- No analytics, tracking or third-party scripts
- A short privacy notice on the sign-in page explains the table above in plain language

## Tech Stack

- **Framework**: Next.js 16 / React 19, TypeScript, one codebase
- **Database**: Neon PostgreSQL with Prisma 7 (fetch latest docs). NEVER use db push; always migrations.
- **Authentication**: NextAuth v5 (Auth.js) with the Google provider and the Prisma adapter
- **File storage**: Cloudflare R2 for policy documents (uploaded from the server; files must not contain personal data)
- **PDF**: print route with print CSS first; `@react-pdf/renderer` if a branded PDF is needed
- **Styling**: Tailwind CSS v4 with shadcn/ui, themed to match the design prototype
- **AI (later)**: Claude API, server-side only
- **Validation**: Zod, with one schema per form shared by the browser and the server. Rules for each form are in `form-validation.md`
- **Tests**: Vitest for form schemas, verdict rules, review dates and question versions

## UI/UX

- Optimistic, warm, calm "solarpunk" look: purple and lilac, warm sunrise gradients, soft botanical shapes, rounded organic layouts
- Plain-language copy in UK English
- Accessible: real buttons and labels, 4.5:1 contrast, 44px touch targets
- Answer colours: Yes green, Not sure amber, No red; red-line tag red
- Desktop-first, works on a phone; parent cards designed phone-first
- Toast notifications when something is saved
- Design reference: https://claude.ai/artifact/4kosLBCVnH2joZg3GjG3Vz and `context/screenshots/`

## Build phases

Each phase leaves the app working, and builds on the one before.

**Phase 1: Prototype (no database) (done)**
Start screen, questions, verdict rules with Vitest tests, results. Uses the default questions from a file.

**Phase 2: Database and CI/CD (done)**
- Neon + Prisma with the first migration, and separate Neon branches for development and production
- GitHub Actions runs lint, tests and build on every pull request; `main` only takes changes that pass
- Automatic deployment from `main`, with migrations applied as part of it (`prisma migrate deploy`)
- Example data only: nothing real is saved until sign-in works, and no page writes to the database yet

**Phase 3: Claude Code setup**
Tools that help build EthiChat, not features of the app.
- Custom skills for jobs that repeat, such as finishing a feature (checks, notes, AI log)
- Subagents for review, such as accessibility and privacy checks
- MCP: Neon's server, connected to the development branch only, never production

**Phase 4: Sign-in**
1. Form validation with Zod (see `form-validation.md`): install it, move the "Start a review" form onto it, and show errors under each field
2. NextAuth with Google, invitations and roles

Comes before saving, so every Server Action that writes data can check who is asking, then check what they sent.

**Phase 5: Save, register and dashboard**
Built in this order, each with tests:
1. Save, list and open reviews
2. Register entries, with status, conditions and review dates
3. Parent cards (public) and the panel view
4. Dashboard: overview, reviews due, review requests, panel members
5. PDF register

Each form has its own Zod schema: answers, save to register and review requests.

**Phase 6: The school's own policy**
Policy document uploads to Cloudflare R2, then the question manager with versions. Zod checks both forms, including the type and size of each file on the server.

**Phase 7: AI extras (optional)**
Draft family summaries, draft questions from a policy, evals.

**Throughout**: user testing with colleagues, accessibility checks, AI declaration kept up to date.
