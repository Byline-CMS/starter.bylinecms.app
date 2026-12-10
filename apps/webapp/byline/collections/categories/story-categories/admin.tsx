import { defineAdmin } from '@byline/core'

import { StoryCategories } from './schema'
export const StoryCategoriesAdmin = defineAdmin(StoryCategories, {
  group: 'categories',
  columns: [
    { fieldName: StoryCategories.useAsTitle ?? 'title', label: 'Title', sortable: true },
    { fieldName: 'status', label: 'Status' },
  ],
})
