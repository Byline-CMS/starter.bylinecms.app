import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { Container, Section } from '@byline/ui/react'
import cx from 'clsx'

import { useTranslations } from '@/i18n/client'
import { useInterfaceLocale } from '@/i18n/hooks/use-locale-navigation'
import { pageHead } from '@/lib/page-head'
import { pageInput } from '@/lib/page-input'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { TeamItemIndex } from '@/modules/team/components/team-item-index'
import { Breadcrumbs } from '@/ui/components/breadcrumbs'
import { HeroHeader } from '@/ui/components/hero-header'

const loadPageFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(pageInput)
  .handler(async ({ data }) => (await import('./-page.server')).loadPage(data))

export const Route = createFileRoute('/$lng/_frontend/team/')({
  loader: ({ params }) => loadPageFn({ data: { params, searchParams: {} } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { bios } = Route.useLoaderData()
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  const { t } = useTranslations('common')
  return (
    <>
      <HeroHeader alt="Teams" size="reduced_hero" />
      <Section className="bg-white dark:bg-canvas-900">
        <Container className="pt-[12px]">
          <Breadcrumbs
            lng={lng}
            breadcrumbs={[{ label: t('Our Team'), href: '/team' }]}
            className="not-prose p-0 mb-2"
          />
        </Container>
        <Container
          className={cx(
            'content prose  bg-white dark:bg-canvas-900 pb-[32px] mb-[32px] sm:px-[32px]'
          )}
        >
          <h1 className="title m-0 mb-4">{t('Our Team')}</h1>
          <div className="mb-2 grid grid-cols-auto-fit-240 gap-4">
            {bios?.docs?.map((doc: any) => (
              <TeamItemIndex lng={lng} path="team" key={doc.id} doc={doc} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
