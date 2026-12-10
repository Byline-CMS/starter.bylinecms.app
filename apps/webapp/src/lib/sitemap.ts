import { getPublicBylineClient } from '@byline/client/server'
import type { CollectionDefinition } from '@byline/core'

import { getServerConfig } from '@/config'
import { isRoutableLocale } from '@/i18n/i18n-config'
import { buildLocalizedPath } from '@/i18n/paths'
import { cacheKeys, withCache } from '@/lib/cache/with-cache'
import { Bios } from '~/collections/content-types/bios/schema'
import { News } from '~/collections/content-types/news/schema'
import { Pages } from '~/collections/content-types/pages/schema'
import { Stories } from '~/collections/content-types/stories/schema'

interface SitemapEntry {
  path: string
  locales: string[]
  modified?: Date
}
async function readPublished(
  collection: CollectionDefinition & { path: 'bios' | 'news' | 'pages' | 'stories' }
): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = []
  for (let page = 1; ; page++) {
    const result = await getPublicBylineClient()
      .collection(collection.path)
      .find({ status: 'published', select: ['area', 'section'], page, pageSize: 100 })
    for (const doc of result.docs) {
      const path = collection.buildDocumentPath?.(doc, { collectionPath: collection.path })
      if (path)
        entries.push({
          path,
          locales: doc.availableLocales?.length ? doc.availableLocales : ['en'],
          modified: doc.updatedAt,
        })
    }
    if (page >= result.meta.totalPages) break
  }
  return entries
}
const getPublished = (collection: Parameters<typeof readPublished>[0]) =>
  withCache({
    cacheKey: cacheKeys.sitemap(collection.path),
    fn: () => readPublished(collection),
  })
export const getPublishedBios = () => getPublished(Bios)
export const getPublishedNews = () => getPublished(News)
export const getPublishedPages = () => getPublished(Pages)
export const getPublishedStories = () => getPublished(Stories)
/** Routes that are not documents, as in the legacy sitemap. */
const staticPaths = ['/', '/news', '/stories', '/team']
const escapeXml = (value: string) =>
  value.replace(
    /[<>&"']/g,
    (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]!
  )
export async function generateSitemap() {
  const base = getServerConfig().publicServerUrl
  const groups = await Promise.all([
    getPublishedBios(),
    getPublishedNews(),
    getPublishedPages(),
    getPublishedStories(),
  ])
  const entries: SitemapEntry[] = [
    ...staticPaths.map((path) => ({ path, locales: ['en'] })),
    ...groups.flat(),
  ]
  const url = (path: string, lng: string) =>
    new URL(buildLocalizedPath(isRoutableLocale(lng) ? lng : 'en', path.replace(/^\//, '')), base)
      .href
  const urls = entries.flatMap((entry) =>
    entry.locales.map(
      (lng) =>
        `<url><loc>${escapeXml(url(entry.path, lng))}</loc>${entry.modified ? `<lastmod>${new Date(entry.modified).toISOString()}</lastmod>` : ''}${entry.locales.map((locale) => `<xhtml:link rel="alternate" hreflang="${escapeXml(locale)}" href="${escapeXml(url(entry.path, locale))}"/>`).join('')}</url>`
    )
  )
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`
}
