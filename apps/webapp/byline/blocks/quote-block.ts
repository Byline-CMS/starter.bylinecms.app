import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'
// Import from `/server` (data-only) rather than the package root so this
// schema file stays tsx-loadable for seeds — the root barrel evaluates the
// editor React components and their CSS imports.
import { defaultEditorConfig, type EditorConfig } from '@byline/richtext-lexical/server'

/**
 * Settings half of the quotation's tailored editor, baked directly into
 * this block's schema (JSON-safe — no React). Minimal inline formatting:
 * the block-format dropdown, alignment, inline code, undo/redo, and
 * markdown affordances all switch off. The extension half (which node
 * extensions survive — here Link/AutoLink stay so quotations can carry
 * linked attributions) lives in ./quote-block.admin.ts, registered
 * per-block-field via `defineBlockAdmin`.
 */
const quoteTextEditorConfig: EditorConfig = (() => {
  const config = structuredClone(defaultEditorConfig)
  const o = config.settings.controls
  o.textAlignment = false
  o.blockFormat = false // hides the block-format dropdown (headings / lists / quote)
  o.inlineCode = false
  o.undoRedo = false
  o.markdownToggle = false
  config.settings.markdownShortcuts = false
  return config
})()

/**
 * Adapted from the bylinecms.dev reference quote block. One addition: the optional `image`,
 * a small round portrait next to the quotation (a media relation, as in the photo block).
 */
export const QuoteBlock = defineBlock({
  blockType: 'quoteBlock',
  label: 'Quote Block',
  helpText: 'A block for displaying a quotation with an optional highlight, source and image.',
  fields: [
    {
      name: 'highlightQuote',
      label: 'Highlight Quote',
      type: 'text',
      optional: true,
      localized: true,
      helpText: 'A short pull-quote line displayed above the quotation.',
    },
    {
      name: 'quoteText',
      label: 'Quote',
      type: 'richText',
      localized: true,
      editorConfig: quoteTextEditorConfig,
    },
    {
      name: 'source',
      label: 'Source',
      type: 'text',
      optional: true,
      helpText: 'Attribution for the quotation (person, publication, …). Not localized.',
    },
    {
      name: 'image',
      label: 'Image',
      type: 'relation',
      targetCollection: 'media',
      displayField: 'title',
      optional: true,
      helpText: 'Optional small portrait displayed beside the quotation.',
    },
  ],
})

export type QuoteBlockFields = BlockFieldData<typeof QuoteBlock>
export type QuoteBlockData = BlockData<typeof QuoteBlock>
