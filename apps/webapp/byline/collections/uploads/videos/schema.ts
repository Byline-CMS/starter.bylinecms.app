import type { CollectionFieldData } from '@byline/core'
import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'

import { lexicalRichTextMinimal } from '~/fields/richtext/lexical-richtext-minimal'

export const Videos = defineCollection({
  path: 'videos',
  labels: { singular: 'Video', plural: 'Videos' },
  workflow: SINGLE_STATUS_WORKFLOW,
  showStats: true,
  useAsTitle: 'title',
  fields: [
    {
      name: 'file',
      optional: true, // Save first, then attach the original using its document id.
      label: 'Video File',
      type: 'file',
      upload: {
        location: 'videos',
        mimeTypes: ['audio/*', 'video/*'],
        maxFileSize: 500 * 1024 * 1024,
      },
    },
    {
      name: 'poster',
      optional: true,
      label: 'Poster',
      type: 'image',
      helpText:
        'Placeholder image shown before playback starts. Use a frame from the video so the poster matches its aspect ratio — anything else letterboxes inside the player.',
      upload: {
        // Scoped storage location: collection-owned poster images, kept
        // beside the collection's own `videos/files` originals rather than
        // in the shared `photos/` prefix.
        location: 'videos/posters',
        mimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif'],
        // 20 MB limit per file.
        maxFileSize: 20 * 1024 * 1024,
        /**
         * Two jobs, two formats.
         *
         * `thumbnail` / `card` / `mobile` feed admin lists and front-end list
         * views, where `ResponsiveImage` emits AVIF with a WebP fallback, so
         * AVIF is free there.
         *
         * `poster` feeds the `<video poster>` attribute, which takes a single
         * URL and cannot negotiate format — an AVIF poster renders as nothing
         * on any client without AVIF support (Safari < 16.4). That one variant
         * is therefore WebP, at a size that covers the 920px default player at
         * 2x without carrying a full-resolution original.
         *
         * Only `thumbnail` crops; every other variant is `fit: 'inside'` and
         * preserves the uploaded aspect ratio.
         */
        sizes: [
          {
            name: 'thumbnail',
            width: 400,
            height: 400,
            fit: 'cover',
            format: 'avif',
            quality: 55,
          },
          { name: 'card', width: 600, fit: 'inside', format: 'avif', quality: 55 },
          { name: 'mobile', width: 768, fit: 'inside', format: 'avif', quality: 55 },
          { name: 'poster', width: 1600, fit: 'inside', format: 'webp', quality: 80 },
        ],
      },
    },
    { name: 'title', label: 'Title', type: 'text', localized: true, optional: true },
    { name: 'alt', label: 'Alt Text', type: 'text' },
    lexicalRichTextMinimal({ name: 'caption', label: 'Caption', localized: true, optional: true }),
  ],
})
export type VideoFields = CollectionFieldData<typeof Videos>
