'use client'

import { LoaderRing } from '@byline/ui/react'

import { useImageLoaded } from '@/hooks/use-image-loaded'
import type { Bio, Biopic } from '@/modules/content/types'

export function TeamBioPhoto({
  doc,
  view = 'list',
}: {
  doc: Bio
  view: 'list' | 'details'
}): React.JSX.Element {
  const { ref, loading, handleImageLoaded } = useImageLoaded()
  const bioPhoto = doc.photo as Biopic
  const imageJPG = bioPhoto?.sizes?.thumbnail?.url
  const imageWebp = bioPhoto?.sizes?.thumbnail_webp?.url

  let loadClasses =
    'loader-item flex aspect-square max-w-full w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] items-center justify-center p-5 m-0 mb-2 mx-auto'
  let pictureContainerClasses =
    'rounded-lg w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] mb-4 mx-auto'
  let pictureClasses =
    'flex rounded-lg w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] m-0 transition-all ease-in-out duration-300 group-hover:scale-105'
  if (view === 'details') {
    loadClasses =
      'loader-item flex aspect-square max-w-full w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] items-center justify-center p-5 m-0 mb-2 mx-auto'
    pictureContainerClasses =
      'rounded-lg w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] mb-4 mx-auto'
    pictureClasses =
      'flex rounded-lg w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] m-0 transition-all ease-in-out duration-300 group-hover:scale-105'
  }

  return (
    <>
      <div style={{ display: loading === true ? 'flex' : 'none' }} className={loadClasses}>
        <LoaderRing size={62} />
      </div>
      <div
        style={{
          display: loading === true ? 'none' : 'block',
          willChange: 'transform',
        }}
        className={pictureContainerClasses}
      >
        <picture className={pictureClasses}>
          <source srcSet={imageWebp as string} type="image/avif" />
          <img
            style={{ objectFit: 'cover', height: '100%', width: '100%' }}
            onLoad={handleImageLoaded}
            ref={ref}
            className="m-0 rounded-lg"
            src={imageJPG as string}
            alt={doc?.name}
            width={bioPhoto?.sizes?.thumbnail?.width as number}
            height={bioPhoto?.sizes?.thumbnail?.height as number}
          />
        </picture>
      </div>
    </>
  )
}
