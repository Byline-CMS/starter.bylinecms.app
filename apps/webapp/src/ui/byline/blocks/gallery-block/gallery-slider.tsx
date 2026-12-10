'use client'

import { useState } from 'react'

import Lightbox, { type SlideImage } from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Inline from 'yet-another-react-lightbox/plugins/inline'
import Slideshow from 'yet-another-react-lightbox/plugins/slideshow'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { mediaOf } from '@/ui/utils/media-view'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  block: any
  lng: Locale
  /** Fill the width of whatever holds the slider, at a fixed height, instead of 900px at 3:2. */
  bleed?: boolean
}

export function GallerySlider({ block, lng, bleed = false }: Props): React.JSX.Element | null {
  const images = block.gallery?.document?.fields?.items

  const [open, setOpen] = useState(false)
  // The slider moves on by itself unless the reader has asked for reduced motion. The slideshow
  // plugin adds a play and pause button to the slider.
  const [autoPlay] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const slides: SlideImage[] = []
  if (images != null && images.length > 0) {
    images.forEach((item: any) => {
      const image = mediaOf(item.photo)
      slides.push({
        src: image.url as string,
        title: image.title as string,
        description: <LexicalRichText lng={lng} nodes={image.caption?.root?.children} />,
        alt: image.alt,
        width: image.width as number,
        height: image.height as number,
        srcSet: [
          {
            src: image.sizes?.small_webp?.url as string,
            width: image.sizes?.small_webp?.width as number,
            height: image.sizes?.small_webp?.height as number,
          },
          {
            src: image.sizes?.medium_webp?.url as string,
            width: image.sizes?.medium_webp?.width as number,
            height: image.sizes?.medium_webp?.height as number,
          },
          {
            src: image.sizes?.large_webp?.url as string,
            width: image.sizes?.large_webp?.width as number,
            height: image.sizes?.large_webp?.height as number,
          },
        ],
      })
    })
  }

  if (slides.length === 0) return null

  return (
    <Lightbox
      plugins={[Captions, Inline, Slideshow]}
      slideshow={{ autoplay: autoPlay, delay: 6000 }}
      inline={{
        style: bleed
          ? { width: '100%', height: 'clamp(320px, 52vw, 680px)' }
          : { width: '100%', maxWidth: '900px', aspectRatio: '3 / 2' },
      }}
      carousel={{
        spacing: 0,
        padding: 0,
        imageFit: 'cover',
      }}
      open={open}
      close={() => {
        setOpen(false)
      }}
      slides={slides}
    />
  )
}
