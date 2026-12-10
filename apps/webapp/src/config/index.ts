import { booleanSchema, urlSchema } from '@infonomic/schemas'
import { z } from 'zod'

/**
 * Server configuration schema and functions. Note that these
 * values are ONLY available on the server and NOT available
 * at build time and therefore not available to the browser.
 * Values come from `.env` (public, committed) and `.env.local`
 * (private, ignored), loaded into `process.env` at runtime.
 */
const serverSchema = z.object({
  ip: z.string().optional(),
  port: z.coerce.number().int(),
  siteName: z.string(),
  siteDescription: z.string(),
  publicServerUrl: urlSchema,
  privateNetworkDomain: z.string(),
  privateNetworkApplicationPort: z.coerce.number().int(),
  cachingDataRequests: booleanSchema(),
  cachingClusterEnabled: booleanSchema(),
  cachingTtl: z.coerce.number().int().positive().default(60000),
  cachingRefreshThreshold: z.coerce.number().int().nonnegative().default(20000),
  cspEnabled: booleanSchema(),
  log: z.object({
    level: z.string().optional(),
    pretty: booleanSchema(),
  }),
})

type ServerConfig = z.infer<typeof serverSchema>

const initServerConfig = (): ServerConfig =>
  serverSchema.parse({
    ip: process.env.IP,
    port: process.env.PORT ?? 3000,
    siteName: process.env.VITE_SITE_NAME,
    siteDescription: process.env.VITE_SITE_DESCRIPTION,
    publicServerUrl: process.env.PUBLIC_SERVER_URL,
    cspEnabled: process.env.VITE_CSP_ENABLED,
    privateNetworkDomain: process.env.PRIVATE_NETWORK_DOMAIN,
    privateNetworkApplicationPort: process.env.PRIVATE_NETWORK_APPLICATION_PORT,
    cachingDataRequests: process.env.CACHING_DATA_REQUESTS,
    cachingClusterEnabled: process.env.CACHING_CLUSTER_ENABLED,
    cachingTtl: process.env.CACHING_TTL,
    cachingRefreshThreshold: process.env.CACHING_REFRESH_THRESHOLD,
    log: {
      level: process.env.LOG_LEVEL ?? 'info',
      pretty: process.env.LOG_PRETTY,
    },
  })

let cachedServerConfig: ServerConfig

export const getServerConfig = (): ServerConfig => {
  if (cachedServerConfig == null) {
    cachedServerConfig = initServerConfig()
  }
  return cachedServerConfig
}

/** Public allowlist serialized by getRootConfigFn. Only VITE_* defaults are
 * build-time public values; the canonical server URL is read at runtime. */
const publicSchema = z.object({
  bylineAnalyticsEnabled: z.boolean(),
  siteName: z.string(),
  siteDescription: z.string(),
  publicServerUrl: urlSchema,
  cspEnabled: booleanSchema(),
  /** Google Analytics, loaded only after the visitor accepts performance cookies. */
  ga4: z.object({
    enabled: booleanSchema(),
    measurementId: z.string().optional(),
  }),
})

export type PublicConfig = z.infer<typeof publicSchema>

const initPublicConfig = () =>
  publicSchema.parse({
    // Byline's own analytics replaces Plausible (owner, 2026-11-06). On unless
    // BYLINE_ANALYTICS_ENABLED is 'false', matching the ingestion route.
    bylineAnalyticsEnabled: process.env.BYLINE_ANALYTICS_ENABLED !== 'false',
    siteName: process.env.VITE_SITE_NAME,
    siteDescription: process.env.VITE_SITE_DESCRIPTION,
    publicServerUrl: process.env.PUBLIC_SERVER_URL,
    cspEnabled: process.env.VITE_CSP_ENABLED,
    ga4: {
      enabled: process.env.GA4_ENABLED,
      measurementId: process.env.GA4_MEASUREMENT_ID,
    },
  })

let cachedPublicConfig: PublicConfig

export const getPublicConfig = (): PublicConfig => {
  if (cachedPublicConfig == null) {
    cachedPublicConfig = initPublicConfig()
  }
  return cachedPublicConfig
}
