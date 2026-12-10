import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { Container, Section } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { useInterfaceLocale } from '@/i18n/hooks/use-locale-navigation'
import { pageHead } from '@/lib/page-head'
import { pageInput, pickSearch } from '@/lib/page-input'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { SearchForm } from '@/modules/search/components/search-form'
import { SearchResults } from '@/modules/search/components/search-results'
import { Breadcrumbs } from '@/ui/components/breadcrumbs'
import { RouterPager } from '@/ui/components/router-pager'

const loadPageFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(pageInput)
  .handler(async ({ data }) => (await import('./-page.server')).loadPage(data))

const searchKeys = ['q', 'page'] as const

export const Route = createFileRoute('/$lng/_frontend/search/')({
  validateSearch: (search: Record<string, unknown>) => pickSearch(search, searchKeys),
  loaderDeps: ({ search }) => pickSearch(search, searchKeys),
  loader: ({ params, deps }) => loadPageFn({ data: { params, searchParams: deps } }),
  head: ({ loaderData }) => pageHead(loaderData?.metadata),
  component: PageView,
})

function PageView() {
  const { result } = Route.useLoaderData()
  // Components take the interface language: on a content-only language's page,
  // interface text and links fall back to it.
  const lng = useInterfaceLocale()
  const { t } = useTranslations('common')
  return (
    <Section>
      <Container className="prose bg-white dark:bg-canvas-900 pt-[16px] pb-16">
        <Breadcrumbs
          lng={lng}
          breadcrumbs={[{ label: t('Search'), href: '/search' }]}
          className="not-prose p-0 mb-2"
        />
        <h1 className="title mt-2">{t('Search')}</h1>
        {/* Keyed by query so the field resets when the URL's query changes. */}
        <SearchForm key={result.query} lng={lng} query={result.query} />
        {result.query !== '' && (
          <p className="mt-4 text-sm">
            {t('searchResultCount', { count: result.total, query: result.query })}
          </p>
        )}
        <SearchResults lng={lng} result={result} />
        {result.totalPages > 1 && (
          <RouterPager
            className="mt-8 not-prose"
            lng={lng}
            page={result.page}
            count={result.totalPages}
            componentName="searchPager"
            aria-label={t('Search results pages')}
          />
        )}
      </Container>
    </Section>
  )
}
