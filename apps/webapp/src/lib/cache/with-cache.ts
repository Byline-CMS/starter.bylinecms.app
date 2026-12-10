import { getServerConfig } from '@/config'
import { getCache, invalidateTag } from './index'

// All public CMS reads share a tag: populated relations and rich-text embeds
// make a small site's full invalidation simpler than a dependency graph.
const CMS_TAG = 'cms'
let generation = 0

export const cacheKeys = {
  details: (collection: string, locale: string, path: string) =>
    JSON.stringify(['cms', 'published', 'details', collection, locale, path]),
  list: (collection: string, locale: string, query: unknown) =>
    JSON.stringify(['cms', 'published', 'list', collection, locale, query]),
  settings: (locale: string) => JSON.stringify(['cms', 'published', 'settings', locale]),
  sitemap: (collection: string) => JSON.stringify(['cms', 'published', 'sitemap', collection]),
}

/** The in-process read cache. Request-specific/preview reads always bypass it. */
export async function withCache<T>({
  cacheKey,
  preview = false,
  fn,
}: {
  cacheKey: string
  preview?: boolean
  fn: () => Promise<T>
}): Promise<T> {
  const config = getServerConfig()
  if (preview || !config.cachingDataRequests) return fn()
  return getCache().wrap(`${generation}:${cacheKey}`, fn, {
    tags: [CMS_TAG],
    ttl: config.cachingTtl,
    refreshThreshold: Math.min(config.cachingRefreshThreshold, config.cachingTtl - 1),
  })
}

export async function invalidateCms(): Promise<void> {
  // An in-flight read/refresh can finish after a write; its old-generation
  // result must never become a hit for a subsequent request.
  generation++
  await invalidateTag(CMS_TAG)
}
