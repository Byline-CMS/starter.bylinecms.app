import { getMeta } from '@/lib/meta'
import type { RoutableLocale } from '@/i18n/i18n-config'
import type { Bio } from '@/modules/content/types'

export async function getTeamMeta(
  lng: RoutableLocale,
  path: string,
  doc: Bio
): Promise<any | null> {
  if (doc?.name != null) {
    const options = {
      title: doc.name,
      path: `/${path}/${doc.slug}`,
      availableTranslations: doc.availableTranslations,
    }
    return await getMeta(lng, options)
  }
  return { title: 'Not Found' }
}
