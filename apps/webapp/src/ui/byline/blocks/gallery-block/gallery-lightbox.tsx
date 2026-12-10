'use client'

import { useState } from 'react'

import cx from 'clsx'
import Lightbox, { type SlideImage } from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import './gallery-lightbox-grid.css'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { mediaOf } from '@/ui/utils/media-view'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  block: any
  lng: Locale
  thumbnailSize?: 'small' | 'large' | null
}

export function GalleryLightBox({ thumbnailSize, block, lng }: Props): React.JSX.Element | null {
  const images = block.gallery?.document?.fields?.items
  const [index, setIndex] = useState(-1)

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

  return (
    <>
      <div
        className={cx(
          'gallery-lightbox-grid not-prose',
          { large: thumbnailSize === 'large' },
          { small: thumbnailSize !== 'large' }
        )}
      >
        {images != null &&
          images.length > 0 &&
          images.map((item: any, index: number) => {
            const image = mediaOf(item.photo)
            return (
              // A real button so the lightbox is reachable by keyboard. The
              // accessible name comes from the inner img's alt text.
              <button
                key={index}
                type="button"
                className="block w-full m-0 p-0 border-0 bg-transparent cursor-pointer"
                onClick={() => {
                  setIndex(index)
                }}
              >
                <picture className="m-0 sm:m-0">
                  <source srcSet={image.sizes?.thumbnail_webp?.url as string} type="image/avif" />
                  <img
                    className="rounded-lg"
                    src={image.sizes?.thumbnail?.url as string}
                    alt={image.alt}
                  />
                </picture>
              </button>
            )
          })}
      </div>

      <Lightbox
        index={index}
        plugins={[Captions]}
        slides={slides}
        open={index >= 0}
        close={() => {
          setIndex(-1)
        }}
      />
    </>
  )
}
