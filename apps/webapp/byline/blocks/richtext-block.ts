import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

export const RichTextBlock = defineBlock({
  blockType: 'richTextBlock',
  label: 'Richtext Block',
  helpText: 'A block for displaying a richtext editor.',
  fields: [
    {
      name: 'richText',
      label: 'Richtext',
      type: 'richText',
      localized: true,
    },
    {
      name: 'constrainedWidth',
      label: 'Constrained Width',
      type: 'checkbox',
      optional: true,
      defaultValue: true,
      helpText:
        'If enabled, the richtext content will be constrained to a maximum width for better readability.',
    },
  ],
})

export type RichTextBlockFields = BlockFieldData<typeof RichTextBlock>
export type RichTextBlockData = BlockData<typeof RichTextBlock>
