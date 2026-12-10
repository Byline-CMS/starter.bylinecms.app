/**
 * Seed the sample site (a field journal) into a local database.
 *
 *   pnpm db:seed-content
 *
 * - Downloads photographs from Picsum (Unsplash License) and uploads them into
 *   the media collection, with image variants, through Byline's upload service.
 * - Writes pages, news and stories in English and Thai, published, with both
 *   locales advertised, then indexes them for site search.
 * - Uploads six of the photographs into the photos collection and puts them in one gallery.
 * - Creates the `home` part namespace and the home page's three parts: the
 *   gallery and a promotion banner.
 * - Names the site in Site settings (name, hero headline, summary) while it still has the
 *   default name, and sets the hero image when none is set.
 *
 * Safe to run again: anything already present (media and photos by title, documents by
 * path) is left alone, and Site settings an editor has named are not overwritten. Refuses to run against a database that is not local.
 */
import '../load-env'

const target = new URL(process.env.BYLINE_DB_POSTGRES_CONNECTION_STRING ?? '')
if (!['localhost', '127.0.0.1', '[::1]'].includes(target.hostname))
  throw new Error('Seeding is restricted to a local PostgreSQL database')

await import('../server.config')

const { createSuperAdminContext } = await import('@byline/auth')
const { getSystemBylineClient } = await import('@byline/client/server')
const { getCollectionDefinition, getServerConfig, getUploadFields } = await import('@byline/core')
const { extractImageMeta, generateImageVariants, isBypassMimeType } = await import(
  '@byline/core/image'
)
const { getLogger } = await import('@byline/core/logger')
const { uploadField } = await import('@byline/core/services')
const {
  galleryPhotoKeys,
  heroImageKey,
  sampleGallery,
  sampleMedia,
  sampleNamespace,
  sampleNews,
  samplePages,
  sampleParts,
  sampleStories,
} = await import('./content-data')
const { galleryBlock } = await import('./lexical')
const { shouldWriteSiteSettings, siteSettingsFor } = await import('./site-settings')
type SampleDocument = import('./content-data').SampleDocument
type SampleMedia = import('./content-data').SampleMedia

const config = getServerConfig()
const db = config.db
const client = getSystemBylineClient()
const LOCALES = ['en', 'th'] as const

async function collectionRow(path: string) {
  const definition = getCollectionDefinition(path)
  const row = await db.queries.collections.getCollectionByPath(path)
  if (!definition || !row) throw new Error(`Collection '${path}' is not registered`)
  return { definition, id: row.id as string, version: (row.version as number | undefined) ?? 1 }
}

/**
 * Upload each sample image once into an upload collection; returns document ids by sample key.
 * Media and photos name their alt text and credit fields differently.
 */
