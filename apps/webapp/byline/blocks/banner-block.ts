import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

import { lexicalRichTextMinimal } from '~/fields/richtext/lexical-richtext-minimal'

export const BannerBlock = defineBlock({
  blockType: 'bannerBlock',
  label: 'Banner',
  helpText: 'A call-to-action banner with a tagline, text and up to two links.',
  fields: [
    { name: 'tagline', label: 'Tagline', type: 'text', localized: true },
    lexicalRichTextMinimal({ name: 'bannerText', label: 'Banner Text', localized: true }),
    {
      name: 'position',
      label: 'Position',
      type: 'select',
      defaultValue: 'default',
      options: [
        { value: 'default', label: 'Default' },
        { value: 'wide', label: 'Wide' },
        { value: 'full_width', label: 'Full Width' },
      ],
    },
    {
      name: 'links',
      label: 'Links',
      type: 'array',
      optional: true,
      helpText: 'Up to two links.',
      fields: [
        { name: 'label', label: 'Label', type: 'text', localized: true },
        { name: 'url', label: 'URL', type: 'text', localized: true },
        { name: 'newTab', label: 'Open in new tab', type: 'checkbox', optional: true },
        {
          name: 'appearance',
          label: 'Appearance',
          type: 'select',
          defaultValue: 'default',
          options: [
            { value: 'default', label: 'Default' },
            { value: 'primary', label: 'Primary' },
            { value: 'secondary', label: 'Secondary' },
          ],
        },
      ],
    },
  ],
})

export type BannerBlockFields = BlockFieldData<typeof BannerBlock>
export type BannerBlockData = BlockData<typeof BannerBlock>
