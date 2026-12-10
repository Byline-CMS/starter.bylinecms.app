import { defineAdmin } from '@byline/core'

import { contentColumns, displayOptionsGroup, summaryFieldAdmin } from '../../shared/admin'
import { Pages } from './schema'

export const PagesAdmin = defineAdmin(Pages, {
  group: 'content',
  columns: contentColumns('title', [{ fieldName: 'area', label: 'Area' }], true),
  itemView: [{ fieldName: 'title', label: 'Title' }],
  fields: { summary: summaryFieldAdmin },
  groups: [displayOptionsGroup],
  tabSets: [
    {
      name: 'tabs',
      tabs: [
        { name: 'details', label: 'Details', fields: ['title', 'sub', 'area', 'displayOptions'] },
        {
          name: 'summaryMedia',
          label: 'Summary and Media',
          fields: ['summary', 'featureImage', 'creditOrCaption'],
        },
        { name: 'contentTab', label: 'Content', fields: ['content'] },
        { name: 'sidebarFirstTab', label: 'First Sidebar', fields: ['sidebarFirst'] },
        { name: 'sidebarSecondTab', label: 'Second Sidebar', fields: ['sidebarSecond'] },
      ],
    },
  ],
  layout: { main: ['tabs'], sidebar: ['publishedOn'] },
})
