import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { Container, Section } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { useInterfaceLocale } from '@/i18n/hooks/use-locale-navigation'
import { pageHead } from '@/lib/page-head'
import { pageInput } from '@/lib/page-input'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { TeamContent } from '@/modules/team/components/team-content'
import { Breadcrumbs } from '@/ui/components/breadcrumbs'

const loadPageFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(pageInput)
  .handler(async ({ data }) => (await import('./-page.server')).loadPage(data))

export const Route = createFileRoute('/$lng/_frontend/team/$slug/')({
  loader: ({ params }) => loadPageFn({ data: { params, searchParams: {} } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { doc, slug } = Route.useLoaderData() as any
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  const { t } = useTranslations('common')
  return (
    <>
      <div
        id="cms-meta"
        className="invisible max-h-0"
        aria-hidden
        data-collection="bios"
        data-id={doc.id}
      />
      <Section className="pt-6 pb-4">
        <Container className="sm:px-[32px]">
          <Breadcrumbs
            lng={lng}
            breadcrumbs={[
              { label: t('Our Team'), href: '/team' },
              { label: doc?.name, href: `/team/${slug}` },
            ]}
            className="not-prose p-0 mb-2"
          />
        </Container>
      </Section>
      <Section className="pb-4 pt-2 sm:pt-6">
        <Container className="prose  sm:px-[32px] pb-[64px]">
          <TeamContent lng={lng} doc={doc} />
        </Container>
      </Section>
    </>
  )
}
