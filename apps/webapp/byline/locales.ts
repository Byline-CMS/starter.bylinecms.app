export const defaultAdminLocale = 'en'
export const defaultContentLocale = 'en'
// The languages of the admin interface: every language Byline's admin is
// translated into. To drop one, remove it here. To add one Byline does not
// bundle, add its translations first: `byline/i18n.ts` throws at boot for a
// language with no bundle. These are separate from the content languages below
// and from the public site's interface languages (`src/i18n/i18n-config.ts`).
export const adminLocales = [
  { code: 'en', nativeName: 'English' },
  { code: 'fr', nativeName: 'Français' },
  { code: 'es', nativeName: 'Español' },
  { code: 'de', nativeName: 'Deutsch' },
  { code: 'it', nativeName: 'Italiano' },
  { code: 'zh-CN', nativeName: '简体中文' },
  { code: 'ko', nativeName: '한국어' },
  { code: 'th', nativeName: 'ภาษาไทย' },
] as const
export const contentLocales = [
  { code: 'en', nativeName: 'English' },
  { code: 'th', nativeName: 'ภาษาไทย' },
] as const
