import { defineAdmin } from '@byline/core'

import { contentColumns } from '../../shared/admin'
import { Galleries } from './schema'

export const GalleriesAdmin = defineAdmin(Galleries, {
  group: 'content',
  columns: contentColumns(
    'title',
    [
      {
        fieldName: 'items',
        label: 'Images',
        formatter: (value) => String(Array.isArray(value) ? value.length : 0),
      },
    ],
    false
  ),
  itemView: [{ fieldName: 'title', label: 'Title' }],
  tabSets: [
    {
      name: 'tabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['title', 'description'] },
        { name: 'images', label: 'Images', fields: ['items'] },
      ],
    },
  ],
  layout: { main: ['tabs'], sidebar: [] },
})
