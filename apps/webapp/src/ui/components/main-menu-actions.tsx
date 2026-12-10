'use client'

import { SearchIcon } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import type { Locale } from '@/i18n/i18n-config'

/** Actions at the end of the main menu. Language is switched from the language menu. */
export function MainMenuActions({ initialLocale }: { initialLocale: Locale }) {
  const { t } = useTranslations('common')
  return (
    <div className="main-menu-actions flex items-center gap-2">
      <LangLink
        to="/search"
        lng={initialLocale}
        aria-label={t('Search')}
        title={t('Search')}
        className="site-header-action"
      >
        <SearchIcon width="18px" height="18px" aria-hidden />
      </LangLink>
    </div>
  )
}
