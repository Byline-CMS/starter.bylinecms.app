'use client'

import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { VideoComponent } from '@/ui/byline/components/video'
import { mediaOf } from '@/ui/utils/media-view'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function VideoBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const { caption: captionFromProps, position, useSourceVideoCaption } = block
  const video = mediaOf(block.video)
  const poster = mediaOf(block.poster)

  const Comp = position === 'full_width' ? 'div' : Container

  // Assign the 'broader' type of { k: string]: unknown;}[] for caption, to the
  // slightly 'less' broad type of Record<string, any> to prevent typescript errors
  // when accessing properties of caption.
  // TODO: a better approach would be to create an interface, or type for the
  // lexical richText field.
  let caption: Record<string, any> | null | undefined
  if (captionFromProps != null && useSourceVideoCaption === false) {
    caption = captionFromProps as Record<string, any>
  } else {
    caption = video?.caption
  }

  if (video == null) return null

  return (
    <Comp
      id={id}
      className={cx(
        'px-0 pt-4',
        {
          'lg:max-w-[920px] xl:max-w-[920px] 2xl:max-w-[920px] mx-auto': position === 'default',
        },
        className
      )}
    >
      <VideoComponent
        constrainedLayout={constrainedLayout}
        position={position}
        video={video}
        videoMobile={mediaOf(block.videoMobile)}
        showControls={block.showControls ?? true}
        autoPlay={block.autoPlay ?? false}
        autoPlayInViewPort={block.autoPlayInViewPort ?? false}
        loop={block.loop ?? false}
        // This is only needed when a video component appears in richtext
        // and will force negative margins for bleed. Within a dedicated
        // video block, there is no parent to bleed from.
        bleedOnMobile={false}
        poster={poster}
        className="video-block"
        videoClassName="video-block--video"
      />
      {caption != null && (
        <Container className={cx('bg-(--block-ground) py-2', { 'px-0': constrainedLayout })}>
          <div className="video-block--caption">
            <LexicalRichText lng={lng} nodes={caption?.root?.children} />
          </div>
        </Container>
      )}
    </Comp>
  )
}
