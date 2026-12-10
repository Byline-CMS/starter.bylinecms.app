/**
 * Convert the site's existing metadata values to TanStack's document head.
 *
 * TanStack merges a layout's and a page's meta tags but keeps every distinct
 * link, so a layout must pass `canonical: false`: otherwise each page carries
 * the layout's canonical beside its own.
 */
export function pageHead(
  metadata: Record<string, any> | undefined,
  { canonical = true }: { canonical?: boolean } = {}
) {
  if (!metadata) return {}
  const base = metadata.metadataBase?.toString() ?? 'http://localhost:3000'
  const absolute = (value: unknown) => new URL(String(value), base).toString()
  const meta: Array<Record<string, string>> = []
  const links: Array<Record<string, string>> = []
  if (metadata.title) meta.push({ title: String(metadata.title) })
  if (metadata.description) meta.push({ name: 'description', content: metadata.description })
  if (canonical && metadata.alternates?.canonical)
    links.push({ rel: 'canonical', href: absolute(metadata.alternates.canonical) })
  for (const [language, url] of Object.entries(metadata.alternates?.languages ?? {})) {
    links.push({ rel: 'alternate', hrefLang: language, href: absolute(url) })
  }
  if (metadata.manifest) links.push({ rel: 'manifest', href: metadata.manifest })
  for (const [key, value] of Object.entries(metadata.openGraph ?? {})) {
    if (key === 'images' || value == null) continue
    meta.push({ property: `og:${key}`, content: key === 'url' ? absolute(value) : String(value) })
  }
  for (const image of metadata.openGraph?.images ?? []) {
    meta.push({ property: 'og:image', content: absolute(image.url ?? image) })
    for (const key of ['width', 'height', 'alt', 'type']) {
      if (image[key] != null)
        meta.push({ property: `og:image:${key}`, content: String(image[key]) })
    }
  }
  for (const [key, value] of Object.entries(metadata.twitter ?? {})) {
    if (key !== 'images' && value != null)
      meta.push({ name: `twitter:${key}`, content: String(value) })
  }
  const twitterImage = metadata.twitter?.images?.[0]
  if (twitterImage)
    meta.push({ name: 'twitter:image', content: absolute(twitterImage.url ?? twitterImage) })
  return { meta, links }
}
