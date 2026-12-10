import { defineAdmin } from '@byline/core'

import { contentColumns, thumbnailColumn } from '../../shared/admin'
import { Bios } from './schema'

export const BiosAdmin = defineAdmin(Bios, {
  group: 'content',
  columns: contentColumns(
    'name',
    [
      { fieldName: 'position', label: 'Position' },
      { fieldName: 'category', label: 'Category' },
    ],
    true
  ),
  itemView: [thumbnailColumn('photo'), { fieldName: 'name', label: 'Name', className: 'flex-1' }],
  tabSets: [
    {
      name: 'tabs',
      tabs: [
        {
          name: 'details',
          label: 'Details',
          fields: ['name', 'position', 'category', 'order'],
        },
        { name: 'photoTab', label: 'Photo', fields: ['photo'] },
        { name: 'contentTab', label: 'Content', fields: ['content'] },
      ],
    },
  ],
  layout: { main: ['tabs'], sidebar: ['publishedOn'] },
})
