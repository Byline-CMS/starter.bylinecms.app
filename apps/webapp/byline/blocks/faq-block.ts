import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'
// Import from `/server` (data-only) rather than the package root so this
// schema file stays tsx-loadable for seeds — the root barrel evaluates the
// editor React components and their CSS imports.
import { defaultEditorConfig, type EditorConfig } from '@byline/richtext-lexical/server'

/**
 * Settings half of the answer editor, baked directly into this block's
 * schema (JSON-safe — no React), per the photo/quote block pattern:
 * compact — no alignment, block-format dropdown, inline code, or
 * undo/redo, but structural prose (lists, links via the default
 * extension set) stays, since answers are real paragraphs.
 */
const answerEditorConfig: EditorConfig = (() => {
  const config = structuredClone(defaultEditorConfig)
  const o = config.settings.controls
  o.textAlignment = false
  o.blockFormat = false
  o.inlineCode = false
  o.undoRedo = false
  return config
})()

/**
 * An accordion of question/answer pairs.
 *
 * NOTE: `defineBlockAdmin` addresses top-level block field names only, so
 * a per-field editor (extension) override cannot reach `answer` inside
 * the array — it renders with the site-wide editor registration plus the
 * compact settings above. Fine for now; revisit if nested `fieldAdmin`
 * addressing lands upstream (see byline docs 04-collections/02-blocks.md).
 */
export const FAQBlock = defineBlock({
  blockType: 'faqBlock',
  label: 'FAQ',
  helpText: 'A block for displaying a list of questions and answers.',
  fields: [
    {
      name: 'faq',
      label: 'Questions',
      type: 'array',
      fields: [
        {
          name: 'question',
          label: 'Question',
          type: 'text',
          localized: true,
        },
        {
          name: 'answer',
          label: 'Answer',
          type: 'richText',
          localized: true,
          editorConfig: answerEditorConfig,
        },
      ],
    },
  ],
})

export type FAQBlockFields = BlockFieldData<typeof FAQBlock>
export type FAQBlockData = BlockData<typeof FAQBlock>
