# Repository Guide

This repository is a starter site for [Byline CMS](https://bylinecms.app): a
public website and the Byline admin in one TanStack Start application. It is a
template, so most people reading this are starting their own site from it.

This file is the shared guide for coding agents and for people new to the
project. `CLAUDE.md` imports it, so every agent reads the same facts. `README.md`
covers first-time setup; this file covers how the project is put together and
how to change it.

Byline itself is not developed here. The `@byline/*` packages come from npm.
Their source is in the `Byline-CMS/bylinecms.dev` repository on GitHub, and
their documentation is at <https://bylinecms.app>. When a question is about how
Byline behaves, read the installed package (its types are in
`apps/webapp/node_modules/@byline/<package>/dist`) or the documentation, and do
not guess.

## Stack

- TanStack Start on Vite 8 and Nitro, with React 19. Pages are rendered on the
  server.
- Byline CMS 7.2 on PostgreSQL. The `@byline/*` packages release together:
  update them together.
- Tailwind CSS 4 and the `@byline/ui` component kit.
- TypeScript 7, Biome 2.6 for linting and formatting, Vitest 5 for tests.
- pnpm 12 (the exact version is pinned in `packageManager`) and Turborepo.
  Node.js 22.22.2 or later.

## Workspaces

| Path | Package | What it is |
|---|---|---|
| `apps/webapp` | `@starter/webapp` | The whole application: public site and admin. |
| `postgres/` | | Docker Compose for a local PostgreSQL. |
| `specs/` | | Design contracts. `css-layer-contract.md` is the one to know. |

`pnpm-lock.yaml` at the root is the only lockfile.

Inside `apps/webapp`:

| Path | Holds |
|---|---|
| `byline/` | Everything Byline: collections, singletons, blocks, fields, admin configuration, seeds and scripts. Imported as `~/…`. |
| `src/routes/` | Routes. `$lng/_frontend` is the public site; `_byline` is the admin and sign-in. |
| `src/modules/` | Features of the public site: `content` (reading from Byline), `home`, `stories`, `news`, `team`, `search`. |
| `src/ui/` | Shared components, block renderers (`ui/byline/blocks`) and styles (`ui/styles`). |
| `src/i18n/` | Interface languages and translations. |
| `vite/` | Build plugins and the CSS guard tests. |

`@/*` resolves to `apps/webapp/src/*` and `~/*` to `apps/webapp/byline/*`.

## Commands

Run these from `apps/webapp`, or from the root as
`pnpm --filter @starter/webapp <script>`.

| Command | Does |
|---|---|
| `pnpm dev` | The dev server on port 3000. Vite allows one dev server for a project at a time. |
| `pnpm build` | A production build into `.output/`. |
| `pnpm start` | The built server, reading `.env` and `.env.local`. |
| `pnpm db:init` | Creates Byline's tables in the configured database. |
| `pnpm db:seed-admin` | Creates the first administrator from `.env.local`. |
| `pnpm db:seed-content` | Adds the sample site to a local database. Safe to run again. |
| `pnpm byline:generate` | Regenerates `byline/generated/collection-types.ts`. |
| `pnpm brand:assets` | Regenerates favicons, app icons, social images and the web manifest. |

From the root, `pnpm dev`, `pnpm build`, `pnpm typecheck` and `pnpm test` run the
same scripts through Turborepo.

## Verification

- **`pnpm lint` edits files.** It runs `biome check --write` with warnings
  hidden. To check without changing anything, run
  `pnpm exec biome check --diagnostic-level=error .` from the root. Two errors
  about SVG titles (`public/favicon.svg` and `src/images/brand/mark.svg`) are
  known and expected. To fix, run `pnpm exec biome check --write <paths>` and
  read the diff.
- `pnpm typecheck` runs `tsc --noEmit`. After changing a collection, block or
  singleton, run `pnpm byline:generate` first: stale generated types cause
  type errors that point away from the cause.
- `pnpm test` runs both test modes. Files named `*.test.ts(x)` run in jsdom;
  files named `*.test.node.ts(x)` run in Node.
  - One mode: `pnpm test:jsdom` or `pnpm test:node`.
  - One file: `pnpm exec vitest run --mode=jsdom <path>` or
    `pnpm exec vitest run --mode=node <path>`, from `apps/webapp`.
- `pnpm test:css` checks the CSS rules described under "Design system".
- `pnpm byline:generate:check` fails when the generated types are stale.
- `pnpm test:built-server-status` builds the app and checks the built server.
  `pnpm test:css-build` checks the built CSS; run it after a build.
- To check that the Byline configuration loads after changing a collection,
  block or singleton, from `apps/webapp`:

  ```sh
  node --import tsx --input-type=module -e "await import('./byline/load-env.ts'); await import('./byline/server.config.ts'); console.log('BOOT OK'); process.exit(0)"
  ```

  It needs the database from `.env.local` to be running.
- Nothing runs on pull requests: `.github/workflows` only cleans up old workflow
  runs. Never say CI checked a change.

## App invariants

**Routes and languages.** The public site lives under
`src/routes/$lng/_frontend`. English URLs have no prefix and Thai URLs start
with `/th`; `src/i18n/locale-rewrite.ts` adds and removes the `/en` prefix so
route code always sees a language. Link with `LangLink`
(`src/i18n/components/lang-link.tsx`) and site paths without a language, such as
`/stories`. The admin is at `/admin` and is outside the language tree.

**Page URLs come from the page's Area field.** A page in the `about` area is at
`/about/<path>`, one in `root` at `/<path>`. Each area has a matching route
folder under `_frontend`, so an area and its route are added together.

**Reading content.** Public pages read published content through
`src/modules/content/read.server.ts` (`listContent`, `getDocument`). A route's
loader calls one server function, defined beside the route in a
`-page.server.ts` file and wrapped with `frontendSurfaceMiddleware`
(`src/lib/server-fn.ts`). Files named `*.server.ts` never reach the browser;
keep database and Byline client code there.

**The admin stays out of public bundles.** `byline/admin.config.ts` and anything
that imports admin React components is loaded only from the `_byline` routes.
Schema files (`schema.ts`) stay free of React; admin presentation goes in
`admin.tsx` beside them.

**Generated files.** `src/routeTree.gen.ts` and
`byline/generated/collection-types.ts` are generated and committed. Never edit
them by hand.

**Environment.** `apps/webapp/.env` is committed and holds public `VITE_*`
values only; a test enforces this. Secrets and local settings go in the ignored
`.env.local` (start from `.env.local.example`). Never print or commit secrets.

**Caching.** Content reads are cached in the server process. Saving, publishing
or deleting in the admin clears the cache through the hooks in
`byline/collections/server-hooks.ts`, which cover every registered collection.
The seed scripts write to the database directly and do not clear it: restart
the dev server after seeding.

**The home page and parts.** The home page's layout is fixed in
`src/routes/$lng/_frontend/index.tsx`. Its hero text and image come from Site
settings. Three areas are editable parts, read from the `home` namespace and
placed by path (`src/modules/home/parts.ts`). A part that is missing,
unpublished or empty is not rendered. The README's "Parts" section explains
parts for editors.

**Sidebars.** A story with blocks in its second sidebar, or a news item with
blocks in its sidebar, is laid out in two columns with the sidebar sticky on the
right (`src/ui/components/layouts/document-layout.tsx`). A new story starts with the Recent Stories block
there and a new news item with Recent News, set as the fields' `defaultValue` in `byline/collections/shared/content.ts`. Byline applies
a default only to documents created in the admin: the seed sets the same blocks
on the sample content itself, and existing documents are not changed.

**Seeding.** `pnpm db:seed-content` refuses to run against a database that is
not local. It skips anything that already exists, and it writes the site name
and hero text to Site settings only while the name is still the default.

## Design system

### How the CSS is layered

The full contract is `specs/css-layer-contract.md`. In short:

- **A Tailwind utility on an element wins** over component, typography and theme
  rules for the same property on that element. Reach for a utility first.
- **The site's own component CSS goes in `@layer components`**, in a `.css` file
  beside the component. This layer ranks below the kit's components, so it
  cannot restyle a kit class.
- **Brand tokens and restyles of kit components go in
  `src/ui/styles/overrides.css`**, in `@layer overrides`, inside
  `@scope (:root:not([data-theme-context="backend"]))`. The scope keeps site
  styles out of the admin.
- Inside that `@scope`, write `:scope` where you would write `:root` or `html`,
  and `:scope.dark .x` or `.x:is(.dark *)` for dark mode. `:root`, `html` and
  `.dark .x` match nothing inside a scope, silently.
- No `!important` and no Tailwind `!` modifiers.
- Do not name a site class after a Byline field (`title`, `summary`,
  `content`…). The admin puts field names on elements, and a site class with the
  same name would style the admin.

Three checks guard this:

| Command | Catches |
|---|---|
| `pnpm test:css` | CSS outside a named layer, `!important`, `!` modifiers, `:root` or `.dark` inside a scope, site classes named after fields, bare element selectors that could reach the admin. |
| `pnpm test:css-build` | The same layer order missing from built stylesheets. Run after `pnpm build`. |
| `pnpm test:css-browser` | Computed styles in a real browser, on a running site. Needs local Chrome and the administrator's credentials in `.env.local`. |

### The look, as built

All of these are set in `src/ui/styles/overrides.css` unless a file is named.

- **Palette.** Slate ink (`--primary-700`) for titles and dark bands; slate
  (`--primary-400`) for dates and quiet text; stone (`--theme-50`) for light
  bands; white; and blaze yellow (`--accent-400`). Each scale is derived from
  one base value at the top of the file.
- **Blaze is a fill, never a text colour on a light ground.** Use it for the
  short bar beside a heading, the call-to-action button, an underline and the
  loading bar, with slate ink text on top of it.
- **Square corners.** `--border-radius-sm` to `-2xl` and Tailwind's `--radius-*`
  are all zero on the public site. Circles keep `--border-radius-full`. To bring
  rounded corners back, change those tokens; do not add `rounded-*` classes one
  by one.
- **Type.** Body text is Inter. Headings `h1` to `h3` inside `.prose`, and
  anything with the class `.site-display`, use Roboto condensed, heavy, in
  sentence case. Use `.site-display` for a heading outside `.prose`.
- **Thai.** Thai pages use Noto Sans Thai for body and headings
  (`src/ui/styles/base/locale-fonts.css`), with looser line height on headings.
- **Motion.** One moment: the home hero's photograph settles and its text rises
  on load, only when the reader has not asked for reduced motion. Do not add
  entrance animations to other sections.
- **Buttons.** Kit buttons are square and slate. `.site-button-blaze` is the one
  call to action a page may have; `.site-button-outline-light` is a second
  action on a dark band.
- **Header.** On the home page the header starts transparent over the hero and
  turns solid after scrolling. The `<header>` carries `data-overlay="true"`
  while transparent, and `src/ui/components/site-header.css` colours the bar
  from it. Controls inside the header inherit its colour.
- **Blocks on coloured bands.** Block renderers paint `var(--block-ground)`
  behind themselves: the page colour by default, transparent inside a home page
  slot. A new block should do the same (`bg-(--block-ground)`).

## Common tasks

Each recipe ends with the checks to run. Paths are relative to `apps/webapp`.

### Rebrand the site

1. Set `VITE_SITE_NAME` and `VITE_SITE_DESCRIPTION` in `.env`. The description
   there is for search engines and the web manifest; the footer shows
   `siteDescription` from `src/i18n/translations`, one per language.
2. Replace `src/images/brand/mark.svg` with a square mark; the icons and
   social images are made from it. The header shows the site name alone: change
   `src/ui/components/site-logo.tsx` if the logo needs a mark.
3. Run `pnpm brand:assets` to regenerate the icons, social images and manifest.
4. Change the base colours, corner tokens and font stacks in
   `src/ui/styles/overrides.css`. Font files live in `public/fonts` and are
   declared in `src/ui/styles/base/fonts.css`.
5. In the admin, open Site settings and set the name, hero headline, summary
   and hero image.
6. Replace the sample photographs, then the photo credit line in the footer
   (`Photographs from Unsplash.` in `src/i18n/translations`) and the "Photo
   credits" list on the About page.
7. Run `pnpm test:css` and look at the site in light and dark.

### Add or change a collection

1. Create `byline/collections/<group>/<name>/schema.ts` with `defineCollection`,
   `admin.tsx` with `defineAdmin`, and an `index.ts` that exports both. Copy a
   small existing one, such as `misc/part-namespace`.
2. Register the collection in `byline/collections/index.ts` and its admin in
   `byline/admin-registry.ts`.
3. Run `pnpm byline:generate` and commit the regenerated types.
4. To read it on the public site, add its type to `src/modules/content/types.ts`
   and read it with `listContent` or `getDocument`.
5. Run the boot check under "Verification", `pnpm typecheck` and `pnpm test`.
   Restart the dev server: a running server keeps the old configuration.

### Add a block

1. Define it in `byline/blocks/<name>-block.ts` with `defineBlock`.
2. Add it to `PART_BLOCKS` (or `CONTENT_BLOCKS`) in
   `byline/collections/shared/content.ts` so editors can choose it.
3. Write its renderer in `src/ui/byline/blocks/<name>-block/index.tsx` and add
   it to `blockComponents` in `src/ui/byline/render-blocks.tsx`. Typecheck fails
   until every block has a renderer.
4. Run `pnpm byline:generate`, `pnpm typecheck`, `pnpm test` and
   `pnpm test:css`, then restart the dev server.

### Add a part and place it on a page

1. In the admin, create the part under Parts, give it the page's namespace and
   a path, add blocks and publish it.
2. In the page's `-page.server.ts`, read the namespace:
   `getParts(lng, '<namespace>')` from `src/modules/content/get-parts.ts`.
3. In the page, pick the part with `partByPath(parts, '<path>')`
   (`src/modules/content/parts.ts`) and render it. On the home page use
   `HomeSlot`; elsewhere pass `part.content` to `RenderBlocks`.
4. To ship the part with the sample site, add it to `sampleParts` in
   `byline/seeds/content-data.ts`.

### Add a page area or a route

1. Add the area to the `area` options in
   `byline/collections/content-types/pages/schema.ts`.
2. Copy `src/routes/$lng/_frontend/about` to a folder named after the area and
   change the area it reads. The route tree regenerates when the dev server or a
   build runs.
3. For a route that is not a CMS page, add a folder with `index.tsx` and, if it
   reads content, a `-page.server.ts` beside it, following
   `src/routes/$lng/_frontend/stories`.
4. Run `pnpm byline:generate` (for the area), `pnpm typecheck` and `pnpm test`.

### Add a language

1. Content language: add it to `contentLocales` in `byline/locales.ts`. This
   step alone is enough to publish in the language: its pages are served under
   `/<code>` with the content in that language and the header, footer and other
   interface text in English. Loaders and content readers take the URL's
   language as a `RoutableLocale`. Components and blocks take the interface
   language as a `Locale`: a page view gets it from `useInterfaceLocale()`, so
   links on a content-only language's page lead back to an interface language.
2. Interface language: add it to `locales` in `src/i18n/i18n-config.ts`, add
   `src/i18n/translations/<code>.json` (copy `en.json`) and register it in
   `src/i18n/translations/index.ts` and `src/i18n/language-map.ts`.
3. Add the language to the lists that still name each one: `availableLanguageMap`
   in `src/infonomic.config.ts`, `availableTranslations` in the home, news,
   stories, team and search `-page.server.ts` files, and `LOCALES` in
   `byline/seeds/content.ts`.
4. If the script needs its own font, add the font files and a rule in
   `src/ui/styles/base/locale-fonts.css`, as Thai does.
5. Run `pnpm typecheck` and `pnpm test`, and open a page in the new language.

The admin's own interface languages are a third, separate list: `adminLocales`
in `byline/locales.ts`. It holds the eight languages Byline's admin is
translated into. Remove a language there to drop it. A language Byline does not
bundle also needs translations for Byline's own namespaces and a JSON file in
`byline/collections/uploads/media/i18n` and `…/photos/i18n`, or the
configuration throws at boot. Collection and field labels are not translated.

### Upgrade Byline or other dependencies

1. Update every `@byline/*` package to the same version, and read that version's
   release notes (`gh release view --repo Byline-CMS/bylinecms.dev`). Its
   "Migrations" section lists changes that can stop the app at startup.
2. Refresh the analytics script when the release changed it:
   `cp node_modules/@byline/analytics-agent/dist/b.js public/b.js`. The test
   `src/analytics-agent-asset.test.node.ts` fails until the copy matches.
3. `keyv` is held at version 5 by `update.ignoreDeps` in `pnpm-workspace.yaml`.
   Leave it until `src/lib/cache/keyv-compat.test.node.ts` says otherwise.
4. Run `pnpm install` from the root and fix any warning it prints, such as a
   deprecated setting in `pnpm-workspace.yaml`.
5. Update the versions under "Stack" in this file, and `$schema` in
   `biome.jsonc` when Biome changed.
6. Run `pnpm byline:generate:check`, the boot check under "Verification",
   `pnpm typecheck`, `pnpm test`, the Biome check, and `pnpm build` followed by
   `pnpm test:css-build`.

## Commits and branches

- Follow `.claude/rules/conventional-commits.md` (the same file is at
  `.agents/rules/`).
- Work on a branch named `<type>/<short-slug>` and open a pull request against
  the default branch.
- Stage explicit paths. Never commit `.env.local`, credentials or database
  dumps.
