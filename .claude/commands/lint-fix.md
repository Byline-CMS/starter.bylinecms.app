---
name: lint-fix
description: Run Biome and apply requested lint or formatting fixes. Pass optional paths to narrow the write scope.
allowed-tools: Bash, Read, Skill
argument-hint: "[optional paths]"
---

Invoke the `lint-fix` skill and follow its fix path. Pass `$ARGUMENTS` through as
the optional paths.

The command name authorizes the write pass, not unrelated edits. Prefer
`pnpm exec biome check --write <paths>` to `pnpm lint`, read the diff afterwards
and report what changed.
