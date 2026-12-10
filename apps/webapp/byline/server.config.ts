import { analyticsIgnoredPaths } from '@/lib/analytics-paths'
import 'reflect-metadata'
import { getRequestIP } from '@tanstack/react-start/server'

import { type AdminStore, registerAdminAbilities } from '@byline/admin'
import {
  createAuthMaintenanceTasks,
  createPasskeyRequestLimiter,
  createPasswordSignInLimiter,
  JwtSessionProvider,
} from '@byline/admin/auth'
import { registerAiAbilities } from '@byline/ai'
import { createAnalytics, defineAnalyticsRollupTask, registerAnalytics } from '@byline/analytics'
import { migrate as migrateAnalytics, postgresAnalyticsStore } from '@byline/analytics-postgres'
import { getAdminBylineClient } from '@byline/client/server'
import { type BylineCore, initBylineCore } from '@byline/core'
import { pgAdapter } from '@byline/db-postgres'
import { createAdminStore } from '@byline/db-postgres/admin'
import { createClientIpResolver } from '@byline/host-tanstack-start/integrations/client-ip'
import { registerTanstackStartHostBridge } from '@byline/host-tanstack-start/integrations/host-bridge'
import {
  lexicalEditorEmbedServer,
  lexicalEditorPopulateServer,
  lexicalEditorToMarkdownServer,
  lexicalEditorToTextServer,
} from '@byline/richtext-lexical/server'
import { migrate as migrateSearch, postgresSearch } from '@byline/search-postgres'
import { localStorageProvider } from '@byline/storage-local'
import { s3StorageProvider } from '@byline/storage-s3'

import { collections } from './collections'
import { serverHooks } from './collections/server-hooks'
import { i18n } from './i18n'
import { routes } from './routes'

declare global {
  var __starterBylineCore: Promise<BylineCore<AdminStore>> | undefined
}

