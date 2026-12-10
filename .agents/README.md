# Agent configuration

This directory holds repository workflows for agents that read `AGENTS.md` and
discover skills under `.agents/skills/`.

| Workflow | Skill |
|---|---|
| Conventional commits | `.agents/skills/git-commit/` |
| Push the current branch | `.agents/skills/git-push/` |
| Create or update a pull request | `.agents/skills/github-pr/` |
| Check or fix Biome diagnostics | `.agents/skills/lint-fix/` |
| Run tests | `.agents/skills/test/` |
| Typecheck the monorepo | `.agents/skills/typecheck/` |
| Write repository documentation | `.agents/skills/writing-docs/` |

The same seven workflows exist under `.claude/skills/` and `.claude/commands/`
for Claude Code. When a workflow changes, update both trees. The `.agents` copy
of each skill has no `allowed-tools` line and points at `.agents/rules/`.

`.agents/rules/conventional-commits.md` and
`.claude/rules/conventional-commits.md` must stay identical.

The permission list in `.claude/settings.json` has no equivalent here: other
agent runtimes bring their own sandbox and approval settings.
