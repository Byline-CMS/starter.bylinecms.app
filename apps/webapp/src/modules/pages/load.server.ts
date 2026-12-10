import { notFound } from '@tanstack/react-router'

import { getDocument } from '@/modules/content/read.server'
import { getPageMeta } from '@/modules/pages/get-page-meta'
import type { PageInput } from '@/lib/page-input'

export async function loadAreaPage({ params }: PageInput, area: string) {
  const { lng, slug } = params
  const doc = slug ? await getDocument(slug, 'pages', 2, lng) : null
  if (doc == null || (doc as { area?: string }).area !== area) throw notFound()
  return { lng, doc, metadata: await getPageMeta(lng, doc as any) }
}