async function seedUploads(
  path: 'media' | 'photos',
  items: SampleMedia[]
): Promise<Map<string, string>> {
  const media = await collectionRow(path)
  const field = getUploadFields(media.definition)[0]
  const storage = field?.upload?.storage ?? config.storage
  if (!field || !storage) throw new Error(`The ${path} collection has no upload field or storage`)

  const ids = new Map<string, string>()
  console.log(path[0].toUpperCase() + path.slice(1))
  for (const item of items) {
    const existing = await client
      .collection(path)
      .findForEdit({ where: { title: item.title }, pageSize: 1 })
    const found = existing.docs[0]
    if (found) {
      ids.set(item.key, found.id)
      console.log(`  - exists: ${item.title}`)
      continue
    }

    const image = await fetch(`https://picsum.photos/id/${item.picsumId}/2400/1600.jpg`)
    if (!image.ok) throw new Error(`Picsum image ${item.picsumId}: HTTP ${image.status}`)
    const buffer = Buffer.from(await image.arrayBuffer())

    const result = await uploadField(
      {
        db,
        definition: media.definition,
        collectionId: media.id,
        collectionVersion: media.version,
        collectionPath: path,
        fieldName: field.name,
        storage,
        logger: getLogger(),
        defaultLocale: config.i18n.content.defaultLocale,
        slugifier: config.slugifier,
        filenameSlugifier: config.uploads?.filenameSlugifier,
        requestContext: createSuperAdminContext(),
        imageProcessor: {
          extractMeta: extractImageMeta,
          isBypassMimeType,
          generateVariants: ({ buffer, mimeType, storedFile, storage, upload, logger }) =>
            generateImageVariants(
              buffer,
              mimeType,
              storedFile,
              storage,
              upload.sizes ?? [],
              logger
            ),
        },
      },
      {
        buffer,
        originalFilename: `${item.key}.jpg`,
        mimeType: 'image/jpeg',
        fileSize: buffer.length,
        fields:
          path === 'media'
            ? {
                title: item.title,
                altText: item.altText,
                credit: `${item.author} / Unsplash`,
              }
            : {
                title: item.title,
                alt: item.altText,
                creator: item.author,
                copyright: 'Unsplash',
              },
        shouldCreateDocument: true,
        locale: config.i18n.content.defaultLocale,
      }
    )
    if (!result.documentId || result.revision == null)
      throw new Error(`Upload of ${item.title} created no document`)
    // Media starts as a draft; public pages only show published ("Active") media. Photos have
    // one status and need no publishing.
    if (path === 'media')
      await client
        .collection('media')
        .changeStatus(result.documentId, 'published', { expectedRevision: result.revision })
    ids.set(item.key, result.documentId)
    console.log(`  - uploaded: ${item.title}`)
  }
  return ids
}

async function seedDocuments(
  path: 'pages' | 'news' | 'stories',
  docs: SampleDocument[],
  mediaIds: Map<string, string>,
  mediaCollectionId: string
) {
  const collection = await collectionRow(path)
  console.log(path[0].toUpperCase() + path.slice(1))
  for (const doc of docs) {
    const existing = await db.queries.documents.getDocumentByPath({
      collection_id: collection.id,
      path: doc.path,
      reconstruct: false,
    })
    if (existing) {
      console.log(`  - exists: ${doc.path}`)
      continue
    }
    const imageId = doc.image ? mediaIds.get(doc.image) : undefined
    const publishedOn = new Date()
    publishedOn.setDate(publishedOn.getDate() - doc.daysAgo)

    const { document } = await db.commands.documents.createDocumentVersion({
      collectionId: collection.id,
      collectionVersion: collection.version,
      collectionConfig: collection.definition,
      action: 'create',
      // Values keyed by locale: one write carries English and Thai.
      locale: 'all',
      documentData: {
        title: doc.title,
        summary: doc.summary,
        ...(imageId
          ? { featureImage: { targetDocumentId: imageId, targetCollectionId: mediaCollectionId } }
          : {}),
        ...doc.fields,
        content: doc.content,
        publishedOn,
      },
      path: doc.path,
      status: 'published',
      availableLocales: [...LOCALES],
    })
    // Direct writes skip the lifecycle hooks, so index for search here.
    await client.collection(path).indexDocument(document.document_id as string)
    console.log(`  - created: ${doc.path}`)
  }
}

/** Create one document with English and Thai values unless its path exists; returns its id. */
async function seedOne(
  path: 'galleries' | 'part-namespace' | 'parts',
  documentPath: string,
  documentData: Record<string, unknown>
): Promise<string> {
  const collection = await collectionRow(path)
  const existing = await db.queries.documents.getDocumentByPath({
    collection_id: collection.id,
    path: documentPath,
    reconstruct: false,
  })
  if (existing) {
    console.log(`  - exists: ${documentPath}`)
    return existing.document_id as string
  }
  const { document } = await db.commands.documents.createDocumentVersion({
    collectionId: collection.id,
    collectionVersion: collection.version,
    collectionConfig: collection.definition,
    action: 'create',
    locale: 'all',
    documentData,
    path: documentPath,
    status: 'published',
    availableLocales: [...LOCALES],
  })
  console.log(`  - created: ${documentPath}`)
  return document.document_id as string
}