async function buildCore(): Promise<BylineCore<AdminStore>> {
  const connectionString = process.env.BYLINE_DB_POSTGRES_CONNECTION_STRING
  const signingSecret = process.env.BYLINE_JWT_SECRET
  if (!connectionString || !signingSecret || signingSecret.length < 32)
    throw new Error('Byline database and signing secret must be configured')
  const db = pgAdapter({ connectionString, collections, defaultContentLocale: 'en', max: 10 })
  const adminStore = createAdminStore(db.drizzle)
  const limiter = createPasswordSignInLimiter(adminStore.signInRateLimits, signingSecret)
  const resolveClientIp = createClientIpResolver({
    trustedProxyHeader: process.env.BYLINE_TRUSTED_CLIENT_IP_HEADER || undefined,
    resolvePeerIp: () =>
      getRequestIP() ?? (process.env.NODE_ENV === 'development' ? '127.0.0.1' : null),
  })
  // Passkeys: disabled until site trust is configured. Setting any
  // one of the four variables enables validation, so a partial configuration
  // fails at boot. Never infer the relying party or origins from request
  // headers. The RP ID is the domain enrolled credentials belong to; changing
  // it strands every existing passkey.
  const passkeys = [
    process.env.BYLINE_PASSKEY_RP_ID,
    process.env.BYLINE_PASSKEY_RP_NAME,
    process.env.BYLINE_PASSKEY_ORIGINS,
    process.env.BYLINE_PASSKEY_ALLOW_HTTP_LOCALHOST,
  ].some((value) => value !== undefined)
    ? {
        rpId: process.env.BYLINE_PASSKEY_RP_ID ?? '',
        rpName: process.env.BYLINE_PASSKEY_RP_NAME ?? '',
        origins:
          process.env.BYLINE_PASSKEY_ORIGINS?.split(',').map((origin) => origin.trim()) ?? [],
        allowInsecureLocalhost: process.env.BYLINE_PASSKEY_ALLOW_HTTP_LOCALHOST === 'true',
      }
    : undefined
  // Ceremonies have no account identity at challenge creation, so they get
  // their own network limiter, bucketed by the same client address as
  // password sign-in. It shares the password limiter's cleanup task.
  const passkeyRequests = passkeys
    ? {
        limiter: createPasskeyRequestLimiter(adminStore.signInRateLimits, signingSecret),
        resolveClientIp,
      }
    : undefined
  const analyticsEnabled = process.env.BYLINE_ANALYTICS_ENABLED !== 'false'
  const analytics = analyticsEnabled
    ? registerAnalytics(
        createAnalytics({
          store: postgresAnalyticsStore({ pool: db.pool }),
          publicDomains: [new URL(process.env.PUBLIC_SERVER_URL ?? 'http://localhost:3000').host],
          ignoredPathPrefixes: analyticsIgnoredPaths,
        })
      )
    : undefined
  registerTanstackStartHostBridge()
  const storage =
    process.env.BYLINE_STORAGE === 's3'
      ? s3StorageProvider({
          bucket: process.env.BYLINE_STORAGE_S3_BUCKET!,
          region: process.env.BYLINE_STORAGE_S3_REGION!,
          accessKeyId: process.env.BYLINE_STORAGE_S3_ACCESS_KEY_ID,
          secretAccessKey: process.env.BYLINE_STORAGE_S3_SECRET_ACCESS_KEY,
          publicUrl: process.env.BYLINE_STORAGE_S3_PUBLIC_URL,
          cacheControl: 'public, max-age=31536000, immutable',
        })
      : localStorageProvider({ uploadDir: './uploads', baseUrl: '/uploads' })
  const core = await initBylineCore<AdminStore>({
    collections,
    hooks: serverHooks,
    i18n,
    routes,
    db,
    adminStore,
    storage,
    sessionProvider: new JwtSessionProvider({ passkeys, store: adminStore, signingSecret }),
    // The same passkey settings must reach both the provider and core.
    passkeys,
    passkeyRequests,
    passwordSignIn: { limiter, resolveClientIp },
    fields: {
      richText: {
        embed: lexicalEditorEmbedServer({ getClient: getAdminBylineClient }),
        populate: lexicalEditorPopulateServer({ getClient: getAdminBylineClient }),
        toMarkdown: lexicalEditorToMarkdownServer(),
        toText: lexicalEditorToTextServer(),
      },
    },
    // Postgres full-text search on the same pool and database. Collections opt
    // in through their `search` config; collections/server-hooks.ts keeps the
    // index in step, and the admin Reindex action rebuilds a collection.
    search: postgresSearch({ pool: db.pool, defaultLocale: 'en' }),
    scheduledPublication: { enabled: true },
    recurringTasks: [
      ...createAuthMaintenanceTasks(adminStore),
      limiter.cleanupTask,
      ...(analytics ? [defineAnalyticsRollupTask({ analytics })] : []),
    ],
  })
  analytics?.setLogger(core.logger)
  // The search driver owns its schema (numbered SQL in @byline/search-postgres).
  // Apply it after core's storage check and before any traffic. A failure
  // degrades search but must not stop the site, so it is logged, not thrown.
  try {
    await migrateSearch(db.pool, { log: (message) => console.log(message) })
  } catch (error) {
    console.error('[search-postgres] migrate failed; search may be unavailable:', error)
  }
  // Analytics owns its own migration stream. It runs after core so core's
  // storage check comes before any analytics DDL, and it stays fatal: a
  // configured analytics subsystem must migrate before routes and the rollup
  // task can run. The scheduler starts only after this module resolves.
  if (analytics) await migrateAnalytics(db.pool, { log: (message) => console.log(message) })
  registerAdminAbilities(core.abilities)
  // `ai.use` gates the AI assistant. No role holds it by default; grant it per role.
  // The assistant offers Byline's curated models for every provider with an API key.
  registerAiAbilities(core.abilities)
  return core
}
globalThis.__starterBylineCore ??= buildCore()
await globalThis.__starterBylineCore
