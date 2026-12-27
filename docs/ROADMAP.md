# EthiChat roadmap

Work through these in order. Each step is done when every check under it passes, plus the definition of done in `CLAUDE.md`.

## ✅ Step 1: Questionnaire
- [x] Start screen: tool name and purpose, with a reminder not to enter personal data
- [x] One question at a time with Yes / No / Not sure buttons
- [x] Progress bar; red-line questions tagged
- [x] "Why does this matter?" shows the advice; opens automatically on a concern

## ✅ Step 2: Results
- [x] Coloured verdict (Go ahead / Use with caution / Not yet / Review incomplete)
- [x] Red-line banner listing unmet red lines
- [x] Table of answers grouped by value, advice under each concern
- [x] Print button
- [x] Verdict logic tested (`npm test`)

## ⬜ Step 3: Save to register
Set-up first (Lauren): create a Neon project, put `DATABASE_URL` in `.env.local`, then `npm run db:generate` and `npm run db:migrate`.
- [ ] "Save to register" button on the results page opens a form: owner role, approved year groups, status, conditions, plain-language summary for families, reviewed by (role), vendor terms note
- [ ] Status suggested from the verdict (green → Approved, yellow → Approved with conditions, red → Not yet); the panel can change it
- [ ] "Incomplete" reviews can't be saved
- [ ] Conditions are required when status is "Approved with conditions"
- [ ] Next review date = 12 months after the review date, shown on the form and editable to an earlier date (e.g. when the vendor changes its terms)
- [ ] Saved with a Server Action; answers stored as JSON
- [ ] Form fields say "role", never ask for names; hint text repeats the no-personal-data rule
- [ ] Tests for the next-review-date and status-suggestion helpers

## ⬜ Step 4: Public register
- [ ] `/register`: one card per tool for families: tool, purpose, plain-language summary, year groups, status, conditions, last reviewed, next review
- [ ] Status shown as a coloured label; "Review overdue" worked out automatically when the next review date has passed
- [ ] `/register/[id]`: panel view with full answers, red lines, conditions and sign-off role
- [ ] Print styles: each card prints cleanly on one A4 page
- [ ] Modelled on the Amsterdam and Helsinki algorithm registers and the UK Algorithmic Transparency Recording Standard
- [ ] Footer cites the policy and the AI declaration

## ⬜ Step 5 (optional): Dashboard
- [ ] Counts by status and tools due for review in the next 30 days
- [ ] Recharts only if Lauren agrees to the dependency

## Later ideas
- Collect the "record in the register" notes from each piece of advice into the save form
- Panel sign-in before saving (Neon Auth), so only the panel can edit the register
