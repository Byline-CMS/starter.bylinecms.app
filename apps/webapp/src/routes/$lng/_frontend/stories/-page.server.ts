import { getMeta } from '@/lib/meta'
import { getStories } from '@/modules/stories/get-stories'
import type { PageInput } from '@/lib/page-input'

export async function loadPage({ params, searchParams }: PageInput) {
  const { lng } = params
  const [stories, metadata] = await Promise.all([
    getStories(lng, searchParams),
    getMeta(lng, {
      title: 'Stories',
      path: '/stories',
      availableTranslations: { en: true, th: true },
    }),
  ])
  return { lng, qs: searchParams, stories, metadata }
}
