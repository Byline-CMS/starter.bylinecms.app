import { defineAdmin } from '@byline/core'

import { contentColumns, displayOptionsGroup, summaryFieldAdmin } from '../../shared/admin'
import { Stories } from './schema'

export const StoriesAdmin = defineAdmin(Stories, {
  group: 'content',
  columns: contentColumns('title', [{ fieldName: 'format', label: 'Format' }], true),
  itemView: [{ fieldName: 'title', label: 'Title' }],
  fields: { summary: summaryFieldAdmin },
  groups: [displayOptionsGroup],
  tabSets: [
    {
      name: 'tabs',
      tabs: [
        {
          name: 'details',
          label: 'Details',
          fields: ['title', 'sub', 'category', 'format', 'displayOptions'],
        },
        {
          name: 'summaryMedia',
          label: 'Summary and Media',
          fields: [
            'summary',
            'featureImage',
            'showFeatureImageAtTop',
            'useFeatureImageAsHero',
            'heroImage',
            'creditOrCaption',
          ],
        },
        { name: 'contentTab', label: 'Content', fields: ['content'] },
        { name: 'contributorsTab', label: 'Contributors', fields: ['contributors'] },
        { name: 'sidebarFirstTab', label: 'First Sidebar', fields: ['sidebarFirst'] },
        { name: 'sidebarSecondTab', label: 'Second Sidebar', fields: ['sidebarSecond'] },
      ],
    },
  ],
  layout: { main: ['tabs'], sidebar: ['publishedOn', 'featured'] },
})
