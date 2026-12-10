import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'
export const StoryCategories = defineCollection({
  path: 'story-categories',
  labels: { singular: 'story-categories', plural: 'story-categories' },
  workflow: SINGLE_STATUS_WORKFLOW,
  useAsTitle: 'name',
  useAsPath: 'name',
  orderable: true,
  fields: [
    { name: 'name', label: 'Name', type: 'text', localized: true },
    {
      name: 'description',
      label: 'Description',
      type: 'textArea',
      localized: true,
      optional: true,
    },
  ],
})
