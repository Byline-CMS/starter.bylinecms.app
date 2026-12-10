import { defineAdmin } from '@byline/core'

import { BioCategories } from './schema'
export const BioCategoriesAdmin = defineAdmin(BioCategories, {
  group: 'categories',
  columns: [
    { fieldName: BioCategories.useAsTitle ?? 'title', label: 'Title', sortable: true },
    { fieldName: 'status', label: 'Status' },
  ],
})
