---
name: git-commit
description: Create a git commit in this repository using its conventional commit format. Use when the user asks to commit, commit the current changes, or finish a task by committing a clearly scoped change. Accepts an optional message hint.
allowed-tools: Bash
---

# Commit Changes

Follow `.claude/rules/conventional-commits.md`. Do not invent types.

1. Run `git status` without `-uall`, `git diff --staged` and `git diff` to see
   the whole worktree.
2. Run `git log --oneline -10` and match the repository's current style.
3. Separate unrelated changes from the requested commit. Stage explicit paths;
   never `git add -A`. For a large change, prefer several scoped commits.
4. Never commit `.env.local`, credentials, private keys or database dumps.
   `apps/webapp/.env` holds public `VITE_*` values only. Personal permissions
   belong in the ignored `.claude/settings.local.json`, not in the tracked
   `.claude/settings.json`.
5. If a collection, block or singleton changed, confirm
   `byline/generated/collection-types.ts` was regenerated and is staged.
6. Choose `type(scope): lowercase message in past tense`. A message hint is
   intent, not permission to ignore the format.
7. Commit with `git commit -m "type(scope): message"`.
8. Run `git status` and report the hash, the subject and anything still
   uncommitted.
