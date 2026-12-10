---
name: document
description: Create or revise repository documentation using its document types and voice.
allowed-tools: Bash, Edit, Glob, Grep, Read, Write, Skill, AskUserQuestion
argument-hint: "[optional path/to/document.md] [optional brief]"
---

Invoke the `writing-docs` skill and follow it exactly.

Treat the first argument as the target when it is a Markdown path, relative to
the repository root unless absolute. Pass the rest as the brief. With no path,
infer the target from the conversation; ask only when several destinations
remain plausible after looking.
