import { getMeta } from '@/lib/meta'
import { socialImage } from '@/ui/utils/social-image'
import type { RoutableLocale } from '@/i18n/i18n-config'
import type { Story } from '@/modules/content/types'

export async function getStoryMeta(lng: RoutableLocale, doc: Story): Promise<any | null> {
  if (doc?.title != null) {
    const options = {
      title: doc.title,
      availableTranslations: doc.availableTranslations,
      description: doc?.summary,
      path: `/stories/${doc.slug}`,
    }
    const image = socialImage(doc.featureImage as any)
    if (image != null) return await getMeta(lng, { ...options, image })
    return await getMeta(lng, options)
  }
  return { title: 'Not Found' }
}
