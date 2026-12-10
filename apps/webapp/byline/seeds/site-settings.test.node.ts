import { expect, it } from 'vitest'

import { shouldWriteSiteSettings } from './site-settings'

it('writes the sample settings over an unset or untouched default name', () => {
  for (const name of [undefined, null, '', 'Byline Starter'])
    expect(shouldWriteSiteSettings(name)).toBe(true)
})

it('leaves settings an editor has named alone', () => {
  expect(shouldWriteSiteSettings('Northing')).toBe(false)
  expect(shouldWriteSiteSettings('My Site')).toBe(false)
})

import { siteSettingsFor } from './site-settings'

it("writes each language on top of that language's own settings", () => {
  const thai = {
    site: { name: 'Byline Starter', summary: 'เดิม' },
    announcements: { announcement: 'ประกาศ' },
  }
  const written = siteSettingsFor(thai, 'th', { write: true, heroImage: undefined })
  expect(written.announcements).toEqual({ announcement: 'ประกาศ' })
  expect(written.site.name).toBe('Northing')
  expect(written.site.heroHeadline).toBe('บันทึกจากที่ซึ่งถนนสิ้นสุด')
})

it('adds only the hero image to a site an editor has named', () => {
  const image = { targetDocumentId: 'a', targetCollectionId: 'b' }
  const written = siteSettingsFor({ site: { name: 'Ours' } }, 'en', {
    write: false,
    heroImage: image,
  })
  expect(written.site).toEqual({ name: 'Ours', heroImage: image })
})
