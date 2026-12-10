import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'
// Import from `/server` (data-only) rather than the package root so this
// schema file stays tsx-loadable for seeds — the root barrel evaluates the
// editor React components and their CSS imports.
import { defaultEditorConfig, type EditorConfig } from '@byline/richtext-lexical/server'

/**
 * Settings half of the caption's tailored editor, baked directly into this
 * block's schema (JSON-safe — no React). Minimal inline formatting: the
 * block-format dropdown, alignment, inline code, undo/redo, and markdown
 * affordances all switch off. The extension half (which node extensions
 * survive — here Link/AutoLink stay so captions can carry credits) lives in
 * ./photo-block.admin.ts, registered per-block-field via `defineBlockAdmin`.
 */
const captionEditorConfig: EditorConfig = (() => {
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

export const PhotoBlock = defineBlock({
  blockType: 'photoBlock',
  label: 'Photo Block',
  helpText: 'A block for displaying a photo with optional caption and alt text.',
  fields: [
    {
      name: 'position',
      label: 'Position',
      type: 'select',
      optional: true,
      defaultValue: 'default',
      helpText: 'Select a display option for the photo.',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Wide', value: 'wide' },
        { label: 'Full Width', value: 'full_width' },
      ],
    },
    {
      name: 'photo',
      label: 'Photo',
      type: 'relation',
      targetCollection: 'photos',
      displayField: 'title',
    },
    {
      name: 'useSourcePhotoCaption',
      label: 'Use Source Photo Caption',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'caption',
      label: 'Caption',
      type: 'richText',
      optional: true,
      localized: true,
      condition: (_data, siblingData) => siblingData.useSourcePhotoCaption === false,
      editorConfig: captionEditorConfig,
    },
  ],
})

/**
 * Field-only data shape for the photo block — useful for forms or
 * block-internal helpers.
 */
export type PhotoBlockFields = BlockFieldData<typeof PhotoBlock>

/**
 * Full block instance shape (`_id`, `_type` + fields) as it appears
 * inside a document tree. Use this as the prop type for the photo
 * block renderer.
 */
export type PhotoBlockData = BlockData<typeof PhotoBlock>
