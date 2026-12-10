import { Section } from '@byline/ui/react'
import cx from 'clsx'

import { getMediaUrls } from '@/ui/utils/imageSources'
import { HeroImage } from './hero-image'
import type { Media } from '@/modules/content/types'

export function HeroHeader({
  image,
  alt,
  size = 'full_hero', // Default to full_hero
}: {
  image?: Media
  alt: string
  size?: 'full_hero' | 'reduced_hero' | 'normal_page' | null
}): React.JSX.Element | null {
  // No image, no hero: the page starts at its title.
  if (size === 'normal_page' || image == null) return null

  return (
    <Section
      className={cx(
        'border-b-primary-500 border-b-[6px] aspect-[2/1] sm:aspect-[3/2]',
        {
          'sm:h-[280px]': size === 'reduced_hero',
        },
        {
          'max-h-[640px]': size === 'full_hero',
        }
      )}
    >
      <div
        className={cx(
          'fixed top-[60px] w-full -z-10 aspect-[3/2]',
          {
            'lg:top-[10px] xl:-top-[100px]': size === 'reduced_hero',
          }
          // {
          //   'xl:-top-[15%]': size === 'full_hero'
          // }
        )}
      >
        <HeroImage
          desktopWebp={getMediaUrls('large', image).webp as string}
          desktopJpeg={getMediaUrls('large', image).source as string}
          tabletWebp={getMediaUrls('medium', image).webp as string}
          tabletJpeg={getMediaUrls('medium', image).source as string}
          mobileWebp={getMediaUrls('small', image).webp as string}
          mobileJpeg={getMediaUrls('small', image).source as string}
          alt={alt}
        />
      </div>
    </Section>
  )
}
