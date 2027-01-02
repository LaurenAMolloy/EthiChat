# Form Validation - Zod on Client and Server

## Overview

Validate every form with Zod. One schema per form, shared by the client (helpful error messages when they submit the form, which then update as they correct each field) and the server (the real protection: nothing is saved unless it passes). Build this before any form that saves data.

**Starts with the form that already exists.** The "Start a review" form (tool name, purpose, reviewed by) was built in Phase 1 without Zod. The first step of Phase 4 is to install Zod, create `src/lib/validation/review.ts` and move that form onto `startReviewSchema`. Until reviews are saved, the schema runs in the browser only; when saving is added in Phase 5, the same schema runs on the server too. Each other schema is built with its own form.

## Requirements

- Install `zod` (ask Lauren first, as with any dependency); check the latest Zod docs with Context7
- Create schemas in `src/lib/validation/`, one file per area:
  - `review.ts` - start review, answers
  - `register.ts` - save to register
  - `invitation.ts` - invite staff
  - `question.ts` - question manager
  - `policy.ts` - policy upload
  - `request.ts` - review request
- Export the inferred TypeScript type with each schema (`z.infer<typeof schema>`) and use it in components and Server Actions
- Every Server Action:
  1. Checks the user's role (`requireRole`)
  2. Runs `schema.safeParse(formData)`
  3. On failure: saves nothing and returns field errors to the form
  4. On success: saves only the parsed data (never the raw input)
- Forms show errors under the field, in plain UK English, linked with `aria-describedby`
- Shared lists (roles, statuses, answers) come from one place, e.g. `src/lib/constants.ts`, so the schema and the UI can't drift apart

## Rules per form

| Form | Field | Rule |
| --- | --- | --- |
| Start a review | toolName | trimmed, 1-100 characters |
| | purpose | trimmed, 1-500 characters |
| | reviewedByRole | trimmed, 1-60 characters, a role not a name (hint: "e.g. AI review panel") |
| Answers | answers | object of question id → `yes` / `no` / `unsure`; every id must exist in the current question set |
| Save to register | status | `APPROVED` / `APPROVED_WITH_CONDITIONS` / `NOT_YET` |
| | conditions | required (1-1000) when status is `APPROVED_WITH_CONDITIONS` |
| | publicSummary | trimmed, 1-1000 characters |
| | ownerRole | 1-60 characters |
| | yearGroups | 1-60 characters |
| | nextReviewDate | a valid date, after today, no later than 12 months after the review date |
| | vendorTermsNote | optional, max 300 characters |
| | verdict | must not be `incomplete` (incomplete reviews can't be saved) |
| Invite staff | email | valid email, lower-cased; must end with the school's domain if one is set |
| | role | `ADMIN` / `PANEL` / `STAFF` |
| Question manager | text | trimmed, 5-300 characters |
| | advice | trimmed, 5-1000 characters |
| | critical | boolean |
| | principle | 1-60 characters |
| Policy upload | file | PDF or Word (`.pdf`, `.docx`); max 10 MB; type checked on the server, not just by file extension |
| | title | trimmed, 1-150 characters |
| Review request | toolName | trimmed, 1-100 characters |
| | reason | trimmed, 1-500 characters |

## Example

```ts
// src/lib/validation/review.ts
import { z } from "zod";

export const startReviewSchema = z.object({
  toolName: z.string().trim().min(1, "Enter the tool's name").max(100, "Use 100 characters or fewer"),
  purpose: z.string().trim().min(1, "Say what the tool will be used for").max(500, "Use 500 characters or fewer"),
  reviewedByRole: z.string().trim().min(1, "Enter your role, for example AI review panel").max(60, "Use 60 characters or fewer"),
});

export type StartReviewInput = z.infer<typeof startReviewSchema>;
```

## Privacy

- Every form with free-text fields shows a privacy note asking people not to enter anyone's name or personal data, including their own. It also says what is kept. One note is enough for a short form, if `aria-describedby` links it to every free-text field
- Keep text limits short; they reduce the chance of personal details being pasted in
- Never log raw form input to the console or server logs

## Already protected (don't duplicate)

- SQL injection: Prisma uses parameterised queries
- XSS: React escapes text on display; never use `dangerouslySetInnerHTML` with user input
- Access: role checks from the auth specs

## Testing

0. Start screen (first page): submit with an empty tool name, a 101-character name and an empty role - each shows its error under the field and the review does not start
1. Vitest: for each schema, one valid example passes and each rule has a failing example (empty, too long, wrong value, bad date, wrong file type)
2. Submit each form empty in the browser - errors show under the fields, nothing is saved
3. Bypass the browser (e.g. call the Server Action with bad data, or turn off client validation temporarily) - the server still rejects it
4. Save to register with "approved with conditions" and no conditions - rejected
5. Upload a `.png` renamed to `.pdf` - rejected on the server
6. Screen reader or keyboard check: error messages are announced and linked to their fields

## References

- Zod: https://zod.dev
- Next.js forms and Server Actions: check `node_modules/next/dist/docs/` (Next.js 16)
