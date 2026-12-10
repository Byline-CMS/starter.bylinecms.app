import { defineCollection, SINGLE_STATUS_WORKFLOW } from '@byline/core'

export const Attachments = defineCollection({
  path: 'attachments',
  labels: { singular: 'Attachment', plural: 'Attachments' },
  workflow: SINGLE_STATUS_WORKFLOW,
  useAsTitle: 'label',
  fields: [
    {
      name: 'file',
      label: 'File',
      type: 'file',
      optional: true,
      upload: {
        location: 'attachments',
        mimeTypes: ['application/*'],
        maxFileSize: 100 * 1024 * 1024,
      },
    },
    { name: 'label', label: 'Label', type: 'text' },
    { name: 'description', label: 'Description', type: 'text', optional: true },
    {
      name: 'language',
      label: 'Language',
      type: 'relation',
      targetCollection: 'languages',
      displayField: 'name',
      optional: true,
    },
  ],
})
