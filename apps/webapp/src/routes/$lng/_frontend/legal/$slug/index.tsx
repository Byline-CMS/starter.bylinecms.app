import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { useInterfaceLocale } from '@/i18n/hooks/use-locale-navigation'
import { pageHead } from '@/lib/page-head'
import { pageInput } from '@/lib/page-input'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { HeroHeader } from '@/ui/components/hero-header'
import { DocumentLayout } from '@/ui/components/layouts/document-layout'

const loadPageFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(pageInput)
  .handler(async ({ data }) => (await import('./-page.server')).loadPage(data))

export const Route = createFileRoute('/$lng/_frontend/legal/$slug/')({
  loader: ({ params }) => loadPageFn({ data: { params, searchParams: {} } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { doc } = Route.useLoaderData()
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  const hero = doc.options?.display === 'full_hero' || doc.options?.display === 'reduced_hero'
  return (
    <>
      <div
        id="cms-meta"
        className="invisible max-h-0"
        aria-hidden
        data-collection="pages"
        data-id={doc.id}
      />
      {hero && (
        <HeroHeader image={doc.featureImage as any} alt={doc.title} size={doc.options?.display} />
      )}
      <DocumentLayout doc={doc as any} lng={lng} />
    </>
  )
}
