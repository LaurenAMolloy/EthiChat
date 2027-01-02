# AI declaration

This web app is being developed with the help of Claude (Anthropic, 2026), a generative AI assistant, used in Claude Code under the direction of Lauren Molloy.

## Log of AI use

| Date | Tool | What AI helped with | Lauren's role |
|---|---|---|---|
| 27 Dec 2026 | Claude | Converted the questions to JSON (made for an earlier version of the project and reused here as `src/data/questions.json`) | Provided the brief, questions and rules; reviewed the output |
| 28 Dec 2026 | Claude Code (Opus 5.6) | Removed the Next.js starter content, styles, fonts and images; ran the type, lint and build checks; made the first project commit; updated the feature notes; drafted this declaration | Gave each instruction; decided to start fresh from an earlier version; pushed the code to GitHub |
| 28 Dec 2026 | Claude Code (Opus 5.6) | Planned and built the theme: fonts, shadcn/ui set-up, colours, background gradient and "Coming soon" page; measured colour contrast; updated the project notes | Provided the design, colours and fonts; approved the plan, the new packages and each step |
| 28 Dec 2026 | Claude Code (Opus 5.6) | Planned and built the static start screen: header, footer, intro, form and leaves; checked layout, keyboard use and contrast; suggested darker field outlines for accessibility | Provided the design and wording; approved the plan and each step; chose the darker outlines |
| 28–29 Dec 2026 | Claude Code (Opus 5.6) | Planned and built the question screen: question flow, answer buttons, advice box, progress bar, form checks and keeping the review in the browser tab; tested it in a browser; explained the React ideas used | Provided the design, questions and advice; approved the plan, the design choices and each step |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Updated the build order in the project notes; wrote the verdict rules in TypeScript, with automatic tests | Proposed the new build order; provided and confirmed the verdict rules; decided a red line should never stop the panel seeing the other questions |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Planned and built the results screen: verdict banner, overview by value, red lines, answers with advice, and print styles; noticed that question 16's advice asked for names, against the GDPR rules | Provided the design; asked for an overview across all the human values; approved the plan, each step and the change to question 16's wording |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Explained GitHub Actions; planned and wrote the workflow that runs lint, tests and build on every pull request | Asked for the explanation; chose to include the checks; approved the plan |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Planned the database; installed Prisma; wrote the first three tables, the connection code and a made-up example; ran the first migration on the development database | Approved the plan and packages; chose to add tables only as they are needed; set up Neon in Frankfurt; approved the SQL before it ran |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Planned automatic deployment; wrote the workflow that updates the production database and the Vercel settings | Chose Vercel; approved the plan |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Checked the project before it went online; tested the live site with made-up reviews; suggested and added a sentence explaining the register page | Put the website online with Vercel; checked that Speed Insights is off; approved the wording |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Explained Suspense and hydration; built and tested the "Getting ready…" leaf and the "Review another tool" button | Suggested both ideas after trying the live site; approved the plan |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Wrote the `/finish-feature` skill, a saved set of steps for checking, recording and sharing a finished feature; followed the steps by hand to finish this one; updated the project notes | Came up with the idea; Claude carried it out |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Wrote the files for the `/feature` skill, which replaces `/finish-feature`; reviewed them and fixed two problems found; explained how the skill works; updated the project notes | Took a skill file from a Udemy course and adapted it for this project |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Wrote the `/cleanup` skill, adapted from a Udemy course file; tested it with a temporary file of made-up problems; used it to correct the project notes and rename the screenshots; explained how it works | Reviewed the feature and its checks |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Scanned the components for problems; fixed faint keyboard focus outlines and small touch targets; measured the results in a browser; updated the project notes | Authorised the work |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Set up the `code-scanner` agent from Lauren's instructions; added rules about `.env` files, secrets and folders to skip; tested it on two folders and checked its main findings; fixed five of them, with tests, including one verdict rule; updated the project notes | Provided the instructions; authorised the work |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Scanned the whole project with the `code-scanner` agent; fixed its three warnings (start form, damaged saved reviews, link size), with tests; checked them in a browser; updated the project notes | Asked for the scan; authorised the three fixes |
| 29 Dec 2026 | Claude Code (Opus 5.6) | Suggested where form validation with Zod fits in the build phases; added Lauren's validation notes to the project notes, with small corrections | Noticed that validation was missing; wrote the validation notes and rules; approved the changes |
| 2 Jan 2027 | Claude Code (Opus 5.6) | Planned and built form validation with Zod for the "Start a review" form: the rules, error messages and tests; checked it in a browser, including by keyboard; fixed long text making the page too wide on phones; explained the ideas used; updated the project notes | Tested the form manually; approved every step |
| 2 Jan 2027 | Claude Code (Opus 5.6) | Planned and wrote two review agents, for accessibility and privacy; tested each on a temporary file of made-up problems; ran both on the whole project; checked the main findings in the code and in Chrome; saved the findings in the project notes | Approved each step; reviewed the findings |

## Reference

Anthropic. (2026). *Claude* (Opus 5.6 version) [Large language model]. https://claude.ai
