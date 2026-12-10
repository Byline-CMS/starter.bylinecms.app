import { beforeEach, describe, expect, it, vi } from 'vitest'

const settings = vi.hoisted(() => ({ current: null as any }))

vi.mock('@/config', () => ({
  getServerConfig: () => ({
    publicServerUrl: 'https://example.org',
    siteName: 'Northing',
    siteDescription: 'Description',
  }),
}))
vi.mock('@/modules/content/settings/get-settings', () => ({
  getSettings: async () => settings.current,
}))

import { getMeta, localizedPath } from './meta'
import { pageHead } from './page-head'

const heroRelation = {
  targetDocumentId: 'hero',
  targetCollectionId: 'media',
  document: {
    fields: {
      altText: 'Students at camp',
      image: {
        storageUrl: '/uploads/media/hero.jpg',
        imageWidth: 2100,
        imageHeight: 1400,
        mimeType: 'image/jpeg',
        variants: [
          { name: 'desktop', storageUrl: '/uploads/media/hero-desktop.avif', format: 'avif' },
          {
            name: 'social',
            storageUrl: '/uploads/media/hero-social.jpeg',
            width: 1200,
            height: 800,
            format: 'jpeg',
          },
        ],
      },
    },
  },
}

const hrefs = async (lng: 'en' | 'th', path?: string) => {
  const { meta, links } = pageHead(await getMeta(lng, path ? { path } : null)) as any
  return {
    canonical: links.find((l: any) => l.rel === 'canonical')?.href,
    ogUrl: meta.find((m: any) => m.property === 'og:url')?.content,
    ogImage: meta.find((m: any) => m.property === 'og:image')?.content,
    ogType: meta.find((m: any) => m.property === 'og:image:type')?.content,
    ogAlt: meta.find((m: any) => m.property === 'og:image:alt')?.content,
    twitterImage: meta.find((m: any) => m.name === 'twitter:image')?.content,
  }
}

beforeEach(() => {
  settings.current = { site: { name: 'Northing', summary: 'Summary', heroImage: heroRelation } }
})

describe('localized canonical and og:url', () => {
  it.each([
    ['en', undefined, 'https://example.org/'],
    ['th', undefined, 'https://example.org/th'],
    ['en', '/news', 'https://example.org/news'],
    ['th', '/news', 'https://example.org/th/news'],
    ['th', '/about/about-us', 'https://example.org/th/about/about-us'],
  ] as const)('%s %s', async (lng, path, expected) => {
    const { canonical, ogUrl } = await hrefs(lng, path)
    expect(canonical).toBe(expected)
    expect(ogUrl).toBe(expected)
  })

  it('gives each locale its own alternate, with no trailing slash on the Thai home page', async () => {
    const meta = await getMeta('th', { availableTranslations: { en: true, th: true } })
    expect(meta.alternates.languages).toEqual({ en: '/', th: '/th' })
    expect(localizedPath('th', '/')).toBe('/th')
  })
})

describe('default sharing image', () => {
  it('resolves the populated settings hero to its JPEG social variant', async () => {
    const result = await hrefs('th')
    expect(result.ogImage).toBe('https://example.org/uploads/media/hero-social.jpeg')
    expect(result.twitterImage).toBe(result.ogImage)
    expect(result.ogType).toBe('image/jpeg')
    expect(result.ogAlt).toBe('Students at camp')
  })

  it('falls back to the static image when no hero is set', async () => {
    settings.current = { site: { name: 'Northing', summary: 'Summary' } }
    expect((await hrefs('en')).ogImage).toBe('https://example.org/opengraph-image.jpg?v=5')
  })

  it('falls back when the relation did not populate', async () => {
    settings.current = {
      site: { name: 'Northing', summary: 'Summary', heroImage: { targetDocumentId: 'hero' } },
    }
    expect((await hrefs('en')).ogImage).toBe('https://example.org/opengraph-image.jpg?v=5')
  })

  it('prefers the document image a page supplies', async () => {
    const meta = await getMeta('en', { image: { url: '/uploads/media/doc-social.jpeg' } })
    expect(meta.openGraph.images[0].url).toBe('/uploads/media/doc-social.jpeg')
  })
})
