import { aiTranslations } from '@byline/ai/i18n'
import { mergeTranslations } from '@byline/i18n'
import { adminTranslations } from '@byline/i18n/admin'

import { mediaAdminTranslations } from './collections/uploads/media/i18n'
import { photosAdminTranslations } from './collections/uploads/photos/i18n'
import { adminLocales, contentLocales, defaultAdminLocale, defaultContentLocale } from './locales'

export const i18n = {
  admin: {
    defaultLocale: defaultAdminLocale,
    locales: adminLocales.map((l) => l.code),
    localeDefinitions: adminLocales,
  },
  content: {
    defaultLocale: defaultContentLocale,
    locales: contentLocales.map((l) => l.code),
    localeDefinitions: contentLocales,
  },
  // The custom upload list views and the AI assistant bring their own namespaces.
  translations: mergeTranslations(
    adminTranslations({ locales: adminLocales.map((l) => l.code) }),
    mediaAdminTranslations({ locales: adminLocales.map((l) => l.code) }),
    photosAdminTranslations({ locales: adminLocales.map((l) => l.code) }),
    aiTranslations({ locales: adminLocales.map((l) => l.code) })
  ),
}
