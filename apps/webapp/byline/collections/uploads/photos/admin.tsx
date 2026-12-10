import { type ColumnDefinition, defineAdmin } from '@byline/core'

import { dateColumn } from '../../shared/admin'
import { PhotoListView } from './components/photo-list-view'
import { PhotoLabel, PhotoThumbnail } from './components/photo-thumbnail'
import { Photos } from './schema'

const previewColumn: ColumnDefinition = {
  fieldName: 'image' as keyof any,
  label: 'Preview',
  className: 'w-[72px] shrink-0',
  formatter: { component: PhotoThumbnail },
}

// Title falls back to alt text, then the filename: many photos have no title.
const titleColumn: ColumnDefinition = {
  fieldName: 'title',
  label: 'Title',
  sortable: true,
  formatter: { component: PhotoLabel },
}

export const PhotosAdmin = defineAdmin(Photos, {
  group: 'uploads',
  columns: [
    previewColumn,
    titleColumn,
    { fieldName: 'creator', label: 'Creator' },
    dateColumn('updatedAt', 'Last updated'),
  ],
  itemView: [previewColumn, { ...titleColumn, sortable: false, className: 'flex-1' }],
  itemViewSort: { field: 'title', direction: 'asc' },
  // A card grid replaces the table; `columns` still applies if it is removed.
  listView: PhotoListView,
  tabSets: [
    {
      name: 'editorTabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['image', 'title', 'alt', 'caption'] },
        {
          name: 'attribution',
          label: 'Attribution',
          fields: ['created', 'creator', 'copyright', 'originalFilename'],
        },
      ],
    },
  ],
  layout: { main: ['editorTabs'] },
})
