import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'
export const BioCategories = defineCollection({
  path: 'bio-categories',
  labels: { singular: 'bio-categories', plural: 'bio-categories' },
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
