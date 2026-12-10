'use client'

import { Card } from '@byline/ui/react'
import cx from 'clsx'

import { LangLink } from '@/i18n/components/lang-link'
import { TeamBioPhoto } from './team-bio-photo'
import type { Locale } from '@/i18n/i18n-config'
import type { Bio } from '@/modules/content/types'

interface TeamItemIndexProps {
  lng: Locale
  path: string
  doc: Bio
}

export function TeamItemIndex({ lng, path, doc }: TeamItemIndexProps): React.JSX.Element {
  return (
    <Card
      render={<div className="m-0 flex flex-col p-4 pb-2" />}
      hover={false}
      className="m-0 p-0 rounded-lg border-none shadow-none bg-transparent dark:bg-canvas-900 relative overflow-hidden group max-w-full"
    >
      <div className="team-item--image flex items-center justify-center">
        <LangLink
          to={`/${path}/${doc.slug}`}
          lng={lng}
          scroll={true}
          className="block w-[260px] h-[280px] sm:w-[220px] sm:h-[260px] mb-4"
        >
          <TeamBioPhoto doc={doc} view="list" />
        </LangLink>
      </div>
      <div className="team-item--details mx-auto w-[260px] sm:w-[220px]">
        <LangLink className="no-underline" to={`/${path}/${doc.slug}`} lng={lng} scroll={true}>
          <h2
            className={cx(
              'm-0 mb-1 w-full tracking-tight leading-7 text-[1.5rem] sm:text-[1.3rem]',
              'text-primary-400'
            )}
          >
            {doc.name}
          </h2>
        </LangLink>
        <div
          className={cx('font-semibold leading-[1.4rem] pb-4', 'text-gray-900 dark:text-gray-300')}
        >
          {doc.position}
        </div>
      </div>
    </Card>
  )
}
