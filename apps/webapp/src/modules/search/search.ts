/** Shared shapes for site search; safe to import from client components. */

export const SEARCH_PAGE_SIZE = 10
/** Longer queries are cut, well inside the provider's own limit. */
export const MAX_QUERY_LENGTH = 200

export interface SiteSearchHit {
  id: string
  collection: string
  title: string
  href: string
  /** A matched snippet with `<mark>` delimiters; render with `<Highlight>`, never as HTML. */
  snippet: string | null
  summary: string | null
}

export interface SiteSearchResult {
  query: string
  page: number
  total: number
  totalPages: number
  hits: SiteSearchHit[]
}
