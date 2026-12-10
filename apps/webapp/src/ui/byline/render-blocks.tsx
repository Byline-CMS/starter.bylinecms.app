import type { NewsFields, PagesFields, PartsFields, StoriesFields } from '@byline/generated-types'
import { Section } from '@byline/ui/react'
import cx from 'clsx'

import { AttachmentsBlock } from '@/ui/byline/blocks/attachments-block'
import { BannerBlock } from '@/ui/byline/blocks/banner-block'
import { CodeBlock } from '@/ui/byline/blocks/code-block'
import { FAQBlock } from '@/ui/byline/blocks/faq-block'
import { GalleryBlock } from '@/ui/byline/blocks/gallery-block'
import { PhotoBlock } from '@/ui/byline/blocks/photo-block'
import { PlainTextBlock } from '@/ui/byline/blocks/plaintext-block'
import { QuoteBlock } from '@/ui/byline/blocks/quote-block'
import { RecentNewsBlock } from '@/ui/byline/blocks/recent-news-block'
import { RecentStoriesBlock } from '@/ui/byline/blocks/recent-stories-block'
import { RelatedContentBlock } from '@/ui/byline/blocks/related-content-block'
import { RichTextBlock } from '@/ui/byline/blocks/richtext-block'
import { SeeAlsoBlock } from '@/ui/byline/blocks/see-also-block'
import { TimelineBlock } from '@/ui/byline/blocks/timeline-block'
import { VideoBlock } from '@/ui/byline/blocks/video-block'
import { VideoEmbedBlock } from '@/ui/byline/blocks/video-embed-block'
import { toKebabCase } from '@/ui/utils/to-kebab-case'
import type { Locale } from '@/i18n/i18n-config'

/** Every block the schemas can store, generated from them. */
type SchemaBlock = NonNullable<
  | PagesFields['content']
  | PagesFields['sidebarFirst']
  | PagesFields['sidebarSecond']
  | NewsFields['content']
  | PartsFields['content']
  | NewsFields['sidebar']
  | StoriesFields['content']
  | StoriesFields['sidebarFirst']
  | StoriesFields['sidebarSecond']
>[number]
type SchemaBlockType = SchemaBlock['_type']

/** Blocks as they arrive from a populated read: relations hold envelopes, not ids. */
export type AnyBlock = { _id: string; _type: SchemaBlockType; [field: string]: any }

export type WithPopulatedBlocks<F> = {
  [K in keyof F]: K extends 'content' | 'sidebar' | 'sidebarFirst' | 'sidebarSecond'
    ? AnyBlock[] | undefined
    : F[K]
}

type BlockProps = {
  id: string
  block: any
  lng: Locale
  constrainedLayout?: boolean
  /** The block may run the full width of the page (a bleed slot on the home page). */
  bleed?: boolean
}

/** A schema block with no entry here fails typecheck (playbook section 2.5). */
const blockComponents: { [K in SchemaBlockType]: React.ComponentType<BlockProps> } = {
  attachmentsBlock: AttachmentsBlock as any,
  bannerBlock: BannerBlock,
  codeBlock: CodeBlock,
  faqBlock: FAQBlock,
  galleryBlock: GalleryBlock,
  photoBlock: PhotoBlock,
  plainTextBlock: PlainTextBlock,
  quoteBlock: QuoteBlock,
  recentNewsBlock: RecentNewsBlock,
  recentStoriesBlock: RecentStoriesBlock,
  relatedContentBlock: RelatedContentBlock,
  richTextBlock: RichTextBlock,
  seeAlsoBlock: SeeAlsoBlock,
  timelineBlock: TimelineBlock,
  videoBlock: VideoBlock,
  videoEmbedBlock: VideoEmbedBlock,
}

/** A renderer exists for every block type given here; anything else fails typecheck. */
export type RequireRenderer<T extends keyof typeof blockComponents> = T

interface Props {
  blocks: AnyBlock[] | undefined | null
  lng: Locale
  constrainedLayout?: boolean
  /** Let blocks that can (the gallery) run the full width of the page. */
  bleed?: boolean
}

export function RenderBlocks({
  blocks,
  constrainedLayout = false,
  bleed = false,
  lng,
}: Props): React.JSX.Element | null {
  if (!Array.isArray(blocks) || blocks.length === 0) return null

  return (
    <>
      {blocks.map((block) => {
        // Compile-time exhaustiveness does not cover runtime data: a document
        // written before a block was removed, or by a newer deployment, can
        // still carry a `_type` this build has no renderer for. Report it and
        // skip, rather than failing the whole page.
        const Block = blockComponents[block._type] as React.ComponentType<BlockProps> | undefined
        if (Block == null) {
          console.error(`Unsupported content block type: "${String(block._type)}"`)
          return null
        }

        if (block._type === 'plainTextBlock')
          return <Block key={block._id} lng={lng} id={block._id} block={block} />

        return (
          // The small bottom padding stops margins near a block's end flowing out of it.
          <Section
            className={cx(
              toKebabCase(block._type),
              'bg-(--block-ground) overflow-visible pb-[0.25rem]'
            )}
            key={block._id}
          >
            <Block
              id={block._id}
              block={block}
              lng={lng}
              constrainedLayout={constrainedLayout}
              bleed={bleed}
            />
          </Section>
        )
      })}
    </>
  )
}
