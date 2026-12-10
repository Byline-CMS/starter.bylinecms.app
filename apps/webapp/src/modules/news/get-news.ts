import { pageNumber } from '@/lib/page-input'
import { listContent } from '@/modules/content/read.server'
import type { RoutableLocale } from '@/i18n/i18n-config'

export const getNews = (locale: RoutableLocale, searchParams?: { page?: string }) =>
  listContent('news', locale, { limit: 21, page: pageNumber(searchParams?.page) })
