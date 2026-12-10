/**
 * The public URL of a document, without the locale prefix. It mirrors each
 * collection's `buildDocumentPath`: pages sit under their `area` (root adds
 * nothing), bios under /team, and other collections under their own path.
 */
export function documentHref(
  collectionPath: string,
  path: string,
  fields?: Record<string, unknown> | null
): string {
  if (collectionPath === 'pages') {
    const area = typeof fields?.area === 'string' ? fields.area : 'root'
    return `${area !== 'root' ? `/${area}` : ''}/${path}`
  }
  if (collectionPath === 'bios') return `/team/${path}`
  return `/${collectionPath}/${path}`
}
