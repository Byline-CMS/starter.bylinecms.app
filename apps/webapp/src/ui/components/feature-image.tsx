import cx from 'clsx'

import { getImageSourceCollection } from '../utils/imageSources'
import type { Media } from '@/modules/content/types'

// https://medium.com/free-code-camp/a-guide-to-responsive-images-with-ready-to-use-templates-c400bd65c433
interface FeatureImageProps {
  media: Media
  size?: 'large' | 'medium' | 'small'
  className?: string
  objectFit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
  objectPosition?: string
  bleed?: boolean
}

export function FeatureImage({
  media,
  size = 'large',
  className,
  objectFit = 'contain',
  objectPosition = 'center',
  bleed = false,
}: FeatureImageProps): React.JSX.Element {
  const imageSources = getImageSourceCollection(media)

  let fallBack = ''
  if (imageSources?.large?.source) {
    fallBack = imageSources.large.source
  } else if (imageSources?.medium?.source) {
    fallBack = imageSources.medium.source
  } else if (imageSources?.small?.source) {
    fallBack = imageSources.small.source
  } else if (imageSources?.original?.source) {
    fallBack = imageSources?.original?.source
  }

  const classes = cx('flex not-prose overflow-hidden', className)

  return (
    <picture
      className={cx(
        'relative',
        classes,
        bleed ? '-ml-[16px] -mr-[16px] max-w-[calc(100%+32px)] sm:mx-0 sm:w-full' : 'mx-0 w-full'
      )}
    >
      {imageSources?.large?.webp && size === 'large' && (
        <source
          media="(min-width: 900px)"
          srcSet={`${imageSources?.large?.webp} ${imageSources?.large?.target}`}
          type="image/avif"
        />
      )}

      {imageSources?.medium?.webp && (size === 'large' || size === 'medium') && (
        <source
          media="(min-width: 600px)"
          srcSet={`${imageSources?.medium?.webp} ${imageSources?.medium?.target}`}
          type="image/avif"
        />
      )}

      {imageSources?.small?.webp && <source srcSet={imageSources?.small?.webp} type="image/avif" />}

      <img
        className={cx(
          'not-prose sm:rounded-lg h-full transition-all duration-300 group-hover:scale-[1.03]'
        )}
        style={{ objectFit, objectPosition, width: '100%' }}
        src={fallBack}
        height={media.height as number}
        // width={media.width as number}
        alt={media.alt}
      />
    </picture>
  )
}
