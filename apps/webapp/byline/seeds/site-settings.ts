/** The name a new starter site has before anyone edits Site settings. */
export const DEFAULT_SITE_NAME = 'Byline Starter'

/**
 * Whether the seed may write the sample name, headline and summary into Site settings: only
 * when no one has named the site yet. A site with any other name keeps its settings.
 */
export function shouldWriteSiteSettings(name: string | null | undefined): boolean {
  return name == null || name === '' || name === DEFAULT_SITE_NAME
}

/** The sample site: a field journal. */
export const sampleSite = {
  name: 'Northing',
  heroHeadline: {
    en: 'Notes from where the road ends',
    th: 'บันทึกจากที่ซึ่งถนนสิ้นสุด',
  },
  summary: {
    en: 'A field journal: stories, photographs and news from expeditions on foot, by river and by road.',
    th: 'บันทึกภาคสนาม รวมเรื่องราว ภาพถ่าย และข่าวสารจากการเดินทางสำรวจ ทั้งทางเท้า ทางน้ำ และทางถนน',
  },
} as const

/**
 * The Site settings to write for one language, on top of what that language already holds:
 * the sample name, headline and summary when `write` is set, and the hero image when there is
 * one to add. Every other field is passed through unchanged.
 */
export function siteSettingsFor(
  fields: Record<string, any>,
  locale: 'en' | 'th',
  { write, heroImage }: { write: boolean; heroImage: unknown }
): Record<string, any> {
  return {
    ...fields,
    site: {
      ...fields.site,
      ...(write
        ? {
            name: sampleSite.name,
            heroHeadline: sampleSite.heroHeadline[locale],
            summary: sampleSite.summary[locale],
          }
        : {}),
      ...(heroImage ? { heroImage } : {}),
    },
  }
}
