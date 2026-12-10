import { type BlockData, defineBlock } from '@byline/core'

/** Renders the newest published items. It has no authored content beyond its heading. */
export const RecentStoriesBlock = defineBlock({
  blockType: 'recentStoriesBlock',
  label: 'Recent Stories',
  helpText: 'Shows the most recent items automatically.',
  fields: [
    { name: 'heading', label: 'Heading override', type: 'text', localized: true, optional: true },
  ],
})

export type RecentStoriesBlockData = BlockData<typeof RecentStoriesBlock>
