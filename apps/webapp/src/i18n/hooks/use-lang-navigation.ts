import { useCallback } from 'react'
import { useRouter } from '@tanstack/react-router'

import { usePathname } from '@/lib/navigation'
import { setLanguageFn } from '../set-language-fn'
import { stripRoutableLocalePrefix } from './use-locale-navigation'
import type { Locale } from '../i18n-config'

/** Keeps query-only navigation on the current page while preserving its locale. */
export function useLangNavigation(lng: Locale) {
  const router = useRouter()
  const pathname = usePathname()
  const getHref = useCallback(
    (href: string, locale: Locale = lng) => {
      const prefix = locale === 'en' ? '' : `/${locale}`
      const clean = stripRoutableLocalePrefix(pathname)
      if (href.startsWith('?')) return `${prefix}${clean}${href}`
      if (href === '.') return `${prefix}${clean}` || '/'
      return `${prefix}/${href.replace(/^\//, '')}`
    },
    [lng, pathname]
  )
  const navigate = useCallback(
    async ({
      href,
      locale = lng,
      replace = false,
      scroll = true,
      smoothScrollToTop = false,
    }: {
      href: string
      locale?: Locale
      replace?: boolean
      scroll?: boolean
      smoothScrollToTop?: boolean
    }) => {
      if (locale !== lng) await setLanguageFn({ data: { lng: locale } })
      await router.navigate({ href: getHref(href, locale), replace, resetScroll: scroll })
      if (smoothScrollToTop) window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [lng, getHref, router]
  )
  return { navigate, getHref }
}
