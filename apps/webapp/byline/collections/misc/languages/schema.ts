import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'

export const Languages = defineCollection({
  path: 'languages',
  labels: { singular: 'Language', plural: 'Languages' },
  workflow: SINGLE_STATUS_WORKFLOW,
  showStats: false,
  useAsTitle: 'name',
  useAsPath: 'iso',
  orderable: true,
  fields: [
    { name: 'iso', label: 'ISO code', type: 'text', helpText: 'Two letter ISO language code.' },
    { name: 'name', label: 'Name', type: 'text' },
  ],
})
