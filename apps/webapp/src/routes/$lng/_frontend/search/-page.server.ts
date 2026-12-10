import { getMeta } from '@/lib/meta'
import { pageNumber } from '@/lib/page-input'
import { searchSite } from '@/modules/search/search.server'
import type { PageInput } from '@/lib/page-input'

export async function loadPage({ params, searchParams }: PageInput) {
  const { lng } = params
  const [result, metadata] = await Promise.all([
    searchSite({ query: searchParams.q ?? '', lng, page: pageNumber(searchParams.page) }),
    getMeta(lng, {
      title: 'Search',
      path: '/search',
      availableTranslations: { en: true, th: true },
    }),
  ])
  return { lng, result, metadata }
}
