import { i18nConfig, type RoutableLocale } from './i18n-config'

export function buildLocalizedPath(locale: RoutableLocale, ...segments: string[]): string {
  const path = segments.filter(Boolean).join('/')
  const prefix = locale === i18nConfig.defaultLocale ? '' : `/${locale}`
  return path ? `${prefix}/${path}` : prefix || '/'
}
