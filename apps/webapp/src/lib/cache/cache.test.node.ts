import { beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { getCache } from './index'
import type { CacheWithTags } from './tagged-cache'

let cache: CacheWithTags

beforeAll(async () => {
  cache = getCache()
})

beforeEach(async () => {
  await cache.clear()
})

describe('cache', () => {
  it('should store data with tags and key', async () => {
    const tags = ['tag1', 'tag2']
    const key = 'key1'
    const data = { value: 42 }
    const ttl = 60
    await cache.store(key, data, { ttl, tags })
    const result = await cache.retrieve(key)
    expect(result).toEqual(data)
  })

  it('should retrieve data by key', async () => {
    const key = 'key1'
    const data = { value: 42 }
    await cache.store(key, data)
    const result = await cache.retrieve(key)
    expect(result).toEqual(data)
  })

  it('should invalidate data by key', async () => {
    const key = 'key1'
    const data = 'foo'
    await cache.store(key, data)
    await cache.invalidateKey(key)
    const result = await cache.retrieve(key)
    expect(result).toBeNull()
  })

  it('should invalidate data by tag', async () => {
    const tags = ['tag1']
    const key = 'key1'
    const data = 'bar'

    await cache.store(key, data, { tags })
    await cache.invalidateTag(tags[0])
    const result = await cache.retrieve(key)
    expect(result).toBeNull()
  })

  it('should invalidate multiple keys with a shared tag', async () => {
    const tags = ['shared::tag']
    const key1 = 'key1'
    const data1 = 'bar'
    const key2 = 'key2'
    const data2 = 'foo'

    await cache.store(key1, data1, { tags })
    await cache.store(key2, data2, { tags })
    await cache.invalidateTag(tags[0])
    const result1 = await cache.retrieve(key1)
    expect(result1).toBeNull()
    const result2 = await cache.retrieve(key2)
    expect(result2).toBeNull()
  })

  it('should wrap a function with caching', async () => {
    const key = 'key1'
    const tags = ['tag1']
    const ttl = 60
    const fn = async () => 42
    const result = await cache.wrap(key, fn, { ttl, tags })
    expect(result).toEqual(42)
  })
})
