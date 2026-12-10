'use client'

import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { GalleryLightBox } from './gallery-lightbox'
import { GallerySlider } from './gallery-slider'
import type { Locale } from '@/i18n/i18n-config'

interface GalleryProps {
  format: string
  lng: Locale
  thumbnailSize?: 'small' | 'large' | null
  block: any
  bleed?: boolean
}

function Gallery({
  format,
  lng,
  thumbnailSize,
  block,
  bleed,
}: GalleryProps): React.JSX.Element | null {
  if (format === 'lightbox') {
    return <GalleryLightBox lng={lng} block={block} thumbnailSize={thumbnailSize} />
  }
  if (format === 'slider') {
    return <GallerySlider lng={lng} block={block} bleed={bleed} />
  }
  return null
}

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  /** Run the slider across the full width of the page; a lightbox grid stays in the container. */
  bleed?: boolean
  className?: string
}

export function GalleryBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
  bleed = false,
}: Props): React.JSX.Element | null {
  const { format, thumbnailSize, showDescription } = block
  const gallery = block.gallery?.document?.fields
  const description = gallery?.description as Record<string, any>

  const wide = bleed && format === 'slider'
  const descriptionText = description != null && showDescription === true && (
    <div className="gallery-block--description">
      <LexicalRichText lng={lng} nodes={description?.root?.children} />
    </div>
  )

  if (wide)
    return (
      <div id={id} className={className}>
        <Gallery format={format as string} lng={lng} block={block} bleed />
        {descriptionText && <Container className="pt-4">{descriptionText}</Container>}
      </div>
    )

  return (
    <Container
      id={id}
      className={cx('bg-(--block-ground) pt-4', { 'px-0': constrainedLayout }, className)}
    >
      <div className="max-w-[920px] mx-auto">
        <Gallery format={format as string} lng={lng} thumbnailSize={thumbnailSize} block={block} />
        {descriptionText}
      </div>
    </Container>
  )
}
