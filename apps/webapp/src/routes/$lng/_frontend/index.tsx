import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { useInterfaceLocale } from '@/i18n/hooks/use-locale-navigation'
import { pageHead } from '@/lib/page-head'
import { pageInput } from '@/lib/page-input'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { partByPath } from '@/modules/content/parts'
import { Hero } from '@/modules/home/components/hero'
import { HomeSlot } from '@/modules/home/components/home-slot'
import { News } from '@/modules/home/components/news'
import { Stories } from '@/modules/home/components/stories'
import { HOME_PARTS } from '@/modules/home/parts'

const loadPageFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(pageInput)
  .handler(async ({ data }) => (await import('./-page.server')).loadPage(data))

export const Route = createFileRoute('/$lng/_frontend/')({
  loader: ({ params }) => loadPageFn({ data: { params, searchParams: {} } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { hero, parts, featuredStory } = Route.useLoaderData()
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  // The layout is fixed here. The three slots show parts from the `home` namespace, placed by
  // path; a slot whose part is missing, unpublished or empty renders nothing.
  return (
    <>
      <Hero lng={lng} headline={hero.headline} summary={hero.summary} image={hero.image} />
      <Stories lng={lng} featured={featuredStory} />
      <HomeSlot
        id="home-gallery"
        part={partByPath(parts, HOME_PARTS.gallery)}
        lng={lng}
        tone="ink"
        bleed
        heading
      />
      <News lng={lng} />
      <HomeSlot id="home-about" part={partByPath(parts, HOME_PARTS.about)} lng={lng} heading />
      <HomeSlot
        id="home-promotion"
        part={partByPath(parts, HOME_PARTS.promotion)}
        lng={lng}
        bleed
      />
    </>
  )
}
