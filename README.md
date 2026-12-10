# Byline CMS Starter

A starter site for [Byline CMS](https://bylinecms.app) on
[TanStack Start](https://tanstack.com/start), with a fully server-rendered
public front end and the Byline admin at `/admin`.

<img width="2224" height="1244" alt="byline-starter-screenshot" src="https://github.com/user-attachments/assets/be5c1ec5-ff0d-4bb9-9233-682098fb6f34" />

It includes:

- Collections for pages, news, stories, team bios, galleries, media, photos,
  videos and attachments, with categories, and parts for editable areas of
  coded pages.
- English and Thai content and interface, with English URLs unprefixed and
  Thai URLs under `/th`.
- A home page with a full-height hero from Site settings, a lead story, a
  photo gallery, recent news and a promotion, three of them editable as
  [parts](#parts).
- Story and news pages in two columns, with a sticky sidebar that starts with
  the Recent Stories or Recent News block.
- Site-wide search at `/search`, using Postgres full-text search over pages,
  news and stories.
- Local file storage by default, with S3 as an option.
- A Node-only `Dockerfile` for production.

## Requirements

- Node.js 22.22.2 or later.
- pnpm 12. The exact version is pinned in `package.json` (`packageManager`).
- PostgreSQL 15 to 18, with a database used only by Byline. A Docker
  Compose file for a local Postgres 18 is included in `postgres/`.
- Docker, if you use the local Postgres container or build the production
  image.

## 1. Create your project from the template

Choose one of three ways. The first two create a repository on your GitHub
account; the third makes a local copy only.

### On GitHub

Open
[Byline-CMS/starter.bylinecms.app](https://github.com/Byline-CMS/starter.bylinecms.app),
choose **Use this template**, then **Create a new repository**, and clone the
new repository:

```sh
git clone https://github.com/<your-account>/<your-site>.git
cd <your-site>
```

### With the GitHub CLI

This creates the repository and clones it in one step. `<your-site>` must be a
name not already used on your account:

```sh
gh repo create <your-site> --template Byline-CMS/starter.bylinecms.app --private --clone
cd <your-site>
```

### Clone locally only

To start without creating a repository on GitHub, clone the starter and remove
its remote:

```sh
git clone https://github.com/Byline-CMS/starter.bylinecms.app.git <your-site>
cd <your-site>
git remote remove origin
```

This keeps the starter's commit history, so you can merge its later changes
with `git pull https://github.com/Byline-CMS/starter.bylinecms.app.git main`.
To start from a single commit of your own instead, as a template does:

```sh
rm -rf .git
git init -b main
git add -A
git commit -m "chore: init"
```

When you want the project on GitHub, run this from its folder:

```sh
gh repo create <your-site> --private --source=. --push
```

## 2. Install dependencies

Install pnpm if you don't have it, then install the workspace from the
repository root:

```sh
npm install --global pnpm@12
pnpm install
```

`pnpm-lock.yaml` at the root is the only lockfile. Run pnpm commands from the
root, or from `apps/webapp` for that app's own scripts.

## 3. Configure the environment

Settings live in `apps/webapp`:

- `.env` is committed and holds public `VITE_*` values only: the site name,
  description and CSP switch. A test rejects anything else in it.
- `.env.local` is ignored by git and holds runtime settings and secrets.

Create `.env.local` from the example:

```sh
cp apps/webapp/.env.local.example apps/webapp/.env.local
```

Then fill in at least these four, which are grouped at the top of the file:

| Setting | Value |
|---|---|
| `BYLINE_DB_POSTGRES_CONNECTION_STRING` | The connection string for Byline's database. The default matches the local container in step 4. |
| `BYLINE_JWT_SECRET` | A random secret of at least 32 characters, for example from `openssl rand -base64 48`. |
| `BYLINE_SUPERADMIN_EMAIL` | The email address of the first administrator. |
| `BYLINE_SUPERADMIN_PASSWORD` | That administrator's password. |

The other settings have working local defaults. The AI provider keys are only
needed for the admin's [AI assistant](#ai-assistant).

## 4. Set up the database

Byline needs a dedicated database: its setup script refuses a database that
holds tables Byline does not own.

### Using the included Postgres container

```sh
cd postgres
./postgres.sh up -d
docker exec byline_starter_postgres createdb -U postgres byline_starter
cd ..
```

The container listens on port 5432 with the user `postgres` and the password
`password`, and keeps its data in `postgres/data` (ignored by git). Stop it with
`./postgres.sh down` from `postgres/`.

### Using your own Postgres

Create an empty database and point `BYLINE_DB_POSTGRES_CONNECTION_STRING` in
`apps/webapp/.env.local` at it.

### Install Byline's tables and the first administrator

Before you run these, check that `apps/webapp/.env.local` exists and has the
four settings from [step 3](#3-configure-the-environment) filled in.
`BYLINE_JWT_SECRET`, `BYLINE_SUPERADMIN_EMAIL` and `BYLINE_SUPERADMIN_PASSWORD`
are empty in the example file, and `db:seed-admin` stops with
`Byline database and signing secret must be configured` when the secret is
missing or shorter than 32 characters.

From `apps/webapp`:

```sh
cd apps/webapp
pnpm db:init
pnpm db:seed-admin
cd ../..
```

`db:init` installs the `pgcrypto` extension Byline needs and then Byline's core
storage. On later runs it only checks that the storage is current. It runs
against local databases only. If your own Postgres user may not create
extensions, run `CREATE EXTENSION IF NOT EXISTS pgcrypto;` in the database as
its owner or a superuser first. `db:seed-admin` creates the
administrator from `BYLINE_SUPERADMIN_EMAIL` and `BYLINE_SUPERADMIN_PASSWORD`.

The search index and the analytics tables are created automatically the first
time the app starts.

### Optional: sample content

```sh
cd apps/webapp
pnpm db:seed-content
cd ../..
```

`db:seed-content` fills the site as a sample field journal called Northing:

- Sample pages (About and three legal pages), five news items and five
  stories in English and Thai, published and indexed for search.
- Eight photographs from [Picsum](https://picsum.photos) (Unsplash License) in
  the media collection, six of them also in the photos collection and in one
  gallery.
- The `home` part namespace and the home page's three [parts](#parts).
- The site name, hero headline, summary and hero image in Site settings. The
  name and text are written only while the site still has the default name.

It runs against local databases only, and running it again skips anything
already there. Restart the dev server afterwards if it is running. The seed
scripts are in `apps/webapp/byline/seeds`.

## 5. Start the dev server

From the repository root:

```sh
pnpm dev
```

- The site is at <http://localhost:3000>, and the Thai site at
  <http://localhost:3000/th>.
- The admin is at <http://localhost:3000/admin>. Sign in there as the first
  administrator, with the `BYLINE_SUPERADMIN_EMAIL` and
  `BYLINE_SUPERADMIN_PASSWORD` you set in `apps/webapp/.env.local`.

Without the sample content, the site starts empty: add content in the admin and publish it. A Thai version
appears on the public site once the editor ticks Thai among the document's
advertised languages.

## 6. Build and run for production

```sh
pnpm build
pnpm start
```

`pnpm build` writes the app to `apps/webapp/.output`. It needs no database and
no `.env.local`. `pnpm start` runs the built server with the settings in
`apps/webapp/.env` and `.env.local`.

### Docker

The `Dockerfile` builds an image that runs only Node, as a non-root user, on
port 3000:

```sh
docker build --pull -t byline-starter .
docker run --rm -p 3000:3000 \
  --env-file apps/webapp/.env --env-file apps/webapp/.env.local \
  -v byline-uploads:/app/apps/webapp/uploads \
  byline-starter
```

Settings come from the environment at runtime, never from the image. Inside
the container, `localhost` is the container itself: point the database
connection string at a host the container can reach, such as
`host.docker.internal` for a database on your machine.

## Branding

- **Colours:** the theme's base colours are at the top of
  `apps/webapp/src/ui/styles/overrides.css`; every shade is derived from them.
- **Logo:** the header and footer show `SiteLogo`
  (`apps/webapp/src/ui/components/site-logo.tsx`): the site name from
  `VITE_SITE_NAME`, set in the display type.
- **Icons and social images:** replace `apps/webapp/src/images/brand/mark.svg`
  with your own square mark, then run `pnpm brand:assets` from `apps/webapp`.
  It regenerates the favicons, app icons, social images and web manifest in
  `public/`.

## Storage

Uploads are stored in `apps/webapp/uploads` and served at `/uploads` by
default. In production, keep that folder on a persistent volume, or switch to
S3 by setting `BYLINE_STORAGE=s3` and the `BYLINE_STORAGE_S3_*` settings in
`.env.local`.

## Search

Pages, news and stories are indexed for full-text search, in English and Thai,
into a shared `site` zone. Indexing happens when documents are published,
edited, unpublished or deleted. To add or change what a collection indexes,
edit its `search` setting in `apps/webapp/byline/collections`. To rebuild a
collection's index, use **Reindex** in the admin.

The search page (`/search`) queries the `site` zone in the reader's language.
Thai documents appear only once their Thai version is advertised.

## AI assistant

The starter comes with Byline's AI assistant already registered: a sidebar
panel that opens beside a document form in the admin and writes or rewrites
the text of the fields an editor selects. There is nothing to switch on in
code. The assistant becomes active as soon as `apps/webapp/.env.local` holds
at least one provider key:

| Setting | Provider |
|---|---|
| `ANTHROPIC_API_KEY` | Anthropic |
| `OPENAI_API_KEY` | OpenAI |
| `GOOGLE_API_KEY` | Google (Gemini) |

With no key set, the assistant's button and sidebar do not appear. With more
than one, the editor can choose between the providers that have a key, and
`AI_DEFAULT_PROVIDER` (`openai`, `google` or `anthropic`) names the one
selected first.

The first administrator sees the assistant straight away. Other administrators
see it once their role is granted the `ai.use` ability, which no role holds by
default.

The assistant is registered in `apps/webapp/byline/admin.config.ts` and its
ability in `apps/webapp/byline/server.config.ts`. For models, limits and what a
run reads and writes, see the
[`@byline/ai` package](https://www.npmjs.com/package/@byline/ai) and the Byline
documentation at <https://bylinecms.app>.

## Parts

A part is a small document that holds content blocks (rich text, a gallery, a
banner, any block) for one area of a page whose layout is fixed in code.
Editors change what is in the area; the page decides where it sits and how it
looks. Parts are grouped by namespace, one namespace for each page that uses
them.

The home page reads the published parts in the `home` namespace and places
three of them by path:

| Path                | Where it shows                                  |
| ------------------- | ----------------------------------------------- |
| `home-gallery`      | The dark band between stories and news.         |
| `home-about`        | Under the news, with the part's title above it. |
| `home-promotion`    | Above the footer.                               |

A slot with no published part at its path, or with an empty one, is hidden and
the page closes up. Edit parts in the admin under **Parts**.

To use parts on another page: create a namespace under **Part namespaces**,
read it in the page's loader with `getParts(locale, '<namespace>')`
(`src/modules/content/get-parts.ts`), pick each part with
`partByPath(parts, '<path>')` and render its blocks with `RenderBlocks`. The
home page (`src/routes/$lng/_frontend/index.tsx` and `src/modules/home`) is
the worked example.

## Working with coding agents

The repository carries its own guidance for coding agents, which is also a
useful second read for people:

- `AGENTS.md` describes how the project is put together: the stack, commands,
  the checks to run, the rules the code relies on, the design system, and
  step-by-step recipes for common changes (rebranding, adding a collection, a
  block, a part, a page area or a language).
- `CLAUDE.md` imports `AGENTS.md` for Claude Code and lists the slash commands.
- `specs/css-layer-contract.md` is the full statement of how the site's CSS is
  layered.
- Seven workflows (commit, push, pull request, lint, test, typecheck,
  documentation) live as skills under `.claude/skills/`, with slash commands
  under `.claude/commands/`, and are mirrored under `.agents/skills/` for other
  agents.

## Changing collections

Collection definitions live in `apps/webapp/byline/collections`. After changing
one, regenerate the TypeScript types and commit the result:

```sh
pnpm --filter @starter/webapp byline:generate
```

## Commands

From the repository root:

| Command | Does |
|---|---|
| `pnpm dev` | Starts the dev server on port 3000. |
| `pnpm build` | Builds the app into `apps/webapp/.output`. |
| `pnpm start` | Runs the built app. |
| `pnpm typecheck` | Type-checks the workspace. |
| `pnpm test` | Runs the test suites (jsdom, then node). |
| `pnpm test:built-server-status` | Needs the database running. Builds the site, starts the built server and checks that errors thrown from server functions keep their HTTP status. Run it after a Nitro or Byline update. |
| `pnpm exec biome check .` | Checks formatting and lint without changing files. |
| `pnpm lint` | Applies Biome's safe fixes. Note that it edits files. |
| `pnpm clean` | Removes build output and `node_modules`. |

From `apps/webapp`:

| Command | Does |
|---|---|
| `pnpm db:init` | Installs or checks Byline's core tables in the local database. |
| `pnpm db:seed-admin` | Creates the first administrator. |
| `pnpm db:seed-content` | Adds sample media, pages, news and stories. |
| `pnpm byline:generate` | Regenerates the collection types. |
| `pnpm brand:assets` | Regenerates the favicons, app icons, social images and web manifest from `src/images/brand/mark.svg` and the site name. |

## License

The starter is released under the [MIT License](LICENSE): use it, change it
and ship it as your own site.

Some things in the repository have their own terms:

- **Byline CMS.** The `@byline/*` packages are installed from npm and are
  licensed under the Mozilla Public License 2.0. The MIT License here does not
  change that, and it grants no rights to the Byline name or logo. The feather
  mark in `apps/webapp/src/images/brand/mark.svg` is Byline's: replace it with
  your own (see [Branding](#branding)).
- **Fonts.** The fonts in `apps/webapp/public/fonts` are licensed under the SIL
  Open Font License 1.1. Each folder carries its `OFL.txt`.
- **Sample photographs.** The seed downloads photographs from
  [Picsum](https://picsum.photos), which serves them from Unsplash under the
  Unsplash License. The About page credits each photographer.
