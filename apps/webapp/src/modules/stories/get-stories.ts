import { pageNumber } from '@/lib/page-input'
import { listContent } from '@/modules/content/read.server'
import type { RoutableLocale } from '@/i18n/i18n-config'

export const getStories = (locale: RoutableLocale, searchParams?: { page?: string }) =>
  listContent('stories', locale, { limit: 12, page: pageNumber(searchParams?.page) })
