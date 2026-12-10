import { defineBlockAdmin } from '@byline/core'
import { builtInExtensions, lexicalEditor } from '@byline/richtext-lexical/config'

import { TimelineBlock } from './timeline-block.js'

/**
 * Admin half of the TimelineBlock schema/admin split — and the reference for
 * **dotted schema-path keys**: `faq.answer` addresses the `answer` field
 * *declaration* inside the block's `faq` array, so the override applies to
 * that field in every Timeline item. Schema paths are index-free (`faq.answer`,
 * never `faq[0].answer` — that bracket notation is the *instance* path the
 * patch system uses) and are validated against the block's field tree at
 * boot (`validateBlockAdminConfigs`).
 *
 * This is the extension half of the compact answer editor. It pairs with the
 * `answerEditorConfig` settings baked into ./faq-block.ts (JSON-safe toolbar
 * toggles); the removals here drop the node extensions an Timeline answer doesn't
 * need while keeping structural prose — lists and Link/AutoLink survive.
 * Registering this also replaces the site-wide AI-enabled editor for the
 * answer field only.
 */
export const TimelineBlockAdmin = defineBlockAdmin(TimelineBlock, {
  fields: {
    'items.description': {
      editor: lexicalEditor((c) => {
        c.extensions
          // Insert-menu contributors an answer doesn't need — plain prose
          // with lists and links, no media or layout structures.
          .remove(builtInExtensions.Admonition)
          .remove(builtInExtensions.InlineImage)
          .remove(builtInExtensions.HorizontalRule)
          .remove(builtInExtensions.Layout)
          .remove(builtInExtensions.Table)
          .remove(builtInExtensions.AutoEmbed)
          .remove(builtInExtensions.Vimeo)
          .remove(builtInExtensions.YouTube)
          // Code blocks (the block-format dropdown is already hidden by the
          // schema-side settings; this drops the node + highlight runtime).
          .remove(builtInExtensions.CodeHighlight)
        // NOTE: Link + AutoLink and HorizontalRule are deliberately kept —
        // answers are real paragraphs.
        return c
      }),
    },
  },
})
