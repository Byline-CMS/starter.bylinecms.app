---
name: git-push
description: Push the current branch or its commits to the remote repository. Use when the user asks to push, publish the branch, or send local commits to origin. Inspect the worktree, upstream, and outgoing commits before pushing.
allowed-tools: Bash
---

# Push Commits

1. Run `git status --short --branch` and report uncommitted changes that will
   stay local. Do not imply they are part of the push.
2. Read the current branch and its upstream. Never guess the remote or branch.
   If there is no remote, stop and say so.
3. With an upstream, inspect `git log @{u}..HEAD --oneline`. Without one, use
   `git push -u origin <branch>` only once the target is clear.
4. Stop if there are no outgoing commits.
5. Scan the outgoing commits for secrets, credentials, private URLs or unrelated
   work. Show the user the commits and the destination and wait for a clear
   yes, unless their request already approved that exact push.
6. Run the push without force. Never add `--force` or `--force-with-lease`
   unless the user asks for history to be rewritten and the target has been
   checked.
7. Report the pushed range and upstream, or give the failure as printed without
   retrying destructively.
