import { describe, expect, it, vi } from 'vitest'

import { pageInput, pickSearch } from './page-input'

// A content language with no interface translation, as a site gets by adding
// one to `contentLocales` alone.
vi.mock('~/public', () => ({
  defaultContentLocale: 'en',
  contentLocales: [
    { code: 'en', nativeName: 'English' },
    { code: 'th', nativeName: 'ภาษาไทย' },
    { code: 'vi', nativeName: 'Tiếng Việt' },
  ],
}))

describe('pickSearch', () => {
  it('keeps the keys a loader reads and drops tracking parameters', () => {
    expect(
      pickSearch({ page: 2, category: 'guides', utm_source: 'x', fbclid: 'abc' }, [
        'category',
        'page',
      ])
    ).toEqual({ page: 2, category: 'guides' })
  })

  it('leaves absent keys out rather than setting them to undefined', () => {
    expect(pickSearch({ utm_source: 'x' }, ['category', 'page'])).toStrictEqual({})
  })
})

describe('pageInput', () => {
  it('stringifies scalar search values for the loader schema', () => {
    const { searchParams } = pageInput({
      params: { lng: 'en' },
      searchParams: { page: 2, year: 2026, query: 'jo' },
    })
    expect(searchParams).toEqual({ page: '2', year: '2026', query: 'jo' })
  })

  it('accepts a content language that has no interface translation', () => {
    const { params } = pageInput({ params: { lng: 'vi', slug: 'a-story' }, searchParams: {} })
    expect(params.lng).toBe('vi')
  })

  it('rejects a language the site does not route', () => {
    let thrown: unknown
    try {
      pageInput({ params: { lng: 'xx' }, searchParams: {} })
    } catch (error) {
      thrown = error
    }
    expect((thrown as Response).status).toBe(400)
  })
})
