import type { CollectionFieldData } from '@byline/core'
import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'

import { lexicalRichTextMinimal } from '~/fields/richtext/lexical-richtext-minimal'

export const Galleries = defineCollection({
  path: 'galleries',
  labels: { singular: 'Gallery', plural: 'Galleries' },
  workflow: SINGLE_STATUS_WORKFLOW,
  showStats: true,
  useAsTitle: 'title',
  useAsPath: 'title',
  advertiseLocales: true,
  fields: [
    { name: 'title', label: 'Title', type: 'text', localized: true },
    lexicalRichTextMinimal({
      name: 'description',
      label: 'Description',
      localized: true,
      optional: true,
    }),
    {
      name: 'items',
      label: 'Images',
      type: 'array',
      optional: true,
      fields: [
        {
          name: 'photo',
          label: 'Photo',
          type: 'relation',
          targetCollection: 'photos',
          displayField: 'title',
        },
        lexicalRichTextMinimal({
          name: 'caption',
          label: 'Caption Override',
          localized: true,
          optional: true,
        }),
      ],
    },
  ],
})

export type GalleryFields = CollectionFieldData<typeof Galleries>
