import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

/**
 * A document-level list of "see also" links.
 *
 * Deliberately *not* folded into `RelatedContentBlock`'s `see_also` format:
 * that block resolves relations to beta documents, while these are free-form
 * URLs an editor typed — several point at the legacy absolute origin and some
 * at pages outside the CMS. Keeping them as label + URL is the faithful port
 * and leaves the relation-backed block to do relation work.
 *
 * `label` is not localized, matching legacy: one label serves every locale.
 */
export const SeeAlsoBlock = defineBlock({
  blockType: 'seeAlsoBlock',
  label: 'See Also',
  helpText: 'An ordered list of labelled links, shown as a sidebar widget.',
  fields: [
    {
      name: 'headingText',
      label: 'Heading Text',
      type: 'text',
      localized: true,
      defaultValue: 'See Also',
    },
    {
      name: 'links',
      label: 'Links',
      type: 'array',
      optional: true,
      fields: [
        {
          name: 'label',
          label: 'Label',
          type: 'text',
        },
        {
          name: 'url',
          label: 'URL',
          type: 'text',
          helpText: 'A full URL, including the scheme.',
        },
      ],
    },
  ],
})

export type SeeAlsoBlockFields = BlockFieldData<typeof SeeAlsoBlock>
export type SeeAlsoBlockData = BlockData<typeof SeeAlsoBlock>
