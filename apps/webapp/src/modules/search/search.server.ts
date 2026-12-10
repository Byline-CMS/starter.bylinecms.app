/**
 * Site-wide search over the `site` zone: every collection whose `search`
 * config lists `zones: ['site']` (pages, news and stories). Runs through the
 * public client, so only published, advertised content is returned, matched
 * in the page's locale.
 */
import { getPublicBylineClient } from '@byline/client/server'

import { documentHref } from '@/lib/document-href'
import { MAX_QUERY_LENGTH, SEARCH_PAGE_SIZE, type SiteSearchResult } from './search'
import type { RoutableLocale } from '@/i18n/i18n-config'

export async function searchSite({
  query,
  lng,
  page,
}: {
  query: string
  lng: RoutableLocale
  page: number
}): Promise<SiteSearchResult> {
  const trimmed = query.trim().slice(0, MAX_QUERY_LENGTH)
  if (trimmed.length === 0) return { query: trimmed, page: 1, total: 0, totalPages: 0, hits: [] }

  const results = await getPublicBylineClient().search({
    query: trimmed,
    zone: 'site',
    locale: lng,
    limit: SEARCH_PAGE_SIZE,
    offset: (page - 1) * SEARCH_PAGE_SIZE,
    hydrate: true,
  })

  const hits = results.hits.flatMap((hit) => {
    if (hit.path == null) return []
    const fields = (hit.document?.fields ?? {}) as Record<string, unknown>
    const summary = typeof fields.summary === 'string' ? fields.summary : null
    return [
      {
        id: `${hit.collectionPath}:${hit.documentId}`,
        collection: hit.collectionPath,
        title: hit.title,
        href: documentHref(hit.collectionPath, hit.path, fields),
        snippet: hit.highlights?.body?.[0] ?? null,
        summary,
      },
    ]
  })

  return {
    query: trimmed,
    page,
    total: results.total,
    totalPages: Math.ceil(results.total / SEARCH_PAGE_SIZE),
    hits,
  }
}
