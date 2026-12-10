---
name: create-pr
description: Open or update a GitHub pull request for the current branch. Pass an optional issue number or title hint.
allowed-tools: Bash, Read, Skill, AskUserQuestion
argument-hint: "[optional issue number or title hint]"
---

Invoke the `github-pr` skill and follow it exactly. Pass `$ARGUMENTS` through as
the optional issue number or title hint.
