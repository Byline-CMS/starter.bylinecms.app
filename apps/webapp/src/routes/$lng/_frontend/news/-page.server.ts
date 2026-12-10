import { getMeta } from '@/lib/meta'
import { getNews } from '@/modules/news/get-news'
import type { PageInput } from '@/lib/page-input'

export async function loadPage({ params, searchParams }: PageInput) {
  const { lng } = params
  const [news, metadata] = await Promise.all([
    getNews(lng, searchParams),
    getMeta(lng, { title: 'News', path: '/news', availableTranslations: { en: true, th: true } }),
  ])
  return { lng, qs: searchParams, news, metadata }
}
