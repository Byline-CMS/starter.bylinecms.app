---
name: github-pr
description: Create or update a GitHub pull request for the current branch. Use when asked to open a PR, submit work for review, or push and create a PR. Handles the base branch, project-standard titles, and verification evidence.
allowed-tools: Bash, Read, AskUserQuestion
---

# Create a GitHub Pull Request

Create or update a pull request with `gh`, in the repository `origin` points at.

## Rules

1. The base is the repository's default branch unless the user names another.
   Confirm it with `gh repo view --json defaultBranchRef`; never target a branch
   the user has not agreed to.
2. Use `<type>/<short-slug>` feature branches, with the type from
   `.claude/rules/conventional-commits.md`.
3. Describe intent and approach, not a file-by-file diff.
4. Never include `.env.local` values, credentials, connection strings, provider
   API keys or CMS data. Check `gh repo view --json visibility` before assuming
   the text stays private.
5. Keep branch, diff, push and PR in one session; do not delegate this workflow.

## Workflow

1. Establish the current state, with the agreed base as `<base>`:

   ```sh
   git status
   git branch --show-current
   git log --oneline origin/<base>..HEAD
   gh pr view --json number,url,baseRefName,title,body
   ```

   Treat "no pull requests found" from `gh pr view` as no existing PR; report
   authentication or network failures.

2. Take the PR's reason from the user's request and any linked issue. Never
   invent a problem statement.
3. If on the default branch, create a feature branch before committing or
   pushing.
4. Commit outstanding work with the `git-commit` skill, then inspect the
   outgoing commits and push with upstream tracking.
5. Compare `git diff origin/<base>...HEAD --stat` and the full diff against the
   stated intent. Stop on unrelated changes.
6. Create or update the PR with a conventional-commit title and this body,
   leaving out empty sections:

   ```markdown
   ### Why?

   [The problem or the outcome requested.]

   ### How?

   [The approach in one or two sentences.]

   ### Verification

   [Only commands actually run, and their real results.]
   ```

   Add `Closes #<number>` only when the work resolves that issue.
7. Before mentioning CI, read `.github/workflows`. In the starter nothing runs
   on pull requests. Never claim checks ran without evidence.
8. Return the PR URL.
