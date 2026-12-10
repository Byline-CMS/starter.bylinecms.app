import { notFound } from '@tanstack/react-router'

import { getMeta } from '@/lib/meta'
import { getDocument } from '@/modules/content/read.server'
import type { PageInput } from '@/lib/page-input'

/** A bio at `/team/<slug>`. A draft or an unknown slug is a 404. */
export async function loadBioPage({ params }: PageInput, root: string) {
  const { lng, slug } = params
  const doc: any = slug ? await getDocument(slug, 'bios', 1, lng) : null
  if (doc == null) throw notFound()
  const metadata = await getMeta(lng, {
    title: doc.name,
    path: `${root}/${doc.slug}`,
    availableTranslations: doc.availableTranslations,
  })
  return { lng, doc, slug, metadata }
}
