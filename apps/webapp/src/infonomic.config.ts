type CollectionSlug = string

export const i18nConfig = {
  locales: ['en', 'th'],
  defaultLocale: 'en',
  cookieName: 'lng',
} as const

export type LanguageMap = Record<string, { nativeName: string }>

export type Locale = (typeof i18nConfig)['locales'][number]

// Determines which languages the UI can switch between, and
// therefore the languages available to language-menu.tsx
export const interfaceLanguageMap: LanguageMap = {
  en: { nativeName: 'English' },
  th: { nativeName: 'ภาษาไทย' },
}

// Determines which languages are available as translated content.
// NOTE: there must be a matching set of languages in
// @/i18n/settings.ts so that corresponding locale routes
// will work.
export const availableLanguageMap: LanguageMap = {
  en: { nativeName: 'English' },
  th: { nativeName: 'ภาษาไทย' },
}

export type AvailableLanguagesType = Record<string, boolean>

export const payloadLocalization = {
  locales: [
    {
      code: 'en',
      fallbackLocale: 'th',
      label: {
        en: 'English',
        th: 'English',
      },
    },
    {
      code: 'th',
      fallbackLocale: 'en',
      label: {
        en: 'Thai (ภาษาไทย)',
        th: 'ภาษาไทย (Thai)',
      },
    },
  ],
  defaultLocale: 'en',
  fallback: true,
}

export const relatedContentBlockCollections: CollectionSlug[] = [
  'pages',
  'stories',
  'news',
  'press-releases',
  'programs',
]

export const relatedFieldCollections: CollectionSlug[] = [
  'pages',
  'stories',
  'news',
  'press-releases',
  'programs',
]

export const linkFieldCollections: CollectionSlug[] = ['pages', 'stories', 'news', 'bios']

export const collectionAliases = [
  {
    slug: 'pages',
    alias: '',
  },
]

export const areas: {
  name: string
  label: string
  slug: string
  childCollection?: CollectionSlug
}[] = [
  {
    name: 'root',
    label: 'Root',
    slug: '',
  },
  {
    name: 'about',
    label: 'About',
    slug: 'about',
  },
  {
    name: 'programs',
    label: 'Programs',
    slug: 'programs',
    childCollection: 'programs',
  },
  {
    name: 'legal',
    label: 'Legal',
    slug: 'legal',
  },
]

/**
 * Converts the areas definition to an options array for the a select field.
 * @returns {Array<{ label: string, value: string }>} Options array for a select field.
 */
export const getAreaOptions = () => {
  return areas.map((area) => ({
    label: area.label,
    value: area.name,
  }))
}

export const emailRoutes = [
  {
    label: 'General Inquiry',
    value: 'email_general',
  },
  {
    label: 'Volunteer',
    value: 'email_volunteer',
  },
  {
    label: 'Other',
    value: 'email_other',
  },
]
