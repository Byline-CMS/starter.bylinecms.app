import {
  getPublicBylineClient,
  getViewerBylineClient,
  isPreviewActive,
} from '@byline/client/server'
import type { QueryPredicate, StoredFileValue } from '@byline/core'

import { cacheKeys, withCache } from '@/lib/cache/with-cache'
import { oncePerRequest } from '@/lib/request-scope'
import { legacySizes } from '@/ui/utils/media-view'
import type { RoutableLocale } from '@/i18n/i18n-config'
import type { ContentCollection, ContentList, ContentTypes, Media } from './types'

function media(
  file: StoredFileValue | undefined,
  fields: Record<string, any> = {},
  id = ''
): Media | null {
  if (!file) return null
  return {
    ...fields,
    id,
    slug: id,
    image: file,
    url: file.storageUrl ?? undefined,
    // media uses `altText`; photos and videos use `alt` (Payload used `alt` throughout).
    alt: String(fields.altText ?? fields.alt ?? fields.title ?? fields.name ?? ''),
    filename: file.originalFilename || file.filename,
    mimeType: file.mimeType,
    width: file.imageWidth ?? undefined,
    height: file.imageHeight ?? undefined,
    filesize: file.fileSize,
    sizes: legacySizes(file),
  } as Media
}
/**
 * Byline populates each related document once per read; a second reference to
 * the same document comes back as `{ _resolved: true, _cycle: true }` with no
 * `document`. On this site that happens when a gallery's cover photo is also
 * one of its gallery items, and the renderer would drop that item. Fill each
 * such placeholder with a copy of the document populated elsewhere in the same
 * tree. Copies keep the result acyclic, so it still serialises.
 */
export function fillCycleReferences<T>(root: T): T {
  const populated = new Map<string, unknown>()
  const collect = (value: any) => {
    if (Array.isArray(value)) return value.forEach(collect)
    if (!value || typeof value !== 'object') return
    if (typeof value.targetDocumentId === 'string' && value.document && !value._cycle)
      populated.set(value.targetDocumentId, value.document)
    for (const item of Object.values(value)) collect(item)
  }
  // `ancestors` holds the documents above the current position, the root
  // included. A marker pointing at one of them is a genuine reference cycle
  // (a self-reference, or A → B → A) and stays unexpanded; expanding it would
  // copy the document into itself without end.
  const fill = (value: any, ancestors: ReadonlySet<string>) => {
    if (Array.isArray(value)) {
      for (const item of value) fill(item, ancestors)
      return
    }
    if (!value || typeof value !== 'object') return
    const target = typeof value.targetDocumentId === 'string' ? value.targetDocumentId : undefined
    if (target && value._cycle && !value.document) {
      if (ancestors.has(target) || !populated.has(target)) return
      value.document = structuredClone(populated.get(target))
    }
    const below = target && value.document ? new Set([...ancestors, target]) : ancestors
    for (const [key, item] of Object.entries(value))
      fill(item, key === 'document' ? below : ancestors)
  }
  collect(root)
  const rootId = (root as { id?: unknown })?.id
  fill(root, new Set(typeof rootId === 'string' ? [rootId] : []))
  return root
}

export const related = (value: any) => (value?.document ? contentView(value.document) : null)

function contentView(document: any): any {
  const { fields } = document
  const result = {
    ...fields,
    id: document.id,
    slug: document.path,
    _status: document.status,
    createdAt: new Date(document.createdAt ?? 0).toISOString(),
    updatedAt: new Date(document.updatedAt ?? 0).toISOString(),
    availableLocales: document.availableLocales ?? [],
    availableTranslations: Object.fromEntries(
      (document.availableLocales ?? []).map((language: string) => [language, true])
    ),
  }
  if (fields.image?.storagePath) return media(fields.image, result, document.id)
  if (fields.file?.storagePath && !fields.image) result.file = fields.file
  for (const name of ['featureImage', 'heroImage', 'image'])
    if (fields[name]?.document) result[name] = related(fields[name])
  // A bio photo is an inline image field; the renderers read it in the same
  // Media shape as a populated upload, with alt text from the bio's name.
  for (const name of ['photo'])
    if (fields[name]?.storagePath)
      result[name] = media(fields[name], { name: fields.name }, document.id)
  if (Array.isArray(fields.namespace))
    result.namespace = fields.namespace.map(related).filter(Boolean)
  if (fields.category)
    result.category = Array.isArray(fields.category)
      ? fields.category.map(related).filter(Boolean)
      : related(fields.category)
  if (fields.contributors)
    result.contributors = fields.contributors.map((row: any) => ({
      relation: related(row.relation),
    }))
  for (const key of ['publishedOn'])
    if (fields[key]) result[key] = new Date(fields[key]).toISOString()
  return result
}

/** Public lists always exclude drafts, including while an editor has preview enabled. */
export async function listContent<C extends ContentCollection>(
  collection: C,
  locale: RoutableLocale,
  options: {
    page?: number
    limit?: number
    where?: QueryPredicate
    sort?: Record<string, 'asc' | 'desc'>
  } = {}
): Promise<ContentList<ContentTypes[C]>> {
  const page = Math.max(1, options.page ?? 1),
    limit = options.limit ?? 20
  const preview = await isPreviewActive()
  const client = getPublicBylineClient()
  const result = await withCache({
    cacheKey: cacheKeys.list(collection, locale, {
      page,
      limit,
      where: options.where,
      sort: options.sort ?? { publishedOn: 'desc' },
    }),
    preview,
    fn: () =>
      client.collection(collection).find({
        locale,
        status: 'published',
        page,
        pageSize: limit,
        populate: '*',
        depth: 2,
        where: options.where,
        sort: options.sort ?? { publishedOn: 'desc' },
      }),
  })
  const totalDocs = result.meta.total,
    totalPages = Math.ceil(totalDocs / limit)
  return {
    docs: result.docs.map(contentView),
    totalDocs,
    limit,
    page,
    totalPages,
    pagingCounter: (page - 1) * limit + 1,
    hasPrevPage: page > 1,
    hasNextPage: page < totalPages,
    prevPage: page > 1 ? page - 1 : null,
    nextPage: page < totalPages ? page + 1 : null,
  }
}

export function getDocument<C extends ContentCollection>(
  path: string,
  collection: C,
  _depth: number,
  locale: RoutableLocale
): Promise<ContentTypes[C] | null> {
  return oncePerRequest(`content:${collection}:${locale}:${path}`, async () => {
    const preview = await isPreviewActive()
    const client = preview ? getViewerBylineClient() : getPublicBylineClient()
    const document = await withCache({
      cacheKey: cacheKeys.details(collection, locale, path),
      preview,
      fn: () =>
        client.collection(collection).findByPath(path, {
          locale,
          status: preview ? 'any' : 'published',
          populate: '*',
          depth: 3,
        }),
    })
    return document ? contentView(fillCycleReferences(structuredClone(document))) : null
  })
}
