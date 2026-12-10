import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'

/**
 * Groups parts by the page or area that shows them. A page reads every part
 * in its namespace in one query: the home page reads `home`.
 */
export const PartNamespace = defineCollection({
  path: 'part-namespace',
  labels: { singular: 'Part namespace', plural: 'Part namespaces' },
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
