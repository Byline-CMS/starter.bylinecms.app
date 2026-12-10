import { defineAdmin } from '@byline/core'

import { PartNamespace } from './schema'

export const PartNamespaceAdmin = defineAdmin(PartNamespace, {
  group: 'categories',
  columns: [
    { fieldName: 'name', label: 'Name', sortable: true },
    { fieldName: 'status', label: 'Status' },
  ],
  itemView: [{ fieldName: 'name', label: 'Name' }],
})
