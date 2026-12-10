import { listContent } from '@/modules/content/read.server'
import type { RoutableLocale } from '@/i18n/i18n-config'

export const getTeam = (locale: RoutableLocale) =>
  listContent('bios', locale, { limit: 100, sort: { order: 'asc' } })
