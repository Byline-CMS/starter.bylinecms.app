import { getServerConfig } from '@/config'
import { getMeta } from '@/lib/meta'
import { getParts } from '@/modules/content/get-parts'
import { related } from '@/modules/content/read.server'
import { getSettings } from '@/modules/content/settings/get-settings'
import { HOME_NAMESPACE } from '@/modules/home/parts'
import { getFeaturedStory } from '@/modules/stories/get-featured-story'
import type { PageInput } from '@/lib/page-input'

/**
 * Everything the home page needs beyond the layout's recent lists, in one
 * server function, so client-side navigation makes one request.
 */
export async function loadPage({ params }: PageInput) {
  const { lng } = params
  const [settings, metadata, parts, featuredStory] = await Promise.all([
    getSettings(lng),
    getMeta(lng, { availableTranslations: { en: true, th: true } }),
    getParts(lng, HOME_NAMESPACE),
    getFeaturedStory(lng),
  ])
  const config = getServerConfig()
  // Site settings supply the hero; the site name and description in .env are the fallback.
  return {
    lng,
    hero: {
      headline: settings?.site?.heroHeadline || settings?.site?.name || config.siteName,
      summary: settings?.site?.summary || config.siteDescription,
      image: related(settings?.site?.heroImage),
    },
    parts,
    featuredStory,
    metadata,
  }
}
