import { defineAdmin } from '@byline/core'

import { contentColumns, thumbnailColumn } from '../../shared/admin'
import { MediaListView } from './components/media-list-view'
import { Media } from './schema'

export const MediaAdmin = defineAdmin(Media, {
  group: 'uploads',
  columns: [thumbnailColumn('image'), ...contentColumns('title', [], true)],
  itemView: [thumbnailColumn('image'), { fieldName: 'title', label: 'Title' }],
  itemViewSort: { field: 'title', direction: 'asc' },
  // A card grid replaces the table; `columns` still applies if it is removed.
  listView: MediaListView,
  tabSets: [
    {
      name: 'editorTabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['image', 'title', 'altText'] },
        { name: 'attribution', label: 'Caption & credit', fields: ['caption', 'credit'] },
      ],
    },
  ],
  layout: { main: ['editorTabs'] },
})
