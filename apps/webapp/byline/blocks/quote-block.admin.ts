import { defineBlockAdmin } from '@byline/core'
import { builtInExtensions, lexicalEditor } from '@byline/richtext-lexical/config'

import { QuoteBlock } from './quote-block.js'

/**
 * Admin half of the QuoteBlock schema/admin split (adapted from the
 * upstream bylinecms.dev reference). Registered site-wide via
 * `blockAdmin` in `byline/admin.config.ts`.
 *
 * The extension half of `quoteText`'s tailored editor: every Insert-menu
 * contributor, code highlighting, and the floating selection toolbar go —
 * but Link + AutoLink deliberately stay, so quotations can carry linked
 * attributions. This per-block registration also replaces the site-wide
 * AI-enabled editor for this one field.
 */
export const QuoteBlockAdmin = defineBlockAdmin(QuoteBlock, {
  fields: {
    quoteText: {
      editor: lexicalEditor((c) => {
        c.extensions
          // Insert-menu contributors — with all of them gone the "Insert"
          // dropdown itself no longer renders.
          .remove(builtInExtensions.Admonition)
          .remove(builtInExtensions.HorizontalRule)
          .remove(builtInExtensions.InlineImage)
          .remove(builtInExtensions.Layout)
          .remove(builtInExtensions.Table)
          .remove(builtInExtensions.AutoEmbed)
          .remove(builtInExtensions.Vimeo)
          .remove(builtInExtensions.YouTube)
          // Code blocks (the block-format dropdown is already hidden by the
          // schema-side settings; this drops the node + highlight runtime).
          .remove(builtInExtensions.CodeHighlight)
          // Selection popover — inline-only fields don't need a second
          // surface for the same three buttons.
          .remove(builtInExtensions.FloatingTextFormat)
        // NOTE: Link + AutoLink are deliberately NOT removed.
        return c
      }),
    },
  },
})
