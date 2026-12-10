import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { Container, Section } from '@byline/ui/react'
import cx from 'clsx'

import { useTranslations } from '@/i18n/client'
import { useInterfaceLocale } from '@/i18n/hooks/use-locale-navigation'
import { pageHead } from '@/lib/page-head'
import { pageInput, pageNumber, pickSearch } from '@/lib/page-input'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { NewsItemIndex } from '@/modules/news/components/news-item-index'
import { Breadcrumbs } from '@/ui/components/breadcrumbs'
import { RouterPager } from '@/ui/components/router-pager'

const loadPageFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(pageInput)
  .handler(async ({ data }) => (await import('./-page.server')).loadPage(data))

const searchKeys = ['page'] as const

export const Route = createFileRoute('/$lng/_frontend/news/')({
  validateSearch: (search: Record<string, unknown>) => pickSearch(search, searchKeys),
  loaderDeps: ({ search }) => pickSearch(search, searchKeys),
  loader: ({ params, deps }) => loadPageFn({ data: { params, searchParams: deps } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { qs, news } = Route.useLoaderData()
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  const { t } = useTranslations('common')
  const page = pageNumber(qs?.page)
  return (
    <>
      <div id="cms-meta" className="invisible max-h-0" aria-hidden data-collection="news" />
      <Section>
        <Container className={cx('content prose bg-white dark:bg-canvas-900 pt-[16px]')}>
          <Breadcrumbs
            lng={lng}
            breadcrumbs={[{ label: t('News'), href: '/news' }]}
            className="not-prose p-0 mb-2"
          />
        </Container>
      </Section>
      <Section>
        <Container className="prose bg-white dark:bg-canvas-900">
          <div className="options flex flex-col sm:flex-row items-start sm:items-center  mt-2 mb-5">
            <h1 className="title">{t('News')}</h1>
            <RouterPager
              className="sm:ml-auto not-prose"
              lng={lng}
              page={page}
              count={news?.totalPages != null ? news.totalPages : 1}
              showFirstButton
              showLastButton
              componentName="pagerTop"
              aria-label="Top Pager"
            />
          </div>
          <div className="mb-4">
            <div className="mb-2 sm:grid sm:grid-cols-auto-fit-320 gap-5">
              {news?.docs?.map((doc: any) => (
                <NewsItemIndex key={doc.slug} doc={doc} lng={lng} />
              ))}
            </div>
          </div>
          <div className="options flex flex-col sm:flex-row items-start sm:items-center mb-5">
            <RouterPager
              className="sm:ml-auto not-prose"
              lng={lng}
              page={page}
              count={news?.totalPages != null ? news.totalPages : 1}
              showFirstButton
              showLastButton
              componentName="pagerBottom"
              aria-label="TBottom Pager"
            />
          </div>
        </Container>
      </Section>
    </>
  )
}
