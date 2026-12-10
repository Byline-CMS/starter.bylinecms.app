/**
 * `webapp-photos-admin` namespace bundle for the custom photo list view.
 * Same pattern as `../../media/i18n/index.ts`: its own namespace, the same
 * eight languages bundled, and a config-time error for any other admin locale.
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
export const PHOTOS_ADMIN_NAMESPACE = 'webapp-photos-admin'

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

export interface PhotosAdminTranslationsOptions {
  locales?: readonly LocaleCode[]
}

/**
 * Build a `TranslationBundle` carrying the `webapp-photos-admin` namespace for
 * each requested locale.
 *
 * @throws when a requested code is not in `bundledLocales`.
 */
export function photosAdminTranslations(
  options: PhotosAdminTranslationsOptions = {}
): TranslationBundle {
  const locales = options.locales ?? ['en']
  const partials: TranslationBundle[] = []
  for (const locale of locales) {
    const bundle = BUNDLES[locale]
    if (bundle == null) {
      throw new Error(
        `[photosAdminTranslations] no bundled translation for locale '${locale}'. ` +
          `Available: [${bundledLocales.join(', ')}]. ` +
          `To add a locale, drop a new JSON file alongside en.json and ` +
          `register it in the BUNDLES map.`
      )
    }
    partials.push({ [locale]: { [PHOTOS_ADMIN_NAMESPACE]: bundle } })
  }
  return mergeTranslations(...partials)
}
