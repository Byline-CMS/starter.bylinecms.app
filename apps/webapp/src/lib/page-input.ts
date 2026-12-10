import { isRoutableLocale, type RoutableLocale } from '@/i18n/i18n-config'

export interface PageInput {
  params: Record<string, string> & { lng: RoutableLocale }
  searchParams: Record<string, string>
}

/**
 * Keep only the search keys a route's loader reads. Everything else, tracking
 * parameters such as `utm_source` and `fbclid` included, is dropped, so it
 * neither reaches the loader's strict schema (a 404) nor reruns the loader.
 * Values pass through; the loader still validates them.
 *
 * Use it in `loaderDeps`, not only `validateSearch`: the router merges a
 * route's validated search over its parents' (`{ ...parentSearch,
 * ...strictSearch }`), and the root passes the raw query through, so
 * `validateSearch` alone cannot remove a key. In `validateSearch` it only
 * types the route's search.
 */
export function pickSearch<K extends string>(
  search: Record<string, unknown>,
  keys: readonly K[]
): Partial<Record<K, unknown>> {
  const picked: Partial<Record<K, unknown>> = {}
  for (const key of keys) if (search[key] !== undefined) picked[key] = search[key]
  return picked
}

export function pageInput(input: {
  params: Record<string, string>
  searchParams: Record<string, unknown>
}): PageInput {
  if (!input?.params || !isRoutableLocale(input.params.lng))
    throw new Response('Bad Request', { status: 400 })
  if (Object.values(input.params).some((value) => typeof value !== 'string'))
    throw new Response('Bad Request', { status: 400 })
  const searchParams: Record<string, string> = {}
  for (const [key, value] of Object.entries(input.searchParams ?? {})) {
    if (!['string', 'number', 'boolean'].includes(typeof value))
      throw new Response('Bad Request', { status: 400 })
    searchParams[key] = String(value)
  }
  return { params: input.params as PageInput['params'], searchParams }
}

/** A list's page number. Anything that is not a positive integer is page 1, as `?page=abc` was. */
export function pageNumber(value: unknown): number {
  const page = Number.parseInt(String(value ?? ''), 10)
  return Number.isInteger(page) && page > 0 ? page : 1
}
