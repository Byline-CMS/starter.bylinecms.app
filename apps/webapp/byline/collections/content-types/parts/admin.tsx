import { defineAdmin } from '@byline/core'

import { contentColumns } from '../../shared/admin'
import { Parts } from './schema'

export const PartsAdmin = defineAdmin(Parts, {
  group: 'content',
  columns: contentColumns('title', [{ fieldName: 'namespace', label: 'Namespace' }], true),
  itemView: [{ fieldName: 'title', label: 'Title' }],
  tabSets: [
    {
      name: 'tabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['title', 'namespace'] },
        { name: 'body', label: 'Content', fields: ['content'] },
      ],
    },
  ],
  layout: { main: ['tabs'], sidebar: [] },
})
