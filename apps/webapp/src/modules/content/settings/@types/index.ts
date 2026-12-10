import type { SiteSettingsFields } from '@byline/generated-types'
export type Settings = SiteSettingsFields
export type PublicSiteSettings = Pick<SiteSettingsFields, 'site' | 'socialMedia' | 'announcements'>
