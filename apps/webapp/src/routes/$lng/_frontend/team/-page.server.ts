import { getMeta } from '@/lib/meta'
import { getTeam } from '@/modules/team/get-team'
import type { PageInput } from '@/lib/page-input'

export async function loadPage({ params }: PageInput) {
  const { lng } = params
  const [bios, metadata] = await Promise.all([
    getTeam(lng),
    getMeta(lng, {
      title: 'Team',
      path: '/team',
      availableTranslations: { en: true, th: true },
    }),
  ])
  return { lng, bios, metadata }
}
