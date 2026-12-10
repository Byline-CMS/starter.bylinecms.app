'use client'

import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { Highlight } from './highlight'
import type { Locale } from '@/i18n/i18n-config'
import type { SiteSearchResult } from '../search'

const COLLECTION_LABELS = {
  pages: 'Page',
  news: 'News',
  stories: 'Story',
} as const

export function SearchResults({ lng, result }: { lng: Locale; result: SiteSearchResult }) {
  const { t } = useTranslations('common')
  if (result.query === '') return null
  if (result.hits.length === 0)
    return <p className="mt-6">{t('No results found. Try different words.')}</p>

  return (
    <ol className="not-prose mt-6 flex list-none flex-col gap-6 p-0">
      {result.hits.map((hit) => {
        const label = COLLECTION_LABELS[hit.collection as keyof typeof COLLECTION_LABELS]
        return (
          <li key={hit.id} className="m-0">
            {label != null && (
              <span className="text-sm uppercase tracking-wide text-gray-600 dark:text-gray-300">
                {t(label)}
              </span>
            )}
            <h2 className="m-0 mt-1 text-xl font-semibold">
              <LangLink to={hit.href} lng={lng} className="underline-offset-2 hover:underline">
                {hit.title}
              </LangLink>
            </h2>
            {hit.snippet != null ? (
              <p className="m-0 mt-1 [&_mark]:bg-primary-100 [&_mark]:text-inherit dark:[&_mark]:bg-primary-700">
                <Highlight text={hit.snippet} />
              </p>
            ) : (
              hit.summary != null && <p className="m-0 mt-1">{hit.summary}</p>
            )}
          </li>
        )
      })}
    </ol>
  )
}
