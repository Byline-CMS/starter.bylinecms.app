---
name: test
description: Run or verify tests in this repository. Use when asked to test changes, run all tests, run one Vitest file, or choose the correct webapp test mode.
allowed-tools: Bash, Read, Glob
---

# Run Tests

The webapp's test scripts run `vitest run`. `pnpm test` from the root goes
through Turborepo and runs both modes: jsdom, then Node.

## Choose the suite

| Scope | Files | Command from the repository root |
|---|---|---|
| Everything | both | `pnpm test` |
| jsdom | `*.test.ts(x)` | `pnpm --filter @starter/webapp test:jsdom` |
| Node | `*.test.node.ts(x)` | `pnpm --filter @starter/webapp test:node` |
| CSS rules | `vite/css-*.test.node.ts` | `pnpm --filter @starter/webapp test:css` |

`apps/webapp/vitest.config.ts` picks the files by `--mode`. Read it and
`apps/webapp/package.json` if the names or scripts have changed.

## Run one file

`pnpm --filter @starter/webapp exec vitest run --mode=jsdom <path>`, with the
path relative to `apps/webapp`. Use `--mode=node` for a `*.test.node.ts` file.

Component tests render with `react-dom/server` and read the markup; the project
does not use `@testing-library/react`.

Do not start PostgreSQL or a dev server for an ordinary test request.
`test:built-server-status` builds the app first, and `test:css-browser` needs a
running site: run those only when asked.

Report the commands run, the pass and fail counts, and short failure details.
