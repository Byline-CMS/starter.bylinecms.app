import type { CollectionFieldData } from '@byline/core'
import { defineCollection, defineWorkflow } from '@byline/core'

// ---- Schema (server-safe, no UI concerns) ----

/**
 * Media — the reference upload collection.
 *
 * Upload-capability is declared on individual `image` / `file` fields via
 * an `upload` block. The auto-mounted endpoint at
 *   `POST /admin/api/<collection-path>/upload`
 * accepts a `field` selector to choose which upload-capable field
 * receives the file (default when only one such field exists).
 *
 * Other collections reference items from this collection via a `relation`
 * field pointing at `'media'` — the populated relation envelope carries
 * the persisted `variants` array so a `<picture>` / `srcset` can be built
 * without a second round-trip.
 *
 * @example
 * ```ts
 * // In another collection's fields:
 * {
 *   name: 'featuredImage',
 *   label: 'Featured Image',
 *   type: 'relation',
 *   targetCollection: 'media',
 *   displayField: 'title',
 * }
 * ```
 */
export const Media = defineCollection({
  path: 'media',
  labels: {
    singular: 'Media Item',
    plural: 'Media',
  },
  useAsTitle: 'title',
  workflow: defineWorkflow({
    draft: { label: 'Draft', verb: 'Revert to Draft' },
    published: { label: 'Active', verb: 'Activate' },
    archived: { label: 'Archived', verb: 'Archive' },
  }),
  showStats: true,
  fields: [
    {
      name: 'image',
      optional: true, // Save first, then attach the original using its document id.
      label: 'Image',
      type: 'image',
      helpText: 'Select an image for this media item.',
      upload: {
        // Scoped storage location (Byline 4.2): keeps beta-era uploads
        // under `media/images/` — distinguishable from the legacy Payload
        // objects that share the bucket's top-level `media/` prefix.
        location: 'media',
        // Allow common image types. Extend with 'video/*', 'application/pdf'
        // etc. for a more general media field.
        mimeTypes: [
          'image/jpeg',
          'image/png',
          'image/gif',
          'image/webp',
          'image/avif',
          'image/svg+xml',
          // Legacy archive scans — browsers can't render TIFF originals,
          // but Sharp reads them fine, so the AVIF variants (which the
          // admin and frontend actually display) come out as usual.
          'image/tiff',
        ],
        // 20 MB limit per file.
        maxFileSize: 20 * 1024 * 1024,
        // Named Sharp variants generated after the original is stored.
        // AVIF is widely supported across modern browsers (Chrome 85+,
        // Firefox 93+, Safari 16.4+) and typically yields ~20–30 %
        // smaller files than webp at comparable quality. Sharp's avif
        // defaults to a lower numeric quality (~50) than webp; the
        // values below are tuned for that — image-processor.ts uses
        // `quality: size.quality ?? 55` for the avif branch.
        sizes: [
          {
            name: 'thumbnail',
            width: 400,
            height: 400,
            fit: 'cover',
            format: 'avif',
            quality: 55,
          },
          {
            name: 'card',
            width: 600,
            fit: 'inside',
            format: 'avif',
            quality: 55,
          },
          {
            name: 'mobile',
            width: 768,
            fit: 'inside',
            format: 'avif',
            quality: 55,
          },
          {
            name: 'tablet',
            width: 1280,
            fit: 'inside',
            format: 'avif',
            quality: 55,
          },
          {
            name: 'desktop',
            width: 2100,
            fit: 'inside',
            format: 'avif',
            quality: 55,
          },
          // The social-card rendition, consumed only by `og:image` /
          // `twitter:image` via `metaImageFromUpload` — never by the browser
          // rendering path, which builds `<source>` elements for avif and
          // webp alone (see `VariantFormat` in `ui/utils/image-sources.ts`).
          //
          // JPEG, not avif, because it is the format the scrapers actually
          // accept: Facebook, X and LinkedIn each document jpeg/png/webp/gif
          // and none of them list avif. Without this variant the only
          // non-avif rendition of a media item is the original upload, which
          // runs to 9344px and ~5 MB at the top of the collection — right at
          // X's 5 MB ceiling, and slow enough to risk a scraper timeout.
          //
          // 1200px is the open-graph recommended width; `fit: 'inside'`
          // preserves the source aspect ratio and does not upscale, so a
          // 6000×3322 hero lands at 1200×665 (≈1.8:1, close to og's ideal
          // 1.91:1) and a source narrower than 1200px is simply copied at
          // its own size.
          {
            name: 'social',
            width: 1200,
            fit: 'inside',
            format: 'jpeg',
            quality: 82,
          },
        ],
      },
    },
    // Descriptive metadata fields.
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      helpText: 'A short, descriptive title for this media item.',
    },
    {
      name: 'altText',
      label: 'Alt Text',
      type: 'text',
      helpText: 'Descriptive text for screen readers and SEO. Recommended for images.',
    },
    {
      name: 'caption',
      label: 'Caption',
      type: 'textArea',
      optional: true,
      helpText: 'Optional caption displayed beneath the image in the front-end.',
    },
    {
      name: 'credit',
      label: 'Credit / Attribution',
      type: 'text',
      optional: true,
      helpText: 'Photographer, agency, or copyright holder.',
    },
  ],
})

export type MediaFields = CollectionFieldData<typeof Media>
