import { notFound } from '@tanstack/react-router'

import { getDocument } from '@/modules/content/read.server'
import { getNewsMeta } from '@/modules/news/get-news-meta'
import type { PageInput } from '@/lib/page-input'

export async function loadPage({ params }: PageInput) {
  const { lng, slug } = params
  const doc = slug ? await getDocument(slug, 'news', 2, lng) : null
  if (doc == null) throw notFound()
  return { lng, doc, metadata: await getNewsMeta(lng, doc as any) }
}
