'use client'

import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { hasText } from '@/ui/utils/media-view'
import { VimeoPlayer } from '../../components/vimeo/embed'
import { YouTubePlayer } from '../../components/youtube/embed'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function VideoEmbedBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const { type, url, position, caption: captionFromProps } = block

  const Comp = position === 'full_width' ? 'div' : Container

  // Assign the 'broader' type of { k: string]: unknown;}[] for caption, to the
  // slightly 'less' broad type of Record<string, any> to prevent typescript errors
  // when accessing properties of caption.
  // TODO: a better approach would be to create an interface, or type for the
  // lexical richText field.
  let caption: Record<string, any> | undefined
  if (captionFromProps != null && hasText(captionFromProps) === true) {
    caption = captionFromProps as Record<string, any>
  }

  if (url == null || url.length === 0) return null

  return (
    <Comp
      id={id}
      className={cx(
        'px-0 py-4',
        {
          'lg:max-w-[920px] xl:max-w-[920px] 2xl:max-w-[920px] mx-auto': position === 'default',
        },
        className
      )}
    >
      {type === 'youtube' && <YouTubePlayer position={position} bleedOnMobile={false} url={url} />}
      {type === 'vimeo' && <VimeoPlayer position={position} bleedOnMobile={false} url={url} />}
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
