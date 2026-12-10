# syntax=docker/dockerfile:1
#
# Production image: Node only, serving the TanStack Start + Byline app on PORT
# (3000). Nitro serves the built client assets from .output/public, and Byline
# serves local uploads from apps/webapp/uploads; mount a volume there, or use
# S3 storage (BYLINE_STORAGE=s3).
#
#   docker build --pull -t byline-starter .
#   docker run --rm -p 3000:3000 \
#     --env-file apps/webapp/.env --env-file apps/webapp/.env.local \
#     -v byline-uploads:/app/apps/webapp/uploads byline-starter
#
# Runtime settings come from the environment, never from the image: the build
# needs no database and no .env.local.

FROM node:lts-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
WORKDIR /app
# Install the pnpm version pinned by packageManager in package.json.
RUN --mount=type=bind,source=package.json,target=/tmp/package.json \
    npm install --global "pnpm@$(node -p "require('/tmp/package.json').packageManager.split('@')[1].split('+')[0]")"

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/webapp/package.json ./apps/webapp/package.json
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

FROM base AS production-deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/webapp/package.json ./apps/webapp/package.json
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --prod --frozen-lockfile --store-dir /pnpm/store

FROM base AS build
ENV NODE_OPTIONS="--max-old-space-size=8192"
COPY --from=deps /app/node_modules /app/node_modules
COPY --from=deps /app/apps/webapp/node_modules /app/apps/webapp/node_modules
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/webapp apps/webapp
RUN pnpm --filter @starter/webapp build

FROM node:lts-slim
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
WORKDIR /app/apps/webapp
COPY --from=production-deps --chown=node:node /app/node_modules /app/node_modules
COPY --from=production-deps --chown=node:node /app/apps/webapp/node_modules /app/apps/webapp/node_modules
COPY --from=build --chown=node:node /app/package.json /app/package.json
COPY --from=build --chown=node:node /app/apps/webapp/package.json ./package.json
COPY --from=build --chown=node:node /app/apps/webapp/.output ./.output
RUN mkdir -p uploads && chown node:node uploads
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + process.env.PORT + '/elb-status').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
CMD ["node", ".output/server/index.mjs"]
