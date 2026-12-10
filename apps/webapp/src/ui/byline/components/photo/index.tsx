'use client'

import { useState } from 'react'

import cx from 'clsx'

import { getVariantSrcSet } from '@/ui/utils/image-sources.ts'
import type { PhotoProps } from './@types/index.ts'

export const PhotoComponent = ({
  photo: photoFromProps,
  constrainedLayout,
  bleedOnMobile = true,
  alt,
  className,
  position,
  size = 'auto',
  imgClassName,
  onLoad: onLoadFromProps,
}: PhotoProps): React.JSX.Element | null => {
  const [_isLoading, setIsLoading] = useState(true)

  const photo = photoFromProps

  // set the 'bleed to edge' classes that apply in all cases at mobile width.
  // TODO: very hacky. Refactor into better approach to options for photo component
  // and serialization
  let imageClasses = 'not-prose sm:w-full'
  if (bleedOnMobile === true) {
    imageClasses +=
      ' -ml-[16px] -mr-[16px] max-w-[calc(100%+32px)] sm:ml-auto sm:mr-auto sm:max-w-full'
  } else {
    imageClasses += ' ml-auto mr-auto max-w-full'
  }

  if (photo?.url == null || photo?.sizes == null) {
    return null
  }

  if (photo?.mimeType === 'image/svg+xml') {
    return (
      <img
        className={cx(imageClasses, imgClassName, className)}
        src={photo?.url as string | undefined}
        alt={alt ?? photo.alt}
        onLoad={() => {
          setIsLoading(false)
          if (typeof onLoadFromProps === 'function') {
            onLoadFromProps()
          }
        }}
        width={photo.width ?? undefined}
        height={photo.height ?? undefined}
      />
    )
  }

  const srcSet = getVariantSrcSet(photo.file, 'avif', size)
  const reducedViewport = (constrainedLayout ?? false) ? '50vw' : '100vw'

  return (
    <picture className={cx('not-prose', className)}>
      {srcSet.length > 0 && (
        <source
          srcSet={srcSet.join(', ')}
          type="image/avif"
          sizes={`(min-width: 768px) ${reducedViewport}, 100vw`}
        />
      )}
      <img
        className={cx({ 'md:rounded-lg': position !== 'full_width' }, imageClasses, imgClassName)}
        src={photo.url}
        alt={alt ?? photo.alt}
        onLoad={() => {
          setIsLoading(false)
          if (typeof onLoadFromProps === 'function') {
            onLoadFromProps()
          }
        }}
        // width="100%"
        height={photo.height ?? undefined}
      />
    </picture>
  )
}
