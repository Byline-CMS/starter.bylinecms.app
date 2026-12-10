import { getServerConfig } from '../../config'
import { getCacheManager } from './cache-manager'
import { invalidateClusterCacheKey, invalidateClusterCacheTag } from './cluster-manager'
import { type CacheWithTags, TaggedCache } from './tagged-cache'

const createTagsManager = (): CacheWithTags => {
  const cache = getCacheManager()
  return new TaggedCache(cache)
}

let cache: CacheWithTags | undefined

export const getCache = (): CacheWithTags => {
  cache ??= createTagsManager()
  return cache
}

export async function store(
  key: string,
  data: any,
  options?: { ttl?: number; tags?: string[] }
): Promise<void> {
  const cache = getCache()
  await cache.store(key, data, options)
}

export function storeFunction<T, Args extends unknown[]>(
  key: string,
  fn: (...args: Args) => Promise<T>,
  options?: { ttl?: number; refreshThreshold?: number; tags?: string[] }
): (...args: Args) => Promise<T> {
  const cache = getCache()

  // Return a function that accepts the arguments for `fn`
  return async (...args: Args): Promise<T> => {
    // Use the internal cache.wrap method
    return await cache.wrap(key, () => fn(...args), options)
  }
}

export async function retrieve(key: string): Promise<any | null> {
  const cache = getCache()
  return await cache.retrieve(key)
}

export async function invalidateTag(tag: string): Promise<void> {
  await getCache().invalidateTag(tag)
  if (getServerConfig().cachingClusterEnabled) {
    void invalidateClusterCacheTag(tag).catch((error) => {
      console.error('[cache] cluster tag invalidation failed', error)
    })
  }
}

export async function invalidateKey(key: string): Promise<void> {
  await getCache().invalidateKey(key)
  if (getServerConfig().cachingClusterEnabled) {
    void invalidateClusterCacheKey(key).catch((error) => {
      console.error('[cache] cluster key invalidation failed', error)
    })
  }
}

export async function clear(): Promise<true> {
  const cache = getCache()
  return await cache.clear()
}
