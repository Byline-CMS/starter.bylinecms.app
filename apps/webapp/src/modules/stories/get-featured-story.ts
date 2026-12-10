import { listContent } from '@/modules/content/read.server'
import type { RoutableLocale } from '@/i18n/i18n-config'
import type { Story } from '@/modules/content/types'

/** The most recent published story marked Featured, from all stories, or null. */
export const getFeaturedStory = (locale: RoutableLocale): Promise<Story | null> =>
  listContent('stories', locale, { where: { featured: true }, limit: 1 }).then(
    (result) => result.docs[0] ?? null
  )
