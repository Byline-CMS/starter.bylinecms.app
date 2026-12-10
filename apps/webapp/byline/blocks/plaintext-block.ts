import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

/** A plain localized textarea, not rich text. */
export const PlainTextBlock = defineBlock({
  blockType: 'plainTextBlock',
  label: 'Plain Text',
  helpText: 'A short passage of plain text.',
  fields: [
    {
      name: 'plainText',
      label: 'Text',
      type: 'textArea',
      localized: true,
    },
  ],
})

export type PlainTextBlockFields = BlockFieldData<typeof PlainTextBlock>
export type PlainTextBlockData = BlockData<typeof PlainTextBlock>
