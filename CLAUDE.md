# CLAUDE.md

Guidance for Claude Code when working in this repository.

@AGENTS.md

## Workflows

Repository workflows live as skills under `.claude/skills/`, with matching slash
commands under `.claude/commands/`. `.agents/` mirrors the same seven workflows
for agents that read `AGENTS.md` instead. When a workflow changes, update both
trees.

| Command | Skill | Does |
|---|---|---|
| `/commit` | `git-commit` | A conventional commit of a clearly scoped change |
| `/push` | `git-push` | Review and push outgoing commits |
| `/create-pr` | `github-pr` | Open or update a pull request |
| `/lint-fix` | `lint-fix` | A Biome check or write pass |
| `/test` | `test` | The right Vitest command |
| `/typecheck` | `typecheck` | `tsc --noEmit` across the monorepo |
| `/document` | `writing-docs` | Repository documentation |

## Standing instructions

- `pnpm lint` writes files. To check, run
  `pnpm exec biome check --diagnostic-level=error .`; to fix, prefer
  `pnpm exec biome check --write <paths>`.
- Before changing styles, read "Design system" in `AGENTS.md`, and run
  `pnpm test:css` afterwards.
- After changing a collection, block or singleton, run `pnpm byline:generate`
  and restart the dev server.
- After updating dependencies, follow "Upgrade Byline or other dependencies"
  in `AGENTS.md`: a Byline release can change `public/b.js` and add migration
  steps.
- Keep `AGENTS.md`, these workflows and the skills in step with the code as it
  changes, including each Byline upgrade.
