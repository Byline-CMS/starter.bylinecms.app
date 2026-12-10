---
name: writing-docs
description: Create, revise, tighten, or review documentation for this repository. Use for READMEs, setup guidance, design contracts, and any document that must stay aligned with the current application and CMS.
allowed-tools: Bash, Read, Glob, Grep, Edit, Write
---

# Write Repository Documentation

Write from the current code, configuration and tests. Do not reconstruct
behaviour from memory, and do not assume another Byline site works the same way.

## Where facts belong

1. `README.md` is for someone setting the project up: requirements, install,
   database, running, branding.
2. `AGENTS.md` is the guide to how the project is built and how to change it. A
   correction to a project fact goes there first. `CLAUDE.md` imports it; keep
   each fact in one place.
3. `specs/` holds design contracts, such as the CSS layer contract.
4. Byline's own behaviour is documented at <https://bylinecms.app>. Link to it;
   do not restate it here.
5. When two documents disagree, fix the stale one. Do not write a third version.

## Match the document

- **README:** orient the reader, then link deeper. Keep it short.
- **Guide or recipe:** exact working directory, files, commands and the result
  to expect.
- **Contract or decision note:** the rule, its limits, and why the alternatives
  were turned down.

Only the skill files carry YAML front matter, because their tooling needs it.

## Voice

- Open with what the document is and who needs it.
- Plain, direct sentences. Define a project term on first use.
- Short paragraphs, tables for comparisons, real commands over general claims.
- Paths, symbols, environment variables and commands in code style.
- No secrets, personal data or private infrastructure detail. This is a public
  template: no references to other sites or clients.

## Before finishing

1. Run every command you quote, from the directory you say to run it in.
   `pnpm lint` writes files; do not present it as a check.
2. Check relative links and heading anchors by hand.
3. Search for facts or paths your edit makes stale, including under `.agents/`
   and `.claude/`.
4. Run `git diff --check` and read the Markdown in the diff.
