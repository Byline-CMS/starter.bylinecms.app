import { defineAdmin } from '@byline/core'

import { contentColumns, summaryFieldAdmin } from '../../shared/admin'
import { News } from './schema'

export const NewsAdmin = defineAdmin(News, {
  group: 'content',
  columns: contentColumns('title', [], true),
  itemView: [{ fieldName: 'title', label: 'Title' }],
  fields: { summary: summaryFieldAdmin },
  tabSets: [
    {
      name: 'tabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['title', 'sub'] },
        {
          name: 'summaryMedia',
          label: 'Summary and Media',
          fields: [
            'summary',
            'featureImage',
            'showFeatureImageAtTop',
            'useFeatureImageAsHero',
            'creditOrCaption',
          ],
        },
        { name: 'contentTab', label: 'Content', fields: ['content'] },
        { name: 'contributorsTab', label: 'Contributors', fields: ['contributors'] },
        { name: 'sidebarFirstTab', label: 'Sidebar', fields: ['sidebar'] },
      ],
    },
  ],
  layout: { main: ['tabs'], sidebar: ['publishedOn'] },
})
