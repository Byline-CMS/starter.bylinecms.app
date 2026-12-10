import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

/**
 * A code block on Byline's dedicated `code` field, adopted from the bylinecms.dev reference
 * block.
 * The `language` select is bound to the editor through `languageField`,
 * so changing the select re-highlights the CodeMirror widget live — and
 * the language is a real, queryable field the frontend renderer receives.
 * Legacy language values (`js`, …) are mapped to these at content-import
 * time.
 */
export const CodeBlock = defineBlock({
  blockType: 'codeBlock',
  label: 'Code Block',
  helpText: 'A block for displaying a snippet of source code with syntax highlighting.',
  fields: [
    {
      name: 'language',
      label: 'Language',
      type: 'select',
      defaultValue: 'typescript',
      options: [
        { label: 'TypeScript', value: 'typescript' },
        { label: 'JavaScript', value: 'javascript' },
        { label: 'HTML', value: 'html' },
        { label: 'CSS', value: 'css' },
        { label: 'JSON', value: 'json' },
        { label: 'Markdown', value: 'markdown' },
        { label: 'Python', value: 'python' },
        { label: 'SQL', value: 'sql' },
        { label: 'YAML', value: 'yaml' },
        { label: 'Plain text', value: 'plain' },
      ],
    },
    {
      name: 'code',
      label: 'Code',
      type: 'code',
      languageField: 'language',
    },
    {
      name: 'caption',
      label: 'Caption',
      type: 'text',
      optional: true,
      localized: true,
    },
  ],
})

export type CodeBlockFields = BlockFieldData<typeof CodeBlock>
export type CodeBlockData = BlockData<typeof CodeBlock>
