'use client'

import { LoaderRing } from '@byline/ui/react'
import cx from 'clsx'

import { useImageLoaded } from '@/hooks/use-image-loaded'
import { LangLink } from '@/i18n/components/lang-link'
import type { Locale } from '@/i18n/i18n-config'
import type { Bio, Biopic, News } from '@/modules/content/types'

function BioPic({ biopic }: { biopic: Biopic }): React.JSX.Element | null {
  const { ref, loading, handleImageLoaded } = useImageLoaded()

  if (biopic == null) {
    return null
  }

  const imagePNG = biopic?.url ?? undefined
  const imageWebp = biopic?.url ?? undefined

  return (
    <div className="rounded-full overflow-hidden w-[70px] h-[70px] basis-[70px]">
      <div
        style={{ display: loading === true ? 'flex' : 'none' }}
        className={cx(
          'loader-item flex aspect-square max-w-full max-h-[7-px] items-center justify-center p-5 m-0 mb-2'
        )}
      >
        <LoaderRing size={40} />
      </div>
      <div
        style={{
          display: loading === true ? 'none' : 'block',
          willChange: 'transform',
        }}
        className="m-0 max-w-full group-hover:scale-105"
      >
        <picture className="m-0 mb-2 mx-auto rounded-full max-w-[70px] sm:max-w-[70px] transition-all ease-in-out duration-300 group-hover:scale-105">
          <source srcSet={imageWebp as string} type="image/avif" />
          <img
            onLoad={handleImageLoaded}
            ref={ref}
            className="m-0 rounded-full"
            src={imagePNG as string}
            alt={biopic?.alt}
            width="70"
            height="70"
          />
        </picture>
      </div>
    </div>
  )
}

interface NewsContributorsProps {
  lng: Locale
  doc: News
}

export function NewsContributors({ lng, doc }: NewsContributorsProps): React.JSX.Element | null {
  if (doc == null || doc?.contributors == null || doc?.contributors?.length === 0) {
    return null
  }

  return (
    <div className="mt-3 sm:grid grid-cols-2 gap-3">
      {doc.contributors.map((relation) => {
        const bio = relation?.relation as Bio
        const biopic = bio?.photo as Biopic
        return (
          <LangLink
            className="flex group items-center justify-start gap-2 mb-3 p-2 sm:mb-0 shadow-sm no-underline"
            key={bio?.slug}
            to={`/team/${bio?.slug}`}
            lng={lng}
          >
            <BioPic biopic={biopic} />
            <div className="details flex-1">
              <div className="name leading-5">{bio?.name}</div>
              <div className="position text-[0.85rem] leading-4 text-gray-500">{bio?.position}</div>
            </div>
          </LangLink>
        )
      })}
    </div>
  )
}
