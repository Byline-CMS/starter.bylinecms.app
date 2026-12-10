import { defineCollection } from '@byline/core'

import { publishedOnField } from '../../../fields/published-on-field'
import { STANDARD_WORKFLOW } from '../../shared/content'

export const Bios = defineCollection({
  path: 'bios',
  buildDocumentPath: (doc) => (doc.path ? `/team/${doc.path}` : null),
  labels: { singular: 'Bio', plural: 'Bios' },
  workflow: STANDARD_WORKFLOW,
  useAsTitle: 'name',
  useAsPath: 'name',
  advertiseLocales: true,
  linksInEditor: true,
  orderable: true,
  showStats: true,
  fields: [
    { name: 'name', label: 'Name', type: 'text', localized: true },
    { name: 'position', label: 'Position', type: 'text', localized: true, optional: true },
    {
      name: 'category',
      label: 'Category',
      type: 'relation',
      targetCollection: 'bio-categories',
      displayField: 'name',
      optional: true,
    },
    { name: 'order', label: 'Display order', type: 'float', optional: true },
    {
      // Inline, not a relation to an upload collection: a photo belongs to one bio.
      name: 'photo',
      label: 'Photo',
      type: 'image',
      optional: true,
      upload: {
        location: 'biopics',
        mimeTypes: ['image/*'],
        maxFileSize: 20 * 1024 * 1024,
        sizes: [
          { name: 'thumbnail', width: 400, height: 400, fit: 'cover', format: 'avif', quality: 55 },
          { name: 'card', width: 600, fit: 'inside', format: 'avif', quality: 55 },
        ],
      },
    },
    {
      name: 'content',
      label: 'Biography',
      type: 'richText',
      localized: true,
      optional: true,
      embedRelationsOnSave: true,
    },
    publishedOnField,
  ],
})
