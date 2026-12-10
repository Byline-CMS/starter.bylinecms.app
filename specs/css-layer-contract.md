# CSS layer contract

This document fixes how cascade layers order the styles of the `@byline/ui`
component kit, this site and Tailwind, so that each wins in a predictable place.
It is for anyone writing or reviewing CSS in this project. The short version is
in `AGENTS.md` under "Design system". Paths are relative to `apps/webapp`.

## 1. The contract

> A Tailwind utility applied directly to an element overrides ordinary component,
> typography and theme declarations for the same property on that element.

This matches Tailwind's own design: a component supplies defaults, a theme
adjusts them, and the place where the component is used has the final say.

The contract's limits:

- It is per element and per property. A utility on a parent does not beat a rule
  on its children.
- Two conflicting utilities follow Tailwind's generated order, not their order
  in `className`.
- `@apply` keeps the precedence of the layer it is written in. `@utility`
  belongs in Tailwind's `utilities` layer.
- `!important`, inline styles, animations and transitions are outside the
  contract. Important declarations reverse layer order: an important rule in an
  earlier layer beats one in a later layer. Do not make Tailwind `important`
  globally, and do not raise selector specificity as a substitute for layering.

## 2. Layer order

The full order, from lowest to highest precedence:

```text
base, byline-base, theme, byline-theme, byline-functional, byline-typography,
components, byline-components, overrides, byline-utilities, utilities
```

| Layer | Owner | Holds |
|---|---|---|
| `base`, `theme`, `components`, `utilities` | Tailwind | Tailwind's own output |
| `byline-*` (except `byline-utilities`) | `@byline/ui` | The kit's reset, tokens, typography and components |
| `components` | This site | The site's own component CSS, including CSS modules |
| `overrides` | This site | Brand tokens and restyles of kit components |
| `byline-utilities` | `@byline/ui` | Kit utilities, kept below Tailwind's |
| `utilities` | Tailwind | Utilities: the final say |

**The site establishes the full order before any other stylesheet can establish
a partial one.** A layer's position is fixed where its name first appears in any
stylesheet, and React hoists route stylesheet links above an inline `<style>`
in production. So the order is stated in two places, and both are needed:

- `src/ui/styles/layer-order.ts` holds the statement. `src/routes/__root.tsx`
  renders it in a `<style>` as the first element in `<head>`, which covers
  development.
- The PostCSS plugin in `vite/layer-order.ts`, registered in `vite.config.ts`,
  prepends the same statement to every stylesheet, which covers production
  builds.

## 3. Placement rules

| Kind of rule | Layer | Scope |
|---|---|---|
| Site component CSS (global sheets and CSS modules) | `@layer components` | Its own classes |
| Restyles of kit components or kit typography | `@layer overrides` | Inside `@scope (:root:not([data-theme-context="backend"]))` |
| Brand tokens and palettes (custom properties) | `@layer overrides` | The same scope, on `:scope` |
| Anything unlayered | Not allowed | Except the documented exceptions in section 4 |

Notes:

- `components` ranks **below** the kit's `byline-components`. A rule that
  restyles a kit class belongs in `overrides` (`src/ui/styles/overrides.css`),
  not `components`; in `components` it loses to the kit.
- CSS modules are not exempt. Unique class names prevent collisions, not cascade
  conflicts. Wrap each module's rules in `@layer components { … }`.
- A stylesheet can also be layered where it is imported:
  `@import "./x.css" layer(components);`.
- The theme context keeps site styles out of the admin. `src/routes/__root.tsx`
  sets `data-theme-context` on `<html>` from the route's `staticData`: `public`
  for the website and `backend` for the Byline admin. Being on `<html>` keeps
  dialogs that render outside the page in the right theme. `<html>` also carries
  the class `byline-ui`, which turns on the kit's reset and base styles
  everywhere, so any unscoped site rule could reach the admin: site-wide rules
  need the `backend` exclusion.
- Do not give a site class the name of a Byline field. The admin marks each
  field's element with the field's name, so a site rule for `.title` would
  style every field called `title`.
- Inside `@scope`, a selector without `:scope` or `&` matches only **below** the
  scoping root. These scopes are rooted at `<html>`, which also carries `.dark`,
  so `:root { … }`, `html { … }` and `.dark .x { … }` written inside a scope
  never match, and nothing reports it. Write `:scope { … }`,
  `:scope.dark .x { … }`, or `.x:is(.dark *)`.

## 4. Exceptions

An unlayered rule or a `!` modifier is allowed only with a comment stating why,
and an entry in the `exceptions` list in `vite/css-layer-contract.test.node.ts`.
Reasonable cases are rare:

- a reduced-motion rule that must beat inline scroll behaviour;
- overriding inline styles set by a third-party script.

This site has no exceptions today.

## 5. Checks

Run these from `apps/webapp`.

| Command | What it checks |
|---|---|
| `pnpm test:css` | Every site declaration is in a named layer; no `!important` and no `!` utility modifiers; selectors inside a scope are anchored to `:scope`; no site class is named after a Byline field; no bare element selector can reach the admin. |
| `pnpm test:css-build` | The built stylesheets in `.output/` carry the full layer order. Run `pnpm build` first. |
| `pnpm test:css-browser` | In a real browser, on a running site: a utility beats kit, site and override rules, in light and dark, on the public site and in the admin; site CSS matches nothing in the admin. Needs local Chrome and the administrator's email and password in `.env.local`. |
