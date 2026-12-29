# Start

1. Check that `context/current-feature.md` has a goal and requirements, and isn't already Done. If not, stop and suggest `/feature load`.
2. Get onto the right branch:
   - On `main`: get the latest version with `git pull --ff-only`, then make a branch named after the feature: `feature/...`, `docs/...` or `ci/...`
   - On a branch for this feature: stay on it
   - On any other branch, or if files that don't belong to this feature are uncommitted: stop and ask
   - If a git command fails, explain it and stop. Never throw away changes to make it work
3. Give a short plan: the files to create or change, in order, and any new packages or database changes. **Wait for Lauren to say go.**
4. After the go, set the status to In progress.
5. Build one requirement at a time. After each one:
   - check that it works
   - say in two or three plain sentences what changed and why, comparing React or TypeScript ideas to plain JavaScript where it helps
   - tick it only if it has really been checked
   - pause so Lauren can look or ask questions before the next one

Follow `context/coding-standards.md`. Before using a Next.js API, read its guide in `node_modules/next/dist/docs/`.

Next: `/feature review`
