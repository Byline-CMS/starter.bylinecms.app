import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

/**
 * The files live in the `attachments` upload collection, not on the block, so a label,
 * description and language travel with the document and one file can appear in several places.
 */
export const AttachmentsBlock = defineBlock({
  blockType: 'attachmentsBlock',
  label: 'Attachments',
  helpText: 'Downloads from the Attachments collection.',
  fields: [
    {
      name: 'format',
      label: 'Format',
      type: 'select',
      defaultValue: 'widgets',
      options: [
        { label: 'Widgets', value: 'widgets' },
        { label: 'Links', value: 'links' },
      ],
    },
    { name: 'headingText', label: 'Heading Text', type: 'text', localized: true, optional: true },
    {
      name: 'attachments',
      label: 'Attachments',
      type: 'array',
      optional: true,
      fields: [
        {
          name: 'attachment',
          label: 'Attachment',
          type: 'relation',
          targetCollection: 'attachments',
          displayField: 'label',
        },
      ],
    },
  ],
})

export type AttachmentsBlockFields = BlockFieldData<typeof AttachmentsBlock>
export type AttachmentsBlockData = BlockData<typeof AttachmentsBlock>
