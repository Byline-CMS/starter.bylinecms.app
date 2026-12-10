import { i18nConfig, type Locale } from './i18n-config'

export const pathWithoutLocale = (pathname: string): string => {
  const locale = i18nConfig.locales.find(
    (value) => pathname === `/${value}` || pathname.startsWith(`/${value}/`)
  )
  return locale ? pathname.slice(locale.length + 1) || '/' : pathname
}

export const localeFromPath = (path: string, fallbackToDefault = true): string | undefined => {
  const localeInPath = i18nConfig.locales.find((locale) => {
    return path.startsWith(`/${locale}/`) || path === `/${locale}`
  })
  if (localeInPath != null) {
    return localeInPath
  }
  if (localeInPath == null && fallbackToDefault === true) {
    return i18nConfig.defaultLocale
  }
  return undefined
}

export const isValidLocale = (locale: Locale): boolean => {
  return i18nConfig.locales.includes(locale)
}
