import { describe, expect, it } from 'vitest'

import { detectLocale } from './detect-locale'
import { localeInputRewrite, localeOutputRewrite } from './locale-rewrite'
import { negotiateLocaleRedirect } from './server-locale-redirect'
import { getTranslations } from './translations'

describe('locale routing', () => {
  it('keeps English URLs clean and Thai URLs explicit', () => {
    const url = new URL('https://example.org/news?q=one')
    expect(localeInputRewrite(url).pathname).toBe('/en/news')
    expect(localeOutputRewrite(url).pathname).toBe('/news')
    expect(localeOutputRewrite(new URL('https://example.org/th/news')).pathname).toBe('/th/news')
  })
  it('leaves the CMS, API, handlers and assets unlocalized', () => {
    for (const path of [
      '/admin',
      '/admin/collections/news',
      '/sign-in',
      '/api/documents',
      '/elb-status',
      '/telemetry/events',
      '/_serverFn/abc',
      '/_build/assets/a.js',
      '/fonts/a.woff2',
      '/uploads/a.jpg',
      '/thesis/3-D_Secure.pdf',
    ]) {
      expect(localeInputRewrite(new URL(`https://example.org${path}`)).pathname).toBe(path)
    }
    expect(localeInputRewrite(new URL('https://example.org/stories')).pathname).toBe('/en/stories')
  })
  it('canonicalizes explicit English and negotiates bare GETs only', () => {
    const request = (path: string, method = 'GET') =>
      new Request(`https://example.org${path}`, { method, headers: { cookie: 'lng=th' } })
    expect(negotiateLocaleRedirect(request('/en/about'))?.status).toBe(301)
    expect(negotiateLocaleRedirect(request('/en/about'))?.headers.get('location')).toBe(
      'https://example.org/about'
    )
    expect(negotiateLocaleRedirect(request('/about'))?.headers.get('location')).toBe(
      'https://example.org/th/about'
    )
    expect(negotiateLocaleRedirect(request('/th/about'))).toBeNull()
    expect(negotiateLocaleRedirect(request('/about', 'POST'))).toBeNull()
    expect(negotiateLocaleRedirect(request('/admin'))).toBeNull()
    expect(negotiateLocaleRedirect(request('/sign-in'))).toBeNull()
  })
  it('uses the URL before preferences and tolerates invalid cookies', () => {
    expect(detectLocale({ pathLocale: 'en', cookie: 'th' })).toBe('en')
    expect(detectLocale({ acceptLanguage: 'th-TH, en;q=0.8' })).toBe('th')
    expect(
      negotiateLocaleRedirect(
        new Request('https://example.org/about', { headers: { cookie: 'lng=%ZZ' } })
      )
    ).toBeNull()
  })
  it('fills every missing Thai translation from English', async () => {
    const en = await getTranslations('en')
    const th = await getTranslations('th')
    for (const namespace of Object.keys(en) as (keyof typeof en)[]) {
      expect(Object.keys(th[namespace])).toEqual(expect.arrayContaining(Object.keys(en[namespace])))
    }
  })
})
