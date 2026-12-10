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

export const Route = createFileRoute('/$lng/_frontend/stories/$slug/')({
  loader: ({ params }) => loadPageFn({ data: { params, searchParams: {} } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { doc } = Route.useLoaderData() as any
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  const displayHero =
    doc.options?.display === 'full_hero' || doc.options?.display === 'reduced_hero'
  // A separate hero image wins, unless the feature image is chosen as the hero;
  // with neither, the feature image is the hero.
  const heroImage = displayHero
    ? doc.useFeatureImageAsHero === true
      ? (doc.featureImage ?? undefined)
      : (doc.heroImage ?? doc.featureImage ?? undefined)
    : undefined
  return (
    <>
      <div
        id="cms-meta"
        className="invisible max-h-0"
        aria-hidden
        data-collection="stories"
        data-id={doc.id}
      />
      {displayHero && <HeroHeader image={heroImage} alt={doc.title} size={doc.options?.display} />}
      <DocumentLayout doc={doc} path="/stories" label="Stories" lng={lng} />
    </>
  )
}
