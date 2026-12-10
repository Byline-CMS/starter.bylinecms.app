---
name: test
description: Run the correct test suite. Pass a file path for one test, or no arguments for a complete pass.
allowed-tools: Bash, Read, Glob, Skill
argument-hint: "[path/to/file.test.ts]"
---

Invoke the `test` skill and follow it exactly. Pass `$ARGUMENTS` through as the
optional test path.

`pnpm test` from the root runs both modes. Use the scoped commands in the skill
for one mode or one file.
