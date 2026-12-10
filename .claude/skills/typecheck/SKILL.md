---
name: typecheck
description: Run TypeScript type checking across this pnpm monorepo. Use when asked to typecheck, check TypeScript, verify type safety, or include the repository's typecheck in a validation pass.
allowed-tools: Bash
---

# Typecheck the Monorepo

Run `pnpm typecheck` from the repository root. Turborepo runs `tsc --noEmit` in
each workspace; at present that is only `@starter/webapp`.

For the one workspace: `pnpm --filter @starter/webapp typecheck`.

Do not use `pnpm build` in its place: `vite build` is not a full TypeScript
check.

If a collection, block or singleton changed, or a Byline upgrade changed the
type generator, regenerate the types first with
`pnpm --filter @starter/webapp byline:generate`. Stale generated types cause
errors that point away from the cause; `byline:generate:check` confirms it.

Report errors grouped by file. When clean, say so plainly.
