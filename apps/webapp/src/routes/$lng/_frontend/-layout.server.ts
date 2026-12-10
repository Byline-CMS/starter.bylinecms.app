import { getRecentNews } from '@/modules/news/get-recent-news'
import { getRecentStories } from '@/modules/stories/get-recent-stories'
import type { RoutableLocale } from '@/i18n/i18n-config'

/** The recent lists every public page shares: the home page and the recent-items blocks. */
export async function loadLayoutContent(lng: RoutableLocale) {
  const [recentNews, recentStories] = await Promise.all([getRecentNews(lng), getRecentStories(lng)])
  return { recentNews, recentStories }
}
