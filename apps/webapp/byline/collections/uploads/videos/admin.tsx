import { defineAdmin } from '@byline/core'

import { contentColumns, thumbnailColumn } from '../../shared/admin'
import { Videos } from './schema'

export const VideosAdmin = defineAdmin(Videos, {
  group: 'uploads',
  columns: [thumbnailColumn('poster'), ...contentColumns('title', [], false)],
  itemView: [thumbnailColumn('poster'), { fieldName: 'title', label: 'Title' }],
  itemViewSort: { field: 'title', direction: 'asc' },
  tabSets: [
    {
      name: 'editorTabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['file', 'title', 'alt', 'caption'] },
        { name: 'posterImage', label: 'Poster', fields: ['poster'] },
      ],
    },
  ],
  layout: { main: ['editorTabs'] },
})
