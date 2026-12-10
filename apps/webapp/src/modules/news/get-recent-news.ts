import { listContent } from '@/modules/content/read.server'
import { RECENT_LIMIT } from '@/modules/content/recent'
import type { RoutableLocale } from '@/i18n/i18n-config'

export const getRecentNews = (locale: RoutableLocale) =>
  listContent('news', locale, { limit: RECENT_LIMIT }).then((result) => result.docs)
