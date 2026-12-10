---
name: lint-fix
description: Check or fix Biome lint and formatting diagnostics in this repository. Use when asked to lint, format, auto-fix issues, run Biome, or include linting in a validation pass. Distinguish check-only requests from requests that authorize edits.
allowed-tools: Bash, Read
---

# Check or Fix Lint Issues

Run from the repository root. The configuration is `biome.jsonc`, extended by
`apps/webapp/biome.jsonc`.

- To check without editing, run
  `pnpm exec biome check --diagnostic-level=error .`. Two errors about SVG
  titles, in `apps/webapp/public/favicon.svg` and
  `apps/webapp/src/images/brand/mark.svg`, are known; anything else is new.
  Drop `--diagnostic-level=error` to see warnings as well.
- Only when the user asks to fix, format or auto-fix, run
  `pnpm exec biome check --write <paths>`. It applies safe fixes only.
- **Do not use `pnpm lint` to check.** It is
  `biome check --write --diagnostic-level=error`: it writes fixes across the
  workspace and hides warnings. Run it only when the user asks for it by name.
- Never add `--unsafe` yourself.

After a write pass, read `git diff` and summarise only what the command changed.
Report remaining diagnostics with their paths.
