import { listContent } from '@/modules/content/read.server'
import type { RoutableLocale } from '@/i18n/i18n-config'
import type { Part } from '@/modules/content/types'

/**
 * The published parts in one namespace, selected in the query: a part matches
 * when at least one of its namespaces has this path. A page then places each
 * part by its own path with `partByPath`. An unknown namespace returns none.
 *
 * `path` inside `$some` was checked against Postgres on Byline 7.1.0.
 */
export async function getParts(locale: RoutableLocale, namespace: string): Promise<Part[]> {
  const { docs } = await listContent('parts', locale, {
    where: { namespace: { $some: { path: namespace } } },
    sort: { path: 'asc' },
    limit: 50,
  })
  return docs
}
