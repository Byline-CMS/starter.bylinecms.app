import { defineCollection } from '@byline/core'

import { publishedOnField } from '../../../fields/published-on-field'
import {
  CONTENT_BLOCKS,
  commonFields,
  contributorsField,
  NEWS_SIDEBAR_DEFAULT,
  SIDEBAR_BLOCKS,
  STANDARD_WORKFLOW,
} from '../../shared/content'

export const News = defineCollection({
  path: 'news',
  labels: { singular: 'News', plural: 'News' },
  workflow: STANDARD_WORKFLOW,
  search: {
    body: [{ field: 'title', boost: 2 }, 'sub', 'summary', 'content'],
    zones: ['site'],
  },
  useAsTitle: 'title',
  useAsPath: 'title',
  advertiseLocales: true,
  linksInEditor: true,
  showStats: true,
  buildDocumentPath: (doc) => (doc.path ? `/news/${doc.path}` : null),
  fields: [
    ...commonFields,
    {
      name: 'showFeatureImageAtTop',
      label: 'Show feature image at top',
      type: 'checkbox',
      optional: true,
    },
    {
      name: 'useFeatureImageAsHero',
      label: 'Use feature image as hero',
      type: 'checkbox',
      optional: true,
    },
    contributorsField,
    {
      name: 'content',
      label: 'Content',
      type: 'blocks',
      optional: true,
      blocks: [...CONTENT_BLOCKS],
    },
    {
      name: 'sidebar',
      label: 'Sidebar',
      type: 'blocks',
      optional: true,
      blocks: [...SIDEBAR_BLOCKS],
      defaultValue: NEWS_SIDEBAR_DEFAULT,
    },
    publishedOnField,
  ],
})