/** The gallery, the `home` namespace and the home page's parts. */
async function seedHomeParts(photoIds: Map<string, string>) {
  const relation = async (path: string, id: string) => ({
    targetDocumentId: id,
    targetCollectionId: (await collectionRow(path)).id,
  })

  console.log('Galleries')
  const items = []
  for (const key of galleryPhotoKeys) {
    const id = photoIds.get(key)
    if (id) items.push({ photo: await relation('photos', id) })
  }
  const galleryId = await seedOne('galleries', sampleGallery.path, {
    title: sampleGallery.title,
    items,
  })

  console.log('Part namespaces')
  const namespaceId = await seedOne('part-namespace', sampleNamespace.path, {
    name: sampleNamespace.name,
  })

  console.log('Parts')
  const namespace = [await relation('part-namespace', namespaceId)]
  const galleries = await collectionRow('galleries')
  for (const part of sampleParts)
    await seedOne('parts', part.path, {
      title: part.title,
      namespace,
      content: part.content === 'gallery' ? [galleryBlock(galleryId, galleries.id)] : part.content,
    })
}

/**
 * Site settings. While the site still has no name or the default one, write the sample name,
 * hero headline and summary; an English write then a Thai one, since the client writes one
 * locale at a time. Set the hero image whenever none is set.
 */
async function seedSiteSettings(mediaIds: Map<string, string>, mediaCollectionId: string) {
  const heroId = mediaIds.get(heroImageKey)
  const settings = client.singleton('site-settings')
  const current = await settings.getForEdit()
  const empty = current == null || current.state === 'empty'
  const fields = (empty ? {} : current.document.fields) as Record<string, any>
  const write = shouldWriteSiteSettings(fields.site?.name)
  const heroImage =
    fields.site?.heroImage ??
    (heroId ? { targetDocumentId: heroId, targetCollectionId: mediaCollectionId } : undefined)

  if (!write && (fields.site?.heroImage || heroImage == null)) {
    console.log('Site settings: already set, left alone')
    return
  }

  // Each language is written on top of that language's own settings, so a localized field the
  // seed does not own (an announcement, say) keeps its own text.
  let precondition: { expectedState: 'empty' } | { expectedRevision: number } = empty
    ? { expectedState: 'empty' }
    : { expectedRevision: current.document.revision }
  for (const locale of write ? LOCALES : LOCALES.slice(0, 1)) {
    const own = empty ? null : await settings.getForEdit({ locale })
    const ownFields = (own == null || own.state === 'empty' ? {} : own.document.fields) as Record<
      string,
      any
    >
    const result = await settings.update(
      siteSettingsFor(ownFields, locale, { write, heroImage }) as any,
      { ...precondition, locale }
    )
    precondition = { expectedRevision: result.revision }
  }
  console.log(
    write ? 'Site settings: sample name, hero text and image set' : 'Site settings: hero image set'
  )
}

try {
  const mediaIds = await seedUploads('media', sampleMedia)
  const mediaCollectionId = (await collectionRow('media')).id
  await seedDocuments('pages', samplePages, mediaIds, mediaCollectionId)
  await seedDocuments('news', sampleNews, mediaIds, mediaCollectionId)
  await seedDocuments('stories', sampleStories, mediaIds, mediaCollectionId)
  const photoIds = await seedUploads(
    'photos',
    sampleMedia.filter((item) => galleryPhotoKeys.includes(item.key))
  )
  await seedHomeParts(photoIds)
  await seedSiteSettings(mediaIds, mediaCollectionId)
  console.log(
    'Sample content seeded. Restart the dev server if it is running, to clear its caches.'
  )
  process.exit(0)
} catch (error) {
  console.error(error)
  process.exit(1)
}
