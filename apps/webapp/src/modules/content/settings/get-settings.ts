import {
  getPublicBylineClient,
  getViewerBylineClient,
  isPreviewActive,
} from '@byline/client/server'
import type { SiteSettingsFields } from '@byline/generated-types'

import { cacheKeys, withCache } from '@/lib/cache/with-cache'
import { oncePerRequest } from '@/lib/request-scope'
import type { RoutableLocale } from '@/i18n/i18n-config'

/** Server-only site settings. */
export const getSettings = (locale: RoutableLocale) =>
  oncePerRequest(`site-settings:${locale}`, async () => {
    const preview = await isPreviewActive()
    const client = preview ? getViewerBylineClient() : getPublicBylineClient()
    const document = await withCache({
      cacheKey: cacheKeys.settings(locale),
      preview,
      fn: () => client.singleton('site-settings').get({ locale, populate: '*', depth: 2 }),
    })
    return document?.fields as SiteSettingsFields | null
  })

/** Explicit allowlist for every browser-facing layout. */
export async function getPublicSiteSettings(locale: RoutableLocale) {
  const settings = await getSettings(locale)
  return settings == null
    ? null
    : {
        site: settings.site,
        socialMedia: settings.socialMedia,
        announcements: settings.announcements,
      }
}
