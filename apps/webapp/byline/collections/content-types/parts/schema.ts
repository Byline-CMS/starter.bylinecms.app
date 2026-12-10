import type { CollectionFieldData } from '@byline/core'
import { defineCollection } from '@byline/core'

import { PART_BLOCKS, STANDARD_WORKFLOW } from '../../shared/content'

/**
 * Editable content for a page whose layout is fixed in code. A part has no URL
 * of its own: a page reads the parts in its namespace and places each one by
 * its path (see `src/modules/home`).
 */
export const Parts = defineCollection({
  path: 'parts',
  labels: { singular: 'Part', plural: 'Parts' },
  workflow: STANDARD_WORKFLOW,
  useAsTitle: 'title',
  useAsPath: 'title',
  fields: [
    { name: 'title', label: 'Title', type: 'text', localized: true },
    {
      name: 'namespace',
      label: 'Namespace',
      type: 'relation',
      targetCollection: 'part-namespace',
      displayField: 'name',
      hasMany: true,
      optional: true,
    },
    { name: 'content', label: 'Content', type: 'blocks', blocks: [...PART_BLOCKS] },
  ],
})

export type PartFields = CollectionFieldData<typeof Parts>
