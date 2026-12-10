'use client'

import cx from 'clsx'

import { useMediaQuery } from '@/hooks/use-media-query'
import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { FeatureImage } from '@/ui/components/feature-image'
import { formatDate, truncate } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, Story } from '@/modules/content/types'

interface StoryItemSidebarProps {
  lng: Locale
  doc: Story
}

export function StoryItemSidebar({ lng, doc }: StoryItemSidebarProps): React.JSX.Element {
  const desktop = useMediaQuery('(min-width: 978px)') ?? false
  const { t } = useTranslations('common')
  const title = desktop ? truncate(doc.title, 50, false, true) : doc.title
  return (
    <div
      key={doc.slug}
      className="bg-theme-50 dark:bg-canvas-800 rounded-lg mb-4 sm:mb-2 flex items-start gap-4 p-2 pb-3"
    >
      {doc.featureImage != null && (
        <div className="feature-image basis-28 pt-[3px]">
          <LangLink
            to={`/stories/${doc.slug}`}
            className="no-underline flex flex-col group"
            lng={lng}
            scroll={true}
          >
            <FeatureImage
              className={cx({ 'component--video-play-overlay--xs': doc.format === 'video' })}
              media={doc.featureImage as Media}
              bleed={false}
              objectFit="cover"
              size="small"
            />
          </LangLink>
        </div>
      )}
      <div className="details flex-1">
        <div className="story-item-details flex flex-1 flex-col">
          <div className="text-primary-400 dark:text-accent-400 font-bold mb-1 text-sm">
            {formatDate(doc.publishedOn ?? '')}
          </div>
          <LangLink to={`/stories/${doc.slug}`} lng={lng} scroll={true} className="no-underline">
            <h3 className="m-0 text-[1.05rem] font-medium leading-[1.2] text-gray-900 dark:text-gray-300">
              {title}
            </h3>
          </LangLink>
        </div>
      </div>
    </div>
  )
}
