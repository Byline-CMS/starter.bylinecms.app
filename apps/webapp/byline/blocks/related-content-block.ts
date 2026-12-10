import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

export const RelatedContentBlock = defineBlock({
  blockType: 'relatedContentBlock',
  label: 'Related content',
  fields: [
    {
      name: 'format',
      label: 'Format',
      type: 'select',
      defaultValue: 'editorial_related',
      options: [
        { value: 'editorial_related', label: 'Editorially related' },
        { value: 'jumbo_card', label: 'Jumbo card' },
        { value: 'might_also_like', label: 'You might also like' },
        { value: 'see_also', label: 'See also' },
      ],
    },
    {
      name: 'related',
      label: 'Related items',
      type: 'array',
      fields: [
        {
          name: 'type',
          label: 'Content type',
          type: 'select',
          defaultValue: 'news',
          options: [
            { value: 'news', label: 'News' },
            { value: 'stories', label: 'Stories' },
            { value: 'pages', label: 'Pages' },
            { value: 'bios', label: 'Bios' },
          ],
        },
        ...['news', 'stories', 'pages', 'bios'].map((target) => ({
          name: target,
          label: target,
          type: 'relation' as const,
          targetCollection: target,
          optional: true,
          condition: (_data: Record<string, unknown>, siblingData: Record<string, unknown>) =>
            siblingData.type === target,
        })),
      ],
    },
  ],
})
export type RelatedContentBlockFields = BlockFieldData<typeof RelatedContentBlock>
export type RelatedContentBlockData = BlockData<typeof RelatedContentBlock>
