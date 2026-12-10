import type { CollectionFieldData } from '@byline/core'
import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'

import { lexicalRichTextMinimal } from '~/fields/richtext/lexical-richtext-minimal'

export const Photos = defineCollection({
  path: 'photos',
  labels: { singular: 'Photo', plural: 'Photos' },
  workflow: SINGLE_STATUS_WORKFLOW,
  showStats: true,
  useAsTitle: 'title',
  fields: [
    {
      name: 'image',
      optional: true, // Save first, then attach the original using its document id.
      label: 'Image',
      type: 'image',
      upload: {
        location: 'photos',
        mimeTypes: [
          'image/jpeg',
          'image/png',
          'image/gif',
          'image/webp',
          'image/avif',
          'image/svg+xml',
          'image/tiff',
        ],
        maxFileSize: 30 * 1024 * 1024,
        sizes: [
          { name: 'thumbnail', width: 400, height: 400, fit: 'cover', format: 'avif', quality: 55 },
          { name: 'card', width: 600, fit: 'inside', format: 'avif', quality: 55 },
          { name: 'mobile', width: 768, fit: 'inside', format: 'avif', quality: 55 },
          { name: 'desktop', width: 2100, fit: 'inside', format: 'avif', quality: 55 },
        ],
      },
    },
    { name: 'title', label: 'Title', type: 'text', localized: true, optional: true },
    { name: 'created', label: 'Created', type: 'date', optional: true },
    { name: 'creator', label: 'Creator', type: 'text', optional: true },
    { name: 'copyright', label: 'Copyright', type: 'text', optional: true },
    { name: 'originalFilename', label: 'Original Filename', type: 'text', optional: true },
    // Optional in each language: a photo may have alt text in one language only.
    { name: 'alt', label: 'Alt Text', type: 'text', localized: true, optional: true },
    lexicalRichTextMinimal({ name: 'caption', label: 'Caption', localized: true, optional: true }),
  ],
})
export type PhotoFields = CollectionFieldData<typeof Photos>
