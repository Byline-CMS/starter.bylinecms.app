'use client'

import type React from 'react'

import { Container, FadeInLift } from '@byline/ui/react'
import cx from 'clsx'

import { PhotoComponent } from '@/ui/byline/components/photo'
import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { mediaOf } from '@/ui/utils/media-view'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function PhotoBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const { caption: captionFromProps, position, useSourcePhotoCaption } = block
  const photo = mediaOf(block.photo)

  const Comp = position === 'full_width' ? 'div' : Container

  // Assign the 'broader' type of { k: string]: unknown;}[] for caption, to the
  // slightly 'less' broad type of Record<string, any> to prevent typescript errors
  // when accessing properties of caption.
  // TODO: a better approach would be to create an interface, or type for the
  // lexical richText field.
  let caption: Record<string, any>
  if (captionFromProps != null && useSourcePhotoCaption === false) {
    caption = captionFromProps as Record<string, any>
  } else {
    caption = photo?.caption as Record<string, any>
  }

  if (photo == null) return null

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
      <FadeInLift as="div" delay={0.25}>
        <PhotoComponent
          constrainedLayout={constrainedLayout}
          photo={photo}
          // This is only needed when a photo component appears in richtext
          // and will force negative margins for bleed. Within a dedicated
          // photo block, there is no parent to bleed from.
          bleedOnMobile={false}
          position={position}
          className="photo-block"
          imgClassName="photo-block--photo"
        />
        {caption != null && (
          <Container className={cx('bg-(--block-ground) py-2', { 'px-0': constrainedLayout })}>
            <div className="photo-block--caption">
              <LexicalRichText lng={lng} nodes={caption?.root?.children} />
            </div>
          </Container>
        )}
      </FadeInLift>
    </Comp>
  )
}
