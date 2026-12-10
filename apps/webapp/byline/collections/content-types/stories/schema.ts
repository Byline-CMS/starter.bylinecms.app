import { defineCollection } from '@byline/core'

import { publishedOnField } from '../../../fields/published-on-field'
import {
  CONTENT_BLOCKS,
  commonFields,
  contributorsField,
  displayOptionsField,
  SIDEBAR_BLOCKS,
  STANDARD_WORKFLOW,
  STORY_SIDEBAR_DEFAULT,
} from '../../shared/content'

export const Stories = defineCollection({
  path: 'stories',
  labels: { singular: 'Story', plural: 'Stories' },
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
  buildDocumentPath: (doc) => (doc.path ? `/stories/${doc.path}` : null),
  fields: [
    ...commonFields,
    {
      name: 'category',
      label: 'Category',
      type: 'relation',
      targetCollection: 'story-categories',
      displayField: 'name',
      optional: true,
    },
    {
      name: 'format',
      label: 'Format',
      type: 'select',
      defaultValue: 'editorial',
      options: [
        { value: 'editorial', label: 'Editorial' },
        { value: 'video', label: 'Video' },
      ],
    },
    displayOptionsField('reduced_hero'),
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
    {
      name: 'heroImage',
      label: 'Hero image',
      type: 'relation',
      targetCollection: 'media',
      optional: true,
      helpText:
        "Select an optional hero image if you'd like a hero image that is different from the feature image.",
    },
    { name: 'featured', label: 'Featured', type: 'checkbox', optional: true },
    contributorsField,
    {
      name: 'content',
      label: 'Content',
      type: 'blocks',
      optional: true,
      blocks: [...CONTENT_BLOCKS],
    },
    {
      name: 'sidebarFirst',
      label: 'First sidebar',
      type: 'blocks',
      optional: true,
      blocks: [...SIDEBAR_BLOCKS],
    },
    {
      name: 'sidebarSecond',
      label: 'Second sidebar',
      type: 'blocks',
      optional: true,
      blocks: [...SIDEBAR_BLOCKS],
      defaultValue: STORY_SIDEBAR_DEFAULT,
    },
    publishedOnField,
  ],
})
