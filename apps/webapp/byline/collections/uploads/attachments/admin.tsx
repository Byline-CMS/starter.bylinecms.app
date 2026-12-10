import { defineAdmin } from '@byline/core'

import { contentColumns } from '../../shared/admin'
import { Attachments } from './schema'

export const AttachmentsAdmin = defineAdmin(Attachments, {
  group: 'uploads',
  columns: [...contentColumns('label', [], false)],
  itemView: [{ fieldName: 'label', label: 'Label' }],
})
