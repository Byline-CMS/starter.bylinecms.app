import { type BlockData, type BlockFieldData, defineBlock } from '@byline/core'

export const GalleryBlock = defineBlock({
  blockType: 'galleryBlock',
  label: 'Gallery',
  helpText: 'A lightbox or slider backed by a gallery document.',
  fields: [
    {
      name: 'format',
      label: 'Format',
      type: 'select',
      defaultValue: 'lightbox',
      helpText: 'Select the format for this gallery.',
      options: [
        { label: 'Lightbox', value: 'lightbox' },
        { label: 'Slider', value: 'slider' },
      ],
    },
    {
      name: 'thumbnailSize',
      label: 'Thumbnail Size',
      type: 'select',
      defaultValue: 'small',
      helpText: 'Select the thumbnail size for a lightbox view.',
      condition: (_data, siblingData) => siblingData.format === 'lightbox',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Large', value: 'large' },
      ],
    },
    {
      name: 'showDescription',
      label: 'Show Description',
      type: 'checkbox',
      defaultValue: true,
      helpText: 'Show or hide the original gallery description.',
    },
    {
      name: 'gallery',
      label: 'Gallery',
      type: 'relation',
      targetCollection: 'galleries',
      displayField: 'title',
    },
  ],
})

export type GalleryBlockFields = BlockFieldData<typeof GalleryBlock>
export type GalleryBlockData = BlockData<typeof GalleryBlock>
