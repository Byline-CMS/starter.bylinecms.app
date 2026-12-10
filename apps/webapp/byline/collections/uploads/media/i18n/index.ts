/**
 * `webapp-media-admin` namespace bundle for the custom media list view.
 *
 * Extensions drop their own namespace rather than overriding `byline-admin`
 * keys; components address it via `useTranslation('webapp-media-admin')`.
 * Composed with `adminTranslations(...)` through `mergeTranslations` in
 * `byline/i18n.ts`.
 *
 * Ships the eight languages Byline's admin is translated into, matching
 * `adminLocales` in `byline/locales.ts`. If an admin locale without a bundle
 * is added, `mediaAdminTranslations` throws at config
 * time with the file to create — a loud failure rather than silent English.
 */

import type { LocaleCode, NamespaceTranslations, TranslationBundle } from '@byline/i18n'
import { mergeTranslations } from '@byline/i18n'

import de from './de.json'
import en from './en.json'
import es from './es.json'
import fr from './fr.json'
import it from './it.json'
import ko from './ko.json'
import th from './th.json'
import zhCN from './zh-CN.json'

/** The namespace this extension owns. */
export const MEDIA_ADMIN_NAMESPACE = 'webapp-media-admin'

const BUNDLES: Readonly<Partial<Record<LocaleCode, NamespaceTranslations>>> = {
  en: en as NamespaceTranslations,
  fr: fr as NamespaceTranslations,
  es: es as NamespaceTranslations,
  de: de as NamespaceTranslations,
  it: it as NamespaceTranslations,
  'zh-CN': zhCN as NamespaceTranslations,
  ko: ko as NamespaceTranslations,
  th: th as NamespaceTranslations,
}

/** Locale codes for which this extension ships a translation in-tree. */
export const bundledLocales: readonly LocaleCode[] = Object.freeze(Object.keys(BUNDLES))

export interface MediaAdminTranslationsOptions {
  locales?: readonly LocaleCode[]
}

/**
 * Build a `TranslationBundle` carrying the `webapp-media-admin` namespace for
 * each requested locale.
 *
 * @throws when a requested code is not in `bundledLocales`.
 */
export function mediaAdminTranslations(
  options: MediaAdminTranslationsOptions = {}
): TranslationBundle {
  const locales = options.locales ?? ['en']
  const partials: TranslationBundle[] = []
  for (const locale of locales) {
    const bundle = BUNDLES[locale]
    if (bundle == null) {
      throw new Error(
        `[mediaAdminTranslations] no bundled translation for locale '${locale}'. ` +
          `Available: [${bundledLocales.join(', ')}]. ` +
          `To add a locale, drop a new JSON file alongside en.json and ` +
          `register it in the BUNDLES map.`
      )
    }
    partials.push({ [locale]: { [MEDIA_ADMIN_NAMESPACE]: bundle } })
  }
  return mergeTranslations(...partials)
}
