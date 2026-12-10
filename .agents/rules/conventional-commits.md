# Conventional Commits

Commits in this repository use the conventional commit format.

## Format

```text
type(scope): lowercase message in past tense
```

## Types

- `feat`: a new feature or a significant enhancement
- `fix`: a bug fix
- `chore`: maintenance with no change in behaviour
- `refactor`: restructuring with no intended change in behaviour
- `docs`: documentation only
- `test`: tests added or changed
- `style`: formatting or whitespace only, not CSS behaviour
- `ci`: CI or deployment automation
- `perf`: performance improvements

Use `chore(deps)` for dependency updates.

## Scope

Optional, and only when the change is confined to one area: `fix(search)`,
`feat(byline)`, `feat(home)`. Leave it out for changes that cut across areas.

## Style

- Start the subject after the colon in lowercase.
- Prefer past tense: `updated`, `added`, `fixed`, `removed`, `renamed`.
- Keep the subject to one short line with no full stop.
- Add a body when the reason is not obvious from the subject, or when the
  commit removes content or data someone may later look for.

## Examples

- `feat(home): added a part slot under the hero`
- `feat(byline): added a venue collection`
- `fix(search): indexed thai summaries`
- `docs: explained parts in the readme`
- `chore(deps): updated byline to 7.2`
