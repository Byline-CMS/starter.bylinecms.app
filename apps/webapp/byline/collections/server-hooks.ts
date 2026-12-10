import type { CollectionHooks, ServerHooksConfig, SingletonHooks } from '@byline/core'

import { invalidateCms } from '@/lib/cache/with-cache'
import { collections } from './index'
import { indexDocument, removeFromIndex } from './search-index'

const contentHooks = {
  afterCreate: invalidateCms,
  afterUpdate: invalidateCms,
  afterSystemFieldsChange: invalidateCms,
  afterStatusChange: invalidateCms,
  afterUnpublish: invalidateCms,
  afterDelete: invalidateCms,
  afterTreeChange: invalidateCms,
} satisfies CollectionHooks

/**
 * Collections that declare `search` also keep the search index in step. Cache
 * invalidation runs first, so a failed index call never leaves a stale cache.
 */
const searchableHooks = {
  ...contentHooks,
  afterCreate: async (context) => {
    await invalidateCms()
    await indexDocument(context.collectionPath, context.documentId)
  },
  afterUpdate: async (context) => {
    await invalidateCms()
    await indexDocument(context.collectionPath, context.documentId)
  },
  afterSystemFieldsChange: async (context) => {
    await invalidateCms()
    await indexDocument(context.collectionPath, context.documentId)
  },
  afterStatusChange: async (context) => {
    await invalidateCms()
    await indexDocument(context.collectionPath, context.documentId)
  },
  afterUnpublish: async (context) => {
    await invalidateCms()
    await indexDocument(context.collectionPath, context.documentId)
  },
  afterDelete: async (context) => {
    await invalidateCms()
    await removeFromIndex(context.collectionPath, context.documentId)
  },
} satisfies CollectionHooks

const settingsHooks = {
  afterSave: invalidateCms,
  afterStatusChange: invalidateCms,
  afterUnpublish: invalidateCms,
} satisfies SingletonHooks

/** Kept out of shared schemas so cache/runtime imports remain server-only. */
export const serverHooks = {
  collections: Object.fromEntries(
    collections.map((collection) => [
      collection.path,
      collection.path === 'site-settings'
        ? settingsHooks
        : 'search' in collection && collection.search
          ? searchableHooks
          : contentHooks,
    ])
  ),
} satisfies ServerHooksConfig
