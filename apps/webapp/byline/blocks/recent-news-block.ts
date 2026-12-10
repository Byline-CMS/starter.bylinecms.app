import { type BlockData, defineBlock } from '@byline/core'

/** Renders the newest published items. It has no authored content beyond its heading. */
export const RecentNewsBlock = defineBlock({
  blockType: 'recentNewsBlock',
  label: 'Recent News',
  helpText: 'Shows the most recent items automatically.',
  fields: [
    { name: 'heading', label: 'Heading override', type: 'text', localized: true, optional: true },
  ],
})

export type RecentNewsBlockData = BlockData<typeof RecentNewsBlock>
