import { defineField, defineWorkflow } from '@byline/core'

import { AttachmentsBlock } from '../../blocks/attachments-block'
import { BannerBlock } from '../../blocks/banner-block'
import { CodeBlock } from '../../blocks/code-block'
import { FAQBlock } from '../../blocks/faq-block'
import { GalleryBlock } from '../../blocks/gallery-block'
import { PhotoBlock } from '../../blocks/photo-block'
import { PlainTextBlock } from '../../blocks/plaintext-block'
import { QuoteBlock } from '../../blocks/quote-block'
import { RecentNewsBlock } from '../../blocks/recent-news-block'
import { RecentStoriesBlock } from '../../blocks/recent-stories-block'
import { RelatedContentBlock } from '../../blocks/related-content-block'
import { RichTextBlock } from '../../blocks/richtext-block'
import { SeeAlsoBlock } from '../../blocks/see-also-block'
import { TimelineBlock } from '../../blocks/timeline-block'
import { VideoBlock } from '../../blocks/video-block'
import { VideoEmbedBlock } from '../../blocks/video-embed-block'

export const STANDARD_WORKFLOW = defineWorkflow({
  draft: { label: 'Draft', verb: 'Revert to Draft' },
  published: { label: 'Published', verb: 'Publish' },
  archived: { label: 'Archived', verb: 'Archive' },
})
/** The blocks a part can hold: every content block except attachments. */
export const PART_BLOCKS = [
  RichTextBlock,
  PhotoBlock,
  PlainTextBlock,
  QuoteBlock,
  BannerBlock,
  CodeBlock,
  FAQBlock,
  TimelineBlock,
  RelatedContentBlock,
  GalleryBlock,
  VideoBlock,
  VideoEmbedBlock,
  SeeAlsoBlock,
] as const
/** The blocks a page, news item or story body can hold. */
export const CONTENT_BLOCKS = [...PART_BLOCKS, AttachmentsBlock] as const
export const SIDEBAR_BLOCKS = [AttachmentsBlock, RecentNewsBlock, RecentStoriesBlock] as const
/**
 * The block a new story's second sidebar and a new news item's sidebar start with, which
 * makes each a two-column page with a sticky list of what is recent. One block each: two
 * make the sidebar taller than a laptop window, and a sticky sidebar must fit. An editor can remove
 * them. Byline applies a default only to documents created in the admin, so the seed sets
 * the same blocks on the sample content (`byline/seeds/content-data.ts`).
 */
export const STORY_SIDEBAR_DEFAULT = [RecentStoriesBlock]
export const NEWS_SIDEBAR_DEFAULT = [RecentNewsBlock]
export const commonFields = [
  { name: 'title', label: 'Title', type: 'text', localized: true },
  { name: 'sub', label: 'Subtitle', type: 'text', localized: true, optional: true },
  {
    name: 'summary',
    label: 'Summary',
    type: 'textArea',
    localized: true,
    optional: true,
    helpText:
      'Enter a short summary. The first 150 characters are used for social media meta descriptions. Aim for 100–300 characters.',
  },
  {
    name: 'featureImage',
    label: 'Feature image',
    type: 'relation',
    targetCollection: 'media',
    optional: true,
  },
  {
    name: 'creditOrCaption',
    label: 'Credit or caption',
    type: 'richText',
    localized: true,
    optional: true,
  },
] as const
/** Display options; `defaultDisplay` sets how a new document shows its hero. */
export const displayOptionsField = (
  defaultDisplay: 'full_hero' | 'reduced_hero' | 'normal_page' = 'normal_page'
) =>
  defineField({
    name: 'options',
    type: 'group',
    fields: [
      {
        name: 'display',
        label: 'Display',
        type: 'select',
        defaultValue: defaultDisplay,
        options: [
          { value: 'full_hero', label: 'Full hero' },
          { value: 'reduced_hero', label: 'Reduced hero' },
          { value: 'normal_page', label: 'Normal page' },
        ],
      },
      { name: 'showBreadcrumbs', label: 'Show breadcrumbs', type: 'checkbox', defaultValue: true },
      {
        name: 'showAvailableLanguages',
        label: 'Show languages',
        type: 'checkbox',
        defaultValue: true,
      },
      {
        name: 'showSocialShare',
        label: 'Show social sharing',
        type: 'checkbox',
        defaultValue: true,
      },
    ],
  })
export const optionsField = displayOptionsField()
export const contributorsField = defineField({
  name: 'contributors',
  label: 'Contributors',
  type: 'array',
  optional: true,
  fields: [
    {
      name: 'relation',
      label: 'Contributor',
      type: 'relation',
      targetCollection: 'bios',
      optional: true,
    },
  ],
})
