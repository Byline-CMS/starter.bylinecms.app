import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'
// Import from `/server` (data-only) rather than the package root so this
// schema file stays tsx-loadable for seeds — the root barrel evaluates the
// editor React components and their CSS imports.
import { defaultEditorConfig, type EditorConfig } from '@byline/richtext-lexical/server'

/**
 * Settings half of the description editor, baked directly into this
 * block's schema (JSON-safe — no React), per the photo/quote block
 * pattern: compact — milestone descriptions are short paragraphs.
 */
const descriptionEditorConfig: EditorConfig = (() => {
  const config = structuredClone(defaultEditorConfig)
  const o = config.settings.controls
  o.textAlignment = false
  o.blockFormat = false
  o.inlineCode = false
  o.undoRedo = false
  return config
})()

/**
 * A titled sequence of dated milestones, for a history page.
 *
 * Same nested-editor note as ./faq-block.ts: `description` gets the
 * compact settings via the schema; per-field extension overrides can't
 * reach inside the array yet.
 */
export const TimelineBlock = defineBlock({
  blockType: 'timelineBlock',
  label: 'Timeline',
  helpText: 'A block for displaying a chronological timeline of events.',
  fields: [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      localized: true,
    },
    {
      name: 'items',
      label: 'Items',
      type: 'array',
      fields: [
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          localized: true,
        },
        {
          name: 'period',
          label: 'Period',
          type: 'text',
          localized: true,
          helpText: 'The date or range displayed with this item (e.g. "1994–1998").',
        },
        {
          name: 'description',
          label: 'Description',
          type: 'richText',
          localized: true,
          editorConfig: descriptionEditorConfig,
        },
      ],
    },
  ],
})

export type TimelineBlockFields = BlockFieldData<typeof TimelineBlock>
export type TimelineBlockData = BlockData<typeof TimelineBlock>
