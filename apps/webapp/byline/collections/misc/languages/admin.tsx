import { defineAdmin } from '@byline/core'

import { Languages } from './schema'

export const LanguagesAdmin = defineAdmin(Languages, {
  group: 'categories',
  columns: [
    { fieldName: 'name', label: 'Name' },
    { fieldName: 'iso', label: 'ISO code' },
  ],
  itemView: [{ fieldName: 'name', label: 'Name' }],
})
