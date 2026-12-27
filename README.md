# EthiChat

EthiChat is a tool designed to help K-12 learning communities make ethical choices about AI tools deployed in their setting. A school's AI review panel answers 17 questions based on the *Ethical AI Policy for K-12 Schools (v1)*, gets a verdict, and records the decision in a public AI register.

## Run it

1. Install Node.js 20 or later.
2. `npm install`
3. Copy `.env.example` to `.env.local` and add your Neon connection string (only needed from step 3 of the roadmap).
4. `npm run dev`, then open http://localhost:3000.

`npm test` runs the verdict tests. See `CLAUDE.md` for how the project works, `docs/ROADMAP.md` for the build plan, and `AI-DECLARATION.md` for how AI was used.
