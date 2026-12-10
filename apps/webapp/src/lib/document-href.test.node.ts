import { describe, expect, it } from 'vitest'

import { documentHref } from './document-href'

describe('documentHref', () => {
  it('puts root pages at the site root and other pages under their area', () => {
    expect(documentHref('pages', 'privacy', { area: 'root' })).toBe('/privacy')
    expect(documentHref('pages', 'privacy')).toBe('/privacy')
    expect(documentHref('pages', 'privacy', { area: 'legal' })).toBe('/legal/privacy')
  })

  it('puts bios under /team and other collections under their path', () => {
    expect(documentHref('bios', 'jane-doe')).toBe('/team/jane-doe')
    expect(documentHref('news', 'launch')).toBe('/news/launch')
    expect(documentHref('stories', 'river')).toBe('/stories/river')
  })
})
